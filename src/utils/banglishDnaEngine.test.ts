import test from 'node:test';
import assert from 'node:assert/strict';
import {
  scanTextForDnaMistakes,
  computeDnaStats,
  generateMicroExercises,
} from './banglishDnaEngine';

test('scanTextForDnaMistakes detects preposition errors and redundancy', () => {
  const text = 'Let us discuss about this problem when we return back tomorrow.';
  const mistakes = scanTextForDnaMistakes(text, 'Writing Task 2');

  assert.ok(mistakes.some((m) => m.original.toLowerCase() === 'discuss about'));
  assert.ok(mistakes.some((m) => m.original.toLowerCase() === 'return back'));
});

test('false-positive control ensures valid English is not flagged', () => {
  const validText = 'He goes to school every day. I am interested in learning English and make a mistake sometimes.';
  const mistakes = scanTextForDnaMistakes(validText, 'Writing Task 1');

  // "He goes" and "interested in" and "make a mistake" should not trigger false positive errors
  assert.equal(mistakes.filter((m) => m.original.toLowerCase() === 'he goes').length, 0);
  assert.equal(mistakes.filter((m) => m.original.toLowerCase() === 'interested in').length, 0);
});

test('computeDnaStats computes accurate metrics and top categories', () => {
  const mockProfile = {
    version: 1,
    dismissedIds: [],
    analyzedSubmissionHashes: ['sub-1'],
    detections: [
      {
        id: 'd1',
        category: 'Preposition Errors' as const,
        original: 'discuss about',
        correction: 'discuss',
        explanationEn: 'Test',
        explanationBn: 'Test BN',
        examples: [],
        confidence: 'High' as const,
        contextEvidence: 'Test',
        sourceModule: 'Writing Task 2' as const,
        isDismissed: false,
        detectedAt: new Date().toISOString(),
        submissionId: 'sub-1',
      },
    ],
  };

  const stats = computeDnaStats(mockProfile);
  assert.equal(stats.totalConfirmed, 1);
  assert.equal(stats.writingCount, 1);
  assert.equal(stats.speakingCount, 0);
  assert.equal(stats.topCategories.length, 1);
  assert.equal(stats.topCategories[0].category, 'Preposition Errors');
});

test('generateMicroExercises generates targeted adaptive drills', () => {
  const mockProfile = {
    version: 1,
    dismissedIds: [],
    analyzedSubmissionHashes: ['sub-1'],
    detections: [
      {
        id: 'd1',
        category: 'Preposition Errors' as const,
        original: 'discuss about',
        correction: 'discuss',
        explanationEn: 'Test',
        explanationBn: 'Test BN',
        examples: [],
        confidence: 'High' as const,
        contextEvidence: 'Test',
        sourceModule: 'Writing Task 2' as const,
        isDismissed: false,
        detectedAt: new Date().toISOString(),
        submissionId: 'sub-1',
      },
    ],
  };

  const exercises = generateMicroExercises(mockProfile);
  assert.ok(exercises.length >= 3);
  assert.ok(exercises.some((e) => e.correctAnswer === 'discuss'));
});
