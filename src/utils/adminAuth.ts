/**
 * Admin Authentication and Session Security Module
 *
 * Provides SHA-256 verification, server-backed HMAC session tokens,
 * sessionStorage persistence, and brute-force lockout.
 */

export const ADMIN_PASSWORD_HASH =
  '05803c6c546988e6f226a1acc81c3d5ea0b3e2cc2d6f5bda92bd010de4af77b4';

export const ADMIN_SESSION_KEY = 'et_ielts_admin_session_auth';
export const ADMIN_FAILED_ATTEMPTS_KEY = 'et_ielts_admin_fail_count';
export const ADMIN_LOCKOUT_EXPIRY_KEY = 'et_ielts_admin_lockout_expiry';

export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 30_000; // 30 seconds

/**
 * Computes SHA-256 hash of a string using Web Crypto API.
 */
export async function computeSha256(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Verifies if user provided input matches the admin password SHA-256 hash.
 */
export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  if (!candidate || typeof candidate !== 'string') return false;
  const hash = await computeSha256(candidate);
  return hash === ADMIN_PASSWORD_HASH;
}

/**
 * Returns the active session token stored in sessionStorage if present and unexpired.
 */
export function getAdminSessionToken(): string | null {
  try {
    if (typeof sessionStorage === 'undefined') return null;
    const token = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!token || token.length <= 8) return null;
    if (token.startsWith('et_adm_v1.')) {
      const parts = token.split('.');
      const expMs = Number(parts[1]);
      if (!Number.isFinite(expMs) || expMs <= Date.now()) {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        return null;
      }
    }
    return token;
  } catch {
    return null;
  }
}

/**
 * Checks if the current browser tab holds an active authenticated admin session in sessionStorage.
 */
export function isAdminAuthenticated(): boolean {
  return Boolean(getAdminSessionToken());
}

/**
 * Stores an authenticated session token in sessionStorage and clears failed counters.
 */
export function setAdminAuthenticated(serverToken?: string): string {
  const token =
    serverToken && serverToken.length > 8
      ? serverToken
      : `et_adm_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(ADMIN_SESSION_KEY, token);
      sessionStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
      sessionStorage.removeItem(ADMIN_LOCKOUT_EXPIRY_KEY);
    }
  } catch {
    // Graceful storage fallback
  }
  return token;
}

/**
 * Authenticates admin passcode with the Express backend and persists the signed session token.
 * Falls back to local SHA-256 verification only when no backend endpoint is reachable (e.g. static build preview).
 */
export async function authenticateAdminSession(candidate: string): Promise<{
  ok: boolean;
  retryAfterSeconds?: number;
  error?: string;
}> {
  if (!candidate || typeof candidate !== 'string') {
    return { ok: false, error: 'Incorrect password' };
  }

  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: candidate }),
    });

    if (response.status === 404) {
      // Static-only hosting fallback where /api routes do not exist
      const localOk = await verifyAdminPassword(candidate);
      if (localOk) {
        setAdminAuthenticated();
        return { ok: true };
      }
      return { ok: false, error: 'Incorrect password' };
    }

    const payload = (await response.json().catch(() => ({}))) as {
      authenticated?: boolean;
      token?: string;
      retryAfterSeconds?: number;
      error?: string;
    };

    if (response.ok && payload.authenticated && payload.token) {
      setAdminAuthenticated(payload.token);
      return { ok: true };
    }

    if (response.status === 429) {
      const wait =
        typeof payload.retryAfterSeconds === 'number'
          ? payload.retryAfterSeconds
          : Math.ceil(LOCKOUT_DURATION_MS / 1000);
      try {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem(
            ADMIN_LOCKOUT_EXPIRY_KEY,
            String(Date.now() + wait * 1000)
          );
          sessionStorage.setItem(
            ADMIN_FAILED_ATTEMPTS_KEY,
            String(MAX_FAILED_ATTEMPTS)
          );
        }
      } catch {
        // Ignore storage error
      }
      return {
        ok: false,
        retryAfterSeconds: wait,
        error: payload.error,
      };
    }

    return { ok: false, error: payload.error || 'Incorrect password' };
  } catch {
    const localOk = await verifyAdminPassword(candidate);
    if (localOk) {
      setAdminAuthenticated();
      return { ok: true };
    }
    return { ok: false, error: 'Incorrect password' };
  }
}

/**
 * Clears the active admin session from sessionStorage.
 */
export function logoutAdmin(): void {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // Graceful storage fallback
  }
}

/**
 * Returns the number of seconds remaining in the brute-force lockout, or 0 if not locked.
 */
export function getLockoutRemainingSeconds(): number {
  try {
    if (typeof sessionStorage === 'undefined') return 0;
    const expiryRaw = sessionStorage.getItem(ADMIN_LOCKOUT_EXPIRY_KEY);
    if (!expiryRaw) return 0;
    const expiry = Number(expiryRaw);
    const now = Date.now();
    if (Number.isFinite(expiry) && expiry > now) {
      return Math.ceil((expiry - now) / 1000);
    }
    // Lockout expired, clear lockout markers
    sessionStorage.removeItem(ADMIN_LOCKOUT_EXPIRY_KEY);
    sessionStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
    return 0;
  } catch {
    return 0;
  }
}

/**
 * Gets the current count of consecutive failed login attempts.
 */
export function getFailedAttemptsCount(): number {
  try {
    if (typeof sessionStorage === 'undefined') return 0;
    const count = Number(sessionStorage.getItem(ADMIN_FAILED_ATTEMPTS_KEY) || '0');
    return Number.isFinite(count) ? count : 0;
  } catch {
    return 0;
  }
}

/**
 * Records a failed login attempt and triggers a 30s lockout if attempts reach 5.
 */
export function recordFailedAttempt(): {
  attempts: number;
  isLocked: boolean;
  remainingSeconds: number;
} {
  try {
    if (typeof sessionStorage === 'undefined') {
      return { attempts: 1, isLocked: false, remainingSeconds: 0 };
    }
    const current = getFailedAttemptsCount() + 1;
    sessionStorage.setItem(ADMIN_FAILED_ATTEMPTS_KEY, String(current));

    if (current >= MAX_FAILED_ATTEMPTS) {
      const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
      sessionStorage.setItem(ADMIN_LOCKOUT_EXPIRY_KEY, String(lockoutUntil));
      return {
        attempts: current,
        isLocked: true,
        remainingSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000),
      };
    }

    return {
      attempts: current,
      isLocked: false,
      remainingSeconds: 0,
    };
  } catch {
    return { attempts: 1, isLocked: false, remainingSeconds: 0 };
  }
}

/**
 * Clears failed attempt counters and lockout.
 */
export function resetFailedAttempts(): void {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
      sessionStorage.removeItem(ADMIN_LOCKOUT_EXPIRY_KEY);
    }
  } catch {
    // Graceful storage fallback
  }
}
