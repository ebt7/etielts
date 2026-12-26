import {
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  Languages,
  PenTool,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { WritingAttempt, WritingTest } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';
import {
  buildWritingAttemptSummary,
  getWritingStatusLabel,
  getWritingTaskMinWords,
  getWritingTaskVisualTypeLabel,
  sortWritingTestsSerially,
} from '../utils/writingLibrary';

const TARGET_SERIAL_TESTS = 16;

interface WritingLibraryLobbyProps {
  tests: WritingTest[];
  activeTestId: string;
  attemptByTestId: Record<string, WritingAttempt | undefined>;
  onStartTest: (test: WritingTest) => void;
  onResumeTest: (test: WritingTest) => void;
  onViewResults: (test: WritingTest) => void;
  onOpenThoughtBridge?: () => void;
  palette: ThemePalette;
}

export function WritingLibraryLobby({
  tests,
  activeTestId,
  attemptByTestId,
  onStartTest,
  onResumeTest,
  onViewResults,
  onOpenThoughtBridge,
  palette,
}: WritingLibraryLobbyProps) {
  const orderedTests = sortWritingTestsSerially(tests);
  const serialTestsCount = orderedTests.filter(
    (t) =>
      typeof t.testNumber === 'number' &&
      t.testNumber >= 1 &&
      t.testNumber <= TARGET_SERIAL_TESTS &&
      t.id !== 'ielts-academic-writing-mock-01'
  ).length;
  const extraSampleCount = orderedTests.length - serialTestsCount;
  const completedCount = orderedTests.filter(
    (t) => attemptByTestId[t.id]?.status === 'submitted'
  ).length;
  const gradedScores = orderedTests
    .map((t) => attemptByTestId[t.id]?.gradingReport?.overallBand)
    .filter((b): b is number => typeof b === 'number' && Number.isFinite(b) && b > 0);
  const latestAverage =
    gradedScores.length > 0
      ? (gradedScores.reduce((a, b) => a + b, 0) / gradedScores.length).toFixed(1)
      : null;

  return (
    <div
      className={`flex-1 overflow-y-auto ${palette.appBg}`}
      data-testid="writing-lobby"
    >
      <div className="max-w-5xl mx-auto px-5 py-7 space-y-6">
        {/* Header Banner */}
        <div className={`border ${palette.border} ${palette.surfaceBg} p-5`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <PenTool className="w-4 h-4" aria-hidden="true" />
                <span>British Council / IDP Computer-Delivered IELTS Writing</span>
              </div>
              <h1 className="text-xl font-bold">Writing Mock Test Library</h1>
              <p className={`text-sm ${palette.textMuted}`}>
                Serial Academic Writing mock tests ({`Test 1`}–{`Test ${TARGET_SERIAL_TESTS}`})
                with authentic 60:00 exam timing, zoomable Task 1 visuals, live word
                count, auto-saved drafts, 4-criteria examiner grading, and
                side-by-side model answer comparisons.
              </p>
            </div>

            {/* Compact Progress Summary Box */}
            <div
              className={`border ${palette.border} ${palette.headerBg} p-3.5 min-w-[265px] space-y-2`}
            >
              <div className="text-xs font-bold uppercase tracking-wider">
                Library Summary
              </div>
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className={`${palette.textMuted} whitespace-nowrap`}>Tests Loaded</span>
                <span
                  className="font-bold font-timer whitespace-nowrap"
                  data-testid="writing-loaded-count"
                >
                  {serialTestsCount} / {TARGET_SERIAL_TESTS}
                  {extraSampleCount > 0 ? ` (+${extraSampleCount} sample)` : ''}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className={`${palette.textMuted} whitespace-nowrap`}>Completed</span>
                <span className="font-bold font-timer whitespace-nowrap">
                  {completedCount} / {orderedTests.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-xs border-t border-gray-300/60 pt-1.5">
                <span className={`${palette.textMuted} whitespace-nowrap`}>Average Band</span>
                <span className="font-bold font-timer whitespace-nowrap">
                  {latestAverage ? `Band ${latestAverage}` : '—'}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`mt-4 pt-3 border-t ${palette.border} flex flex-wrap items-center justify-between gap-3 text-xs ${palette.textMuted}`}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Weighted scoring: <strong>Overall Band = (Task 1 + 2 × Task 2) ÷ 3</strong>
              </span>
              <span>
                Spellcheck &amp; autocorrect disabled in exam workspace
              </span>
            </div>
            {onOpenThoughtBridge && (
              <button
                type="button"
                data-testid="writing-open-thought-bridge"
                onClick={onOpenThoughtBridge}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${palette.accentBorder} ${palette.accentText} ${palette.optionHover}`}
              >
                <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Bangla Thought Bridge &amp; Mistake Fixer</span>
              </button>
            )}
          </div>
        </div>

        {/* Serial Test Cards */}
        {orderedTests.length === 0 ? (
          <div
            className={`border ${palette.border} ${palette.surfaceBg} p-8 text-center text-sm ${palette.textMuted}`}
          >
            No Writing mock tests are loaded yet. Ready to load Tests 1–16.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orderedTests.map((test, idx) => {
              const summary = buildWritingAttemptSummary(
                test,
                attemptByTestId[test.id]
              );
              const isSelected = test.id === activeTestId;
              const task1 =
                test.tasks.find((t) => t.taskNumber === 1) ?? test.tasks[0];
              const task2 =
                test.tasks.find((t) => t.taskNumber === 2) ?? test.tasks[1];
              const visualLabel = getWritingTaskVisualTypeLabel(task1);
              const task1Min = getWritingTaskMinWords(task1);
              const task2Min = getWritingTaskMinWords(task2);
              const displayNumber =
                typeof test.testNumber === 'number' ? test.testNumber : idx + 1;

              return (
                <article
                  key={test.id}
                  data-testid={`writing-card-${test.id}`}
                  className={`border ${
                    isSelected ? palette.accentBorder : palette.border
                  } ${palette.surfaceBg} flex flex-col`}
                >
                  {/* Card Header */}
                  <div
                    className={`${palette.headerBg} border-b ${palette.border} px-4 py-3 flex items-center justify-between gap-2`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider font-timer">
                          #{displayNumber}
                        </span>
                        <h2 className="text-sm font-bold truncate">
                          {test.status === 'draft' ? '[Draft] ' : ''}
                          {test.title}
                        </h2>
                      </div>
                      {(test.topicLabel || test.sourceLabel) && (
                        <p className={`text-[11px] ${palette.textMuted} truncate`}>
                          {test.topicLabel || test.sourceLabel}
                        </p>
                      )}
                    </div>

                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold border whitespace-nowrap ${
                        summary.status === 'completed'
                          ? 'border-emerald-600 text-emerald-700 bg-emerald-500/10'
                          : summary.status === 'in_progress'
                            ? 'border-amber-600 text-amber-700 bg-amber-500/10'
                            : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                      }`}
                    >
                      {getWritingStatusLabel(summary.status)}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                          {visualLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {test.durationMinutes || 60} mins
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          {task1Min} / {task2Min} words
                        </span>
                      </div>

                      <div className={`space-y-1.5 text-xs ${palette.textMuted}`}>
                        {task1 && (
                          <p className="line-clamp-2">
                            <strong className={palette.textPrimary}>Task 1:</strong>{' '}
                            {task1.prompt.split('\n')[0]}
                          </p>
                        )}
                        {task2 && (
                          <p className="line-clamp-2">
                            <strong className={palette.textPrimary}>Task 2:</strong>{' '}
                            {task2.prompt.split('\n')[0]}
                          </p>
                        )}
                      </div>

                      {/* Completion Status / Last Band Score Box */}
                      {summary.status === 'completed' && (
                        <div
                          className={`border ${palette.border} ${palette.headerBg} px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2`}
                        >
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600"
                              aria-hidden="true"
                            />
                            <span>
                              {summary.lastBandScore !== undefined
                                ? `T1: ${summary.task1Band?.toFixed(1)} · T2: ${summary.task2Band?.toFixed(1)}`
                                : 'Submitted (awaiting grading)'}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold font-timer">
                            <Award className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {summary.lastBandScore !== undefined
                                ? `Last Band ${summary.lastBandScore.toFixed(1)}`
                                : 'Not Graded'}
                            </span>
                          </span>
                        </div>
                      )}

                      {summary.status === 'in_progress' && (
                        <div
                          className={`border ${palette.border} ${palette.headerBg} px-3 py-2 text-xs flex items-center justify-between gap-2`}
                        >
                          <span>Saved Draft Progress</span>
                          <span className="font-bold font-timer">
                            T1: {summary.task1Words}w · T2: {summary.task2Words}w
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {summary.status === 'in_progress' ? (
                        <>
                          <button
                            type="button"
                            data-testid={`resume-writing-${test.id}`}
                            onClick={() => onResumeTest(test)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                          >
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Resume Draft</span>
                          </button>
                          <button
                            type="button"
                            data-testid={`start-writing-${test.id}`}
                            onClick={() => onStartTest(test)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Start Fresh</span>
                          </button>
                        </>
                      ) : summary.status === 'completed' ? (
                        <>
                          <button
                            type="button"
                            data-testid={`view-writing-results-${test.id}`}
                            onClick={() => onViewResults(test)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                          >
                            <span>View Band Report</span>
                          </button>
                          <button
                            type="button"
                            data-testid={`start-writing-${test.id}`}
                            onClick={() => onStartTest(test)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Retake</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          data-testid={`start-writing-${test.id}`}
                          onClick={() => onStartTest(test)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Start Writing Test</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
