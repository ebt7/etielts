import test from 'node:test';
import assert from 'node:assert/strict';
import type { ListeningTest, ReadingTest } from '../types/ielts';
import {
  classifyQuestionGroupCategory,
  findRecommendedTestForWeakness,
  getDiagnosticTier,
  getWeaknessDiagnosticRows,
  inferDiagnosticCategoryFromContext,
  loadWeaknessDiagnostic,
  recordListeningDiagnostic,
  recordReadingDiagnostic,
  resetWeaknessDiagnostic,
  WEAKNESS_DIAGNOSTIC_STORAGE_KEY,
} from './weaknessDiagnostic';

function installMockLocalStorage() {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
  (globalThis as unknown as { window?: { localStorage: typeof mockStorage } }).window = {
    localStorage: mockStorage,
  };
  return mockStorage;
}

function makeSampleReadingTest(id = 'reading-sample-1'): ReadingTest {
  return {
    id,
    module: 'reading',
    variant: 'academic',
    title: 'Sample Reading Test 1',
    status: 'published',
    durationMinutes: 60,
    totalQuestions: 5,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    passages: [
      {
        id: 'p1',
        partNumber: 1,
        title: 'Passage 1',
        rubric: 'Read the passage.',
        paragraphs: [{ id: 'p1-a', label: 'A', text: 'Sample paragraph.' }],
        questionGroups: [
          {
            id: 'g1',
            questionRange: { start: 1, end: 2 },
            type: 'true_false_not_given',
            title: 'Questions 1-2',
            instructions:
              'Do the following statements agree with the information? Write TRUE, FALSE, or NOT GIVEN.',
            questions: [
              { number: 1, prompt: 'Statement 1', acceptedAnswers: ['TRUE'] },
              { number: 2, prompt: 'Statement 2', acceptedAnswers: ['FALSE'] },
            ],
          },
          {
            id: 'g2',
            questionRange: { start: 3, end: 5 },
            type: 'matching_headings',
            title: 'Questions 3-5',
            instructions: 'Choose the correct heading for each paragraph.',
            questions: [
              { number: 3, prompt: 'Paragraph A', acceptedAnswers: ['i'] },
              { number: 4, prompt: 'Paragraph B', acceptedAnswers: ['ii'] },
              { number: 5, prompt: 'Paragraph C', acceptedAnswers: ['iii'] },
            ],
          },
        ],
      },
    ],
  };
}

function makeSampleListeningTest(id = 'listening-sample-1'): ListeningTest {
  return {
    id,
    module: 'listening',
    variant: 'academic',
    title: 'Sample Listening Test 1',
    status: 'published',
    durationMinutes: 32,
    totalQuestions: 4,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    sections: [
      {
        id: 's1',
        partNumber: 1,
        title: 'Part 1',
        contextDescription: 'Booking call',
        questionGroups: [
          {
            id: 'lg1',
            questionRange: { start: 1, end: 2 },
            type: 'note_completion',
            title: 'Questions 1-2',
            instructions: 'Complete the notes below. Write ONE WORD ONLY.',
            questions: [
              { number: 1, prompt: 'City', acceptedAnswers: ['Bristol'] },
              { number: 2, prompt: 'Month', acceptedAnswers: ['May'] },
            ],
          },
          {
            id: 'lg2',
            questionRange: { start: 3, end: 4 },
            type: 'map_labeling',
            title: 'Questions 3-4',
            instructions: 'Label the map below.',
            questions: [
              { number: 3, prompt: 'Cafe', acceptedAnswers: ['A'] },
              { number: 4, prompt: 'Library', acceptedAnswers: ['B'] },
            ],
          },
        ],
      },
    ],
  };
}

test('inferDiagnosticCategoryFromContext handles missing questionType via instructions', () => {
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Write TRUE, FALSE or NOT GIVEN in boxes 1-5.',
    }),
    'true_false_not_given'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Write YES, NO or NOT GIVEN.',
    }),
    'yes_no_not_given'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Choose the correct heading for paragraphs A-D from the list of headings.',
    }),
    'matching_headings'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Label the map below. Write the correct letter A-H.',
    }),
    'map_labeling'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Complete the notes below. Write NO MORE THAN TWO WORDS.',
    }),
    'note_form_completion'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Complete the summary below using words from the box.',
    }),
    'sentence_summary_completion'
  );
  assert.equal(
    inferDiagnosticCategoryFromContext({
      instructions: 'Choose TWO letters, A-E.',
    }),
    'multiple_choice'
  );
});

test('getDiagnosticTier assigns correct color and label thresholds', () => {
  assert.deepEqual(getDiagnosticTier(0), {
    tier: 'needs_focus',
    tierLabel: 'Needs Focus',
    barColorHex: '#e11d48',
  });
  assert.deepEqual(getDiagnosticTier(49), {
    tier: 'needs_focus',
    tierLabel: 'Needs Focus',
    barColorHex: '#e11d48',
  });
  assert.deepEqual(getDiagnosticTier(50), {
    tier: 'developing',
    tierLabel: 'Developing',
    barColorHex: '#d97706',
  });
  assert.deepEqual(getDiagnosticTier(74), {
    tier: 'developing',
    tierLabel: 'Developing',
    barColorHex: '#d97706',
  });
  assert.deepEqual(getDiagnosticTier(75), {
    tier: 'strong',
    tierLabel: 'Strong',
    barColorHex: '#0d9488',
  });
  assert.deepEqual(getDiagnosticTier(100), {
    tier: 'strong',
    tierLabel: 'Strong',
    barColorHex: '#0d9488',
  });
});

test('records Reading & Listening attempts idempotently, sorts weakest first, and supports reset', () => {
  const storage = installMockLocalStorage();
  const readingTest = makeSampleReadingTest();
  const listeningTest = makeSampleListeningTest();

  const rAttempt = {
    id: 'attempt-r-1',
    testId: readingTest.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-1',
    status: 'submitted' as const,
    remainingSeconds: 100,
    activePartNumber: 1 as const,
    activeQuestionNumber: 1,
    answers: { 1: 'TRUE', 2: 'FALSE', 3: 'i', 4: 'wrong', 5: 'wrong' },
    flaggedQuestions: [],
    highlights: [],
    notes: [],
    startedAt: '2026-12-26T00:00:00.000Z',
    submittedAt: '2026-12-26T00:10:00.000Z',
    scoreSummary: {
      rawScore: 3,
      maxScore: 5,
      estimatedBand: 6.0,
      partScores: {
        1: { correct: 3, total: 5 },
        2: { correct: 0, total: 0 },
        3: { correct: 0, total: 0 },
      },
      breakdown: [
        {
          questionNumber: 1,
          partNumber: 1 as const,
          prompt: 'Statement 1',
          userAnswer: 'TRUE',
          acceptedAnswers: ['TRUE'],
          isCorrect: true,
        },
        {
          questionNumber: 2,
          partNumber: 1 as const,
          prompt: 'Statement 2',
          userAnswer: 'FALSE',
          acceptedAnswers: ['FALSE'],
          isCorrect: true,
        },
        {
          questionNumber: 3,
          partNumber: 1 as const,
          questionType: 'matching_headings' as const,
          prompt: 'Paragraph A',
          userAnswer: 'i',
          acceptedAnswers: ['i'],
          isCorrect: true,
        },
        {
          questionNumber: 4,
          partNumber: 1 as const,
          questionType: 'matching_headings' as const,
          prompt: 'Paragraph B',
          userAnswer: 'wrong',
          acceptedAnswers: ['ii'],
          isCorrect: false,
        },
        {
          questionNumber: 5,
          partNumber: 1 as const,
          questionType: 'matching_headings' as const,
          prompt: 'Paragraph C',
          userAnswer: 'wrong',
          acceptedAnswers: ['iii'],
          isCorrect: false,
        },
      ],
    },
  };

  // First record works; duplicate attempt id is ignored
  const firstRec = recordReadingDiagnostic(readingTest, rAttempt);
  assert.equal(firstRec.didRecord, true);
  const dupRec = recordReadingDiagnostic(readingTest, rAttempt);
  assert.equal(dupRec.didRecord, false);

  // Also record Listening attempt
  const lAttempt = {
    id: 'attempt-l-1',
    testId: listeningTest.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-1',
    status: 'submitted' as const,
    examMode: 'practice' as const,
    volume: 0.85,
    remainingSeconds: 100,
    activePartNumber: 1 as const,
    activeQuestionNumber: 1,
    answers: {},
    flaggedQuestions: [],
    highlights: [],
    notes: [],
    completedParts: [],
    startedAt: '2026-12-26T00:15:00.000Z',
    submittedAt: '2026-12-26T00:20:00.000Z',
    scoreSummary: {
      rawScore: 2,
      maxScore: 4,
      estimatedBand: 5.5,
      partScores: {
        1: { correct: 2, total: 4 },
        2: { correct: 0, total: 0 },
        3: { correct: 0, total: 0 },
        4: { correct: 0, total: 0 },
      },
      typeDiagnostics: [],
      breakdown: [
        {
          questionNumber: 1,
          partNumber: 1 as const,
          questionType: 'note_completion' as const,
          prompt: 'City',
          userAnswer: 'Bristol',
          acceptedAnswers: ['Bristol'],
          isCorrect: true,
          isFlagged: false,
        },
        {
          questionNumber: 2,
          partNumber: 1 as const,
          questionType: 'note_completion' as const,
          prompt: 'Month',
          userAnswer: '',
          acceptedAnswers: ['May'],
          isCorrect: false,
          isFlagged: false,
        },
        {
          questionNumber: 3,
          partNumber: 1 as const,
          questionType: 'map_labeling' as const,
          prompt: 'Cafe',
          userAnswer: 'A',
          acceptedAnswers: ['A'],
          isCorrect: true,
          isFlagged: false,
        },
        {
          questionNumber: 4,
          partNumber: 1 as const,
          questionType: 'map_labeling' as const,
          prompt: 'Library',
          userAnswer: '',
          acceptedAnswers: ['B'],
          isCorrect: false,
          isFlagged: false,
        },
      ],
    },
  };

  const listenRec = recordListeningDiagnostic(listeningTest, lAttempt);
  assert.equal(listenRec.didRecord, true);

  const loaded = loadWeaknessDiagnostic();
  assert.equal(loaded.totalTestsAnalyzed, 2);

  const rows = getWeaknessDiagnosticRows(loaded);
  // Weakest first: Matching Headings 33% (1/3), Note/Form & Map 50%, TFNG 100% (even without questionType on Q1/Q2!)
  assert.equal(rows[0].categoryId, 'matching_headings');
  assert.equal(rows[0].accuracyPercent, 33);
  assert.equal(rows[0].correct, 1);
  assert.equal(rows[0].total, 3);
  assert.equal(rows[0].tier, 'needs_focus');
  assert.equal(rows[rows.length - 1].categoryId, 'true_false_not_given');
  assert.equal(rows[rows.length - 1].accuracyPercent, 100);

  // Recommend practice test matching weakest category
  const rec = findRecommendedTestForWeakness(rows[0], [
    readingTest,
    listeningTest,
  ]);
  assert.ok(rec);
  assert.equal(rec.recommendedTestId, readingTest.id);
  assert.equal(rec.matchingQuestionCount, 3);

  // Recommend map test for map_labeling
  const mapRow = rows.find((r) => r.categoryId === 'map_labeling')!;
  const mapRec = findRecommendedTestForWeakness(mapRow, [
    readingTest,
    listeningTest,
  ]);
  assert.ok(mapRec);
  assert.equal(mapRec.recommendedTestId, listeningTest.id);

  // Reset clears stats and sets resetAt guard so older submitted attempts don't re-populate
  resetWeaknessDiagnostic();
  assert.ok(storage.getItem(WEAKNESS_DIAGNOSTIC_STORAGE_KEY));
  const afterReset = loadWeaknessDiagnostic();
  assert.equal(afterReset.totalTestsAnalyzed, 0);
  assert.equal(getWeaknessDiagnosticRows(afterReset).length, 0);

  const staleAttemptAttempt = recordReadingDiagnostic(readingTest, rAttempt);
  assert.equal(staleAttemptAttempt.didRecord, false);
  assert.equal(loadWeaknessDiagnostic().totalTestsAnalyzed, 0);
});

test('classifyQuestionGroupCategory respects QuestionGroup.type', () => {
  const reading = makeSampleReadingTest();
  assert.equal(
    classifyQuestionGroupCategory(reading.passages[0].questionGroups[0]),
    'true_false_not_given'
  );
  assert.equal(
    classifyQuestionGroupCategory(reading.passages[0].questionGroups[1]),
    'matching_headings'
  );
});
