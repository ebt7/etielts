import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadingScore,
  clearHighlightsInRange,
  convertRawScoreToBand,
  evaluateQuestion,
  formatCountdown,
  getTimerUrgency,
  mergeOrAddHighlight,
  splitTextWithHighlights,
} from './readingEngine';
import type { ReadingTest } from '../types/ielts';

test('formatCountdown formats mm:ss accurately and clamps negatives', () => {
  assert.equal(formatCountdown(3600), '60:00');
  assert.equal(formatCountdown(299), '04:59');
  assert.equal(formatCountdown(5), '00:05');
  assert.equal(formatCountdown(0), '00:00');
  assert.equal(formatCountdown(-12), '00:00');
});

test('getTimerUrgency switches to warning below 5 minutes and expired at 0', () => {
  assert.equal(getTimerUrgency(300), 'normal');
  assert.equal(getTimerUrgency(299), 'warning');
  assert.equal(getTimerUrgency(1), 'warning');
  assert.equal(getTimerUrgency(0), 'expired');
});

test('evaluateQuestion handles case-insensitive whitespace-normalized answers and variants', () => {
  const q = {
    number: 7,
    prompt: 'Blank 7',
    acceptedAnswers: ['Volatile Organic Compounds', 'VOCs'],
  };
  assert.equal(evaluateQuestion(q, '  volatile   organic compounds '), true);
  assert.equal(evaluateQuestion(q, 'vocs'), true);
  assert.equal(evaluateQuestion(q, 'oxygen'), false);
  assert.equal(evaluateQuestion(q, ''), false);
});

test('mergeOrAddHighlight merges overlapping ranges and splitTextWithHighlights segments accurately', () => {
  const base = mergeOrAddHighlight([], {
    paragraphId: 'p1',
    startOffset: 4,
    endOffset: 10,
  });
  const merged = mergeOrAddHighlight(base, {
    paragraphId: 'p1',
    startOffset: 8,
    endOffset: 15,
  });
  assert.equal(merged.length, 1);
  assert.equal(merged[0].startOffset, 4);
  assert.equal(merged[0].endOffset, 15);

  const segments = splitTextWithHighlights('0123456789abcdefghij', merged);
  assert.deepEqual(
    segments.map((s) => ({ text: s.text, marked: Boolean(s.highlightId) })),
    [
      { text: '0123', marked: false },
      { text: '456789abcde', marked: true },
      { text: 'fghij', marked: false },
    ]
  );

  const cleared = clearHighlightsInRange(merged, 'p1', 7, 11);
  assert.equal(cleared.length, 2);
  assert.deepEqual(
    cleared.map((c) => [c.startOffset, c.endOffset]),
    [
      [4, 7],
      [11, 15],
    ]
  );
});

test('convertRawScoreToBand and calculateReadingScore match IELTS Academic scale', () => {
  assert.equal(convertRawScoreToBand(40, 40), 9.0);
  assert.equal(convertRawScoreToBand(30, 40), 7.0);
  assert.equal(convertRawScoreToBand(23, 40), 6.0);
  assert.equal(convertRawScoreToBand(0, 40), 0);

  const miniTest: ReadingTest = {
    id: 'mini',
    module: 'reading',
    variant: 'academic',
    title: 'Mini',
    status: 'published',
    durationMinutes: 60,
    totalQuestions: 2,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    passages: [
      {
        id: 'p1',
        partNumber: 1,
        title: 'Sample',
        rubric: 'Read',
        paragraphs: [{ id: 'a', label: 'A', text: 'Sample text' }],
        questionGroups: [
          {
            id: 'g1',
            questionRange: { start: 1, end: 2 },
            type: 'true_false_not_given',
            title: 'Questions 1-2',
            instructions: 'Choose',
            questions: [
              { number: 1, prompt: 'Q1', acceptedAnswers: ['TRUE'] },
              { number: 2, prompt: 'Q2', acceptedAnswers: ['salt'] },
            ],
          },
        ],
      },
    ],
  };

  const score = calculateReadingScore(miniTest, { 1: 'TRUE', 2: 'pepper' });
  assert.equal(score.rawScore, 1);
  assert.equal(score.maxScore, 2);
  assert.equal(score.partScores[1].correct, 1);
  assert.equal(score.breakdown[0].isCorrect, true);
  assert.equal(score.breakdown[1].isCorrect, false);

  miniTest.passages[0].questionGroups[0].questions.push({
    number: 3,
    prompt: 'Q3',
    acceptedAnswers: [],
    answerKeyMissingInSource: true,
  });
  const scoreWithUnkeyed = calculateReadingScore(miniTest, { 1: 'TRUE', 2: 'salt', 3: 'TRUE' });
  assert.equal(scoreWithUnkeyed.rawScore, 2);
  assert.equal(scoreWithUnkeyed.maxScore, 2);
  assert.equal(scoreWithUnkeyed.breakdown.length, 3);
  assert.equal(scoreWithUnkeyed.breakdown[2].answerKeyMissingInSource, true);
});
