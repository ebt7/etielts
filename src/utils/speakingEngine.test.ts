import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSpeakingAttemptSummary,
  calculateOverallSpeakingBand,
  countSpeakingAttemptResponses,
  formatMinuteSeconds,
  getPartQuestionsWithTopic,
  getSpeakingSampleSourceLabel,
  normalizeSpeakingGradingReport,
  sortSpeakingTestsSerially,
} from './speakingEngine';
import type { SpeakingAttempt, SpeakingTest } from '../types/ielts';

const MOCK_SPEAKING: SpeakingTest = {
  id: 'sp-test-unit',
  module: 'speaking',
  variant: 'academic',
  testNumber: 2,
  title: 'Speaking Test 2',
  status: 'published',
  durationMinutes: 14,
  totalQuestions: 5,
  part1: {
    topic: 'Before starting / Productivity',
    topicGroups: [
      {
        topic: 'Before starting',
        questions: [
          {
            id: 'q1',
            text: 'What is your name?',
            sampleAnswer: 'My name is Test.',
            sampleAnswerSource: 'pdf_v3',
          },
        ],
      },
      {
        topic: 'Productivity',
        questions: [
          {
            id: 'q2',
            text: 'What time of day do you feel most productive?',
            sampleAnswer: 'Usually in the morning.',
            sampleAnswerSource: 'ai_band9',
          },
        ],
      },
    ],
    questions: [
      { id: 'q1', topic: 'Before starting', text: 'What is your name?' },
      { id: 'q2', topic: 'Productivity', text: 'What time of day do you feel most productive?' },
    ],
  },
  part2: {
    cueCardTitle: 'Describe a speech.',
    prompts: ['who delivered the speech'],
    closingInstruction: 'You have 1 minute to prepare and 1–2 minutes to speak.',
    prepSeconds: 60,
    speakSeconds: 120,
    sampleResponse: 'Sample part 2 answer.',
    sampleAnswerSource: 'ai_band9',
  },
  part3: {
    topic: 'News & Framing',
    questions: [
      {
        id: 'p3-q1',
        text: 'What role do editors play?',
        sampleAnswer: 'Editors shape priorities.',
        sampleAnswerSource: 'ai_band9',
      },
    ],
  },
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

test('speakingEngine formats timers and labels sample sources accurately', () => {
  assert.equal(formatMinuteSeconds(60), '01:00');
  assert.equal(formatMinuteSeconds(125), '02:05');
  assert.equal(
    getSpeakingSampleSourceLabel('pdf_v3'),
    'From IELTS Speaking V3 (1) (1).pdf'
  );
  assert.equal(
    getSpeakingSampleSourceLabel('ai_band9'),
    'AI-Generated Band 9 Model Answer'
  );
});

test('calculateOverallSpeakingBand averages all 4 descriptors and rounds to nearest 0.5', () => {
  assert.equal(
    calculateOverallSpeakingBand({
      fluencyAndCoherence: 7.5,
      lexicalResource: 7.0,
      grammaticalRangeAndAccuracy: 7.5,
      pronunciation: 7.0,
    }),
    7.5
  );
  assert.equal(
    calculateOverallSpeakingBand({
      fluencyAndCoherence: 8.0,
      lexicalResource: 7.5,
      grammaticalRangeAndAccuracy: 7.5,
      pronunciation: 7.0,
    }),
    7.5
  );
  assert.equal(
    calculateOverallSpeakingBand({
      fluencyAndCoherence: 6.5,
      lexicalResource: 6.0,
      grammaticalRangeAndAccuracy: 6.5,
      pronunciation: 6.0,
    }),
    6.5
  );
});

test('getPartQuestionsWithTopic preserves topic labels and tracks attempt progress', () => {
  const part1 = getPartQuestionsWithTopic(MOCK_SPEAKING, 1);
  assert.equal(part1.length, 2);
  assert.equal(part1[0].topic, 'Before starting');
  assert.equal(part1[1].topic, 'Productivity');

  const draftAttempt: SpeakingAttempt = {
    id: 'att-1',
    testId: MOCK_SPEAKING.id,
    candidateName: 'Candidate',
    candidateId: 'ID-1',
    status: 'in_progress',
    activePartNumber: 1,
    activeQuestionIndexByPart: { 1: 0, 3: 0 },
    part1Responses: { q1: 'My name is Candidate.' },
    part2Notes: '',
    part2Response: '',
    part3Responses: {},
    gradingModel: 'gemini-3.8-flash',
    startedAt: '2026-01-01T00:00:00.000Z',
  };

  const counted = countSpeakingAttemptResponses(MOCK_SPEAKING, draftAttempt);
  assert.deepEqual(counted, { answered: 1, total: 4 });

  const summary = buildSpeakingAttemptSummary(MOCK_SPEAKING, draftAttempt);
  assert.equal(summary.status, 'in_progress');
  assert.equal(summary.answeredCount, 1);
  assert.equal(summary.totalQuestions, 4);
});

test('sortSpeakingTestsSerially orders tests by testNumber and normalizes Gemini grading reports', () => {
  const test1: SpeakingTest = { ...MOCK_SPEAKING, id: 'sp-1', testNumber: 1, title: 'Speaking Test 1' };
  const sorted = sortSpeakingTestsSerially([MOCK_SPEAKING, test1]);
  assert.deepEqual(sorted.map((t) => t.testNumber), [1, 2]);

  const report = normalizeSpeakingGradingReport(
    {
      criteria: {
        fluencyAndCoherence: 7.4,
        lexicalResource: 7.6,
        grammaticalRangeAndAccuracy: 7.1,
        pronunciation: 7.0,
      },
      pronunciationNotes: 'Clear word stress and steady sentence phrasing.',
      overallFeedback: 'Strong coherence across all parts.',
      partFeedback: [
        {
          partNumber: 1,
          band: 7.5,
          strengths: ['Natural tone'],
          improvements: ['Extend answers slightly'],
          examinerComment: 'Good opening answers.',
        },
      ],
      corrections: [
        {
          partNumber: 1,
          original: 'I am agree',
          suggestion: 'I agree',
          category: 'grammar',
          explanation: 'Do not use "be" before the main verb "agree".',
        },
      ],
    },
    'gemini-3.8-flash',
    true
  );

  assert.equal(report.criteria.fluencyAndCoherence, 7.5);
  assert.equal(report.criteria.lexicalResource, 7.5);
  assert.equal(report.criteria.grammaticalRangeAndAccuracy, 7.0);
  assert.equal(report.criteria.pronunciation, 7.0);
  assert.equal(report.overallBand, 7.5);
  assert.equal(report.partFeedback.length, 3);
  assert.equal(report.corrections.length, 1);

  const blankReport = normalizeSpeakingGradingReport({}, 'gemini-3.8-flash', false);
  assert.equal(blankReport.overallBand, 0);
});
