import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_MOCK_TESTS,
  LISTENING_MOCK_TEST_1,
  LISTENING_MOCK_TEST_2,
  LISTENING_PRACTICE_TEST_1,
  LISTENING_PRACTICE_TEST_2,
  LISTENING_PRACTICE_TEST_3,
  MOCK_TEST_1,
  MOCK_TEST_2,
  MOCK_TEST_3,
  MOCK_TEST_4,
  MOCK_TEST_5,
  MOCK_TEST_6,
  MOCK_TEST_7,
  MOCK_TEST_8,
  MOCK_TEST_9,
  MOCK_TEST_10,
  MOCK_TEST_11,
  MOCK_TEST_12,
  MOCK_TEST_13,
  MOCK_TEST_14,
  MOCK_TEST_15,
  MOCK_TEST_16,
  MOCK_TEST_17,
  MOCK_TEST_18,
  MOCK_TEST_19,
  MOCK_TEST_20,
  MOCK_TEST_21,
  MOCK_TEST_22,
  MOCK_TEST_23,
  MOCK_TEST_24,
  MOCK_TEST_25,
  MOCK_TEST_26,
  MOCK_TEST_27,
  MOCK_TEST_28,
  MOCK_TEST_29,
  MOCK_TEST_30,
  MOCK_TEST_31,
  MOCK_TEST_32,
  MOCK_TEST_33,
  MOCK_TEST_34,
  MOCK_TEST_35,
  MOCK_TEST_36,
  MOCK_TEST_37,
  MOCK_TEST_38,
  MOCK_TEST_39,
  BONUS_PASSAGE_1,
  BONUS_PASSAGE_2,
  MOCK_TEST_40,
  MOCK_TEST_41,
  SAMPLE_WRITING_TEST_1,
  WRITING_MOCK_TEST_1,
  WRITING_MOCK_TEST_2,
  WRITING_MOCK_TEST_3,
  WRITING_MOCK_TEST_4,
  WRITING_MOCK_TEST_5,
  WRITING_MOCK_TEST_6,
  WRITING_MOCK_TEST_7,
  WRITING_MOCK_TEST_8,
  WRITING_MOCK_TEST_9,
  WRITING_MOCK_TEST_10,
  WRITING_MOCK_TEST_11,
  WRITING_MOCK_TEST_12,
  WRITING_MOCK_TEST_13,
  WRITING_MOCK_TEST_14,
  WRITING_MOCK_TEST_15,
  WRITING_MOCK_TEST_16,
  WRITING_TESTS,
} from './initialTests';
import { createInitialAttempt } from '../utils/storage';
import { calculateReadingScore, getAllQuestionNumbers } from '../utils/readingEngine';
import {
  buildMatchingHeadingsLayout,
  isMatrixGridGroup,
} from '../utils/readingInteractions';
import { countTestQuestions, validateTestPack } from '../utils/testNormalizer';
import type { ReadingTest } from '../types/ielts';

test('INITIAL_MOCK_TESTS exports Reading Tests 1-41, 2 Bonus Passage packs, Listening Mock Tests 1-2, Listening Practice Tests 1-3, Sample Writing Test, and Writing Mock Tests 1-16', () => {
  assert.equal(INITIAL_MOCK_TESTS.length, 65);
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
      MOCK_TEST_9.id,
      MOCK_TEST_10.id,
      MOCK_TEST_11.id,
      MOCK_TEST_12.id,
      MOCK_TEST_13.id,
      MOCK_TEST_14.id,
      MOCK_TEST_15.id,
      MOCK_TEST_16.id,
      MOCK_TEST_17.id,
      MOCK_TEST_18.id,
      MOCK_TEST_19.id,
      MOCK_TEST_20.id,
      MOCK_TEST_21.id,
      MOCK_TEST_22.id,
      MOCK_TEST_23.id,
      MOCK_TEST_24.id,
      MOCK_TEST_25.id,
      MOCK_TEST_26.id,
      MOCK_TEST_27.id,
      MOCK_TEST_28.id,
      MOCK_TEST_29.id,
      MOCK_TEST_30.id,
      MOCK_TEST_31.id,
      MOCK_TEST_32.id,
      MOCK_TEST_33.id,
      MOCK_TEST_34.id,
      MOCK_TEST_35.id,
      MOCK_TEST_36.id,
      MOCK_TEST_37.id,
      MOCK_TEST_38.id,
      MOCK_TEST_39.id,
      MOCK_TEST_40.id,
      MOCK_TEST_41.id,
      BONUS_PASSAGE_1.id,
      BONUS_PASSAGE_2.id,
      LISTENING_MOCK_TEST_1.id,
      LISTENING_MOCK_TEST_2.id,
      LISTENING_PRACTICE_TEST_1.id,
      LISTENING_PRACTICE_TEST_2.id,
      LISTENING_PRACTICE_TEST_3.id,
      SAMPLE_WRITING_TEST_1.id,
      WRITING_MOCK_TEST_1.id,
      WRITING_MOCK_TEST_2.id,
      WRITING_MOCK_TEST_3.id,
      WRITING_MOCK_TEST_4.id,
      WRITING_MOCK_TEST_5.id,
      WRITING_MOCK_TEST_6.id,
      WRITING_MOCK_TEST_7.id,
      WRITING_MOCK_TEST_8.id,
      WRITING_MOCK_TEST_9.id,
      WRITING_MOCK_TEST_10.id,
      WRITING_MOCK_TEST_11.id,
      WRITING_MOCK_TEST_12.id,
      WRITING_MOCK_TEST_13.id,
      WRITING_MOCK_TEST_14.id,
      WRITING_MOCK_TEST_15.id,
      WRITING_MOCK_TEST_16.id,
    ]
  );

  for (const pack of INITIAL_MOCK_TESTS) {
    assert.equal(pack.status, 'published');
    assert.deepEqual(validateTestPack(pack), []);
    if (pack.module === 'reading') {
      const expectedMinutes = pack.id.startsWith('ielts-reading-bonus-') ? 20 : 60;
      assert.equal(pack.durationMinutes, expectedMinutes);
      assert.equal(createInitialAttempt(pack).remainingSeconds, expectedMinutes * 60);
    }
  }

  assert.equal(SAMPLE_WRITING_TEST_1.module, 'writing');
  assert.equal(SAMPLE_WRITING_TEST_1.tasks.length, 2);
  assert.equal(SAMPLE_WRITING_TEST_1.tasks[0].minimumWords, 150);
  assert.equal(SAMPLE_WRITING_TEST_1.tasks[1].minimumWords, 250);
  assert.ok(SAMPLE_WRITING_TEST_1.tasks[0].visualStimulusUrl);

  assert.equal(WRITING_TESTS.length, 17);
  const numbered = [
    { test: WRITING_MOCK_TEST_1, num: 1, visualType: 'bar_chart' },
    { test: WRITING_MOCK_TEST_2, num: 2, visualType: 'table' },
    { test: WRITING_MOCK_TEST_3, num: 3, visualType: 'bar_chart' },
    { test: WRITING_MOCK_TEST_4, num: 4, visualType: 'pie_chart' },
    { test: WRITING_MOCK_TEST_5, num: 5, visualType: 'bar_chart' },
    { test: WRITING_MOCK_TEST_6, num: 6, visualType: 'line_graph' },
    { test: WRITING_MOCK_TEST_7, num: 7, visualType: 'bar_chart' },
    { test: WRITING_MOCK_TEST_8, num: 8, visualType: 'line_graph' },
    { test: WRITING_MOCK_TEST_9, num: 9, visualType: 'process' },
    { test: WRITING_MOCK_TEST_10, num: 10, visualType: 'table' },
    { test: WRITING_MOCK_TEST_11, num: 11, visualType: 'process' },
    { test: WRITING_MOCK_TEST_12, num: 12, visualType: 'process' },
    { test: WRITING_MOCK_TEST_13, num: 13, visualType: 'bar_chart' },
    { test: WRITING_MOCK_TEST_14, num: 14, visualType: 'mixed' },
    { test: WRITING_MOCK_TEST_15, num: 15, visualType: 'process' },
    { test: WRITING_MOCK_TEST_16, num: 16, visualType: 'line_graph' },
  ];
  assert.equal(numbered.length, 16);
  assert.equal(
    numbered.reduce((sum, item) => sum + item.test.tasks.length, 0),
    32
  );
  for (const { test: wt, num, visualType } of numbered) {
    assert.equal(wt.module, 'writing');
    assert.equal(wt.testNumber, num);
    assert.equal(wt.tasks.length, 2);
    assert.equal(wt.tasks[0].minWords, 150);
    assert.equal(wt.tasks[0].minimumWords, 150);
    assert.equal(wt.tasks[1].minWords, 250);
    assert.equal(wt.tasks[1].minimumWords, 250);
    assert.equal(wt.tasks[0].visualType, visualType);
    assert.ok(wt.tasks[0].visualData);
    assert.ok(wt.tasks[0].modelAnswer && wt.tasks[0].modelAnswer.length > 400);
    assert.equal(wt.tasks[0].modelAnswer, wt.tasks[0].sampleResponse);
    assert.ok(wt.tasks[1].modelAnswer && wt.tasks[1].modelAnswer.length > 600);
    assert.equal(wt.tasks[1].modelAnswer, wt.tasks[1].sampleResponse);
  }
  // Verify Test 1 missing bars stay null (zero hallucination)
  const t1Data = WRITING_MOCK_TEST_1.tasks[0].visualData;
  assert.equal(t1Data?.kind, 'bar_chart');
  if (t1Data?.kind === 'bar_chart') {
    assert.equal(t1Data.series[1].values[0], null);
    assert.equal(t1Data.series[2].values[1], null);
    assert.equal(t1Data.series[2].values[3], null);
  }
  // Verify Test 4 pie chart slices sum to 100%
  const t4Data = WRITING_MOCK_TEST_4.tasks[0].visualData;
  assert.equal(t4Data?.kind, 'pie_chart');
  if (t4Data?.kind === 'pie_chart') {
    const sum = t4Data.charts[0].slices.reduce((acc, s) => acc + s.value, 0);
    assert.equal(sum, 100);
  }
  // Verify Test 6 Medicine ends at 2000 (nulls for 2005-2014)
  const t6Data = WRITING_MOCK_TEST_6.tasks[0].visualData;
  assert.equal(t6Data?.kind, 'line_graph');
  if (t6Data?.kind === 'line_graph') {
    const medicine = t6Data.series.find((s) => s.name === 'Medicine');
    assert.ok(medicine);
    assert.deepEqual(medicine.values, [24, 30, 34, null, null, null]);
  }
  // Verify Test 7 renders two paired year panels (1996 & 2006)
  const t7Data = WRITING_MOCK_TEST_7.tasks[0].visualData;
  assert.equal(t7Data?.kind, 'bar_chart');
  if (t7Data?.kind === 'bar_chart') {
    assert.equal(t7Data.panels?.length, 2);
  }
  // Verify Test 9, 11, 12, 15 process diagrams include authentic cropped image URLs
  for (const processTest of [
    WRITING_MOCK_TEST_9,
    WRITING_MOCK_TEST_11,
    WRITING_MOCK_TEST_12,
    WRITING_MOCK_TEST_15,
  ]) {
    assert.ok(processTest.tasks[0].imageUrl?.startsWith('/assets/writing/'));
  }
  // Verify Test 10 Commonwealth Games medal table totals equal Gold + Silver + Bronze
  const t10Data = WRITING_MOCK_TEST_10.tasks[0].visualData;
  assert.equal(t10Data?.kind, 'table');
  if (t10Data?.kind === 'table') {
    assert.equal(t10Data.tables.length, 2);
    for (const tbl of t10Data.tables) {
      for (const row of tbl.rows) {
        const [, gold, silver, bronze, total] = row.map(Number);
        assert.equal(gold + silver + bronze, total);
      }
    }
  }
  // Verify Test 13 has 6 country-year series across 4 device categories
  const t13Data = WRITING_MOCK_TEST_13.tasks[0].visualData;
  assert.equal(t13Data?.kind, 'bar_chart');
  if (t13Data?.kind === 'bar_chart') {
    assert.equal(t13Data.categories.length, 4);
    assert.equal(t13Data.series.length, 6);
  }
  // Verify Test 14 mixed charts contain 4 pie charts (each summing to 100%) + 5-age bar chart
  const t14Data = WRITING_MOCK_TEST_14.tasks[0].visualData;
  assert.equal(t14Data?.kind, 'mixed');
  if (t14Data?.kind === 'mixed') {
    assert.equal(t14Data.items.length, 2);
    const pies = t14Data.items[0];
    assert.equal(pies.kind, 'pie_chart');
    if (pies.kind === 'pie_chart') {
      assert.equal(pies.charts.length, 4);
      for (const c of pies.charts) {
        assert.equal(
          c.slices.reduce((sum, s) => sum + s.value, 0),
          100
        );
      }
    }
    const bar = t14Data.items[1];
    assert.equal(bar.kind, 'bar_chart');
    if (bar.kind === 'bar_chart') {
      assert.equal(bar.categories.length, 5);
    }
  }
  // Verify Test 16 line graph has 3 sectors across 1970-2020
  const t16Data = WRITING_MOCK_TEST_16.tasks[0].visualData;
  assert.equal(t16Data?.kind, 'line_graph');
  if (t16Data?.kind === 'line_graph') {
    assert.deepEqual(t16Data.xLabels, ['1970', '1980', '1990', '2000', '2010', '2020']);
    assert.equal(t16Data.series.length, 3);
  }
});

test('Tests 1–41 and 2 Bonus Passages contain all 125 passages with sequential questions and valid templates', () => {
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
        'The Architecture of Scientific Paradigms',
      ],
      total: 40,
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
        'The Malleable Archive: Reconsolidation and the Neuroscience of Memory',
      ],
      total: 40,
      keyedCount: 32,
    },
    {
      test: MOCK_TEST_9,
      titles: [
        'A Brief History of Ballet',
        'Sleeping on the Job',
        'Synaesthesia',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_10,
      titles: [
        'A Brief History of Humans and Food',
        'Soap',
        'Agatha Christie',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_11,
      titles: [
        'Shadow Puppet Theatre in Southeast Asia',
        'Solving the problem of waste disposal',
        '200 YEARS OF AUSTRALIAN LANDSCAPE AT THE ROYAL ACADEMY IN LONDON',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_12,
      titles: [
        'Ahead of its time',
        'A Brief History of Tea',
        'Age-proofing our brains',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_13,
      titles: [
        "Australia's Airborne Dentists",
        'Bird Migration',
        'Ancient Rome',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_14,
      titles: [
        'The History of the Bar Code',
        "Australia's camouflaged creatures",
        'The Rise of Big Data',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_15,
      titles: [
        'Australian parrots and their adaptation to habitat change',
        'Ancient Storytelling',
        'Biomimetics',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_16,
      titles: [
        "Australia's cane toad problem",
        'The fascinating world of attine ants',
        'Voyage of Going: beyond the blue line',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_17,
      titles: [
        'Carnivorous Plants',
        "Children's Comprehension",
        'Book Review: Architecture in the United States by Dell Upton',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_18,
      titles: [
        'Effect and Cause',
        'Early Approaches to Organisational Design',
        'Charles Darwin in the office',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_19,
      titles: [
        'Ecotourism',
        'Effects of changes in world population',
        'Children’s literature studies today',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_20,
      titles: [
        'Education Philosophy',
        'Can Hurricanes be Moderated or Diverted?',
        'Company Innovation',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_21,
      titles: [
        'Ensuring our future food supply',
        'Learning from the Romans',
        'How a prehistoric predator took to the skies',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_22,
      titles: [
        'Health in the Wild',
        'Mammoth Kill',
        'How Does Watching Sport Influence the Brain?',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_23,
      titles: [
        'SOSUS: Listening to the Ocean',
        'Mammoth Kill 2',
        'Knowledge in Medicine',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_24,
      titles: [
        'How the Mind Ages',
        'Extinct: the Giant Deer',
        'Language diversity',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_25,
      titles: [
        'The early history of olive oil',
        'Multi-tasking and the brain',
        'Mark Strizic: A career of an Australian photographer',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_26,
      titles: [
        'Mystery Drawing',
        'Nanotechnology: the science of the very small',
        'Practical Learning in the Classroom',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_27,
      titles: [
        'Multiple intelligences',
        'New filter promises clean water for millions',
        'Pacific navigation and voyaging',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_28,
      titles: [
        'Pollution! In the Bay',
        'Reclaiming the future of Aral Sea',
        'Mind Music',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_29,
      titles: [
        'Why Good Ideas Fail',
        'Why we love music?',
        'Yawning',
      ],
      total: 41,
    },
    {
      test: MOCK_TEST_30,
      titles: [
        'The Development of Plastics',
        'Termite Mounds',
        'Robert Louis Stevenson',
      ],
      total: 41,
    },
    {
      test: MOCK_TEST_31,
      titles: [
        'The Dunedin Study',
        'The art of deception',
        'Science and Filmmaking',
      ],
      total: 41,
    },
    {
      test: MOCK_TEST_32,
      titles: [
        'The Exploration of Mars',
        'The effectiveness of an online course',
        'The Causes of Linguistic Change',
      ],
      total: 42,
    },
    {
      test: MOCK_TEST_33,
      titles: [
        'The Life of Louis Braille',
        'The Origin of Paper',
        'The Power of Smell',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_34,
      titles: [
        'The life of Beatrix Potter',
        'The History of the Guitar',
        'The Fashion Industry',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_35,
      titles: [
        'The History of Pencil',
        'The Extinction of Cave Bear',
        'The Mbuti of the Ituri Forest in Zaire',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_36,
      titles: [
        'The History of Dolls',
        'The Olmec and their great stone heads',
        'The Farmers! Parade of history',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_37,
      titles: [
        'Rubber',
        'The Return of Monkey Life',
        'The tuatara — past and future',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_38,
      titles: [
        'The Tuatara of New Zealand',
        'Violins and Very Cold Weather',
        'A closer examination of a study on verbal and non-verbal messages',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_39,
      titles: [
        'The Whale Goes to Court',
        'The return of the black-footed ferret',
        'Twin Study: Two of a kind',
      ],
      total: 39,
    },
    {
      test: MOCK_TEST_40,
      titles: [
        'Tunnelling under the Thames',
        'The problem of graffiti',
        'The Remarkable Power of Placebos',
      ],
      total: 40,
    },
    {
      test: MOCK_TEST_41,
      titles: [
        'What Lucy Taught Us',
        'We have Star performers!',
        'What are the 1,000 Foods to Eat Before You Die?',
      ],
      total: 40,
    },
    {
      test: BONUS_PASSAGE_1,
      titles: ['The Settlement and Development of Western Canada'],
      total: 13,
    },
    {
      test: BONUS_PASSAGE_2,
      titles: ['Why Do We Need Sleep'],
      total: 11,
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

  assert.equal(totalPassages, 125);
  assert.equal(totalQuestions, 1659);
});

test('Reading Test 6 and Test 8 Part 3 meet hard academic word-count, matching layout, and explanation requirements', () => {
  const countWords = (text: string) =>
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  const targets = [
    {
      test: MOCK_TEST_6,
      expectedTypes: [
        'matching_headings',
        'matching_features',
        'matching_sentence_endings',
      ],
    },
    {
      test: MOCK_TEST_8,
      expectedTypes: [
        'matching_headings',
        'matching_information',
        'yes_no_not_given',
      ],
    },
  ];

  for (const { test: rt, expectedTypes } of targets) {
    const part3 = rt.passages.find((p) => p.partNumber === 3);
    assert.ok(part3, `Missing Part 3 in ${rt.id}`);
    assert.deepEqual(
      part3.paragraphs.map((p) => p.label),
      ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
    );

    const words = part3.paragraphs.reduce(
      (sum, p) => sum + countWords(p.text),
      0
    );
    assert.ok(
      words >= 900 && words <= 1050,
      `${rt.id} Part 3 word count ${words} must be within 900–1050`
    );

    assert.deepEqual(
      part3.questionGroups.map((g) => g.type),
      expectedTypes
    );

    // Matching Headings maps Q27–32 cleanly to paragraphs A–F with 8–9 options
    const mhGroup = part3.questionGroups[0];
    assert.equal(mhGroup.questions.length, 6);
    assert.ok(
      (mhGroup.sharedOptions?.length ?? 0) >= 8 &&
        (mhGroup.sharedOptions?.length ?? 0) <= 9
    );
    const mhLayout = buildMatchingHeadingsLayout(part3);
    assert.ok(mhLayout);
    assert.equal(mhLayout.unmappedQuestions.length, 0);
    assert.equal(Object.keys(mhLayout.slotByParagraphId).length, 6);

    // Q33–36 uses CD-IELTS Matrix Grid
    const matrixGroup = part3.questionGroups[1];
    assert.equal(matrixGroup.questions.length, 4);
    assert.equal(isMatrixGridGroup(matrixGroup), true);

    // Q37–40 has 4 questions
    assert.equal(part3.questionGroups[2].questions.length, 4);

    // Every question Q27–40 has accepted answer, evidenceParagraph, and quoted explanation
    const allQs = part3.questionGroups.flatMap((g) => g.questions);
    assert.deepEqual(
      allQs.map((q) => q.number),
      Array.from({ length: 14 }, (_, i) => 27 + i)
    );
    for (const q of allQs) {
      assert.ok(q.acceptedAnswers.length >= 1, `Missing answer on ${rt.id} Q${q.number}`);
      assert.ok(
        q.evidenceParagraph && q.evidenceParagraph.trim().length > 0,
        `Missing evidenceParagraph on ${rt.id} Q${q.number}`
      );
      assert.ok(
        q.explanation && q.explanation.includes('"'),
        `Explanation should quote passage evidence on ${rt.id} Q${q.number}`
      );
    }
  }
});
