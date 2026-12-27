import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeAudioUrl, sanitizeImageUrl, sanitizePdfUrl } from './urlSafety';

test('sanitizeImageUrl allows safe relative, http(s), and base64 image URLs while blocking XSS schemes', () => {
  assert.equal(sanitizeImageUrl('/assets/aistudio/logo.png'), '/assets/aistudio/logo.png');
  assert.equal(sanitizeImageUrl('https://example.com/logo.png'), 'https://example.com/logo.png');
  assert.equal(
    sanitizeImageUrl('data:image/png;base64,iVBORw0KGgo='),
    'data:image/png;base64,iVBORw0KGgo='
  );
  assert.equal(sanitizeImageUrl('javascript:alert(1)', '/fallback.png'), '/fallback.png');
  assert.equal(sanitizeImageUrl('data:text/html,<script>alert(1)</script>', '/fallback.png'), '/fallback.png');
  assert.equal(sanitizeImageUrl('//evil.example/a.png', '/fallback.png'), '/fallback.png');
});

test('sanitizeAudioUrl allows relative, http(s), blob, and base64 audio URLs while blocking scripts', () => {
  assert.equal(sanitizeAudioUrl('/assets/aistudio/audio.mp3'), '/assets/aistudio/audio.mp3');
  assert.equal(sanitizeAudioUrl('blob:http://localhost:3000/123'), 'blob:http://localhost:3000/123');
  assert.equal(sanitizeAudioUrl('javascript:alert(1)', ''), '');
});

test('sanitizePdfUrl allows relative, http(s), and PDF data URLs while blocking javascript/html', () => {
  assert.equal(sanitizePdfUrl('/notes/sample.pdf'), '/notes/sample.pdf');
  assert.equal(sanitizePdfUrl('javascript:alert(1)', ''), '');
  assert.equal(sanitizePdfUrl('data:text/html,<svg onload=alert(1)>', ''), '');
});
