import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chunkTextIntoParagraphs,
  createCustomDoc,
  editDistance,
  queryIeltsKnowledge,
  tokenize,
} from './ieltsKnowledgeEngine.js';

test('tokenize removes stopwords and punctuation cleanly', () => {
  const tokens = tokenize("What's on ET IELTS? Tips for True/False/Not Given!");
  assert.ok(tokens.includes('et'));
  assert.ok(tokens.includes('ielts'));
  assert.ok(tokens.includes('true'));
  assert.ok(tokens.includes('false'));
  assert.ok(tokens.includes('given'));
  assert.ok(!tokens.includes('for'));
  assert.ok(!tokens.includes('on'));
});

test('editDistance handles small typos accurately', () => {
  assert.equal(editDistance('headings', 'hedngs'), 2);
  assert.equal(editDistance('speaking', 'speking'), 1);
  assert.equal(editDistance('score', 'score'), 0);
});

test('queryIeltsKnowledge finds ET IELTS overview for starter prompt', () => {
  const res = queryIeltsKnowledge("What's on ET IELTS?");
  assert.equal(res.matched, true);
  assert.ok(res.results.length >= 1);
  assert.equal(res.results[0].id, 'et-overview');
  assert.equal(res.results[0].source, 'ET IELTS Guide');
});

test('queryIeltsKnowledge handles acronyms like tfng vs ynng', () => {
  const res = queryIeltsKnowledge('tfng vs ynng tricks');
  assert.equal(res.matched, true);
  assert.equal(res.results[0].id, 'reading-tfng-ynng');
});

test('queryIeltsKnowledge handles misspelled queries via fuzzy matching', () => {
  const res = queryIeltsKnowledge('matchng hedngs stratgy');
  assert.equal(res.matched, true);
  assert.equal(res.results[0].id, 'reading-matching-headings');
});

test('queryIeltsKnowledge finds Writing Task 2 grading criteria', () => {
  const res = queryIeltsKnowledge('How is Writing Task 2 graded?');
  assert.equal(res.matched, true);
  assert.equal(res.results[0].id, 'writing-task2-criteria');
});

test('queryIeltsKnowledge finds Speaking Part 2 cue card strategy', () => {
  const res = queryIeltsKnowledge('Speaking Part 2 strategy');
  assert.equal(res.matched, true);
  assert.equal(res.results[0].id, 'speaking-part2-cuecard');
});

test('queryIeltsKnowledge finds Band Score conversion guide', () => {
  const res = queryIeltsKnowledge('band score calculator rounding rules');
  assert.equal(res.matched, true);
  assert.equal(res.results[0].id, 'band-score-calculator');
});

test('queryIeltsKnowledge returns fallback with clickable suggestions for unmatched queries', () => {
  const res = queryIeltsKnowledge('xyzzy999qqq blorb');
  assert.equal(res.matched, false);
  assert.equal(res.results.length, 0);
  assert.ok(Array.isArray(res.suggestions) && res.suggestions.length >= 3);
  assert.ok(typeof res.fallbackText === 'string' && res.fallbackText.length > 0);
});

test('custom notes are chunked and searched alongside built-in knowledge', () => {
  const noteText =
    'Personal Grammar Reminder:\n\nAlways allocate exactly seven minutes to inspect singular-plural concord and definite article usage across your conclusion paragraph.';
  const chunks = chunkTextIntoParagraphs(noteText);
  assert.equal(chunks.length, 2);

  const customDoc = createCustomDoc({
    title: 'Estiak Proofreading Checklist',
    content: noteText,
    fileName: 'checklist.md',
  });
  const res = queryIeltsKnowledge('singular-plural concord definite article', [
    customDoc,
  ]);
  assert.equal(res.matched, true);
  assert.equal(res.results[0].isCustom, true);
  assert.equal(res.results[0].source, 'checklist.md');
  assert.ok(res.results[0].content.includes('seven minutes'));
});
