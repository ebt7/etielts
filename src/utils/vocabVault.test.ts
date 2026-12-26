import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addVaultItem,
  clearVocabVault,
  formatVaultItemCopyText,
  isInVault,
  loadVocabVault,
  removeVaultItem,
  saveVocabVault,
  VOCAB_VAULT_STORAGE_KEY,
  type KeyValueStorage,
  type VocabVaultItem,
} from './vocabVault.ts';

function createMemoryStorage(): KeyValueStorage {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

const sampleBridgeItem: Omit<VocabVaultItem, 'savedAt'> = {
  id: 'tb-wt2-01',
  sourceType: 'thought_bridge',
  categoryLabel: 'Writing Task 2',
  originalText: 'Nowadays people are very busy.',
  upgradedText:
    "In today's fast-paced world, individuals are increasingly pressed for time.",
  banglaExplanation: '"Very busy"-এর বদলে একাডেমিক collocation ব্যবহার করা হয়েছে।',
};

const sampleMistakeItem: Omit<VocabVaultItem, 'savedAt'> = {
  id: 'dm-01',
  sourceType: 'desi_mistake',
  categoryLabel: 'Redundant Preposition',
  originalText: 'Let us discuss about the problem.',
  upgradedText: 'Let us discuss the problem.',
  banglaExplanation: '"Discuss" এর পরে "about" বসে না।',
};

test('addVaultItem inserts new items and deduplicates by id', () => {
  let list: VocabVaultItem[] = [];
  list = addVaultItem(list, sampleBridgeItem);
  assert.equal(list.length, 1);
  assert.equal(isInVault(list, 'tb-wt2-01'), true);

  list = addVaultItem(list, sampleBridgeItem);
  assert.equal(list.length, 1);

  list = addVaultItem(list, sampleMistakeItem);
  assert.equal(list.length, 2);
  assert.equal(list[0].id, 'dm-01');
});

test('removeVaultItem removes matching item cleanly', () => {
  let list: VocabVaultItem[] = [];
  list = addVaultItem(list, sampleBridgeItem);
  list = addVaultItem(list, sampleMistakeItem);
  list = removeVaultItem(list, 'tb-wt2-01');
  assert.equal(list.length, 1);
  assert.equal(isInVault(list, 'tb-wt2-01'), false);
  assert.equal(isInVault(list, 'dm-01'), true);
});

test('saveVocabVault, loadVocabVault, and clearVocabVault persist accurately', () => {
  const storage = createMemoryStorage();
  let list: VocabVaultItem[] = [];
  list = addVaultItem(list, { ...sampleBridgeItem, savedAt: '2026-12-26T00:00:00.000Z' });
  saveVocabVault(list, storage);

  const loaded = loadVocabVault(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, 'tb-wt2-01');
  assert.equal(formatVaultItemCopyText(loaded[0]), sampleBridgeItem.upgradedText);

  storage.setItem(VOCAB_VAULT_STORAGE_KEY, '{corrupt-json');
  assert.deepEqual(loadVocabVault(storage), []);

  const cleared = clearVocabVault(storage);
  assert.deepEqual(cleared, []);
  assert.deepEqual(loadVocabVault(storage), []);
});
