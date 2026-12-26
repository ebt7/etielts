import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildExpertQuestionMessage,
  buildLandingReviewMessage,
  buildSpeakingReviewMessage,
  buildWhatsAppUrl,
  buildWritingReviewMessage,
  EXPERT_WHATSAPP_NUMBER,
  sanitizeWhatsAppNumber,
} from './whatsapp.ts';

test('sanitizeWhatsAppNumber strips formatting and falls back to default', () => {
  assert.equal(sanitizeWhatsAppNumber('+880 1810-174792'), '8801810174792');
  assert.equal(sanitizeWhatsAppNumber(''), EXPERT_WHATSAPP_NUMBER);
  assert.equal(sanitizeWhatsAppNumber('   '), EXPERT_WHATSAPP_NUMBER);
  assert.equal(sanitizeWhatsAppNumber('abc'), EXPERT_WHATSAPP_NUMBER);
  assert.equal(sanitizeWhatsAppNumber(undefined), EXPERT_WHATSAPP_NUMBER);
});

test('buildWhatsAppUrl encodes newlines and punctuation safely', () => {
  const msg = 'Hi ET IELTS Expert Teacher! I have a question about Writing:\n\nHow do I structure Task 2?';
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith(`https://wa.me/${EXPERT_WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
  assert.equal(decoded, msg);

  const customUrl = buildWhatsAppUrl('Hello!', '+44 7700 900123');
  assert.ok(customUrl.startsWith('https://wa.me/447700900123?text=Hello!'));
});

test('buildExpertQuestionMessage handles typed and empty questions', () => {
  assert.equal(
    buildExpertQuestionMessage('Reading', 'How do I solve True/False/Not Given?'),
    'Hi ET IELTS Expert Teacher! I have a question about Reading:\n\nHow do I solve True/False/Not Given?'
  );
  assert.equal(
    buildExpertQuestionMessage('Listening', '   '),
    'Hi ET IELTS Expert Teacher! I have a question about Listening. Could you please guide me?'
  );
});

test('buildLandingReviewMessage handles typed note and empty note', () => {
  assert.equal(
    buildLandingReviewMessage('Writing', 'Here is my introduction paragraph.'),
    "Hi ET IELTS Teacher, I'd like a human review for Writing. Here is my note / answer:\n\nHere is my introduction paragraph."
  );
  assert.equal(
    buildLandingReviewMessage('Speaking', ''),
    "Hi ET IELTS Teacher, I'd like a human review for Speaking. Please guide me on how to improve!"
  );
});

test('buildWritingReviewMessage includes test number, word counts, and band score', () => {
  const msg = buildWritingReviewMessage({
    testTitle: 'Writing Mock Test 3',
    testNumber: 3,
    task1Words: 178,
    task2Words: 284,
    overallBand: 6.5,
    task1Band: 6.0,
    task2Band: 7.0,
  });
  assert.equal(
    msg,
    "Hi ET IELTS Teacher, I'd like a human review for Writing Mock Test 3. My auto-graded score is Band 6.5 (Task 1: 178 words, Band 6.0; Task 2: 284 words, Band 7.0). Please guide me on how to improve!"
  );

  const noScoreMsg = buildWritingReviewMessage({
    testTitle: 'Academic Writing Set A',
    task1Words: 150,
    task2Words: 250,
  });
  assert.equal(
    noScoreMsg,
    "Hi ET IELTS Teacher, I'd like a human review for Academic Writing Set A (Task 1: 150 words; Task 2: 250 words). Please guide me on how to improve!"
  );
});

test('buildSpeakingReviewMessage includes test label, cue card topic, and band score', () => {
  const msg = buildSpeakingReviewMessage({
    testTitle: 'Speaking Test 2',
    testNumber: 2,
    cueCardTitle: 'Describe a memorable journey you made',
    overallBand: 7.0,
  });
  assert.equal(
    msg,
    "Hi ET IELTS Teacher, I'd like a human review for Speaking Mock Test 2 (Cue Card: Describe a memorable journey you made). My auto-graded score is Band 7.0. Please guide me on how to improve!"
  );

  const withoutBand = buildSpeakingReviewMessage({
    testTitle: 'Speaking Mock 1',
    cueCardTitle: 'Describe a book you enjoyed',
    overallBand: null,
  });
  assert.equal(
    withoutBand,
    "Hi ET IELTS Teacher, I'd like a human review for Speaking Mock 1 (Cue Card: Describe a book you enjoyed). Please guide me on how to improve!"
  );
});
