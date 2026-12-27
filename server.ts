import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  getExtractionPromptForModule,
  getSchemaForModule,
} from './src/server/extractionSchemas.ts';
import type { ExtractionModelOption, IELTSModule } from './src/types/ielts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_ADMIN_PASSWORD_HASH =
  '05803c6c546988e6f226a1acc81c3d5ea0b3e2cc2d6f5bda92bd010de4af77b4';

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() ||
  crypto.randomBytes(32).toString('hex');

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_LOCKOUT_MS = 30_000;
const EXTRACT_WINDOW_MS = 10 * 60 * 1000;
const EXTRACT_MAX_REQUESTS = 20;

const ALLOWED_MODULES = new Set<IELTSModule>([
  'reading',
  'listening',
  'writing',
  'speaking',
]);

const ALLOWED_MODELS = new Set<ExtractionModelOption>([
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-4-hydrogen',
]);

const ALLOWED_MIME_TYPES = new Set<string>([
  'application/pdf',
  'text/plain',
]);

const STATIC_ASSET_EXT_RE =
  /\.(?:mp3|mp4|wav|ogg|webm|pdf|png|jpe?g|webp|gif|svg|ico|css|js|mjs|map|woff2?|ttf|json|txt|xml)$/i;

interface LoginAttemptRecord {
  failures: number;
  lockoutUntil: number;
}

const loginAttemptsByIp = new Map<string, LoginAttemptRecord>();
const extractHistoryByIp = new Map<string, number[]>();

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function safeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

function getExpectedAdminHash(): string {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    return sha256Hex(envPasscode);
  }
  return DEFAULT_ADMIN_PASSWORD_HASH;
}

function issueAdminSessionToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `et_adm_v1.${expiresAt}`;
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('hex');
  return {
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'et_adm_v1') return false;
  const expMs = Number(parts[1]);
  if (!Number.isFinite(expMs) || expMs <= Date.now()) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${parts[0]}.${parts[1]}`)
    .digest('hex');
  return safeHexEqual(parts[2], expectedSig);
}

function extractBearerToken(req: express.Request): string | undefined {
  const auth = req.headers.authorization;
  if (typeof auth !== 'string') return undefined;
  if (!auth.startsWith('Bearer ')) return undefined;
  const token = auth.slice('Bearer '.length).trim();
  return token || undefined;
}

function checkExtractRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const timestamps = (extractHistoryByIp.get(ip) ?? []).filter(
    (t) => now - t < EXTRACT_WINDOW_MS
  );
  if (timestamps.length >= EXTRACT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + EXTRACT_WINDOW_MS - now) / 1000)
    );
    extractHistoryByIp.set(ip, timestamps);
    return { allowed: false, retryAfterSeconds };
  }
  timestamps.push(now);
  extractHistoryByIp.set(ip, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers compatible with iframe preview and same-origin PDF viewing
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Permissions-Policy', 'geolocation=(), camera=()');
    next();
  });

  app.use('/api/admin', express.json({ limit: '16kb' }));
  app.use('/api/extract-test', express.json({ limit: '25mb' }));

  app.post('/api/admin/login', (req, res) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = loginAttemptsByIp.get(ip);

    if (record && record.lockoutUntil > now) {
      const remainingSeconds = Math.max(
        1,
        Math.ceil((record.lockoutUntil - now) / 1000)
      );
      res.status(429).json({
        error: `Too many failed attempts. Please try again in ${remainingSeconds} seconds.`,
        retryAfterSeconds: remainingSeconds,
      });
      return;
    }

    const body = req.body as { password?: unknown } | undefined;
    const password =
      body && typeof body.password === 'string' ? body.password : '';

    if (!password || password.length > 256) {
      res.status(401).json({ error: 'Incorrect password.' });
      return;
    }

    const candidateHash = sha256Hex(password);
    const expectedHash = getExpectedAdminHash();

    if (!safeHexEqual(candidateHash, expectedHash)) {
      const nextFailures =
        record && record.lockoutUntil <= now ? record.failures + 1 : 1;
      if (nextFailures >= LOGIN_MAX_ATTEMPTS) {
        const lockoutUntil = now + LOGIN_LOCKOUT_MS;
        loginAttemptsByIp.set(ip, { failures: 0, lockoutUntil });
        res.status(429).json({
          error: `Too many failed attempts. Please try again in ${Math.ceil(
            LOGIN_LOCKOUT_MS / 1000
          )} seconds.`,
          retryAfterSeconds: Math.ceil(LOGIN_LOCKOUT_MS / 1000),
        });
        return;
      }
      loginAttemptsByIp.set(ip, { failures: nextFailures, lockoutUntil: 0 });
      res.status(401).json({ error: 'Incorrect password.' });
      return;
    }

    loginAttemptsByIp.delete(ip);
    const session = issueAdminSessionToken();
    res.json({
      authenticated: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  app.get('/api/admin/session', (req, res) => {
    const token = extractBearerToken(req);
    const valid = verifyAdminSessionToken(token);
    if (!valid) {
      res.status(401).json({ authenticated: false });
      return;
    }
    res.json({ authenticated: true });
  });

  app.post('/api/extract-test', async (req, res) => {
    try {
      const token = extractBearerToken(req);
      if (!verifyAdminSessionToken(token)) {
        res.status(401).json({
          error:
            'Admin session required or expired. Please unlock the Admin Panel again.',
        });
        return;
      }

      const ip = getClientIp(req);
      const rate = checkExtractRateLimit(ip);
      if (!rate.allowed) {
        res.status(429).json({
          error: `Extraction rate limit reached. Please retry in ${rate.retryAfterSeconds} seconds.`,
        });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || !apiKey.trim()) {
        res.status(500).json({
          error:
            'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
        });
        return;
      }

      if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        res.status(400).json({ error: 'Invalid request payload.' });
        return;
      }

      const body = req.body as {
        module?: string;
        model?: string;
        sourceLabel?: string;
        document?: {
          fileName?: string;
          mimeType?: string;
          base64Data?: string;
          textContent?: string;
        };
        rawText?: string;
        supplementaryNotes?: string;
      };

      const moduleName = (body.module || 'reading') as IELTSModule;
      if (!ALLOWED_MODULES.has(moduleName)) {
        res.status(400).json({
          error: `Unsupported IELTS module: ${String(body.module)}`,
        });
        return;
      }

      const modelName = (body.model || 'gemini-3.8-flash') as ExtractionModelOption;
      if (!ALLOWED_MODELS.has(modelName)) {
        res.status(400).json({
          error: `Unsupported extraction model: ${String(body.model)}`,
        });
        return;
      }

      const parts: Array<{
        text?: string;
        inlineData?: { mimeType: string; data: string };
      }> = [];
      const promptLines = [getExtractionPromptForModule(moduleName)];

      if (typeof body.sourceLabel === 'string' && body.sourceLabel.trim()) {
        promptLines.push(`Source Label: ${body.sourceLabel.trim().slice(0, 200)}`);
      }
      if (
        typeof body.supplementaryNotes === 'string' &&
        body.supplementaryNotes.trim()
      ) {
        promptLines.push(
          `Supplementary Sample Answers / Examiner Rubrics / Notes:\n${body.supplementaryNotes
            .trim()
            .slice(0, 200_000)}`
        );
      }

      parts.push({ text: promptLines.join('\n\n') });

      let hasContent = false;
      if (typeof body.document?.base64Data === 'string' && body.document.base64Data) {
        const mimeType = body.document.mimeType || 'application/pdf';
        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          res.status(400).json({
            error: `Unsupported document MIME type: ${mimeType}`,
          });
          return;
        }
        if (body.document.base64Data.length > 24 * 1024 * 1024) {
          res.status(413).json({
            error: 'Uploaded document exceeds the maximum allowed size.',
          });
          return;
        }
        parts.push({
          inlineData: {
            mimeType,
            data: body.document.base64Data,
          },
        });
        hasContent = true;
      }

      if (
        typeof body.document?.textContent === 'string' &&
        body.document.textContent.trim()
      ) {
        const safeName = String(body.document.fileName || 'uploaded.txt').slice(
          0,
          120
        );
        parts.push({
          text: `Document (${safeName}):\n${body.document.textContent
            .trim()
            .slice(0, 300_000)}`,
        });
        hasContent = true;
      }

      if (typeof body.rawText === 'string' && body.rawText.trim()) {
        parts.push({
          text: `Pasted Test Content:\n${body.rawText.trim().slice(0, 300_000)}`,
        });
        hasContent = true;
      }

      if (!hasContent) {
        res.status(400).json({
          error:
            'Please upload a PDF/DOCX/TXT file or paste test content before extracting.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: modelName,
        contents: { parts },
        config: {
          systemInstruction:
            'You are a precision IELTS assessment data parser. Return strictly valid JSON adhering to the provided responseSchema without inventing missing passages.',
          responseMimeType: 'application/json',
          responseSchema: getSchemaForModule(moduleName),
        },
      });

      const rawJson = (response.text ?? '').trim();
      if (!rawJson) {
        res.status(502).json({
          error:
            'Gemini returned an empty response. Try switching the fallback model or providing clearer text.',
        });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawJson) as Record<string, unknown>;
      } catch {
        res.status(502).json({
          error:
            'Gemini response could not be parsed as valid JSON. Please retry or try another model.',
        });
        return;
      }

      res.json({
        extracted: parsed,
        modelUsed: modelName,
      });
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : '';
      console.error('[extract-test] upstream error:', rawMessage);
      const status =
        rawMessage.includes('403') || rawMessage.includes('PERMISSION_DENIED')
          ? 403
          : rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')
            ? 429
            : rawMessage.includes('404') || rawMessage.includes('NOT_FOUND')
              ? 404
              : 500;
      const clientMessage =
        status === 403
          ? 'Gemini API access denied. Check API key permissions or switch model.'
          : status === 429
            ? 'Gemini API quota or rate limit reached. Please retry shortly.'
            : status === 404
              ? 'Selected extraction model is unavailable. Try another fallback model.'
              : 'Extraction service failed temporarily. Please try again.';
      res.status(status).json({ error: clientMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (STATIC_ASSET_EXT_RE.test(req.path)) {
        res.status(404).end();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`IELTS server listening on http://0.0.0.0:${port}`);
  });
}

createServer();
