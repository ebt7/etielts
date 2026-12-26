import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPEAKING_MOCK_TESTS,
  SPEAKING_MOCK_TEST_1,
  SPEAKING_MOCK_TEST_2,
  SPEAKING_MOCK_TEST_3,
  SPEAKING_MOCK_TEST_5,
  SPEAKING_MOCK_TEST_6,
  SPEAKING_MOCK_TEST_8,
  SPEAKING_MOCK_TEST_9,
  SPEAKING_MOCK_TEST_10,
} from './speakingMockTests';
import { countTestQuestions, validateTestPack } from '../utils/testNormalizer';

test('SPEAKING_MOCK_TESTS loads all 10 real-exam tests in strict serial order 1 to 10', () => {
  assert.equal(SPEAKING_MOCK_TESTS.length, 10);
  assert.deepEqual(
    SPEAKING_MOCK_TESTS.map((t) => t.testNumber),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  );

  for (const st of SPEAKING_MOCK_TESTS) {
    assert.equal(st.module, 'speaking');
    assert.equal(st.status, 'published');
    assert.deepEqual(validateTestPack(st), []);
    assert.equal(st.totalQuestions, countTestQuestions(st));
    assert.ok(st.part1.topicGroups && st.part1.topicGroups.length === 3);
    assert.ok(st.part2.cueCardTitle.startsWith('Describe '));
    assert.ok(st.part2.prompts.length >= 4);
    assert.ok(st.part2.sampleResponse && st.part2.sampleResponse.length > 250);
    assert.ok(
      st.part2.sampleAnswerSource === 'pdf_v3' ||
        st.part2.sampleAnswerSource === 'ai_band9'
    );

    for (const q of st.part1.questions) {
      assert.ok(q.text.trim().length > 0);
      assert.ok(
        q.sampleAnswer && q.sampleAnswer.trim().length > 20,
        `Missing sampleAnswer on ${st.id} Part 1 "${q.text}"`
      );
      assert.ok(
        q.sampleAnswerSource === 'pdf_v3' || q.sampleAnswerSource === 'ai_band9',
        `Missing sampleAnswerSource on ${st.id} Part 1 "${q.text}"`
      );
    }

    for (const q of st.part3.questions) {
      assert.ok(q.text.trim().length > 0);
      assert.ok(
        q.sampleAnswer && q.sampleAnswer.trim().length > 30,
        `Missing sampleAnswer on ${st.id} Part 3 "${q.text}"`
      );
      assert.ok(
        q.sampleAnswerSource === 'pdf_v3' || q.sampleAnswerSource === 'ai_band9',
        `Missing sampleAnswerSource on ${st.id} Part 3 "${q.text}"`
      );
    }
  }
});

test('Verbatim questions, quirks, and V3 PDF exact sample answer matches are preserved', () => {
  assert.equal(
    SPEAKING_MOCK_TEST_1.part2.cueCardTitle,
    'Describe a community rule you disagree with.'
  );
  assert.equal(SPEAKING_MOCK_TEST_1.part1.questions.length, 9);
  assert.equal(SPEAKING_MOCK_TEST_1.part3.questions.length, 7);

  // Test 2 PDF Topic Friends verbatim questions
  assert.equal(
    SPEAKING_MOCK_TEST_2.part1.topicGroups?.[2].topic,
    'Topic: Friends'
  );

  // Test 9 Handwriting preserves "- Why?" as its own prompt line
  assert.equal(SPEAKING_MOCK_TEST_9.part1.questions.length, 10);
  assert.equal(SPEAKING_MOCK_TEST_9.part1.questions[5].text, 'Why?');

  // Check exact V3 matches carry pdf_v3 source tag
  const t3Music = SPEAKING_MOCK_TEST_3.part1.questions.find(
    (q) => q.text === 'What kind of music do you enjoy listening to?'
  );
  assert.equal(t3Music?.sampleAnswerSource, 'pdf_v3');
  assert.ok(t3Music?.sampleAnswer?.includes('soft melodies and meaningful songs'));

  const t5Glob = SPEAKING_MOCK_TEST_5.part1.questions.find(
    (q) => q.text === 'Do you think globalisation makes cultures more similar?'
  );
  assert.equal(t5Glob?.sampleAnswerSource, 'pdf_v3');

  const t6Teacher = SPEAKING_MOCK_TEST_6.part1.questions.find(
    (q) => q.text === 'What do you think makes a good teacher?'
  );
  assert.equal(t6Teacher?.sampleAnswerSource, 'pdf_v3');

  const t8Work = SPEAKING_MOCK_TEST_8.part1.questions.find(
    (q) => q.text === 'What kind of work do you do?'
  );
  assert.equal(t8Work?.sampleAnswerSource, 'pdf_v3');

  const t9Study = SPEAKING_MOCK_TEST_9.part1.questions.find(
    (q) => q.text === 'Why did you choose this field of study?'
  );
  assert.equal(t9Study?.sampleAnswerSource, 'pdf_v3');

  // Test 10 Part 2 exact cue card
  assert.equal(
    SPEAKING_MOCK_TEST_10.part2.cueCardTitle,
    'Describe a project where constraints sparked creativity.'
  );
});
