import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_MOCK_TESTS,
  MOCK_TEST_1,
  MOCK_TEST_2,
  MOCK_TEST_3,
  MOCK_TEST_4,
  MOCK_TEST_5,
  MOCK_TEST_6,
  MOCK_TEST_7,
  MOCK_TEST_8,
} from './initialTests';
import { calculateReadingScore, getAllQuestionNumbers } from '../utils/readingEngine';
import { countTestQuestions, validateTestPack } from '../utils/testNormalizer';
import type { ReadingTest } from '../types/ielts';

test('INITIAL_MOCK_TESTS exports Tests 1 through 8 in chronological order', () => {
  assert.equal(INITIAL_MOCK_TESTS.length, 8);
  assert.deepEqual(
    INITIAL_MOCK_TESTS.map((t) => t.id),
    [
      MOCK_TEST_1.id,
      MOCK_TEST_2.id,
      MOCK_TEST_3.id,
      MOCK_TEST_4.id,
      MOCK_TEST_5.id,
      MOCK_TEST_6.id,
      MOCK_TEST_7.id,
      MOCK_TEST_8.id,
    ]
  );

  for (const pack of INITIAL_MOCK_TESTS) {
    assert.equal(pack.module, 'reading');
    assert.equal(pack.status, 'published');
    assert.deepEqual(validateTestPack(pack), []);
  }
});

test('Tests 1–8 contain all 22 passages from both PDFs with sequential questions and valid templates', () => {
  const expected: Array<{
    test: ReadingTest;
    titles: string[];
    total: number;
    keyedCount?: number;
  }> = [
    {
      test: MOCK_TEST_1,
      titles: [
        'The Early History of Olive Oil',
        'Ahead of its time',
        'The History of Pencil',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_2,
      titles: [
        "Australia's Airborne Dentists",
        'How Do Plants Talk to Each Other?',
        '200 Years of Australian Landscapes at the Royal Academy in London',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_3,
      titles: [
        'Mark Strizic: A Career of an Australian Photographer',
        "Australia's Cane Toad Problem",
        'The Mystery of the Voynich Manuscript',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_4,
      titles: [
        'Buying Time',
        'Life on Mars',
        'Hurricanes Can Be Moderated or Diverted',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_5,
      titles: [
        'Tomatoes',
        'Sunlight Soap and the Birth of Modern Branding',
        'Rights for Apes',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_6,
      titles: [
        'Mystery of Drawing',
        'Walking and Shoes in 18th-Century London',
      ],
      total: 26,
    },
    {
      test: MOCK_TEST_7,
      titles: [
        'The Hidden Architecture of Honeybee Societies',
        'THE GLOBAL RISE OF MEGACITIES: PEAKS, PLATEAUS, AND THE SECOND CITY BOOM',
        'THE FUTURE OF RENEWABLE ENERGY STORAGE: BEYOND THE LITHIUM-ION BATTERY',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_8,
      titles: [
        'Dirty River But Clean Water: The Ecological Function of Wetlands',
        'The Hidden Engine of Productivity: Understanding Workplace Flow',
      ],
      total: 26,
      keyedCount: 18,
    },
  ];

  let totalPassages = 0;
  let totalQuestions = 0;

  for (const item of expected) {
    totalPassages += item.test.passages.length;
    totalQuestions += item.total;

    assert.deepEqual(
      item.test.passages.map((p) => p.title),
      item.titles
    );
    assert.equal(item.test.totalQuestions, item.total);
    assert.equal(countTestQuestions(item.test), item.total);

    const nums = getAllQuestionNumbers(item.test);
    assert.equal(nums.length, item.total);
    assert.deepEqual(
      nums,
      Array.from({ length: item.total }, (_, idx) => idx + 1)
    );

    const answerSheet: Record<number, string> = {};
    for (const passage of item.test.passages) {
      assert.ok(passage.paragraphs.length >= 4);
      for (const group of passage.questionGroups) {
        if (group.structuredTemplate) {
          const joined = group.structuredTemplate.blocks
            .flatMap((b) => b.lines)
            .join('\n');
          for (const q of group.questions) {
            assert.ok(
              joined.includes(`{{q:${q.number}}}`),
              `Missing {{q:${q.number}}} placeholder in ${group.id}`
            );
          }
        }
        for (const q of group.questions) {
          if (q.acceptedAnswers.length > 0) {
            answerSheet[q.number] = q.acceptedAnswers[0];
          }
        }
      }
    }

    const expectedMax = item.keyedCount ?? item.total;
    const summary = calculateReadingScore(item.test, answerSheet);
    assert.equal(summary.rawScore, expectedMax);
    assert.equal(summary.maxScore, expectedMax);
    assert.equal(summary.estimatedBand, 9.0);
  }

  assert.equal(totalPassages, 22);
  assert.equal(totalQuestions, 291);
});
