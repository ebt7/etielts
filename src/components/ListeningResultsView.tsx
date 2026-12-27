import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  FileText,
  Flag,
  RotateCcw,
  Share2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AnyIELTSTest,
  ContrastTheme,
  ListeningAttempt,
  ListeningQuestionResult,
  ListeningTest,
  PartNumber4,
} from '../types/ielts';
import { calculateAccuracyPercent } from '../utils/bandCard';
import { QUESTION_TYPE_LABELS } from '../utils/listeningEngine';
import type { ThemePalette } from '../utils/themeTokens';
import { ShareBandCardModal } from './ShareBandCardModal';
import { WeaknessHeatmapCard } from './WeaknessHeatmapCard';

type ResultFilter = 'all' | 'incorrect' | 'flagged';

interface ListeningResultsViewProps {
  test: ListeningTest;
  attempt: ListeningAttempt;
  onRetake: () => void;
  onBackToLibrary: () => void;
  palette: ThemePalette;
  contrast?: ContrastTheme;
  tests?: AnyIELTSTest[];
  diagnosticVersion?: number;
  onPracticeWeakness?: (testId: string) => void;
  onDiagnosticReset?: () => void;
}

export function ListeningResultsView({
  test,
  attempt,
  onRetake,
  onBackToLibrary,
  palette,
  contrast = 'black-on-white',
  tests = [],
  diagnosticVersion = 0,
  onPracticeWeakness,
  onDiagnosticReset,
}: ListeningResultsViewProps) {
  const [filter, setFilter] = useState<ResultFilter>('all');
  const [isBandCardOpen, setIsBandCardOpen] = useState(false);
  const [activeEvidence, setActiveEvidence] = useState<{
    partNumber: PartNumber4;
    questionNumber: number;
    lineId?: string;
    explanation?: string;
  } | null>(null);

  const evidenceLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeEvidence && evidenceLineRef.current) {
      evidenceLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeEvidence]);

  const summary = attempt.scoreSummary;

  const filteredBreakdown = useMemo(() => {
    if (!summary) return [];
    if (filter === 'incorrect') {
      return summary.breakdown.filter((r) => !r.isCorrect);
    }
    if (filter === 'flagged') {
      return summary.breakdown.filter((r) => r.isFlagged);
    }
    return summary.breakdown;
  }, [filter, summary]);

  if (!summary) {
    return (
      <div className={`flex-1 p-8 text-center ${palette.textMuted}`}>
        No Listening score summary available.
      </div>
    );
  }

  const incorrectCount = summary.breakdown.filter((r) => !r.isCorrect).length;
  const flaggedCount = summary.breakdown.filter((r) => r.isFlagged).length;

  const activeEvidenceSection = activeEvidence
    ? test.sections.find((s) => s.partNumber === activeEvidence.partNumber)
    : undefined;

  const handleOpenEvidence = (row: ListeningQuestionResult) => {
    setActiveEvidence({
      partNumber: row.partNumber,
      questionNumber: row.questionNumber,
      lineId: row.evidenceLineId,
      explanation: row.explanation,
    });
  };

  return (
    <div
      className={`flex-1 overflow-y-auto ${palette.appBg}`}
      data-testid="listening-results-view"
    >
      <div className="max-w-6xl mx-auto px-5 py-6 space-y-6">
        {/* Official Band Score Banner */}
        <div
          className={`border ${palette.border} ${palette.surfaceBg} p-5 flex flex-wrap items-center justify-between gap-4`}
        >
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider">
              IDP IELTS Listening — Result Report
            </div>
            <h1 className="text-xl font-bold">{test.title}</h1>
            <p className={`text-xs ${palette.textMuted}`}>
              Candidate ID: <span className="font-timer">{attempt.candidateId}</span>{' '}
              · Mode:{' '}
              {attempt.examMode === 'strict'
                ? 'Strict Exam Mode'
                : 'Practice Mode'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`border ${palette.border} ${palette.headerBg} px-5 py-3 text-center min-w-[115px]`}
            >
              <div className={`text-[11px] uppercase font-bold ${palette.textMuted}`}>
                Raw Score
              </div>
              <div
                className="text-2xl font-bold font-timer"
                data-testid="listening-raw-score"
              >
                {summary.rawScore} / {summary.maxScore}
              </div>
            </div>

            <div
              className={`border ${palette.accentBorder} ${palette.accentBg} px-6 py-3 text-center min-w-[125px]`}
            >
              <div className="text-[11px] uppercase font-bold opacity-85">
                Listening Band
              </div>
              <div
                className="text-3xl font-extrabold font-timer"
                data-testid="listening-band-score"
              >
                {summary.estimatedBand.toFixed(1)}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                data-testid="download-share-band-card-btn"
                onClick={() => setIsBandCardOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Download / Share Band Card</span>
              </button>
              <button
                type="button"
                onClick={onRetake}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 text-xs font-bold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake Test</span>
              </button>
              <button
                type="button"
                onClick={onBackToLibrary}
                className={`inline-flex items-center justify-center gap-1 px-3.5 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Library</span>
              </button>
            </div>
          </div>
        </div>

        <ShareBandCardModal
          isOpen={isBandCardOpen}
          onClose={() => setIsBandCardOpen(false)}
          data={{
            module: 'Listening',
            testName: test.title,
            bandScore: summary.estimatedBand,
            scoreDetailLabel: 'Raw Score',
            scoreDetailValue: `${summary.rawScore} / ${summary.maxScore} Correct`,
            secondaryDetailLabel: 'Accuracy',
            secondaryDetailValue: `${calculateAccuracyPercent(summary.rawScore, summary.maxScore)}%`,
            dateIso: attempt.submittedAt,
            candidateId: attempt.candidateId,
          }}
        />

        {/* Part 1–4 Accuracy & Weak-Area Diagnostics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Part 1–4 Breakdown */}
          <div className={`lg:col-span-5 border ${palette.border} ${palette.surfaceBg} p-4 space-y-3`}>
            <h2 className="text-sm font-bold">Accuracy by Part</h2>
            <div className="grid grid-cols-2 gap-3">
              {([1, 2, 3, 4] as PartNumber4[]).map((part) => {
                const stats = summary.partScores[part];
                const pct =
                  stats.total > 0
                    ? Math.round((stats.correct / stats.total) * 100)
                    : 0;
                return (
                  <div
                    key={part}
                    className={`border ${palette.border} ${palette.headerBg} p-3 space-y-1.5`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Part {part}</span>
                      <span className="font-timer">
                        {stats.correct}/{stats.total}
                      </span>
                    </div>
                    <div className={`w-full h-2 border ${palette.border} ${palette.surfaceBg}`}>
                      <div
                        className={`h-full ${
                          pct >= 75
                            ? 'bg-emerald-600'
                            : pct >= 50
                              ? 'bg-amber-500'
                              : 'bg-red-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className={`text-[11px] font-timer ${palette.textMuted}`}>
                      {pct}% accuracy
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weak-Area Diagnostics by Question Type */}
          <div
            data-testid="weak-area-diagnostics"
            className={`lg:col-span-7 border ${palette.border} ${palette.surfaceBg} p-4 space-y-3`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold">
                Weak-Area Diagnostics by Question Type
              </h2>
              <span className={`text-[11px] ${palette.textMuted}`}>
                Sorted weakest first
              </span>
            </div>

            <div className="space-y-2.5">
              {summary.typeDiagnostics.map((diag) => (
                <div key={diag.type} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{diag.label}</span>
                    <span className="font-timer">
                      {diag.correct}/{diag.total} ({diag.accuracyPercent}%)
                    </span>
                  </div>
                  <div className={`w-full h-2.5 border ${palette.border} ${palette.headerBg}`}>
                    <div
                      className={`h-full ${
                        diag.accuracyPercent >= 75
                          ? 'bg-emerald-600'
                          : diag.accuracyPercent >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-600'
                      }`}
                      style={{ width: `${diag.accuracyPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cumulative Skill Diagnostic & Weakness Heatmap */}
        {onPracticeWeakness && (
          <WeaknessHeatmapCard
            tests={tests.length > 0 ? tests : [test]}
            diagnosticVersion={diagnosticVersion}
            contrast={contrast}
            currentTestId={test.id}
            preferModule="listening"
            variant="results"
            onPracticeWeakness={onPracticeWeakness}
            onDiagnosticReset={onDiagnosticReset}
          />
        )}

        {/* Question-by-Question Review Table */}
        <div className={`border ${palette.border} ${palette.surfaceBg}`}>
          <div
            className={`${palette.headerBg} border-b ${palette.border} px-4 py-3 flex flex-wrap items-center justify-between gap-2`}
          >
            <h2 className="text-sm font-bold">Question-by-Question Review</h2>
            <div className="inline-flex border-collapse" role="tablist" aria-label="Filter questions">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                data-testid="filter-all-btn"
                onClick={() => setFilter('all')}
                className={`px-3 py-1 text-xs font-bold border cursor-pointer ${
                  filter === 'all'
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                All ({summary.breakdown.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'incorrect'}
                data-testid="filter-incorrect-btn"
                onClick={() => setFilter('incorrect')}
                className={`px-3 py-1 text-xs font-bold border border-l-0 cursor-pointer ${
                  filter === 'incorrect'
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                Incorrect ({incorrectCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'flagged'}
                data-testid="filter-flagged-btn"
                onClick={() => setFilter('flagged')}
                className={`px-3 py-1 text-xs font-bold border border-l-0 cursor-pointer ${
                  filter === 'flagged'
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                Flagged ({flaggedCount})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className={`border-b ${palette.border} ${palette.headerBg}`}>
                  <th className="py-2.5 px-3 font-bold w-16">Q#</th>
                  <th className="py-2.5 px-3 font-bold w-20">Part</th>
                  <th className="py-2.5 px-3 font-bold">Question &amp; Type</th>
                  <th className="py-2.5 px-3 font-bold w-40">Your Answer</th>
                  <th className="py-2.5 px-3 font-bold w-44">Correct Answer</th>
                  <th className="py-2.5 px-3 font-bold w-20 text-center">
                    Result
                  </th>
                  <th className="py-2.5 px-3 font-bold w-44 text-right">
                    Transcript
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredBreakdown.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className={`py-8 text-center ${palette.textMuted}`}
                    >
                      No questions match this filter.
                    </td>
                  </tr>
                ) : (
                  filteredBreakdown.map((row) => (
                    <tr
                      key={row.questionNumber}
                      className={`border-b last:border-b-0 ${palette.border}`}
                    >
                      <td className="py-2.5 px-3 font-bold font-timer align-top">
                        <div className="flex items-center gap-1">
                          <span>{row.questionNumber}</span>
                          {row.isFlagged && (
                            <Flag
                              className="w-3 h-3 text-amber-500"
                              aria-label="Flagged"
                            />
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top whitespace-nowrap">
                        Part {row.partNumber}
                      </td>
                      <td className="py-2.5 px-3 align-top space-y-1">
                        <div className="font-medium">{row.prompt}</div>
                        <div className={`text-[11px] ${palette.textMuted}`}>
                          {QUESTION_TYPE_LABELS[row.questionType]}
                        </div>
                        {row.explanation && (
                          <div
                            data-testid={`explanation-${row.questionNumber}`}
                            className={`text-[11px] leading-snug ${palette.textMuted}`}
                          >
                            {row.explanation}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 align-top font-semibold">
                        {row.userAnswerDisplay || row.userAnswer || (
                          <span className={palette.textMuted}>—</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 align-top font-semibold">
                        {row.acceptedAnswerDisplay ||
                          row.acceptedAnswers.join(' / ')}
                      </td>
                      <td className="py-2.5 px-3 align-top text-center">
                        {row.isCorrect ? (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 inline-block"
                            aria-label="Correct"
                          />
                        ) : (
                          <XCircle
                            className="w-4 h-4 text-red-600 inline-block"
                            aria-label="Incorrect"
                          />
                        )}
                      </td>
                      <td className="py-2.5 px-3 align-top text-right">
                        <button
                          type="button"
                          data-testid={`show-evidence-${row.questionNumber}`}
                          onClick={() => handleOpenEvidence(row)}
                          className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold border ${palette.border} ${palette.headerBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                        >
                          <FileText className="w-3 h-3" aria-hidden="true" />
                          <span>Show Transcript Evidence</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Transcript Evidence Modal / Drawer */}
      {activeEvidence && activeEvidenceSection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="transcript-evidence-title"
          data-testid="transcript-evidence-modal"
        >
          <div
            className={`w-full max-w-3xl max-h-[82vh] flex flex-col border ${palette.border} ${palette.modalBg} shadow-2xl`}
          >
            <div
              className={`${palette.headerBg} border-b ${palette.border} px-5 py-3 flex items-center justify-between gap-2 shrink-0`}
            >
              <div>
                <h3 id="transcript-evidence-title" className="text-sm font-bold">
                  Part {activeEvidence.partNumber} Transcript — Evidence for Question{' '}
                  {activeEvidence.questionNumber}
                </h3>
                <p className={`text-[11px] ${palette.textMuted}`}>
                  {activeEvidenceSection.title}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close transcript evidence"
                onClick={() => setActiveEvidence(null)}
                className="p-1 hover:opacity-75 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {activeEvidence.explanation && (
              <div
                data-testid="evidence-modal-explanation"
                className={`px-5 py-2.5 border-b ${palette.border} ${palette.headerBg} text-xs shrink-0`}
              >
                <span className="font-bold">Answer Explanation: </span>
                <span>{activeEvidence.explanation}</span>
              </div>
            )}

            <div className="p-5 overflow-y-auto space-y-2.5 text-sm">
              {activeEvidenceSection.scriptLines &&
              activeEvidenceSection.scriptLines.length > 0 ? (
                activeEvidenceSection.scriptLines.map((line) => {
                  const isEvidenceLine =
                    (activeEvidence.lineId &&
                      line.id === activeEvidence.lineId) ||
                    line.questionNumbers?.includes(
                      activeEvidence.questionNumber
                    );
                  return (
                    <div
                      key={line.id}
                      ref={isEvidenceLine ? evidenceLineRef : null}
                      data-evidence-match={isEvidenceLine ? 'true' : 'false'}
                      className={`p-3 border ${
                        isEvidenceLine
                          ? 'border-amber-500 bg-yellow-200 text-black'
                          : `${palette.border} ${palette.surfaceBg}`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider">
                          {line.speakerName}
                        </span>
                        {isEvidenceLine && (
                          <span className="px-2 py-0.5 text-[10px] font-bold bg-black text-yellow-200 uppercase">
                            Q{activeEvidence.questionNumber} Evidence
                          </span>
                        )}
                      </div>
                      <p className="leading-relaxed">{line.text}</p>
                    </div>
                  );
                })
              ) : activeEvidenceSection.transcript ? (
                <div className="whitespace-pre-wrap leading-relaxed">
                  {activeEvidenceSection.transcript}
                </div>
              ) : (
                <p className={palette.textMuted}>
                  No transcript was provided for this Listening part.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
