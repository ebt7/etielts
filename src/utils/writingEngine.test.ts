import test from 'node:test';
import assert from 'node:assert/strict';
import {
  annotateTextWithCorrections,
  calculateTaskBand,
  calculateWeightedOverallWritingBand,
  countWords,
  normalizeWritingGradingReport,
  roundToIeltsBand,
} from './writingEngine';

test('countWords accurately counts IELTS words and ignores empty/punctuation-only tokens', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('   \n\t  '), 0);
  assert.equal(countWords('--- ... !'), 0);
  assert.equal(countWords('The chart illustrates electricity generation in 2024.'), 7);
  assert.equal(
    countWords('First paragraph.\n\nSecond paragraph — with hyphenated-word and 42%.'),
    8
  );
});

test('roundToIeltsBand clamps to [0, 9] and rounds to nearest 0.5', () => {
  assert.equal(roundToIeltsBand(-1), 0);
  assert.equal(roundToIeltsBand(9.8), 9);
  assert.equal(roundToIeltsBand(6.24), 6.0);
  assert.equal(roundToIeltsBand(6.25), 6.5);
  assert.equal(roundToIeltsBand(6.74), 6.5);
  assert.equal(roundToIeltsBand(6.75), 7.0);
  assert.equal(roundToIeltsBand(7.1), 7.0);
});

test('calculateTaskBand averages the 4 IELTS Writing criteria and rounds to nearest 0.5', () => {
  assert.equal(
    calculateTaskBand({
      taskAchievementOrResponse: 7.0,
      coherenceAndCohesion: 6.5,
      lexicalResource: 6.5,
      grammaticalRangeAndAccuracy: 6.0,
    }),
    6.5
  );

  // (7 + 7 + 7 + 6) / 4 = 6.75 -> rounds to 7.0
  assert.equal(
    calculateTaskBand({
      taskAchievementOrResponse: 7.0,
      coherenceAndCohesion: 7.0,
      lexicalResource: 7.0,
      grammaticalRangeAndAccuracy: 6.0,
    }),
    7.0
  );
});

test('calculateWeightedOverallWritingBand weights Task 2 twice as much as Task 1', () => {
  // (6.0 + 2 * 7.5) / 3 = 21 / 3 = 7.0
  assert.equal(calculateWeightedOverallWritingBand(6.0, 7.5), 7.0);

  // (7.5 + 2 * 6.0) / 3 = 19.5 / 3 = 6.5
  assert.equal(calculateWeightedOverallWritingBand(7.5, 6.0), 6.5);

  // (6.5 + 2 * 7.0) / 3 = 20.5 / 3 = 6.833 -> 7.0
  assert.equal(calculateWeightedOverallWritingBand(6.5, 7.0), 7.0);

  // (5.5 + 2 * 6.5) / 3 = 18.5 / 3 = 6.166 -> 6.0
  assert.equal(calculateWeightedOverallWritingBand(5.5, 6.5), 6.0);
});

test('normalizeWritingGradingReport recomputes bands deterministically and zeroes empty tasks', () => {
  const report = normalizeWritingGradingReport(
    {
      overallFeedback: 'Strong academic progression overall.',
      task1: {
        criteria: {
          taskAchievementOrResponse: 6.5,
          coherenceAndCohesion: 6.0,
          lexicalResource: 6.0,
          grammaticalRangeAndAccuracy: 5.5,
        },
        strengths: ['Clear overview sentence'],
        areasToImprove: ['Cite exact figures'],
        inlineCorrections: [
          {
            original: 'increased rapid',
            suggestion: 'increased rapidly',
            category: 'grammar',
            explanation: 'Use an adverb to modify the verb increased.',
          },
        ],
        paragraphImprovements: [
          {
            paragraphIndex: 2,
            originalParagraph: 'Germany increased rapid in solar.',
            weaknessSummary: 'Informal phrasing and missing comparative figures.',
            band8Rewrite:
              'Between 2000 and 2024, Germany recorded a substantial rise in solar generation.',
          },
        ],
        examinerSummary: 'Solid Band 6.0 Task 1 response.',
      },
      task2: {
        criteria: {
          taskAchievementOrResponse: 7.5,
          coherenceAndCohesion: 7.5,
          lexicalResource: 7.0,
          grammaticalRangeAndAccuracy: 7.0,
        },
        strengths: ['Well-developed counter-argument'],
        areasToImprove: ['Tighten conclusion'],
        inlineCorrections: [],
        paragraphImprovements: [],
        examinerSummary: 'Strong Band 7.5 Task 2 essay.',
      },
    },
    'gemini-3.8-flash',
    { task1: 168, task2: 282 }
  );

  // Task 1 avg: (6.5+6+6+5.5)/4 = 6.0
  assert.equal(report.task1.taskBand, 6.0);
  // Task 2 avg: (7.5+7.5+7.0+7.0)/4 = 7.25 -> 7.5
  assert.equal(report.task2.taskBand, 7.5);
  // Weighted: (6.0 + 2 * 7.5)/3 = 7.0
  assert.equal(report.overallBand, 7.0);
  assert.equal(report.task1.wordCount, 168);
  assert.equal(report.task2.wordCount, 282);

  const emptyTask1Report = normalizeWritingGradingReport(
    {
      task1: {
        criteria: {
          taskAchievementOrResponse: 5,
          coherenceAndCohesion: 5,
          lexicalResource: 5,
          grammaticalRangeAndAccuracy: 5,
        },
      },
      task2: {
        criteria: {
          taskAchievementOrResponse: 7.5,
          coherenceAndCohesion: 7.5,
          lexicalResource: 7.5,
          grammaticalRangeAndAccuracy: 7.5,
        },
      },
    },
    'gemini-4-hydrogen',
    { task1: 0, task2: 260 }
  );
  assert.equal(emptyTask1Report.task1.taskBand, 0);
  // (0 + 2 * 7.5) / 3 = 5.0
  assert.equal(emptyTask1Report.overallBand, 5.0);
});

test('annotateTextWithCorrections highlights exact phrases without overlapping', () => {
  const segments = annotateTextWithCorrections(
    'Renewable energy increased rapid in Germany, while coal dropped significant.',
    [
      {
        original: 'increased rapid',
        suggestion: 'increased rapidly',
        category: 'grammar',
        explanation: 'Adverb required.',
      },
      {
        original: 'dropped significant',
        suggestion: 'dropped significantly',
        category: 'grammar',
        explanation: 'Adverb required.',
      },
    ]
  );

  const annotated = segments.filter((s) => s.correctionIndex !== undefined);
  assert.equal(annotated.length, 2);
  assert.equal(annotated[0].text, 'increased rapid');
  assert.equal(annotated[1].text, 'dropped significant');
  assert.equal(
    segments.map((s) => s.text).join(''),
    'Renewable energy increased rapid in Germany, while coal dropped significant.'
  );
});
