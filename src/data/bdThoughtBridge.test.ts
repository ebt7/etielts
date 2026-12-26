import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DESI_MISTAKE_ITEMS,
  THOUGHT_BRIDGE_ITEMS,
} from './bdThoughtBridge.ts';

test('THOUGHT_BRIDGE_ITEMS has 15–20 balanced Bangla-to-English items', () => {
  assert.ok(
    THOUGHT_BRIDGE_ITEMS.length >= 15 && THOUGHT_BRIDGE_ITEMS.length <= 20,
    `Expected 15–20 items, got ${THOUGHT_BRIDGE_ITEMS.length}`
  );

  const ids = new Set<string>();
  const categoryCounts = new Map<string, number>();

  for (const item of THOUGHT_BRIDGE_ITEMS) {
    assert.ok(!ids.has(item.id), `Duplicate id: ${item.id}`);
    ids.add(item.id);
    assert.ok(item.banglaThought.trim().length > 0);
    assert.ok(item.basicTranslation.trim().length > 0);
    assert.ok(item.upgradedVersion.trim().length > 0);
    assert.ok(item.banglaExplanation.trim().length > 0);
    categoryCounts.set(
      item.category,
      (categoryCounts.get(item.category) ?? 0) + 1
    );
  }

  assert.ok((categoryCounts.get('writing_task_2') ?? 0) >= 4);
  assert.ok((categoryCounts.get('speaking_fluency') ?? 0) >= 4);
  assert.ok((categoryCounts.get('linking_words') ?? 0) >= 4);
});

test('DESI_MISTAKE_ITEMS has 12–15 classic Bangladeshi English mistakes', () => {
  assert.ok(
    DESI_MISTAKE_ITEMS.length >= 12 && DESI_MISTAKE_ITEMS.length <= 15,
    `Expected 12–15 items, got ${DESI_MISTAKE_ITEMS.length}`
  );

  const ids = new Set<string>();
  for (const item of DESI_MISTAKE_ITEMS) {
    assert.ok(!ids.has(item.id), `Duplicate id: ${item.id}`);
    ids.add(item.id);
    assert.ok(item.wrong.trim().length > 0);
    assert.ok(item.correct.trim().length > 0);
    assert.notEqual(item.wrong, item.correct);
    assert.ok(item.banglaExplanation.trim().length > 0);
  }

  const combined = DESI_MISTAKE_ITEMS.map((m) =>
    `${m.wrong} ${m.categoryLabel}`.toLowerCase()
  ).join(' | ');

  assert.ok(combined.includes('discuss about'));
  assert.ok(combined.includes('return back'));
  assert.ok(combined.includes('he / she'));
  assert.ok(combined.includes('articles'));
  assert.ok(combined.includes('cousin brother'));
  assert.ok(combined.includes('more better'));
  assert.ok(combined.includes('give the ielts exam'));
});
