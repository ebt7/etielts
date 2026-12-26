export type VaultItemSourceType = 'thought_bridge' | 'desi_mistake';

export interface VocabVaultItem {
  id: string;
  sourceType: VaultItemSourceType;
  categoryLabel: string;
  originalText: string;
  upgradedText: string;
  banglaExplanation: string;
  savedAt: string;
}

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const VOCAB_VAULT_STORAGE_KEY = 'et_ielts_vocab_vault_v1';

function getBrowserStorage(): KeyValueStorage | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  return window.localStorage;
}

function isValidVaultItem(value: unknown): value is VocabVaultItem {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    (candidate.sourceType === 'thought_bridge' ||
      candidate.sourceType === 'desi_mistake') &&
    typeof candidate.categoryLabel === 'string' &&
    typeof candidate.originalText === 'string' &&
    typeof candidate.upgradedText === 'string' &&
    typeof candidate.banglaExplanation === 'string' &&
    typeof candidate.savedAt === 'string'
  );
}

export function loadVocabVault(
  storage: KeyValueStorage | null = getBrowserStorage()
): VocabVaultItem[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(VOCAB_VAULT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidVaultItem);
  } catch {
    return [];
  }
}

export function saveVocabVault(
  items: VocabVaultItem[],
  storage: KeyValueStorage | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(VOCAB_VAULT_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / privacy mode errors cleanly
  }
}

export function addVaultItem(
  items: VocabVaultItem[],
  newItem: Omit<VocabVaultItem, 'savedAt'> & { savedAt?: string }
): VocabVaultItem[] {
  if (items.some((item) => item.id === newItem.id)) {
    return items;
  }
  const entry: VocabVaultItem = {
    ...newItem,
    savedAt: newItem.savedAt ?? new Date().toISOString(),
  };
  return [entry, ...items];
}

export function removeVaultItem(
  items: VocabVaultItem[],
  id: string
): VocabVaultItem[] {
  return items.filter((item) => item.id !== id);
}

export function isInVault(items: VocabVaultItem[], id: string): boolean {
  return items.some((item) => item.id === id);
}

export function clearVocabVault(
  storage: KeyValueStorage | null = getBrowserStorage()
): VocabVaultItem[] {
  if (storage) {
    try {
      storage.removeItem(VOCAB_VAULT_STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  }
  return [];
}

export function formatVaultItemCopyText(item: VocabVaultItem): string {
  return item.upgradedText;
}
