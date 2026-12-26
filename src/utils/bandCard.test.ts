import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BAND_CARD_STUDENT_NAME_STORAGE_KEY,
  buildBandCardShareCaption,
  calculateAccuracyPercent,
  DEFAULT_BAND_CARD_STUDENT_NAME,
  formatBandScoreValue,
  formatCertificateDate,
  loadBandCardStudentName,
  normalizeBandCardStudentName,
  saveBandCardStudentName,
  type BandCardData,
  type KeyValueStorageLike,
} from './bandCard';

function createMemoryStorage(): KeyValueStorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('normalizeBandCardStudentName falls back to IELTS Candidate when blank', () => {
  assert.equal(normalizeBandCardStudentName(''), DEFAULT_BAND_CARD_STUDENT_NAME);
  assert.equal(normalizeBandCardStudentName('   '), DEFAULT_BAND_CARD_STUDENT_NAME);
  assert.equal(normalizeBandCardStudentName(null), DEFAULT_BAND_CARD_STUDENT_NAME);
  assert.equal(normalizeBandCardStudentName('  Nadia Rahman  '), 'Nadia Rahman');
});

test('loadBandCardStudentName and saveBandCardStudentName persist student name cleanly', () => {
  const storage = createMemoryStorage();
  assert.equal(loadBandCardStudentName(storage), DEFAULT_BAND_CARD_STUDENT_NAME);

  const normalized = saveBandCardStudentName('Tariq Hasan', storage);
  assert.equal(normalized, 'Tariq Hasan');
  assert.equal(storage.getItem(BAND_CARD_STUDENT_NAME_STORAGE_KEY), 'Tariq Hasan');
  assert.equal(loadBandCardStudentName(storage), 'Tariq Hasan');

  const reset = saveBandCardStudentName('', storage);
  assert.equal(reset, DEFAULT_BAND_CARD_STUDENT_NAME);
  assert.equal(loadBandCardStudentName(storage), DEFAULT_BAND_CARD_STUDENT_NAME);
});

test('formatBandScoreValue clamps and formats with 1 decimal place', () => {
  assert.equal(formatBandScoreValue(8), '8.0');
  assert.equal(formatBandScoreValue(7.5), '7.5');
  assert.equal(formatBandScoreValue(12), '9.0');
  assert.equal(formatBandScoreValue(-2), '0.0');
});

test('calculateAccuracyPercent calculates bounded integer percentage', () => {
  assert.equal(calculateAccuracyPercent(36, 40), 90);
  assert.equal(calculateAccuracyPercent(0, 40), 0);
  assert.equal(calculateAccuracyPercent(40, 40), 100);
  assert.equal(calculateAccuracyPercent(5, 0), 0);
});

test('formatCertificateDate formats ISO date consistently and falls back safely', () => {
  const formatted = formatCertificateDate('2026-12-26T10:00:00.000Z');
  assert.ok(formatted.includes('2026'));
  assert.ok(formatted.includes('December'));
  assert.ok(formatCertificateDate('invalid-date').length > 0);
});

test('buildBandCardShareCaption creates crisp social share text with band score and module', () => {
  const data: BandCardData = {
    module: 'Reading',
    testName: 'Mock Test 1: Olive Oil & Intelligence',
    bandScore: 8.0,
    scoreDetailLabel: 'Raw Score',
    scoreDetailValue: '36 / 40 Correct',
    secondaryDetailLabel: 'Accuracy',
    secondaryDetailValue: '90%',
  };

  const defaultCaption = buildBandCardShareCaption(data);
  assert.ok(defaultCaption.includes('I just scored Band 8.0 in IELTS Reading'));
  assert.ok(defaultCaption.includes('36 / 40 Correct'));
  assert.ok(defaultCaption.includes('Can you beat my score?'));

  const namedCaption = buildBandCardShareCaption(data, 'Ayesha Rahman');
  assert.ok(namedCaption.startsWith('Ayesha Rahman just scored Band 8.0 in IELTS Reading'));
});
