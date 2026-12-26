import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSESSMENT_NOTICE,
  LOCAL_GRADING_DISPLAY_NAME,
  gradeSpeakingLocally,
  gradeWritingLocally,
} from './localGrader';
import { WRITING_MOCK_TEST_1 } from '../data/writingMockTests1to4';
import { SAMPLE_SPEAKING_TEST_1 } from '../data/sampleSpeakingTest';
import { SAMPLE_WRITING_TEST_1 } from '../data/sampleWritingTest';

function assertHalfBand(score: number, label: string) {
  assert.ok(score >= 1.0 && score <= 9.0, `${label} out of range: ${score}`);
  assert.equal(Math.round(score * 2) / 2, score, `${label} not a 0.5 step: ${score}`);
}

const STRONG_TASK_1 = WRITING_MOCK_TEST_1.tasks[0].sampleResponse ?? '';
const STRONG_TASK_2 = WRITING_MOCK_TEST_1.tasks[1].sampleResponse ?? '';

test('1. empty Writing responses produce Band 1.0, insufficient confidence, warnings, and integrity notice', () => {
  const report = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: { 1: '', 2: '   \n  ' },
  });

  assert.equal(report.modelUsed, LOCAL_GRADING_DISPLAY_NAME);
  assert.equal(report.overallBand, 1.0);
  assert.equal(report.assessmentConfidence, 'insufficient');
  assert.equal(report.notice, ASSESSMENT_NOTICE);
  assert.ok((report.warnings?.length ?? 0) > 0);
  assert.equal(report.task1.taskBand, 1.0);
  assert.equal(report.task2.taskBand, 1.0);
});

test('2. very short Writing responses (<30 words) are capped at <= 3.0 with low/insufficient confidence', () => {
  const report = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: 'The chart shows pollution in four cities in 2000. Mexico City was highest.',
      2: 'Air pollution is bad in cities. Governments should ban private cars immediately.',
    },
  });

  assertHalfBand(report.overallBand, 'short overallBand');
  assert.ok(report.task1.taskBand <= 3.0, `Expected Task 1 <= 3.0, got ${report.task1.taskBand}`);
  assert.ok(report.task2.taskBand <= 3.0, `Expected Task 2 <= 3.0, got ${report.task2.taskBand}`);
  assert.ok(
    report.assessmentConfidence === 'low' || report.assessmentConfidence === 'insufficient'
  );
  assert.ok((report.warnings?.length ?? 0) > 0);
});

test('3 & 4. under-length Writing response scores lower and triggers minimum-word warning compared to full-length response', () => {
  const underLengthTask2 =
    'In many major cities, air pollution has reached dangerous levels. Some people think banning private cars in city centers is useful because cars emit harmful exhaust fumes that damage respiratory health.\n\nHowever, public transport must also improve before drivers can leave their vehicles at home. Clean buses, metro trains, and solar electricity reduce emissions across the whole region.\n\nIn conclusion, investing in public transport and renewable energy provides a practical long-term solution alongside targeted restrictions.';

  const underReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: underLengthTask2,
    },
  });

  const fullReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: STRONG_TASK_2,
    },
  });

  assert.ok((underReport.task2.wordCount ?? 0) < 150);
  assert.ok(
    (underReport.task2.warnings ?? []).some((w) => /word|minimum|250/i.test(w)),
    'Expected minimum word count warning on under-length Task 2'
  );
  assert.ok(
    fullReport.task2.taskBand > underReport.task2.taskBand,
    `Expected full Task 2 (${fullReport.task2.taskBand}) > under-length (${underReport.task2.taskBand})`
  );
  assert.ok(
    !(fullReport.task2.warnings ?? []).some((w) => /below the 250-word/i.test(w))
  );
});

test('5 & 6. repetitive basic vocabulary receives lower LR and populated Vocabulary Improvement Table vs academic lexis', () => {
  const repetitiveEssay = Array.from({ length: 4 }, (_, idx) =>
    `Many people think air pollution is a big problem and a bad thing in big cities. Good buses and good trains are a very good thing for many people because a lot of cars make bad air and big traffic. In paragraph ${idx + 1}, governments need to do good things to fix this bad problem for kids and people every day.`
  ).join('\n\n');

  const academicReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: STRONG_TASK_2,
    },
  });

  const repetitiveReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: repetitiveEssay,
    },
  });

  assert.ok(
    (repetitiveReport.task2.vocabularyImprovements?.length ?? 0) >= 3,
    'Expected populated vocabularyImprovements for repetitive basic essay'
  );
  assert.ok(
    academicReport.task2.criteria.lexicalResource >
      repetitiveReport.task2.criteria.lexicalResource,
    `Expected academic LR (${academicReport.task2.criteria.lexicalResource}) > repetitive LR (${repetitiveReport.task2.criteria.lexicalResource})`
  );
});

test('7 & 8. grammar errors produce Grammar Correction Table entries and score lower GRA than complex accurate structures', () => {
  const errorProneEssay =
    "Air pollution in big cities are a serious problem nowadays. Many peoples is worried about enviroment and health, I am agree that transport policies must change.\n\nFirst, banning cars depend of better buses. If city councils builds a increase in metro lines, commuters will recieve cleaner air and better informations about routes.\n\nSecond, renewable power are important because coal stations pollutes heavily, drivers uses private cars every day, traffic keeps growing, nobody wants delays.\n\nIn conclusion, clean transit should be expand so citizens can commute safely without car emissions in urban centers across the country today.";

  const complexAccurateEssay =
    "Although restricting private vehicles in congested urban centres can yield immediate reductions in street-level emissions, lasting improvements in air quality depend on systemic investment in public transit and clean electricity generation.\n\nAdmittedly, prohibiting cars from central districts lowers exhaust pollutants quickly, which benefits pedestrians and residents exposed to dense traffic. Nevertheless, if commuters lack reliable alternatives, traffic congestion is merely displaced toward outer residential suburbs rather than genuinely eliminated.\n\nConversely, modern metro networks and electrified bus corridors move thousands of passengers efficiently while consuming far less urban space per capita. Moreover, when rail infrastructure is powered by renewable sources such as wind and solar energy, emissions are curtailed across both transit and electricity sectors.\n\nIn conclusion, while targeted vehicle restrictions may complement urban policy, expanding accessible public transport and clean energy infrastructure remains the most effective long-term strategy.";

  const errorReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: errorProneEssay,
    },
  });

  const complexReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: complexAccurateEssay,
    },
  });

  assert.ok(
    (errorReport.task2.grammarCorrections?.length ?? 0) >= 3,
    `Expected >= 3 grammar corrections, got ${errorReport.task2.grammarCorrections?.length ?? 0}`
  );
  assert.ok(
    complexReport.task2.criteria.grammaticalRangeAndAccuracy >
      errorReport.task2.criteria.grammaticalRangeAndAccuracy,
    `Expected complex GRA (${complexReport.task2.criteria.grammaticalRangeAndAccuracy}) > error-prone GRA (${errorReport.task2.criteria.grammaticalRangeAndAccuracy})`
  );
});

test('9 & 10. single-paragraph essay is capped at CC <= 5.0 while well-structured 4-paragraph essay scores higher CC', () => {
  const fourParagraphEssay = STRONG_TASK_2;
  const singleParagraphEssay = fourParagraphEssay.replace(/\n+/g, ' ');

  const singleParaReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: singleParagraphEssay,
    },
  });

  const multiParaReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: fourParagraphEssay,
    },
  });

  assert.ok(
    singleParaReport.task2.criteria.coherenceAndCohesion <= 5.0,
    `Expected single-paragraph CC <= 5.0, got ${singleParaReport.task2.criteria.coherenceAndCohesion}`
  );
  assert.ok(
    multiParaReport.task2.criteria.coherenceAndCohesion >
      singleParaReport.task2.criteria.coherenceAndCohesion,
    'Expected multi-paragraph essay to outscore single-paragraph essay on CC'
  );
});

test('11. copied prompt text and off-topic filler are penalized cleanly via effectiveWordCount', () => {
  const copiedPromptEssay = `${WRITING_MOCK_TEST_1.tasks[1].prompt} ${WRITING_MOCK_TEST_1.tasks[1].prompt}\n\n${WRITING_MOCK_TEST_1.tasks[1].prompt}`;

  const copiedReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: copiedPromptEssay,
    },
  });

  assert.ok(
    (copiedReport.task2.copiedWordCount ?? 0) > 20,
    `Expected copiedWordCount > 20, got ${copiedReport.task2.copiedWordCount}`
  );
  assert.ok(
    (copiedReport.task2.effectiveWordCount ?? 999) < copiedReport.task2.wordCount,
    'Expected effectiveWordCount < raw wordCount when prompt is copied'
  );
  assert.ok(
    copiedReport.task2.taskBand <= 4.5,
    `Expected copied-prompt Task 2 to be capped low, got ${copiedReport.task2.taskBand}`
  );
});

test('12. strong Speaking transcripts return Pronunciation: null, valid 3-criterion average, and Not Assessed status', () => {
  const part1Responses: Record<string, string> = {};
  for (const q of SAMPLE_SPEAKING_TEST_1.part1.questions) {
    part1Responses[q.id] = q.sampleAnswer ?? '';
  }
  const part3Responses: Record<string, string> = {};
  for (const q of SAMPLE_SPEAKING_TEST_1.part3.questions) {
    part3Responses[q.id] = q.sampleAnswer ?? '';
  }

  const report = gradeSpeakingLocally({
    test: SAMPLE_SPEAKING_TEST_1,
    part1Responses,
    part2Response: SAMPLE_SPEAKING_TEST_1.part2.sampleResponse ?? '',
    part3Responses,
  });

  assert.equal(report.criteria.pronunciation, null);
  assert.equal(report.criterionConfidence?.pronunciation, 'not_assessed');
  assert.equal(report.notice, ASSESSMENT_NOTICE);
  assertHalfBand(report.overallBand, 'strong speaking overallBand');

  const expectedMean =
    (report.criteria.fluencyAndCoherence +
      report.criteria.lexicalResource +
      report.criteria.grammaticalRangeAndAccuracy) /
    3;
  const expectedRounded = Math.round(expectedMean * 2) / 2;
  assert.equal(report.overallBand, expectedRounded);
  assert.ok(report.overallBand >= 6.5, `Expected strong Speaking >= 6.5, got ${report.overallBand}`);
});

test('13. weak Speaking transcripts with fillers and parroting trigger conservative scores and warnings', () => {
  const weakPart1: Record<string, string> = {
    'sp1-q1': 'Um what do I appreciate most about the neighbourhood is, uh, like, good shops.',
    'sp1-q2': 'Yes um my schedule changed you know.',
    'sp1-q3': 'Uh parks maybe, basically parks.',
  };

  const report = gradeSpeakingLocally({
    test: SAMPLE_SPEAKING_TEST_1,
    part1Responses: weakPart1,
    part2Response: 'Um I like a quiet place, uh, like a room where I read books you know.',
    part3Responses: {},
  });

  assert.equal(report.criteria.pronunciation, null);
  assertHalfBand(report.overallBand, 'weak speaking overallBand');
  assert.ok(report.overallBand <= 5.5, `Expected weak Speaking <= 5.5, got ${report.overallBand}`);
  assert.ok((report.warnings?.length ?? 0) > 0, 'Expected warnings for short/filler-heavy Speaking');
});

test('14. Task 1 chart evaluation uses visualData labels/numbers and caps missing overview <= 5.5', () => {
  const noOverviewButLongTask1 =
    'The bar chart shows daily minimum and maximum concentrations of sulphur dioxide and dinitrous oxide in Los Angeles, Calcutta, Beijing and Mexico City in 2000.\n\nIn Mexico City, the maximum sulphur dioxide figure reached 228 units, while the minimum stood at 114 and maximum dinitrous oxide reached 162. Beijing recorded a maximum sulphur dioxide figure of 128 and minimum of 52, along with 50 minimum and 85 maximum for dinitrous oxide.\n\nIn Los Angeles, minimum sulphur dioxide was 59, while dinitrous oxide ranged between 70 and 128. Meanwhile, Calcutta registered between 71 and 81 for sulphur dioxide and 62 for maximum dinitrous oxide. These readings describe each city individually across the four metropolitan locations recorded in the year 2000 chart.';

  const noOverviewReport = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: noOverviewButLongTask1,
      2: STRONG_TASK_2,
    },
  });

  const fullTask1Report = gradeWritingLocally({
    test: WRITING_MOCK_TEST_1,
    responses: {
      1: STRONG_TASK_1,
      2: STRONG_TASK_2,
    },
  });

  assert.ok(
    noOverviewReport.task1.criteria.taskAchievementOrResponse <= 5.5,
    `Expected missing-overview Task 1 TA <= 5.5, got ${noOverviewReport.task1.criteria.taskAchievementOrResponse}`
  );
  assert.ok(
    fullTask1Report.task1.criteria.taskAchievementOrResponse >
      noOverviewReport.task1.criteria.taskAchievementOrResponse,
    'Expected Task 1 with clear overview and exact data to outscore missing-overview response'
  );
});

test('15. Task 2 evaluation is strictly deterministic and makes zero network requests', () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = (async () => {
    fetchCalled = true;
    throw new Error('Network fetch must not be called by localGrader');
  }) as typeof fetch;

  try {
    const first = gradeWritingLocally({
      test: SAMPLE_WRITING_TEST_1,
      responses: {
        1: SAMPLE_WRITING_TEST_1.tasks[0].sampleResponse ?? '',
        2: SAMPLE_WRITING_TEST_1.tasks[1].sampleResponse ?? '',
      },
    });
    const second = gradeWritingLocally({
      test: SAMPLE_WRITING_TEST_1,
      responses: {
        1: SAMPLE_WRITING_TEST_1.tasks[0].sampleResponse ?? '',
        2: SAMPLE_WRITING_TEST_1.tasks[1].sampleResponse ?? '',
      },
    });

    assert.equal(fetchCalled, false, 'Expected zero fetch calls during grading');
    const stripTimestamp = (r: typeof first) => ({ ...r, gradedAt: 'FIXED' });
    assert.deepEqual(stripTimestamp(first), stripTimestamp(second));
    assertHalfBand(first.overallBand, 'sample overallBand');
    assert.ok(first.overallBand >= 6.5, `Expected strong sample >= 6.5, got ${first.overallBand}`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
