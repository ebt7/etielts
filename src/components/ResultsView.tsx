import { useState } from 'react';
import { CheckCircle2, RotateCcw, Share2, XCircle } from 'lucide-react';
import type {
  AnyIELTSTest,
  ContrastTheme,
  ReadingAttempt,
  ReadingTest,
} from '../types/ielts';
import { calculateAccuracyPercent } from '../utils/bandCard';
import type { ThemePalette } from '../utils/themeTokens';
import { ShareBandCardModal } from './ShareBandCardModal';
import { WeaknessHeatmapCard } from './WeaknessHeatmapCard';

interface ResultsViewProps {
  test: ReadingTest;
  attempt: ReadingAttempt;
  onRetake: () => void;
  palette: ThemePalette;
  contrast?: ContrastTheme;
  tests?: AnyIELTSTest[];
  diagnosticVersion?: number;
  onPracticeWeakness?: (testId: string) => void;
  onDiagnosticReset?: () => void;
}

export function ResultsView({
  test,
  attempt,
  onRetake,
  palette,
  contrast = 'black-on-white',
  tests = [],
  diagnosticVersion = 0,
  onPracticeWeakness,
  onDiagnosticReset,
}: ResultsViewProps) {
  const [isBandCardOpen, setIsBandCardOpen] = useState(false);
  const summary = attempt.scoreSummary;
  if (!summary) return null;

  const accuracyPct = calculateAccuracyPercent(summary.rawScore, summary.maxScore);

  return (
    <main className={`flex-1 overflow-y-auto cd-scroll px-6 py-8 ${palette.appBg}`}>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Summary Header */}
        <div className={`border ${palette.border} ${palette.surfaceBg} p-6`}>
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5 mb-5 border-gray-300/60">
            <div>
              <div className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                Test Completed
              </div>
              <h1 className="text-2xl font-bold mt-1">{test.title}</h1>
              <p className={`text-xs ${palette.textMuted} mt-1`}>
                Candidate ID: <span className="font-timer font-semibold">{attempt.candidateId}</span>
                {' · '}
                Submitted:{' '}
                {attempt.submittedAt
                  ? new Date(attempt.submittedAt).toLocaleString()
                  : 'Just now'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="download-share-band-card-btn"
                onClick={() => setIsBandCardOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Download / Share Band Card</span>
              </button>

              <button
                type="button"
                onClick={onRetake}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake Test</span>
              </button>
            </div>
          </div>

          <ShareBandCardModal
            isOpen={isBandCardOpen}
            onClose={() => setIsBandCardOpen(false)}
            data={{
              module: 'Reading',
              testName: test.title,
              bandScore: summary.estimatedBand,
              scoreDetailLabel: 'Raw Score',
              scoreDetailValue: `${summary.rawScore} / ${summary.maxScore} Correct`,
              secondaryDetailLabel: 'Accuracy',
              secondaryDetailValue: `${accuracyPct}%`,
              dateIso: attempt.submittedAt,
              candidateId: attempt.candidateId,
            }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div className={`border ${palette.border} ${palette.headerBg} p-4`}>
              <div className={`text-xs ${palette.textMuted}`}>Estimated Band</div>
              <div className="text-3xl font-bold font-timer mt-1" data-testid="band-score">
                {summary.estimatedBand.toFixed(1)}
              </div>
            </div>
            <div className={`border ${palette.border} ${palette.headerBg} p-4`}>
              <div className={`text-xs ${palette.textMuted}`}>Raw Score</div>
              <div className="text-3xl font-bold font-timer mt-1" data-testid="raw-score">
                {summary.rawScore} / {summary.maxScore}
              </div>
            </div>
            {test.passages.map((p) => (
              <div key={p.id} className={`border ${palette.border} p-4`}>
                <div className={`text-xs ${palette.textMuted}`}>Part {p.partNumber}</div>
                <div className="text-xl font-bold font-timer mt-1">
                  {summary.partScores[p.partNumber].correct} /{' '}
                  {summary.partScores[p.partNumber].total}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cumulative Skill Diagnostic & Weakness Heatmap */}
        {onPracticeWeakness && (
          <WeaknessHeatmapCard
            tests={tests.length > 0 ? tests : [test]}
            diagnosticVersion={diagnosticVersion}
            contrast={contrast}
            currentTestId={test.id}
            preferModule="reading"
            variant="results"
            onPracticeWeakness={onPracticeWeakness}
            onDiagnosticReset={onDiagnosticReset}
          />
        )}

        {/* Question-by-Question Review Table */}
        <div className={`border ${palette.border} ${palette.surfaceBg}`}>
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3`}>
            <h2 className="text-sm font-bold">Answer Key &amp; Question Breakdown</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className={`${palette.headerBg} ${palette.border} border-b text-xs uppercase`}>
                  <th className="py-2.5 px-4 font-bold">Q#</th>
                  <th className="py-2.5 px-4 font-bold">Part</th>
                  <th className="py-2.5 px-4 font-bold">Your Answer</th>
                  <th className="py-2.5 px-4 font-bold">Correct Answer</th>
                  <th className="py-2.5 px-4 font-bold">Status</th>
                  <th className="py-2.5 px-4 font-bold">Reference</th>
                </tr>
              </thead>
              <tbody>
                {summary.breakdown.map((row) => {
                  const rowTint = row.answerKeyMissingInSource
                    ? ''
                    : row.isCorrect
                      ? 'bg-emerald-500/8'
                      : 'bg-red-500/8';
                  const shownUserAnswer =
                    row.userAnswerDisplay || row.userAnswer;
                  const shownCorrectAnswer =
                    row.acceptedAnswerDisplay ||
                    row.acceptedAnswers.join(' / ');

                  return (
                    <tr
                      key={row.questionNumber}
                      data-result-question={row.questionNumber}
                      data-result-status={
                        row.answerKeyMissingInSource
                          ? 'ungraded'
                          : row.isCorrect
                            ? 'correct'
                            : 'incorrect'
                      }
                      className={`${palette.border} border-b align-top ${rowTint}`}
                    >
                      <td className="py-2.5 px-4 font-bold font-timer">
                        {row.questionNumber}
                      </td>
                      <td className="py-2.5 px-4 text-xs whitespace-nowrap">
                        Part {row.partNumber}
                      </td>
                      <td className="py-2.5 px-4 font-medium">
                        {shownUserAnswer || (
                          <span className={palette.textMuted}>(No answer)</span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-semibold">
                        {row.answerKeyMissingInSource ? (
                          <span
                            className={`italic font-normal ${palette.textMuted}`}
                          >
                            Not supplied in source PDF
                          </span>
                        ) : (
                          shownCorrectAnswer
                        )}
                      </td>
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        {row.answerKeyMissingInSource ? (
                          <span
                            className={`text-xs font-medium ${palette.textMuted}`}
                          >
                            Not Graded
                          </span>
                        ) : row.isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                            <CheckCircle2
                              className="w-4 h-4"
                              aria-hidden="true"
                            />
                            <span>Correct</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </td>
                      <td className={`py-2.5 px-4 text-xs ${palette.textMuted}`}>
                        {row.evidenceParagraph
                          ? `Para ${row.evidenceParagraph}`
                          : '—'}
                        {row.explanation ? ` · ${row.explanation}` : ''}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
