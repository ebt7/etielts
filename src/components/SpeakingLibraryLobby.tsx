import {
  Award,
  CheckCircle2,
  Clock,
  Languages,
  MessageSquare,
  Mic,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { SpeakingAttempt, SpeakingTest } from '../types/ielts';
import {
  buildSpeakingAttemptSummary,
  getPartQuestionsWithTopic,
  sortSpeakingTestsSerially,
} from '../utils/speakingEngine';
import type { ThemePalette } from '../utils/themeTokens';

const TARGET_SPEAKING_SERIAL_TESTS = 10;

interface SpeakingLibraryLobbyProps {
  tests: SpeakingTest[];
  activeTestId: string;
  attemptByTestId: Record<string, SpeakingAttempt | undefined>;
  onStartTest: (test: SpeakingTest) => void;
  onResumeTest: (test: SpeakingTest) => void;
  onViewResults: (test: SpeakingTest) => void;
  onOpenThoughtBridge?: () => void;
  palette: ThemePalette;
}

export function SpeakingLibraryLobby({
  tests,
  activeTestId,
  attemptByTestId,
  onStartTest,
  onResumeTest,
  onViewResults,
  onOpenThoughtBridge,
  palette,
}: SpeakingLibraryLobbyProps) {
  const orderedTests = sortSpeakingTestsSerially(tests);
  const serialTestsCount = orderedTests.filter(
    (t) =>
      typeof t.testNumber === 'number' &&
      t.testNumber >= 1 &&
      t.testNumber <= TARGET_SPEAKING_SERIAL_TESTS
  ).length;
  const completedCount = orderedTests.filter(
    (t) => attemptByTestId[t.id]?.status === 'submitted'
  ).length;
  const gradedScores = orderedTests
    .map((t) => attemptByTestId[t.id]?.gradingReport?.overallBand)
    .filter(
      (b): b is number => typeof b === 'number' && Number.isFinite(b) && b > 0
    );
  const averageBand =
    gradedScores.length > 0
      ? (gradedScores.reduce((a, b) => a + b, 0) / gradedScores.length).toFixed(1)
      : null;

  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto cd-scroll ${palette.appBg}`}
      data-testid="speaking-lobby"
    >
      <div className="max-w-5xl mx-auto px-5 py-7 space-y-6">
        {/* Header Banner */}
        <div className={`border ${palette.border} ${palette.surfaceBg} p-5`}>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>IELTS Speaking Mock Test Simulator</span>
              </div>
              <h1 className="text-xl font-bold">Speaking Mock Test Library</h1>
              <p className={`text-sm ${palette.textMuted}`}>
                All 10 real-exam IELTS Speaking Mock Tests loaded in serial order
                across Part 1 Interview, Part 2 Cue Card (1-min prep + 2-min
                speaking timer), and Part 3 Two-Way Discussion, paired with V3
                exact matches, Band 9 model responses, voice recording, live
                speech-to-text, and instant ET IELTS Smart Grader feedback.
              </p>
            </div>

            <div
              className={`border ${palette.border} ${palette.headerBg} p-3.5 w-full lg:w-[265px] shrink-0 space-y-2`}
            >
              <div className="text-xs font-bold uppercase tracking-wider">
                Library Summary
              </div>
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className={`${palette.textMuted} whitespace-nowrap`}>
                  Tests Loaded
                </span>
                <span
                  className="font-bold font-timer whitespace-nowrap"
                  data-testid="speaking-loaded-count"
                >
                  {serialTestsCount > 0 ? serialTestsCount : orderedTests.length} /{' '}
                  {TARGET_SPEAKING_SERIAL_TESTS}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className={`${palette.textMuted} whitespace-nowrap`}>
                  Completed
                </span>
                <span className="font-bold font-timer whitespace-nowrap">
                  {completedCount} / {orderedTests.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-xs border-t border-gray-300/60 pt-1.5">
                <span className={`${palette.textMuted} whitespace-nowrap`}>
                  Average Band
                </span>
                <span className="font-bold font-timer whitespace-nowrap">
                  {averageBand ? `Band ${averageBand}` : '—'}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`mt-4 pt-3 border-t ${palette.border} flex flex-wrap items-center justify-between gap-3 text-xs ${palette.textMuted}`}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                4 IELTS Descriptors:{' '}
                <strong>
                  Fluency &amp; Coherence · Lexical Resource · Grammar ·
                  Pronunciation
                </strong>
              </span>
              <span>Works with Microphone Speech-to-Text or Direct Text Entry</span>
            </div>
            {onOpenThoughtBridge && (
              <button
                type="button"
                data-testid="speaking-open-thought-bridge"
                onClick={onOpenThoughtBridge}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${palette.accentBorder} ${palette.accentText} ${palette.optionHover}`}
              >
                <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Bangla Thought Bridge &amp; Mistake Fixer</span>
              </button>
            )}
          </div>
        </div>

        {/* Serial Speaking Test Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orderedTests.map((test, idx) => {
            const summary = buildSpeakingAttemptSummary(
              test,
              attemptByTestId[test.id]
            );
            const isSelected = test.id === activeTestId;
            const displayNumber =
              typeof test.testNumber === 'number' ? test.testNumber : idx + 1;
            const part1Count = getPartQuestionsWithTopic(test, 1).length;
            const part3Count = getPartQuestionsWithTopic(test, 3).length;
            const topicsSummary =
              test.part1.topicGroups
                ?.filter((g) => g.topic !== 'Before starting')
                .map((g) => g.topic.replace(/^Topic:\s*/i, ''))
                .join(' · ') || test.part1.topic;

            return (
              <article
                key={test.id}
                data-testid={`speaking-card-${test.id}`}
                className={`border ${
                  isSelected ? palette.accentBorder : palette.border
                } ${palette.surfaceBg} flex flex-col`}
              >
                {/* Header */}
                <div
                  className={`${palette.headerBg} border-b ${palette.border} px-4 py-3 flex items-start justify-between gap-2`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider font-timer shrink-0">
                        #{displayNumber}
                      </span>
                      <h2 className="text-sm font-bold leading-snug">
                        {test.title}
                      </h2>
                    </div>
                    <p className={`text-[11px] ${palette.textMuted} mt-0.5`}>
                      {test.candidateHeader || test.sourceLabel}
                    </p>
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
                    {summary.status === 'completed'
                      ? 'Completed'
                      : summary.status === 'in_progress'
                        ? 'In Progress'
                        : 'Not Started'}
                  </span>
                </div>

                {/* Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        P1: {part1Count} Qs · P2 Cue Card · P3: {part3Count} Qs
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        11–14 mins
                      </span>
                    </div>

                    <div className={`space-y-1.5 text-xs ${palette.textMuted}`}>
                      <p className="truncate">
                        <strong className={palette.textPrimary}>Part 1 Topics:</strong>{' '}
                        {topicsSummary}
                      </p>
                      <p className="line-clamp-2">
                        <strong className={palette.textPrimary}>Part 2 Cue Card:</strong>{' '}
                        {test.part2.cueCardTitle}
                      </p>
                    </div>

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
                            {summary.answeredCount} / {summary.totalQuestions} prompts
                            completed
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold font-timer">
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {summary.lastBandScore !== undefined
                              ? `Band ${summary.lastBandScore.toFixed(1)}`
                              : 'Submitted'}
                          </span>
                        </span>
                      </div>
                    )}

                    {summary.status === 'in_progress' && (
                      <div
                        className={`border ${palette.border} ${palette.headerBg} px-3 py-2 text-xs flex items-center justify-between gap-2`}
                      >
                        <span>Saved Session Progress</span>
                        <span className="font-bold font-timer">
                          {summary.answeredCount} / {summary.totalQuestions} answered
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
                          data-testid={`resume-speaking-${test.id}`}
                          onClick={() => onResumeTest(test)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Resume Test</span>
                        </button>
                        <button
                          type="button"
                          data-testid={`start-speaking-${test.id}`}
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
                          data-testid={`view-speaking-results-${test.id}`}
                          onClick={() => onViewResults(test)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                        >
                          <span>View Band Report</span>
                        </button>
                        <button
                          type="button"
                          data-testid={`start-speaking-${test.id}`}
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
                        data-testid={`start-speaking-${test.id}`}
                        onClick={() => onStartTest(test)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Start Speaking Test</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
