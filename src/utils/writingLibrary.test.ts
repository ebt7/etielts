import test from 'node:test';
import assert from 'node:assert/strict';
import type { WritingAttempt, WritingTest } from '../types/ielts';
import {
  buildWritingAttemptSummary,
  getWritingStatusLabel,
  getWritingTaskImageUrl,
  getWritingTaskMinWords,
  getWritingTaskModelAnswer,
  getWritingTaskVisualTypeLabel,
  sortWritingTestsSerially,
} from './writingLibrary';

function makeWritingTest(overrides: Partial<WritingTest> = {}): WritingTest {
  return {
    id: overrides.id ?? 'w-1',
    module: 'writing',
    variant: 'academic',
    title: overrides.title ?? 'Writing Mock Test 1',
    testNumber: overrides.testNumber,
    status: 'published',
    durationMinutes: 60,
    totalQuestions: 2,
    tasks: overrides.tasks ?? [
      {
        id: 't1',
        taskNumber: 1,
        recommendedMinutes: 20,
        minimumWords: 150,
        prompt: 'Describe the chart.',
        visualStimulusUrl: '/assets/sample.svg',
        sampleResponse: 'Legacy sample answer.',
      },
      {
        id: 't2',
        taskNumber: 2,
        recommendedMinutes: 40,
        minimumWords: 250,
        prompt: 'Write an essay.',
        modelAnswer: 'Exact model answer from PDF.',
        minWords: 250,
      },
    ],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

test('sortWritingTestsSerially orders numbered tests 1..16 ahead of unnumbered tests', () => {
  const unordered = [
    makeWritingTest({ id: 'sample', title: 'Sample Test' }),
    makeWritingTest({ id: 't10', testNumber: 10, title: 'Writing Mock Test 10' }),
    makeWritingTest({ id: 't2', testNumber: 2, title: 'Writing Mock Test 2' }),
    makeWritingTest({ id: 't1', testNumber: 1, title: 'Writing Mock Test 1' }),
  ];
  const sorted = sortWritingTestsSerially(unordered);
  assert.deepEqual(
    sorted.map((t) => t.id),
    ['t1', 't2', 't10', 'sample']
  );
});

test('task field helpers support both legacy and upgraded 16-test aliases', () => {
  const t = makeWritingTest();
  assert.equal(getWritingTaskMinWords(t.tasks[0]), 150);
  assert.equal(getWritingTaskMinWords(t.tasks[1]), 250);
  assert.equal(getWritingTaskModelAnswer(t.tasks[0]), 'Legacy sample answer.');
  assert.equal(getWritingTaskModelAnswer(t.tasks[1]), 'Exact model answer from PDF.');
  assert.equal(getWritingTaskImageUrl(t.tasks[0]), '/assets/sample.svg');
  assert.equal(getWritingTaskVisualTypeLabel(t.tasks[0]), 'Visual Chart');

  const structuredTask = {
    ...t.tasks[0],
    visualType: 'process' as const,
    imageUrl: '/assets/process.png',
  };
  assert.equal(getWritingTaskVisualTypeLabel(structuredTask), 'Process Diagram');
  assert.equal(getWritingTaskImageUrl(structuredTask), '/assets/process.png');
});

test('buildWritingAttemptSummary derives completion status and band score accurately', () => {
  const t = makeWritingTest({ id: 'w-test-1' });
  assert.deepEqual(buildWritingAttemptSummary(t, undefined), {
    testId: 'w-test-1',
    status: 'not_started',
    task1Words: 0,
    task2Words: 0,
  });
  assert.equal(getWritingStatusLabel('not_started'), 'Not Started');

  const draftAttempt: WritingAttempt = {
    id: 'a1',
    testId: 'w-test-1',
    candidateName: 'Candidate',
    candidateId: 'IELTS-1',
    status: 'in_progress',
    remainingSeconds: 3200,
    activeTaskNumber: 1,
    responses: { 1: 'The chart shows clear growth.', 2: '' },
    gradingModel: 'gemini-3.8-flash',
    startedAt: '2026-01-01T00:00:00.000Z',
  };
  const draftSummary = buildWritingAttemptSummary(t, draftAttempt);
  assert.equal(draftSummary.status, 'in_progress');
  assert.equal(draftSummary.task1Words, 5);
  assert.equal(draftSummary.task2Words, 0);

  const submittedAttempt: WritingAttempt = {
    ...draftAttempt,
    status: 'submitted',
    submittedAt: '2026-01-01T01:00:00.000Z',
    gradingReport: {
      modelUsed: 'gemini-3.8-flash',
      gradedAt: '2026-01-01T01:00:10.000Z',
      overallBand: 7.5,
      overallFeedback: 'Strong overall control.',
      task1: {
        taskNumber: 1,
        wordCount: 165,
        criteria: {
          taskAchievementOrResponse: 7,
          coherenceAndCohesion: 7.5,
          lexicalResource: 7,
          grammaticalRangeAndAccuracy: 7,
        },
        taskBand: 7,
        strengths: [],
        areasToImprove: [],
        inlineCorrections: [],
        paragraphImprovements: [],
        examinerSummary: '',
      },
      task2: {
        taskNumber: 2,
        wordCount: 280,
        criteria: {
          taskAchievementOrResponse: 8,
          coherenceAndCohesion: 7.5,
          lexicalResource: 7.5,
          grammaticalRangeAndAccuracy: 7.5,
        },
        taskBand: 7.5,
        strengths: [],
        areasToImprove: [],
        inlineCorrections: [],
        paragraphImprovements: [],
        examinerSummary: '',
      },
    },
  };
  const completedSummary = buildWritingAttemptSummary(t, submittedAttempt);
  assert.equal(completedSummary.status, 'completed');
  assert.equal(completedSummary.lastBandScore, 7.5);
  assert.equal(completedSummary.task1Band, 7);
  assert.equal(completedSummary.task2Band, 7.5);
  assert.equal(getWritingStatusLabel(completedSummary.status), 'Completed');
});
