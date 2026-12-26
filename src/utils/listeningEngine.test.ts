import assert from 'node:assert/strict';
import test from 'node:test';
import { LISTENING_MOCK_TEST_1 } from '../data/listeningMockTest1.ts';
import { LISTENING_MOCK_TEST_2 } from '../data/listeningMockTest2.ts';
import { LISTENING_PRACTICE_TEST_1 } from '../data/listeningPracticeTest1.ts';
import { LISTENING_PRACTICE_TEST_2 } from '../data/listeningPracticeTest2.ts';
import { LISTENING_PRACTICE_TEST_3 } from '../data/listeningPracticeTest3.ts';
import {
  calculateListeningScore,
  convertListeningRawScoreToBand,
  findPartForListeningQuestion,
  getAllListeningQuestionNumbers,
  getListeningTimerUrgency,
  LISTENING_TOTAL_SECONDS,
} from './listeningEngine.ts';

test('convertListeningRawScoreToBand matches exact official IDP IELTS Listening scale', () => {
  const cases: Array<[number, number]> = [
    [40, 9.0],
    [39, 9.0],
    [38, 8.5],
    [37, 8.5],
    [36, 8.0],
    [35, 8.0],
    [34, 7.5],
    [32, 7.5],
    [31, 7.0],
    [30, 7.0],
    [29, 6.5],
    [26, 6.5],
    [25, 6.0],
    [23, 6.0],
    [22, 5.5],
    [18, 5.5],
    [17, 5.0],
    [16, 5.0],
    [15, 4.5],
    [13, 4.5],
    [12, 4.0],
    [11, 4.0],
    [10, 3.5],
    [8, 3.5],
    [7, 3.0],
    [6, 3.0],
    [5, 2.5],
    [4, 2.5],
    [3, 2.0],
    [1, 2.0],
    [0, 0],
  ];

  for (const [raw, expectedBand] of cases) {
    assert.equal(
      convertListeningRawScoreToBand(raw, 40),
      expectedBand,
      `Expected raw ${raw}/40 -> band ${expectedBand}`
    );
  }
});

test('getListeningTimerUrgency and LISTENING_TOTAL_SECONDS follow 32:00 / 02:00 exam rules', () => {
  assert.equal(LISTENING_TOTAL_SECONDS, 32 * 60);
  assert.equal(getListeningTimerUrgency(1920), 'normal');
  assert.equal(getListeningTimerUrgency(120), 'normal');
  assert.equal(getListeningTimerUrgency(119), 'warning');
  assert.equal(getListeningTimerUrgency(1), 'warning');
  assert.equal(getListeningTimerUrgency(0), 'expired');
});

for (const mockTest of [LISTENING_MOCK_TEST_1, LISTENING_MOCK_TEST_2]) {
  test(`${mockTest.title} has 4 complete parts, 40 sequential questions, answers, and valid transcript evidence IDs`, () => {
    assert.equal(mockTest.module, 'listening');
    assert.equal(mockTest.status, 'published');
    assert.equal(mockTest.sections.length, 4);
    assert.equal(mockTest.totalQuestions, 40);

    const nums = getAllListeningQuestionNumbers(mockTest);
    assert.equal(nums.length, 40);
    assert.deepEqual(
      nums,
      Array.from({ length: 40 }, (_, i) => i + 1)
    );

    const partNums = mockTest.sections.map((s) => s.partNumber).sort();
    assert.deepEqual(partNums, [1, 2, 3, 4]);

    for (const section of mockTest.sections) {
      assert.ok(
        (section.scriptLines?.length ?? 0) > 0,
        `Part ${section.partNumber} missing scriptLines`
      );
      const lineIds = new Set((section.scriptLines ?? []).map((l) => l.id));
      for (const group of section.questionGroups) {
        for (const q of group.questions) {
          assert.ok(
            q.acceptedAnswers.length > 0 && q.acceptedAnswers[0].trim().length > 0,
            `Q${q.number} missing acceptedAnswers`
          );
          if (q.evidenceLineId) {
            assert.ok(
              lineIds.has(q.evidenceLineId),
              `Q${q.number} evidenceLineId "${q.evidenceLineId}" not found in Part ${section.partNumber} scriptLines`
            );
          }
        }
      }
    }

    assert.equal(findPartForListeningQuestion(mockTest, 1), 1);
    assert.equal(findPartForListeningQuestion(mockTest, 15), 2);
    assert.equal(findPartForListeningQuestion(mockTest, 27), 3);
    assert.equal(findPartForListeningQuestion(mockTest, 40), 4);
  });
}

test('calculateListeningScore grades completions, order-independent multi-select, map labeling, diagnostics, and evidence', () => {
  const answers: Record<number, string> = {};
  for (const section of LISTENING_MOCK_TEST_1.sections) {
    for (const group of section.questionGroups) {
      for (const q of group.questions) {
        answers[q.number] = q.acceptedAnswers[0];
      }
    }
  }

  // Verify order-independent multi-select swap on Q21 & Q22
  const orig21 = answers[21];
  const orig22 = answers[22];
  answers[21] = orig22;
  answers[22] = orig21;

  // Verify completion case-insensitivity on Q1
  answers[1] = answers[1].toUpperCase();

  // Verify map labeling lowercase acceptance on Q15
  answers[15] = answers[15].toLowerCase();

  const fullSummary = calculateListeningScore(
    LISTENING_MOCK_TEST_1,
    answers,
    [1, 15]
  );
  assert.equal(fullSummary.rawScore, 40);
  assert.equal(fullSummary.maxScore, 40);
  assert.equal(fullSummary.estimatedBand, 9.0);
  assert.equal(fullSummary.partScores[1].correct, 10);
  assert.equal(fullSummary.partScores[2].correct, 10);
  assert.equal(fullSummary.partScores[3].correct, 10);
  assert.equal(fullSummary.partScores[4].correct, 10);

  const q1Result = fullSummary.breakdown.find((r) => r.questionNumber === 1);
  assert.ok(q1Result?.isFlagged);
  assert.ok(q1Result?.evidenceQuote && q1Result.evidenceQuote.length > 0);
  assert.ok(q1Result?.evidenceSpeaker && q1Result.evidenceSpeaker.length > 0);

  // Verify weak-area diagnostics sort weakest first
  answers[15] = 'Z';
  answers[16] = 'Z';
  answers[17] = 'Z';
  const partialSummary = calculateListeningScore(
    LISTENING_MOCK_TEST_1,
    answers,
    [15]
  );
  assert.equal(partialSummary.rawScore, 37);
  assert.equal(partialSummary.estimatedBand, 8.5);
  assert.equal(partialSummary.typeDiagnostics[0].type, 'map_labeling');
  assert.ok(partialSummary.typeDiagnostics[0].accuracyPercent < 100);
});

test('LISTENING_PRACTICE_TEST_1 has exact 40 questions, audio/map paths, table template, and accepted variations', () => {
  assert.equal(LISTENING_PRACTICE_TEST_1.module, 'listening');
  assert.equal(LISTENING_PRACTICE_TEST_1.status, 'published');
  assert.equal(LISTENING_PRACTICE_TEST_1.audioUrl, '/audio/Listening-Test-1.mp3');
  assert.equal(LISTENING_PRACTICE_TEST_1.totalQuestions, 40);
  assert.equal(LISTENING_PRACTICE_TEST_1.sections.length, 4);

  const nums = getAllListeningQuestionNumbers(LISTENING_PRACTICE_TEST_1);
  assert.deepEqual(
    nums,
    Array.from({ length: 40 }, (_, i) => i + 1)
  );

  // Verify map SVG references for Q9 & Q10
  const mapGroup = LISTENING_PRACTICE_TEST_1.sections[0].questionGroups.find(
    (g) => g.type === 'map_labeling'
  );
  assert.ok(mapGroup?.referenceImages);
  assert.deepEqual(
    mapGroup.referenceImages.map((img) => img.src),
    [
      '/images/listening-test-1-map-q9.svg',
      '/images/listening-test-1-map-q10.svg',
    ]
  );

  // Verify Section 4 table template covers Q37-40
  const tableGroup = LISTENING_PRACTICE_TEST_1.sections[3].questionGroups.find(
    (g) => g.questionRange.start === 37 && g.questionRange.end === 40
  );
  assert.ok(tableGroup?.tableTemplate);
  const tableContent = tableGroup.tableTemplate.rows.flat().join(' ');
  for (const qNum of [37, 38, 39, 40]) {
    assert.ok(tableContent.includes(`{{q:${qNum}}}`), `Missing {{q:${qNum}}} in table`);
  }

  // Test full 40/40 using alternative accepted variations, mixed case, and swapped multi-select pairs
  const variantAnswers: Record<number, string> = {
    1: 'NEXT WEEK',
    2: '2 months',
    3: '3',
    4: '4',
    5: 'seven pounds ninety five',
    6: 'B',
    7: 'b',
    8: 'B',
    9: 'B',
    10: 'A',
    11: '1985',
    12: 'research possibility',
    13: 'EAST SIDE',
    14: 'ideal environment',
    15: 'D', // swapped order with 16
    16: 'B',
    17: 'C',
    18: 'B',
    19: 'B',
    20: 'C',
    21: 'one-third',
    22: 'household structure',
    23: 'birth',
    24: 'single-person',
    25: 'around twenty',
    26: 'B',
    27: 'C',
    28: 'B',
    29: 'C',
    30: 'B',
    31: 'a fixed date',
    32: 'ELIGIBLE',
    33: 'australia',
    34: 'latin america',
    35: 'D', // swapped order with 36
    36: 'B',
    37: 'Confidence',
    38: 'importance',
    39: 'Bad Weather',
    40: 'KNOWLEDGE',
  };

  const fullSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_1,
    variantAnswers
  );
  assert.equal(fullSummary.rawScore, 40);
  assert.equal(fullSummary.maxScore, 40);
  assert.equal(fullSummary.estimatedBand, 9.0);
  assert.equal(fullSummary.partScores[1].correct, 10);
  assert.equal(fullSummary.partScores[2].correct, 10);
  assert.equal(fullSummary.partScores[3].correct, 10);
  assert.equal(fullSummary.partScores[4].correct, 10);

  // Check additional numeric/fraction variations
  variantAnswers[5] = '7.95';
  variantAnswers[21] = '1/3';
  variantAnswers[25] = '20%';
  variantAnswers[12] = 'research';
  variantAnswers[15] = 'B';
  variantAnswers[16] = 'B'; // duplicate should only count once
  variantAnswers[35] = 'D';
  variantAnswers[36] = 'D'; // duplicate should only count once
  const dupSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_1,
    variantAnswers
  );
  assert.equal(dupSummary.rawScore, 38);
  assert.equal(dupSummary.partScores[2].correct, 9);
  assert.equal(dupSummary.partScores[4].correct, 9);
});

test('LISTENING_PRACTICE_TEST_2 has exact 40 questions, audio path, no diagrams/images, accepted variations, and order-independent Q33-34 grading', () => {
  assert.equal(LISTENING_PRACTICE_TEST_2.module, 'listening');
  assert.equal(LISTENING_PRACTICE_TEST_2.status, 'published');
  assert.equal(LISTENING_PRACTICE_TEST_2.audioUrl, '/audio/Listening-Test-2.mp3');
  assert.equal(LISTENING_PRACTICE_TEST_2.totalQuestions, 40);
  assert.equal(LISTENING_PRACTICE_TEST_2.sections.length, 4);

  const nums = getAllListeningQuestionNumbers(LISTENING_PRACTICE_TEST_2);
  assert.deepEqual(
    nums,
    Array.from({ length: 40 }, (_, i) => i + 1)
  );

  // Verify Test 2 has NO diagrams or images
  for (const section of LISTENING_PRACTICE_TEST_2.sections) {
    assert.equal(section.mapDiagram, undefined);
    for (const group of section.questionGroups) {
      assert.equal(group.mapDiagram, undefined);
      assert.equal(group.referenceImages, undefined);
    }
  }

  // Test full 40/40 using alternative accepted variations, mixed case, and swapped Q33-34
  const variantAnswers: Record<number, string> = {
    1: 'four',
    2: 'fifth',
    3: 'EIGHT',
    4: 'huse',
    5: '5357221',
    6: 'friend',
    7: 'THE SKATE PARK',
    8: 'a hot shower',
    9: 'Walking Guides',
    10: 'twelve pounds',
    11: 'JOGGING',
    12: 'Weight',
    13: 'blood pressure',
    14: 'over heating',
    15: 'falling',
    16: 'BELT',
    17: 'conversations',
    18: 'overdo it',
    19: 'gentle movements',
    20: 'SHALLOW',
    21: 'b',
    22: 'B',
    23: 'C',
    24: 'A',
    25: 'a',
    26: 'the south campus',
    27: 'bike',
    28: 'midday',
    29: 'some extra shifts',
    30: 'a hardship grant',
    31: 'B',
    32: 'C',
    33: 'D', // swapped order with 34
    34: 'C',
    35: 'Collaboration',
    36: 'indications',
    37: 'resignation',
    38: 'trouble',
    39: 'smaller office spaces',
    40: 'customers',
  };

  const fullSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_2,
    variantAnswers
  );
  assert.equal(fullSummary.rawScore, 40);
  assert.equal(fullSummary.maxScore, 40);
  assert.equal(fullSummary.estimatedBand, 9.0);
  assert.equal(fullSummary.partScores[1].correct, 10);
  assert.equal(fullSummary.partScores[2].correct, 10);
  assert.equal(fullSummary.partScores[3].correct, 10);
  assert.equal(fullSummary.partScores[4].correct, 10);

  // Additional variations and duplicate protection on Q33-34
  variantAnswers[2] = '5';
  variantAnswers[5] = '535 7221';
  variantAnswers[10] = '£12';
  variantAnswers[28] = "12 o'clock";
  variantAnswers[33] = 'C';
  variantAnswers[34] = 'C'; // duplicate should only count once
  const dupSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_2,
    variantAnswers
  );
  assert.equal(dupSummary.rawScore, 39);
  assert.equal(dupSummary.partScores[4].correct, 9);
  assert.equal(dupSummary.estimatedBand, 9.0);
});

test('LISTENING_PRACTICE_TEST_3 has exact 40 questions, attached audio path, no diagrams/images, matching Q21-26, and accepted variations', () => {
  assert.equal(LISTENING_PRACTICE_TEST_3.module, 'listening');
  assert.equal(LISTENING_PRACTICE_TEST_3.status, 'published');
  assert.equal(
    LISTENING_PRACTICE_TEST_3.audioUrl,
    '/assets/aistudio/Listening-Test-3_ed97b836.mp3'
  );
  assert.equal(LISTENING_PRACTICE_TEST_3.totalQuestions, 40);
  assert.equal(LISTENING_PRACTICE_TEST_3.sections.length, 4);

  const nums = getAllListeningQuestionNumbers(LISTENING_PRACTICE_TEST_3);
  assert.deepEqual(
    nums,
    Array.from({ length: 40 }, (_, i) => i + 1)
  );

  // Verify Test 3 has NO diagrams or images and all sections use the attached MP3
  for (const section of LISTENING_PRACTICE_TEST_3.sections) {
    assert.equal(section.audioUrl, '/assets/aistudio/Listening-Test-3_ed97b836.mp3');
    assert.equal(section.mapDiagram, undefined);
    for (const group of section.questionGroups) {
      assert.equal(group.mapDiagram, undefined);
      assert.equal(group.referenceImages, undefined);
    }
  }

  // Test full 40/40 using alternative accepted variations and mixed case
  const variantAnswers: Record<number, string> = {
    1: 'At High School',
    2: '2 YEARS',
    3: 'three hours',
    4: 'Rules',
    5: '3',
    6: 'five',
    7: 'NINE',
    8: 'two hundred and ninety five',
    9: '275',
    10: 'thompson',
    11: 'a hundred',
    12: 'CONVERSATIONS',
    13: 'Charities',
    14: 'forty',
    15: 'HOTEL',
    16: '1900',
    17: '1936',
    18: '5km',
    19: 'Rocks',
    20: '1.3 MILLION',
    21: 'a',
    22: 'C',
    23: 'A',
    24: 'a',
    25: 'c',
    26: 'B',
    27: 'kneeling down',
    28: 'outside school',
    29: 'pulled-up',
    30: 'BADGE',
    31: 'repeated movements',
    32: 'Computer',
    33: 'their body position',
    34: 'the warning signs',
    35: 'TOO CLOSE',
    36: 'stool',
    37: 'proper blood circulation',
    38: 'right-angle',
    39: 'light gray',
    40: 'Lean Back',
  };

  const fullSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_3,
    variantAnswers
  );
  assert.equal(fullSummary.rawScore, 40);
  assert.equal(fullSummary.maxScore, 40);
  assert.equal(fullSummary.estimatedBand, 9.0);
  assert.equal(fullSummary.partScores[1].correct, 10);
  assert.equal(fullSummary.partScores[2].correct, 10);
  assert.equal(fullSummary.partScores[3].correct, 10);
  assert.equal(fullSummary.partScores[4].correct, 10);

  // Verify additional numeric/spelling variations
  variantAnswers[1] = 'high school';
  variantAnswers[2] = 'two years ago';
  variantAnswers[8] = '295';
  variantAnswers[9] = 'two hundred and seventy five';
  variantAnswers[10] = 'John Thompson';
  variantAnswers[11] = '100';
  variantAnswers[18] = 'five kilometers';
  variantAnswers[38] = 'right angle';
  variantAnswers[39] = 'light grey';
  const altSummary = calculateListeningScore(
    LISTENING_PRACTICE_TEST_3,
    variantAnswers
  );
  assert.equal(altSummary.rawScore, 40);
  assert.equal(altSummary.estimatedBand, 9.0);
});
