import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { AnyIELTSTest, ContrastTheme, IELTSModule } from '../types/ielts';
import {
  findRecommendedTestForWeakness,
  getWeaknessDiagnosticRows,
  loadWeaknessDiagnostic,
  resetWeaknessDiagnostic,
} from '../utils/weaknessDiagnostic';

interface WeaknessHeatmapCardProps {
  tests: AnyIELTSTest[];
  diagnosticVersion: number;
  contrast?: ContrastTheme;
  currentTestId?: string;
  preferModule?: 'reading' | 'listening';
  variant?: 'dashboard' | 'results';
  onPracticeWeakness: (testId: string) => void;
  onStartModule?: (module: IELTSModule) => void;
  onDiagnosticReset?: () => void;
}

export function WeaknessHeatmapCard({
  tests,
  diagnosticVersion,
  contrast = 'black-on-white',
  currentTestId,
  preferModule,
  variant = 'results',
  onPracticeWeakness,
  onStartModule,
  onDiagnosticReset,
}: WeaknessHeatmapCardProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [localResetTick, setLocalResetTick] = useState(0);

  const isYellow = contrast === 'yellow-on-black';
  const isDark = contrast === 'white-on-black';

  const store = useMemo(
    () => loadWeaknessDiagnostic(),
    // Re-read localStorage whenever diagnosticVersion or localResetTick changes
    [diagnosticVersion, localResetTick]
  );

  const rows = useMemo(() => getWeaknessDiagnosticRows(store), [store]);

  const weakestRow = rows.length > 0 ? rows[0] : null;

  const recommendation = useMemo(() => {
    if (!weakestRow) return null;
    return findRecommendedTestForWeakness(weakestRow, tests, {
      excludeTestId: currentTestId,
      preferModule,
    });
  }, [weakestRow, tests, currentTestId, preferModule]);

  const handleConfirmReset = () => {
    resetWeaknessDiagnostic();
    setConfirmingReset(false);
    setLocalResetTick((v) => v + 1);
    onDiagnosticReset?.();
  };

  // Surface styles aligned to contrast accessibility modes
  const cardSurface = isYellow
    ? 'bg-[#0c0b00] border-yellow-600/80 text-[#FEF08A]'
    : isDark
      ? 'bg-[#0f161d] border-slate-800 text-slate-100'
      : 'bg-white border-slate-200 text-slate-900';

  const headerBorder = isYellow
    ? 'border-yellow-700/70'
    : isDark
      ? 'border-slate-800'
      : 'border-slate-200';

  const mutedText = isYellow
    ? 'text-[#FEF08A]/80'
    : isDark
      ? 'text-slate-300'
      : 'text-slate-600';

  const subtleSurface = isYellow
    ? 'bg-[#171500] border-yellow-700/70'
    : isDark
      ? 'bg-[#141d26] border-slate-800'
      : 'bg-slate-50 border-slate-200';

  const barTrackBg = isYellow
    ? 'bg-yellow-950/60 border-yellow-700/70'
    : isDark
      ? 'bg-slate-800 border-slate-700'
      : 'bg-slate-100 border-slate-200';

  const calloutSurface = isYellow
    ? 'bg-[#1a1500] border-yellow-500/80 text-[#FEF08A]'
    : isDark
      ? 'bg-rose-950/25 border-rose-500/40 text-slate-100'
      : 'bg-rose-50/75 border-rose-200 text-slate-900';

  const strongCalloutSurface = isYellow
    ? 'bg-[#171500] border-yellow-500/80 text-[#FEF08A]'
    : isDark
      ? 'bg-teal-950/30 border-teal-500/40 text-slate-100'
      : 'bg-[#f0fdfa] border-teal-200 text-slate-900';

  const secondaryBtnClass = isYellow
    ? 'border-yellow-600/80 bg-[#171500] text-[#FEF08A] hover:bg-[#242100]'
    : isDark
      ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';

  const testsAnalyzedLabel =
    store.totalTestsAnalyzed === 1
      ? '1 test analyzed'
      : `${store.totalTestsAnalyzed} tests analyzed`;

  const allStrong =
    weakestRow !== null && weakestRow.accuracyPercent >= 75;

  return (
    <section
      aria-labelledby={`weakness-heatmap-heading-${variant}`}
      data-testid="weakness-heatmap-card"
      className={`border rounded-xl ${cardSurface} ${
        variant === 'dashboard' ? 'shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)]' : ''
      }`}
    >
      {/* Header Row */}
      <div
        className={`px-5 sm:px-6 py-4 border-b ${headerBorder} flex flex-wrap items-center justify-between gap-3`}
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
              isYellow
                ? 'bg-[#1f1c00] border-yellow-600 text-[#FDE047]'
                : isDark
                  ? 'bg-teal-950/60 border-teal-500/35 text-teal-300'
                  : 'bg-[#f0fdfa] border-[#0f766e]/25 text-[#0f766e]'
            }`}
          >
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id={`weakness-heatmap-heading-${variant}`}
              className="text-base sm:text-lg font-bold tracking-tight"
            >
              Skill Diagnostic &amp; Heatmap
            </h2>
            <p className={`text-xs ${mutedText} mt-0.5`}>
              Cumulative Reading &amp; Listening accuracy by question type
              <span aria-hidden="true"> · </span>
              <span
                className="font-timer font-semibold"
                data-testid="diagnostic-tests-analyzed"
              >
                {testsAnalyzedLabel}
              </span>
            </p>
          </div>
        </div>

        {/* Reset Diagnostic Data Control */}
        {store.totalTestsAnalyzed > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {!confirmingReset ? (
              <button
                type="button"
                data-testid="reset-diagnostic-btn"
                onClick={() => setConfirmingReset(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${secondaryBtnClass}`}
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset Diagnostic Data</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="confirm-reset-diagnostic-btn"
                  onClick={handleConfirmReset}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-md bg-[#e11d48] hover:bg-rose-700 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Confirm Reset</span>
                </button>
                <button
                  type="button"
                  data-testid="cancel-reset-diagnostic-btn"
                  onClick={() => setConfirmingReset(false)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${secondaryBtnClass}`}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-5">
        {rows.length === 0 ? (
          <div
            data-testid="weakness-heatmap-empty"
            className={`rounded-lg border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${subtleSurface}`}
          >
            <div className="space-y-1 max-w-xl">
              <div className="text-sm font-bold">
                No question-type data recorded yet
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                Complete any Reading or Listening mock test to populate your
                color-coded Weakness Heatmap and unlock personalized practice
                recommendations.
              </p>
            </div>
            {onStartModule && (
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  data-testid="diagnostic-empty-start-reading"
                  onClick={() => onStartModule('reading')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isYellow
                      ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
                      : 'bg-[#0f766e] hover:bg-[#0d9488] text-white'
                  }`}
                >
                  <span>Start Reading Test</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  data-testid="diagnostic-empty-start-listening"
                  onClick={() => onStartModule('listening')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${secondaryBtnClass}`}
                >
                  <span>Start Listening Test</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Smart Next-Step Callout Banner for #1 Weakest Question Type */}
            {weakestRow && (
              <div
                data-testid="weakest-skill-banner"
                className={`rounded-lg border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  allStrong ? strongCalloutSurface : calloutSurface
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                      allStrong
                        ? isYellow
                          ? 'bg-[#242100] border-yellow-500 text-[#FDE047]'
                          : 'bg-[#0d9488] border-[#0d9488] text-white'
                        : isYellow
                          ? 'bg-[#242100] border-yellow-500 text-[#FDE047]'
                          : 'bg-[#e11d48] border-[#e11d48] text-white'
                    }`}
                  >
                    <Target className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${
                        allStrong
                          ? isYellow
                            ? 'text-[#FDE047]'
                            : isDark
                              ? 'text-teal-300'
                              : 'text-[#0f766e]'
                          : isYellow
                            ? 'text-[#FDE047]'
                            : isDark
                              ? 'text-rose-300'
                              : 'text-[#e11d48]'
                      }`}
                    >
                      {allStrong
                        ? 'Lowest Relative Skill — Maintain Edge'
                        : '#1 Priority Weakness'}
                    </div>
                    <div className="text-sm sm:text-base font-bold">
                      <span data-testid="weakest-skill-label">
                        {weakestRow.label}
                      </span>
                      <span aria-hidden="true"> — </span>
                      <span
                        className="font-timer tabular-nums"
                        data-testid="weakest-skill-stat"
                      >
                        {weakestRow.accuracyPercent}% ({weakestRow.correct}/
                        {weakestRow.total})
                      </span>
                    </div>
                    {recommendation && (
                      <p className={`text-xs ${mutedText}`}>
                        Recommended practice: {recommendation.recommendedTestTitle}
                        <span aria-hidden="true"> · </span>
                        {recommendation.matchingQuestionCount}{' '}
                        {recommendation.matchingQuestionCount === 1
                          ? 'question'
                          : 'questions'}{' '}
                        of this type
                      </p>
                    )}
                  </div>
                </div>

                {recommendation && (
                  <button
                    type="button"
                    data-testid="practice-weakness-now-btn"
                    onClick={() =>
                      onPracticeWeakness(recommendation.recommendedTestId)
                    }
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isYellow
                        ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
                        : 'bg-[#0f766e] hover:bg-[#0d9488] text-white'
                    }`}
                  >
                    <span>Practice This Weakness Now</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {/* Color Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className={`font-medium ${mutedText}`}>
                Sorted weakest first across all analyzed mock tests
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-[2px] inline-block shrink-0"
                    style={{ backgroundColor: '#e11d48' }}
                    aria-hidden="true"
                  />
                  <span>0%–49% Needs Focus</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-[2px] inline-block shrink-0"
                    style={{ backgroundColor: '#d97706' }}
                    aria-hidden="true"
                  />
                  <span>50%–74% Developing</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-[2px] inline-block shrink-0"
                    style={{ backgroundColor: '#0d9488' }}
                    aria-hidden="true"
                  />
                  <span>75%–100% Strong</span>
                </span>
              </div>
            </div>

            {/* Pure Tailwind Horizontal Bar Chart */}
            <div
              className="space-y-3.5"
              role="list"
              aria-label="Accuracy by question type"
              data-testid="weakness-heatmap-bars"
            >
              {rows.map((row) => {
                const TierIcon =
                  row.tier === 'needs_focus'
                    ? AlertTriangle
                    : row.tier === 'developing'
                      ? TrendingUp
                      : CheckCircle2;

                return (
                  <div
                    key={row.categoryId}
                    role="listitem"
                    data-testid={`heatmap-row-${row.categoryId}`}
                    className="space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-semibold truncate">
                          {row.label}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-semibold shrink-0"
                          style={
                            isYellow
                              ? undefined
                              : { color: row.barColorHex }
                          }
                        >
                          <TierIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{row.tierLabel}</span>
                        </span>
                      </div>

                      <div className="font-timer tabular-nums text-xs sm:text-sm font-bold shrink-0">
                        {row.accuracyPercent}% ({row.correct}/{row.total})
                      </div>
                    </div>

                    <div
                      className={`w-full h-3 rounded-md border overflow-hidden ${barTrackBg}`}
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={row.accuracyPercent}
                      aria-label={`${row.label} accuracy ${row.accuracyPercent}% (${row.correct} of ${row.total})`}
                    >
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${Math.max(row.accuracyPercent, row.total > 0 ? 2 : 0)}%`,
                          backgroundColor: isYellow ? '#FDE047' : row.barColorHex,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
