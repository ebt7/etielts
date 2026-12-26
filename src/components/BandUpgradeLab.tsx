import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Columns2,
  Copy,
  Rows2,
  Sparkles,
} from 'lucide-react';
import {
  detectLiveBandUpgrades,
  getCuratedUpgradesByCategory,
  type BandUpgradePair,
  type IeltsCriterion,
  type UpgradeCategory,
} from '../utils/bandUpgradeDiff';
import type { ThemePalette } from '../utils/themeTokens';

export type DiffViewMode = 'side-by-side' | 'split';
export type UpgradeFilterTab = 'recommended' | UpgradeCategory | 'all';

interface BandUpgradeLabProps {
  context: UpgradeCategory;
  userText: string;
  taskLabel?: string;
  palette: ThemePalette;
}

const CRITERION_STYLES: Record<
  IeltsCriterion,
  { light: string; dark: string }
> = {
  'Lexical Resource': {
    light: 'bg-[#0d9488]/10 text-[#0f766e] border-[#0d9488]/30',
    dark: 'bg-teal-950/70 text-teal-200 border-teal-400/50',
  },
  'Coherence & Cohesion': {
    light: 'bg-sky-50 text-sky-800 border-sky-200',
    dark: 'bg-sky-950/70 text-sky-200 border-sky-400/50',
  },
  'Grammatical Range': {
    light: 'bg-amber-50 text-amber-900 border-amber-300/80',
    dark: 'bg-amber-950/70 text-amber-200 border-amber-400/50',
  },
};

async function copyTextSafe(text: string): Promise<boolean> {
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

export function BandUpgradeLab({
  context,
  userText,
  taskLabel,
  palette,
}: BandUpgradeLabProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [viewMode, setViewMode] = useState<DiffViewMode>('side-by-side');
  const [filterTab, setFilterTab] = useState<UpgradeFilterTab>('recommended');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isDarkContrast = palette.appBg.includes('bg-black');

  const livePairs = useMemo(
    () => detectLiveBandUpgrades(userText, context, 6),
    [userText, context]
  );

  const curatedForContext = useMemo(
    () => getCuratedUpgradesByCategory(context),
    [context]
  );

  const displayedPairs: BandUpgradePair[] = useMemo(() => {
    if (filterTab === 'recommended') {
      return [...livePairs, ...curatedForContext];
    }
    if (filterTab === 'all') {
      return [...livePairs, ...getCuratedUpgradesByCategory('all')];
    }
    return getCuratedUpgradesByCategory(filterTab);
  }, [filterTab, livePairs, curatedForContext]);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const handleCopySingle = async (pair: BandUpgradePair) => {
    const ok = await copyTextSafe(pair.band9Plain);
    if (ok) setCopiedId(pair.id);
  };

  const handleCopyAllVisible = async () => {
    const bundle = displayedPairs
      .slice(0, 8)
      .map((p, idx) => `${idx + 1}. ${p.band9Plain}`)
      .join('\n\n');
    if (!bundle) return;
    const ok = await copyTextSafe(bundle);
    if (ok) setCopiedId('all-visible');
  };

  const weakPanelClass = isDarkContrast
    ? 'bg-amber-950/30 border-amber-500/50 text-white'
    : 'bg-amber-50/75 border-amber-300/80 text-slate-900';

  const weakHighlightClass = isDarkContrast
    ? 'box-decoration-clone bg-rose-900/75 text-rose-100 line-through decoration-rose-300 px-1 py-0.5 rounded font-medium'
    : 'box-decoration-clone bg-rose-100/90 text-rose-900 line-through decoration-rose-500/80 px-1 py-0.5 rounded font-medium';

  const strongPanelClass = isDarkContrast
    ? 'bg-[#0d9488]/20 border-[#0d9488]/65 text-white'
    : 'bg-[#0d9488]/[0.08] border-[#0d9488]/35 text-slate-950';

  const strongHighlightClass = isDarkContrast
    ? 'box-decoration-clone bg-teal-900/85 text-teal-100 border border-teal-400/50 px-1.5 py-0.5 rounded font-semibold'
    : 'box-decoration-clone bg-teal-100/90 text-[#0f766e] border border-[#0d9488]/30 px-1.5 py-0.5 rounded font-semibold';

  const renderSegments = (
    segments: BandUpgradePair['band7Segments'],
    mode: 'band7' | 'band9'
  ) => (
    <p className="text-sm leading-relaxed">
      {segments.map((seg, i) => {
        if (!seg.highlight) {
          return <span key={i}>{seg.text}</span>;
        }
        return (
          <span
            key={i}
            className={mode === 'band7' ? weakHighlightClass : strongHighlightClass}
          >
            {seg.text}
          </span>
        );
      })}
    </p>
  );

  return (
    <section
      aria-label="Band 7 vs Band 9 Upgrade Lab"
      data-testid="band-upgrade-lab"
      className={`border ${palette.border} ${palette.surfaceBg} rounded-lg overflow-hidden`}
    >
      {/* Top Studio Header */}
      <div
        className={`${palette.headerBg} ${palette.border} border-b px-5 py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0f766e] text-white shrink-0"
              aria-hidden="true"
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-base font-bold tracking-tight">
              Band 7 vs Band 9 Upgrade Lab
            </h2>
          </div>
          <p className={`text-xs ${palette.textMuted}`}>
            {taskLabel && (
              <>
                <span className={`font-semibold ${palette.textPrimary}`}>{taskLabel}</span>
                {' · '}
              </>
            )}
            {livePairs.length > 0 ? (
              <>
                <span
                  className={`font-semibold tabular-nums ${
                    isDarkContrast ? 'text-teal-300' : 'text-[#0f766e]'
                  }`}
                >
                  {livePairs.length} live {livePairs.length === 1 ? 'upgrade' : 'upgrades'}
                </span>{' '}
                detected from your response · 15-phrase C1/C2 transformation bank
              </>
            ) : (
              <>Curated C1/C2 transformations &amp; live essay/transcript phrasing detector</>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {/* Side-by-Side Diff vs Split View Toggle */}
          <div
            role="group"
            aria-label="Diff layout toggle"
            className={`inline-flex items-center p-0.5 rounded-md border ${palette.border} ${palette.surfaceBg}`}
          >
            <button
              type="button"
              data-testid="upgrade-mode-side-by-side"
              aria-pressed={viewMode === 'side-by-side'}
              onClick={() => setViewMode('side-by-side')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'side-by-side'
                  ? 'bg-[#0f766e] text-white'
                  : `${palette.textMuted} hover:opacity-80`
              }`}
            >
              <Columns2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Side-by-Side Diff</span>
            </button>
            <button
              type="button"
              data-testid="upgrade-mode-split"
              aria-pressed={viewMode === 'split'}
              onClick={() => setViewMode('split')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-[#0f766e] text-white'
                  : `${palette.textMuted} hover:opacity-80`
              }`}
            >
              <Rows2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Split View</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="copy-all-band9-btn"
            onClick={handleCopyAllVisible}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap min-h-[34px]`}
          >
            {copiedId === 'all-visible' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0d9488]" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Band 9 Rewrite</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-testid="band-upgrade-lab-toggle"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-md border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap min-h-[34px]`}
          >
            <span>{isExpanded ? 'Hide' : 'Show'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-5 space-y-5">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Upgrade library categories"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  {
                    id: 'recommended',
                    label:
                      livePairs.length > 0
                        ? `Live + ${taskLabel || 'Recommended'} (${livePairs.length + curatedForContext.length})`
                        : `Recommended (${curatedForContext.length})`,
                  },
                  { id: 'writing_task_1', label: 'Task 1 Trends (5)' },
                  { id: 'writing_task_2', label: 'Task 2 Essays (5)' },
                  { id: 'speaking', label: 'Speaking Fluency (5)' },
                  { id: 'all', label: 'All Transformations (15)' },
                ] as const
              ).map((tab) => {
                const active = filterTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`upgrade-tab-${tab.id}`}
                    onClick={() => setFilterTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0f766e] text-white border-[#0f766e]'
                        : `${palette.headerBg} ${palette.border} ${palette.textMuted} ${palette.optionHover}`
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className={`text-xs ${palette.textMuted} tabular-nums`}>
              Showing {displayedPairs.length}{' '}
              {displayedPairs.length === 1 ? 'comparison' : 'comparisons'}
            </div>
          </div>

          {/* Empty Live Scan Notice when user text has no Band 6-7 hits */}
          {filterTab === 'recommended' && livePairs.length === 0 && (
            <div
              data-testid="upgrade-live-empty-note"
              className={`border ${palette.border} ${palette.headerBg} rounded-md px-4 py-2.5 text-xs ${palette.textMuted}`}
            >
              {userText.trim().length > 0
                ? 'No overused Band 6.5–7.0 clichés (like "very important", "nowadays", or "a lot of") were flagged in your text — compare your phrasing against these curated Band 9 benchmarks below.'
                : 'Submit or record a fuller response to trigger automatic sentence-level Band 7 → Band 9 rewrites, or study the curated examples below.'}
            </div>
          )}

          {/* Diff Comparison Cards */}
          <div className="space-y-4">
            {displayedPairs.map((pair) => {
              const criterionClass = isDarkContrast
                ? CRITERION_STYLES[pair.criterion].dark
                : CRITERION_STYLES[pair.criterion].light;

              return (
                <article
                  key={pair.id}
                  data-testid={
                    pair.source === 'live'
                      ? 'band-upgrade-live-card'
                      : 'band-upgrade-curated-card'
                  }
                  className={`border ${palette.border} rounded-lg overflow-hidden`}
                >
                  {/* Card Meta Header */}
                  <div
                    className={`${palette.headerBg} ${palette.border} border-b px-4 py-2.5 flex flex-wrap items-center justify-between gap-2`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-bold">{pair.title}</span>
                      <span className={`hidden sm:inline ${palette.textMuted}`} aria-hidden="true">
                        ·
                      </span>
                      <span
                        className={
                          pair.source === 'live'
                            ? `font-semibold ${
                                isDarkContrast ? 'text-teal-300' : 'text-[#0f766e]'
                              }`
                            : palette.textMuted
                        }
                      >
                        {pair.source === 'live'
                          ? 'Detected in Your Submission'
                          : 'Curated Band 9 Benchmark'}
                      </span>
                    </div>

                    <button
                      type="button"
                      data-testid={`copy-band9-${pair.id}`}
                      onClick={() => handleCopySingle(pair)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                    >
                      {copiedId === pair.id ? (
                        <>
                          <Check className="w-3 h-3 text-[#0d9488]" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy Band 9 Rewrite</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Card Comparison Body */}
                  {viewMode === 'side-by-side' ? (
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                      {/* Left Card: Standard / Band 6.5-7.0 */}
                      <div
                        className={`border rounded-md p-4 flex flex-col justify-between gap-2 ${weakPanelClass}`}
                      >
                        <div className="space-y-2">
                          <div
                            className={`flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider ${
                              isDarkContrast ? 'text-amber-300' : 'text-amber-800'
                            }`}
                          >
                            <span>Standard · Band 6.5–7.0 Style</span>
                          </div>
                          {renderSegments(pair.band7Segments, 'band7')}
                        </div>
                      </div>

                      {/* Right Card: Polished Band 9 Upgrade */}
                      <div
                        className={`border rounded-md p-4 flex flex-col justify-between gap-2 ${strongPanelClass}`}
                      >
                        <div className="space-y-2">
                          <div
                            className={`flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider ${
                              isDarkContrast ? 'text-teal-300' : 'text-[#0f766e]'
                            }`}
                          >
                            <span>Polished Band 9 Upgrade</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 hidden md:inline shrink-0 opacity-75"
                              aria-hidden="true"
                            />
                          </div>
                          {renderSegments(pair.band9Segments, 'band9')}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Split View: Unified Vertical Stack with Explicit Delta Arrow */
                    <div className="p-4 space-y-2.5">
                      <div className={`border rounded-md p-3.5 space-y-1.5 ${weakPanelClass}`}>
                        <div
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isDarkContrast ? 'text-amber-300' : 'text-amber-800'
                          }`}
                        >
                          Before · Band 6.5–7.0 Draft
                        </div>
                        {renderSegments(pair.band7Segments, 'band7')}
                      </div>

                      <div className="flex items-center justify-center py-0.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${palette.border} ${palette.headerBg} ${palette.textMuted}`}
                        >
                          <ArrowDown className="w-3 h-3 text-[#0d9488]" aria-hidden="true" />
                          <span>Upgraded to C1/C2 Band 9</span>
                        </span>
                      </div>

                      <div className={`border rounded-md p-3.5 space-y-1.5 ${strongPanelClass}`}>
                        <div
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isDarkContrast ? 'text-teal-300' : 'text-[#0f766e]'
                          }`}
                        >
                          After · Band 9 Rewrite
                        </div>
                        {renderSegments(pair.band9Segments, 'band9')}
                      </div>
                    </div>
                  )}

                  {/* Footer: 1-line "Why this scores higher" + IELTS Criterion Pill */}
                  <div
                    className={`${palette.headerBg} ${palette.border} border-t px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs`}
                  >
                    <p className={`${palette.textMuted} leading-relaxed`}>
                      <strong className={palette.textPrimary}>
                        Why this scores higher:{' '}
                      </strong>
                      {pair.whyHigher}
                    </p>
                    <span
                      className={`inline-flex items-center self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap shrink-0 ${criterionClass}`}
                    >
                      {pair.criterion}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
