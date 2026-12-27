/**
 * Runtime URL sanitization helpers for persisted localStorage values,
 * user-supplied brand asset URLs, and dynamic media/PDF embeds.
 * Prevents javascript:, vbscript:, or active data:text/html schemes.
 */

function isSafeRelativePath(trimmed: string): boolean {
  return trimmed.startsWith('/') && !trimmed.startsWith('//');
}

function isHttpOrHttpsUrl(trimmed: string): boolean {
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeImageUrl(
  raw: string | undefined | null,
  fallback = ''
): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (isSafeRelativePath(trimmed) || isHttpOrHttpsUrl(trimmed)) {
    return trimmed;
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,[a-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export function sanitizeAudioUrl(
  raw: string | undefined | null,
  fallback = ''
): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (isSafeRelativePath(trimmed) || isHttpOrHttpsUrl(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('blob:')) {
    return trimmed;
  }
  if (/^data:audio\/[a-z0-9.+-]+;base64,[a-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export function sanitizePdfUrl(
  raw: string | undefined | null,
  fallback = ''
): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (isSafeRelativePath(trimmed) || isHttpOrHttpsUrl(trimmed)) {
    return trimmed;
  }
  if (/^data:application\/pdf;base64,[a-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}
