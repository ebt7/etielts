import test from 'node:test';
import assert from 'node:assert/strict';
import { MOCK_TEST_2, MOCK_TEST_3, MOCK_TEST_7 } from '../data/initialTests';
import { calculateReadingScore } from './readingEngine';
import {
  assignDraggableItemToSlot,
  buildMatchingHeadingsLayout,
  getAssignedQuestionsForOption,
  getClusterSelectedLetters,
  getMultiSelectClusters,
  hasWordBank,
  isMatrixGridGroup,
  toggleClusterOption,
} from './readingInteractions';
import type { QuestionGroup } from '../types/ielts';

test('buildMatchingHeadingsLayout maps all paragraphs A-G in Mock Test 2 Part 2', () => {
  const passage2 = MOCK_TEST_2.passages[1];
  const layout = buildMatchingHeadingsLayout(passage2);
  assert.ok(layout);
  assert.equal(layout.group.type, 'matching_headings');
  assert.equal(Object.keys(layout.slotByParagraphId).length, 7);
  assert.equal(layout.unmappedQuestions.length, 0);

  const firstPara = passage2.paragraphs[0];
  assert.equal(layout.slotByParagraphId[firstPara.id].question.number, 14);
  assert.equal(layout.slotByParagraphId[firstPara.id].paragraphLabel, 'A');
});

test('assignDraggableItemToSlot places, moves, and swaps headings cleanly without duplicates', () => {
  const group = MOCK_TEST_2.passages[1].questionGroups[0];
  let answers: Record<number, string> = {};

  // Place iv into Q14
  answers = assignDraggableItemToSlot(answers, group, 14, 'iv');
  assert.equal(answers[14], 'iv');
  assert.deepEqual(getAssignedQuestionsForOption(answers, group, 'iv'), [14]);

  // Place ii into Q15
  answers = assignDraggableItemToSlot(answers, group, 15, 'ii');
  assert.equal(answers[15], 'ii');

  // Drag iv onto Q15 -> swaps iv into Q15 and ii into Q14
  answers = assignDraggableItemToSlot(answers, group, 15, 'iv');
  assert.equal(answers[15], 'iv');
  assert.equal(answers[14], 'ii');

  // Drag iv onto empty Q16 -> moves iv from Q15 to Q16
  answers = assignDraggableItemToSlot(answers, group, 16, 'iv');
  assert.equal(answers[16], 'iv');
  assert.equal(answers[15], '');
});

test('getMultiSelectClusters detects Test 7 Q21-26 Choose TWO pairs and enforces max limit', () => {
  const multiGroup = MOCK_TEST_7.passages[1].questionGroups[1];
  const clusters = getMultiSelectClusters(multiGroup);
  assert.ok(clusters);
  assert.equal(clusters.length, 3);
  assert.deepEqual(clusters[0].questionNumbers, [21, 22]);
  assert.equal(clusters[0].maxSelections, 2);

  let answers: Record<number, string> = {};
  answers = toggleClusterOption(answers, clusters[0], 'E');
  assert.deepEqual(getClusterSelectedLetters(answers, clusters[0]), ['E']);
  assert.equal(answers[21], 'E');
  assert.equal(answers[22], '');

  answers = toggleClusterOption(answers, clusters[0], 'B');
  assert.deepEqual(getClusterSelectedLetters(answers, clusters[0]), ['B', 'E']);
  assert.equal(answers[21], 'B');
  assert.equal(answers[22], 'E');

  // Third option must be blocked by maxSelections = 2
  const blocked = toggleClusterOption(answers, clusters[0], 'A');
  assert.deepEqual(getClusterSelectedLetters(blocked, clusters[0]), ['B', 'E']);

  // Unchecking B leaves E
  answers = toggleClusterOption(answers, clusters[0], 'B');
  assert.deepEqual(getClusterSelectedLetters(answers, clusters[0]), ['E']);
  assert.equal(answers[21], 'E');
  assert.equal(answers[22], '');
});

test('calculateReadingScore grades multi-select clusters order-independently', () => {
  // Test 7 Q21=B, Q22=E. Passing reversed E then B must still earn 2/2!
  const reversed = calculateReadingScore(MOCK_TEST_7, { 21: 'E', 22: 'B' });
  const q21 = reversed.breakdown.find((b) => b.questionNumber === 21);
  const q22 = reversed.breakdown.find((b) => b.questionNumber === 22);
  assert.equal(q21?.isCorrect, true);
  assert.equal(q22?.isCorrect, true);

  // Partial credit: E (correct) + A (wrong) -> 1 of 2 correct
  const partial = calculateReadingScore(MOCK_TEST_7, { 21: 'E', 22: 'A' });
  const p21 = partial.breakdown.find((b) => b.questionNumber === 21);
  const p22 = partial.breakdown.find((b) => b.questionNumber === 22);
  assert.equal(p21?.isCorrect, true);
  assert.equal(p22?.isCorrect, false);
});

test('isMatrixGridGroup and hasWordBank classify official CD-IELTS question groups accurately', () => {
  const matchInfo = MOCK_TEST_3.passages[0].questionGroups[0];
  const matchFeatures = MOCK_TEST_3.passages[2].questionGroups[1];
  assert.equal(isMatrixGridGroup(matchInfo), true);
  assert.equal(isMatrixGridGroup(matchFeatures), true);

  const summaryWithBank: QuestionGroup = {
    id: 'wb-1',
    questionRange: { start: 1, end: 2 },
    type: 'summary_completion',
    title: 'Questions 1–2',
    instructions: 'Complete the summary using the list of words, A–D, below.',
    sharedOptions: [
      { key: 'A', text: 'innovation' },
      { key: 'B', text: 'climate' },
    ],
    questions: [
      { number: 1, prompt: 'Blank 1', acceptedAnswers: ['A'] },
    ],
  };
  assert.equal(hasWordBank(summaryWithBank), true);
  assert.equal(hasWordBank(MOCK_TEST_3.passages[0].questionGroups[2]), false);
});
