import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Copy,
  Languages,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import {
  DESI_MISTAKE_ITEMS,
  THOUGHT_BRIDGE_CATEGORY_LABELS,
  THOUGHT_BRIDGE_ITEMS,
  type ThoughtBridgeCategory,
} from '../data/bdThoughtBridge';
import type { ContrastTheme } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';
import {
  addVaultItem,
  clearVocabVault,
  formatVaultItemCopyText,
  isInVault,
  loadVocabVault,
  removeVaultItem,
  saveVocabVault,
  type VocabVaultItem,
} from '../utils/vocabVault';

export type ThoughtBridgeTab = 'bridge' | 'mistakes' | 'vault';

interface BDThoughtBridgeToolProps {
  isOpen: boolean;
  initialTab?: ThoughtBridgeTab;
  initialCategory?: ThoughtBridgeCategory;
  onClose: () => void;
  contrast: ContrastTheme;
  palette: ThemePalette;
}

const CATEGORY_ORDER: ThoughtBridgeCategory[] = [
  'all',
  'writing_task_2',
  'speaking_fluency',
  'linking_words',
];

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export function BDThoughtBridgeTool({
  isOpen,
  initialTab = 'bridge',
  initialCategory = 'all',
  onClose,
  contrast,
  palette,
}: BDThoughtBridgeToolProps) {
  const [activeTab, setActiveTab] = useState<ThoughtBridgeTab>(initialTab);
  const [selectedCategory, setSelectedCategory] =
    useState<ThoughtBridgeCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [vaultItems, setVaultItems] = useState<VocabVaultItem[]>(() =>
    loadVocabVault()
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setSelectedCategory(initialCategory);
    setSearchQuery('');
    setVaultItems(loadVocabVault());
  }, [isOpen, initialTab, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredBridgeItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return THOUGHT_BRIDGE_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      return (
        item.banglaThought.toLowerCase().includes(query) ||
        item.basicTranslation.toLowerCase().includes(query) ||
        item.upgradedVersion.toLowerCase().includes(query) ||
        item.banglaExplanation.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const filteredMistakeItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return DESI_MISTAKE_ITEMS;
    return DESI_MISTAKE_ITEMS.filter(
      (item) =>
        item.wrong.toLowerCase().includes(query) ||
        item.correct.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.banglaExplanation.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredVaultItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return vaultItems;
    return vaultItems.filter(
      (item) =>
        item.originalText.toLowerCase().includes(query) ||
        item.upgradedText.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.banglaExplanation.toLowerCase().includes(query)
    );
  }, [vaultItems, searchQuery]);

  if (!isOpen) return null;

  const updateVault = (next: VocabVaultItem[]) => {
    setVaultItems(next);
    saveVocabVault(next);
  };

  const handleCopy = async (id: string, text: string) => {
    await copyTextToClipboard(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  const handleToggleBridgeVault = (
    item: (typeof THOUGHT_BRIDGE_ITEMS)[number]
  ) => {
    if (isInVault(vaultItems, item.id)) {
      updateVault(removeVaultItem(vaultItems, item.id));
    } else {
      updateVault(
        addVaultItem(vaultItems, {
          id: item.id,
          sourceType: 'thought_bridge',
          categoryLabel: THOUGHT_BRIDGE_CATEGORY_LABELS[item.category],
          originalText: item.basicTranslation,
          upgradedText: item.upgradedVersion,
          banglaExplanation: item.banglaExplanation,
        })
      );
    }
  };

  const handleToggleMistakeVault = (
    item: (typeof DESI_MISTAKE_ITEMS)[number]
  ) => {
    if (isInVault(vaultItems, item.id)) {
      updateVault(removeVaultItem(vaultItems, item.id));
    } else {
      updateVault(
        addVaultItem(vaultItems, {
          id: item.id,
          sourceType: 'desi_mistake',
          categoryLabel: item.categoryLabel,
          originalText: item.wrong,
          upgradedText: item.correct,
          banglaExplanation: item.banglaExplanation,
        })
      );
    }
  };

  const handleClearVault = () => {
    setVaultItems(clearVocabVault());
  };

  const shellSurface = isYellow
    ? 'bg-[#090800] border-yellow-600 text-[#FEF08A]'
    : isDark
      ? 'bg-[#0d1117] border-slate-700 text-slate-100'
      : 'bg-white border-slate-200 text-slate-900';

  const cardSurface = isYellow
    ? 'bg-[#121000] border-yellow-700/80'
    : isDark
      ? 'bg-[#141b24] border-slate-700/90'
      : 'bg-white border-slate-200/95 shadow-[0_1px_2px_rgba(15,23,42,0.04)]';

  const mutedText = isYellow
    ? 'text-yellow-200/80'
    : isDark
      ? 'text-slate-400'
      : 'text-slate-600';

  const subtleDivider = isYellow
    ? 'border-yellow-700/60'
    : isDark
      ? 'border-slate-800'
      : 'border-slate-200';

  const activeTabClass = isYellow
    ? 'bg-[#FDE047] text-black border-[#FDE047]'
    : isDark
      ? 'bg-teal-500 text-slate-950 border-teal-500'
      : 'bg-[#0f766e] text-white border-[#0f766e]';

  const inactiveTabClass = isYellow
    ? 'bg-transparent text-[#FEF08A] border-yellow-700/70 hover:bg-[#1e1b00]'
    : isDark
      ? 'bg-transparent text-slate-300 border-slate-700 hover:bg-slate-800/80'
      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50';

  const upgradeBoxClass = isYellow
    ? 'bg-[#1b1900] border-yellow-500/60 text-[#FEF08A]'
    : isDark
      ? 'bg-teal-950/35 border-teal-500/40 text-teal-100'
      : 'bg-[#f0fdfa] border-[#0d9488]/30 text-slate-900';

  const upgradeLabelClass = isYellow
    ? 'text-[#FDE047]'
    : isDark
      ? 'text-teal-300'
      : 'text-[#0f766e]';

  const wrongBoxClass = isYellow
    ? 'bg-[#260e0e] border-red-400/70 text-[#FEF08A]'
    : isDark
      ? 'bg-rose-950/35 border-rose-500/45 text-rose-100'
      : 'bg-rose-50/90 border-rose-200 text-slate-900';

  const wrongLabelClass = isYellow
    ? 'text-red-300'
    : isDark
      ? 'text-rose-300'
      : 'text-rose-700';

  const primaryActionClass = isYellow
    ? 'bg-[#FDE047] text-black hover:bg-yellow-300 border-[#FDE047]'
    : isDark
      ? 'bg-teal-500 text-slate-950 hover:bg-teal-400 border-teal-500'
      : 'bg-[#0f766e] text-white hover:bg-[#0d9488] border-[#0f766e]';

  const savedButtonClass = isYellow
    ? 'bg-[#262200] text-[#FDE047] border-yellow-500 hover:bg-[#332e00]'
    : isDark
      ? 'bg-teal-950/60 text-teal-200 border-teal-500/60 hover:bg-teal-900/60'
      : 'bg-[#f0fdfa] text-[#0f766e] border-[#0d9488]/50 hover:bg-teal-100/70';

  const secondaryActionClass = isYellow
    ? 'bg-transparent text-[#FEF08A] border-yellow-700/80 hover:bg-[#1d1a00]'
    : isDark
      ? 'bg-slate-900/60 text-slate-200 border-slate-700 hover:bg-slate-800'
      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50';

  const scrollerBg = isYellow
    ? 'bg-[#090800]'
    : isDark
      ? 'bg-[#0d1117]'
      : 'bg-white';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bd-thought-bridge-title"
      data-testid="bd-thought-bridge-modal"
    >
      <div
        className={`relative z-10 isolate w-full max-w-5xl max-h-[94vh] sm:max-h-[90vh] flex flex-col rounded-xl border shadow-2xl overflow-hidden ${shellSurface}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between gap-3 px-4 sm:px-7 py-3.5 sm:py-5 border-b shrink-0 ${subtleDivider} ${scrollerBg}`}
        >
          <div className="space-y-1 min-w-0">
            <div className={`flex items-center gap-2 text-xs font-semibold ${upgradeLabelClass}`}>
              <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-bengali">বাংলা → Band 8+ English</span>
            </div>
            <h2
              id="bd-thought-bridge-title"
              className="font-display text-base sm:text-xl font-bold tracking-tight"
            >
              Bangla-to-English Thought Bridge &amp; Desi Mistake Fixer
            </h2>
            <p className={`hidden sm:block text-sm ${mutedText}`}>
              Transform natural Bangla thoughts into Band 8.0–9.0 academic phrasing,
              fix classic Bangladeshi English errors, and save upgrades to your local Vocab Vault.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Thought Bridge"
            data-testid="bd-thought-bridge-close"
            className={`p-2 rounded-lg border shrink-0 transition-colors cursor-pointer ${secondaryActionClass}`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs & Search */}
        <div
          className={`px-4 sm:px-7 py-2.5 sm:py-3.5 border-b shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3 ${subtleDivider} ${
            isYellow ? 'bg-[#100e00]' : isDark ? 'bg-[#10161e]' : 'bg-slate-50'
          }`}
        >
          <div
            role="tablist"
            aria-label="Thought Bridge sections"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bridge'}
              data-testid="tab-thought-bridge"
              onClick={() => setActiveTab('bridge')}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'bridge' ? activeTabClass : inactiveTabClass
              }`}
            >
              Thought Bridge ({THOUGHT_BRIDGE_ITEMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mistakes'}
              data-testid="tab-desi-mistakes"
              onClick={() => setActiveTab('mistakes')}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'mistakes' ? activeTabClass : inactiveTabClass
              }`}
            >
              Desi Mistake Fixer ({DESI_MISTAKE_ITEMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vault'}
              data-testid="tab-vocab-vault"
              onClick={() => setActiveTab('vault')}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'vault' ? activeTabClass : inactiveTabClass
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Saved Vault ({vaultItems.length})</span>
            </button>
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${mutedText}`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bangla or English..."
              aria-label="Search phrases and mistakes"
              data-testid="thought-bridge-search"
              className={`w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-lg border outline-none transition-colors ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
          </div>
        </div>

        {/* Category Filter Bar (Thought Bridge tab only) */}
        {activeTab === 'bridge' && (
          <div
            className={`px-4 sm:px-7 py-2 sm:py-3 border-b shrink-0 flex flex-wrap items-center gap-1.5 sm:gap-2 ${subtleDivider} ${scrollerBg}`}
            role="group"
            aria-label="Filter phrases by category"
          >
            {CATEGORY_ORDER.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  data-testid={`bridge-filter-${category}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? isYellow
                        ? 'bg-[#FDE047] text-black border-[#FDE047]'
                        : isDark
                          ? 'bg-teal-500/20 text-teal-200 border-teal-400'
                          : 'bg-[#f0fdfa] text-[#0f766e] border-[#0f766e]'
                      : inactiveTabClass
                  }`}
                >
                  {THOUGHT_BRIDGE_CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>
        )}

        {/* Scrollable Content */}
        <div className={`flex-1 min-h-0 overflow-y-auto cd-scroll px-4 sm:px-7 py-4 sm:py-5 ${scrollerBg}`}>
          {activeTab === 'bridge' && (
            <>
              {filteredBridgeItems.length === 0 ? (
                <div className={`text-center py-12 text-sm ${mutedText}`}>
                  No matching Bangla-to-English phrases found. Try clearing your search filter.
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-4"
                  data-testid="thought-bridge-list"
                >
                  {filteredBridgeItems.map((item) => {
                    const saved = isInVault(vaultItems, item.id);
                    const isCopied = copiedId === item.id;
                    return (
                      <article
                        key={item.id}
                        data-testid={`bridge-card-${item.id}`}
                        className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${cardSurface}`}
                      >
                        <div className="space-y-3.5">
                          <div className={`flex items-center justify-between gap-2 text-xs font-medium ${mutedText}`}>
                            <span>{THOUGHT_BRIDGE_CATEGORY_LABELS[item.category]}</span>
                            <span className="font-timer">{item.upgradedBand}</span>
                          </div>

                          {/* Bangla Thought */}
                          <div className="space-y-1">
                            <p className={`text-[11px] font-semibold uppercase tracking-wide ${mutedText}`}>
                              Natural Bangla Thought
                            </p>
                            <p className="font-bengali text-[15px] sm:text-base font-semibold leading-relaxed">
                              “{item.banglaThought}”
                            </p>
                          </div>

                          {/* Basic Translation */}
                          <div
                            className={`rounded-lg border px-3.5 py-2.5 space-y-0.5 ${
                              isYellow
                                ? 'bg-[#1a1800] border-yellow-800/70'
                                : isDark
                                  ? 'bg-slate-900/70 border-slate-700/80'
                                  : 'bg-slate-50 border-slate-200/80'
                            }`}
                          >
                            <p className={`text-[11px] font-semibold ${mutedText}`}>
                              Basic Translation · {item.basicBand}
                            </p>
                            <p className={`text-sm leading-relaxed ${mutedText}`}>
                              {item.basicTranslation}
                            </p>
                          </div>

                          {/* Upgraded Version */}
                          <div
                            className={`rounded-lg border px-3.5 py-3 space-y-1 ${upgradeBoxClass}`}
                          >
                            <p className={`text-[11px] font-bold uppercase tracking-wide ${upgradeLabelClass}`}>
                              Upgraded Academic / Natural · {item.upgradedBand}
                            </p>
                            <p className="text-sm sm:text-[15px] font-semibold leading-relaxed">
                              {item.upgradedVersion}
                            </p>
                          </div>

                          {/* Bangla Explanation */}
                          <p className={`font-bengali text-[13px] leading-relaxed ${mutedText}`}>
                            <strong className={upgradeLabelClass}>কেন ভালো: </strong>
                            {item.banglaExplanation}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className={`pt-3 border-t flex flex-wrap items-center gap-2 ${subtleDivider}`}>
                          <button
                            type="button"
                            data-testid={`copy-bridge-${item.id}`}
                            onClick={() => handleCopy(item.id, item.upgradedVersion)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${primaryActionClass}`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy Upgrade</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            data-testid={`save-bridge-${item.id}`}
                            aria-pressed={saved}
                            onClick={() => handleToggleBridgeVault(item)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              saved ? savedButtonClass : secondaryActionClass
                            }`}
                          >
                            {saved ? (
                              <>
                                <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Saved in Vault</span>
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Save to Vocab Vault</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'mistakes' && (
            <>
              {filteredMistakeItems.length === 0 ? (
                <div className={`text-center py-12 text-sm ${mutedText}`}>
                  No matching mistakes found. Try another search term.
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-4"
                  data-testid="desi-mistakes-list"
                >
                  {filteredMistakeItems.map((item) => {
                    const saved = isInVault(vaultItems, item.id);
                    const isCopied = copiedId === item.id;
                    return (
                      <article
                        key={item.id}
                        data-testid={`mistake-card-${item.id}`}
                        className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${cardSurface}`}
                      >
                        <div className="space-y-3">
                          <div className={`flex items-center justify-between gap-2 text-xs font-medium ${mutedText}`}>
                            <span>{item.categoryLabel}</span>
                          </div>

                          <div className="space-y-2">
                            {/* Wrong */}
                            <div className={`rounded-lg border px-3.5 py-2.5 space-y-0.5 ${wrongBoxClass}`}>
                              <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide ${wrongLabelClass}`}>
                                <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Wrong</span>
                              </div>
                              <p className="text-sm font-medium line-through decoration-rose-500/60 leading-relaxed">
                                {item.wrong}
                              </p>
                            </div>

                            <div className="flex justify-center" aria-hidden="true">
                              <ArrowRight className={`w-4 h-4 rotate-90 ${mutedText}`} />
                            </div>

                            {/* Correct */}
                            <div className={`rounded-lg border px-3.5 py-2.5 space-y-0.5 ${upgradeBoxClass}`}>
                              <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide ${upgradeLabelClass}`}>
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Correct</span>
                              </div>
                              <p className="text-sm font-semibold leading-relaxed">
                                {item.correct}
                              </p>
                            </div>
                          </div>

                          {/* Bangla Explanation */}
                          <p className={`font-bengali text-[13px] leading-relaxed ${mutedText}`}>
                            <strong className={upgradeLabelClass}>ব্যাখ্যা: </strong>
                            {item.banglaExplanation}
                          </p>

                          <p className={`text-xs italic ${mutedText}`}>
                            Example: “{item.exampleCorrect}”
                          </p>
                        </div>

                        {/* Actions */}
                        <div className={`pt-3 border-t flex flex-wrap items-center gap-2 ${subtleDivider}`}>
                          <button
                            type="button"
                            data-testid={`copy-mistake-${item.id}`}
                            onClick={() => handleCopy(item.id, item.correct)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${primaryActionClass}`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy Upgrade</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            data-testid={`save-mistake-${item.id}`}
                            aria-pressed={saved}
                            onClick={() => handleToggleMistakeVault(item)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              saved ? savedButtonClass : secondaryActionClass
                            }`}
                          >
                            {saved ? (
                              <>
                                <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Saved in Vault</span>
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Save to Vocab Vault</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'vault' && (
            <div className="space-y-4" data-testid="vocab-vault-panel">
              {vaultItems.length > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    Saved locally in your browser so your best expressions stay ready for exam day.
                  </p>
                  <button
                    type="button"
                    data-testid="clear-vocab-vault"
                    onClick={handleClearVault}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${secondaryActionClass}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear All</span>
                  </button>
                </div>
              )}

              {filteredVaultItems.length === 0 ? (
                <div
                  className={`rounded-xl border border-dashed p-10 text-center space-y-2 ${subtleDivider}`}
                >
                  <Bookmark className={`w-6 h-6 mx-auto ${mutedText}`} aria-hidden="true" />
                  <p className="text-sm font-semibold">
                    {vaultItems.length === 0
                      ? 'Your Vocab Vault is empty'
                      : 'No saved items match your search'}
                  </p>
                  <p className={`text-xs max-w-md mx-auto ${mutedText}`}>
                    {vaultItems.length === 0
                      ? 'Click "Save to Vocab Vault" on any Thought Bridge or Desi Mistake card to keep it here for quick revision.'
                      : 'Try clearing the search box to see all your saved expressions.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredVaultItems.map((item) => {
                    const isCopied = copiedId === item.id;
                    return (
                      <article
                        key={item.id}
                        data-testid={`vault-card-${item.id}`}
                        className={`rounded-xl border p-5 flex flex-col justify-between gap-3.5 ${cardSurface}`}
                      >
                        <div className="space-y-2.5">
                          <div className={`flex items-center justify-between gap-2 text-xs font-medium ${mutedText}`}>
                            <span>
                              {item.sourceType === 'thought_bridge'
                                ? 'Thought Bridge'
                                : 'Mistake Fix'}{' '}
                              · {item.categoryLabel}
                            </span>
                          </div>
                          <p className={`text-xs line-through ${mutedText}`}>
                            {item.originalText}
                          </p>
                          <div className={`rounded-lg border px-3.5 py-2.5 ${upgradeBoxClass}`}>
                            <p className="text-sm font-semibold leading-relaxed">
                              {item.upgradedText}
                            </p>
                          </div>
                          <p className={`font-bengali text-[13px] leading-relaxed ${mutedText}`}>
                            {item.banglaExplanation}
                          </p>
                        </div>

                        <div className={`pt-3 border-t flex items-center gap-2 ${subtleDivider}`}>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(item.id, formatVaultItemCopyText(item))
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${primaryActionClass}`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy Upgrade</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            data-testid={`remove-vault-${item.id}`}
                            onClick={() => updateVault(removeVaultItem(vaultItems, item.id))}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${secondaryActionClass}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
