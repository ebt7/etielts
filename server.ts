import 'dotenv/config';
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

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.post('/api/extract-test', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || !apiKey.trim()) {
        res.status(500).json({
          error:
            'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
        });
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
        res.status(400).json({ error: `Unsupported IELTS module: ${String(body.module)}` });
        return;
      }

      const modelName = (body.model || 'gemini-3.8-flash') as ExtractionModelOption;
      if (!ALLOWED_MODELS.has(modelName)) {
        res.status(400).json({ error: `Unsupported extraction model: ${String(body.model)}` });
        return;
      }

      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
      const promptLines = [getExtractionPromptForModule(moduleName)];

      if (body.sourceLabel?.trim()) {
        promptLines.push(`Source Label: ${body.sourceLabel.trim()}`);
      }
      if (body.supplementaryNotes?.trim()) {
        promptLines.push(
          `Supplementary Sample Answers / Examiner Rubrics / Notes:\n${body.supplementaryNotes.trim()}`
        );
      }

      parts.push({ text: promptLines.join('\n\n') });

      let hasContent = false;
      if (body.document?.base64Data) {
        const mimeType = body.document.mimeType || 'application/pdf';
        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          res.status(400).json({ error: `Unsupported document MIME type: ${mimeType}` });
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

      if (body.document?.textContent?.trim()) {
        parts.push({
          text: `Document (${body.document.fileName || 'uploaded.txt'}):\n${body.document.textContent.trim()}`,
        });
        hasContent = true;
      }

      if (body.rawText?.trim()) {
        parts.push({
          text: `Pasted Test Content:\n${body.rawText.trim()}`,
        });
        hasContent = true;
      }

      if (!hasContent) {
        res.status(400).json({
          error: 'Please upload a PDF/DOCX/TXT file or paste test content before extracting.',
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
          error: 'Gemini returned an empty response. Try switching the fallback model or providing clearer text.',
        });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawJson) as Record<string, unknown>;
      } catch {
        res.status(502).json({
          error: 'Gemini response could not be parsed as valid JSON. Please retry or try another model.',
        });
        return;
      }

      res.json({
        extracted: parsed,
        modelUsed: modelName,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server extraction error.';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : message.includes('404') || message.includes('NOT_FOUND')
              ? 404
              : 500;
      res.status(status).json({ error: message });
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
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`IELTS server listening on http://0.0.0.0:${port}`);
  });
}

createServer();
