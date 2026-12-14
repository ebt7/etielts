import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeExtractedTest, validateTestPack } from './testNormalizer';

test('normalizeExtractedTest builds valid ReadingTest and validates missing answer keys', () => {
  const normalized = normalizeExtractedTest(
    {
      title: 'Olive Oil History',
      passages: [
        {
          partNumber: 1,
          title: 'The Early History of Olive Oil',
          paragraphs: [
            { label: 'A', text: 'Olive oil is produced from the fruit of the olive tree.' },
          ],
          questionGroups: [
            {
              type: 'true_false_not_given',
              title: 'Questions 1-1',
              instructions: 'Choose TRUE, FALSE, or NOT GIVEN',
              questions: [
                {
                  number: 1,
                  prompt: 'Olive trees thrive in stressful dry conditions.',
                  acceptedAnswers: ['TRUE'],
                  evidenceParagraph: 'A',
                },
              ],
            },
          ],
        },
      ],
    },
    'reading'
  );

  assert.equal(normalized.module, 'reading');
  if (normalized.module === 'reading') {
    assert.equal(normalized.totalQuestions, 1);
    assert.equal(normalized.passages[0].paragraphs[0].id, 'p1-para-1');
    assert.deepEqual(validateTestPack(normalized), []);

    normalized.passages[0].questionGroups[0].questions[0].acceptedAnswers = [];
    const errors = validateTestPack(normalized);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /Question 1 is missing/);
  }
});

test('normalizeExtractedTest handles Listening, Writing, and Speaking packs', () => {
  const listening = normalizeExtractedTest(
    {
      title: 'Campus Library Tour',
      sections: [
        {
          partNumber: 1,
          title: 'Library Orientation',
          contextDescription: 'A librarian explains borrowing rules.',
          questionGroups: [
            {
              type: 'short_answer',
              title: 'Questions 1-1',
              instructions: 'ONE WORD',
              questions: [{ number: 1, prompt: 'Max books allowed', acceptedAnswers: ['12'] }],
            },
          ],
        },
      ],
    },
    'listening',
    { audioUrl: 'https://example.com/audio.mp3' }
  );
  assert.equal(listening.module, 'listening');
  if (listening.module === 'listening') {
    assert.equal(listening.audioUrl, 'https://example.com/audio.mp3');
    assert.equal(listening.sections[0].audioUrl, 'https://example.com/audio.mp3');
    assert.deepEqual(validateTestPack(listening), []);
  }

  const writing = normalizeExtractedTest(
    {
      title: 'Academic Writing Mock 2',
      tasks: [
        { taskNumber: 1, prompt: 'Summarise the bar chart.', sampleResponse: 'The chart illustrates...' },
        { taskNumber: 2, prompt: 'Discuss both views and give your opinion.' },
      ],
    },
    'writing'
  );
  assert.equal(writing.module, 'writing');
  assert.equal(writing.totalQuestions, 2);
  assert.deepEqual(validateTestPack(writing), []);

  const speaking = normalizeExtractedTest(
    {
      title: 'Speaking Mock 1',
      part1: { topic: 'Hometown', questions: [{ text: 'Where are you from?' }] },
      part2: { cueCardTitle: 'Describe a useful skill', prompts: ['What it is', 'How you learned it'] },
      part3: { topic: 'Skills in modern society', questions: [{ text: 'Are practical skills valued?' }] },
    },
    'speaking'
  );
  assert.equal(speaking.module, 'speaking');
  assert.equal(speaking.totalQuestions, 3);
  assert.deepEqual(validateTestPack(speaking), []);
});
