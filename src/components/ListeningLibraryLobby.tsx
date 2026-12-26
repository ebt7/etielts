import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { playAudioTestCheck } from '../hooks/useListeningAudio';
import type {
  ListeningAttempt,
  ListeningExamMode,
  ListeningTest,
} from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';

interface ListeningLibraryLobbyProps {
  tests: ListeningTest[];
  activeTestId: string;
  attemptByTestId: Record<string, ListeningAttempt | undefined>;
  selectedExamMode: ListeningExamMode;
  volume: number;
  onChangeExamMode: (mode: ListeningExamMode) => void;
  onChangeVolume: (volume: number) => void;
  onStartTest: (test: ListeningTest, mode: ListeningExamMode) => void;
  onResumeTest: (test: ListeningTest) => void;
  onViewResults: (test: ListeningTest) => void;
  palette: ThemePalette;
}

export function ListeningLibraryLobby({
  tests,
  activeTestId,
  attemptByTestId,
  selectedExamMode,
  volume,
  onChangeExamMode,
  onChangeVolume,
  onStartTest,
  onResumeTest,
  onViewResults,
  palette,
}: ListeningLibraryLobbyProps) {
  const [testingAudio, setTestingAudio] = useState(false);
  const [audioCheckDone, setAudioCheckDone] = useState(false);

  const handleTestAudio = async () => {
    setTestingAudio(true);
    setAudioCheckDone(false);
    await playAudioTestCheck(volume);
    setTestingAudio(false);
    setAudioCheckDone(true);
  };

  return (
    <div
      className={`flex-1 overflow-y-auto ${palette.appBg}`}
      data-testid="listening-lobby"
    >
      <div className="max-w-5xl mx-auto px-5 py-7 space-y-6">
        {/* Header Banner */}
        <div className={`border ${palette.border} ${palette.surfaceBg} p-5`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Headphones className="w-4 h-4" aria-hidden="true" />
                <span>IDP Computer-Delivered IELTS Listening</span>
              </div>
              <h1 className="text-xl font-bold">
                Listening Mock Test Library
              </h1>
              <p className={`text-sm ${palette.textMuted}`}>
                Complete 4-part, 40-question IELTS Listening tests with a 32:00
                exam timer (30 minutes audio + 2 minutes review time), universal
                highlighting and notes, standard band conversion, and verbatim
                transcript evidence after submission.
              </p>
            </div>

            {/* Sound Check Box */}
            <div
              className={`border ${palette.border} ${palette.headerBg} p-3.5 min-w-[260px] space-y-2.5`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Sound Check
                </span>
                {audioCheckDone && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Ready
                  </span>
                )}
              </div>

              <label className="flex items-center gap-2 text-xs">
                {volume <= 0.01 ? (
                  <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  aria-label="Test sound volume"
                  onChange={(e) => onChangeVolume(Number(e.target.value))}
                  className="flex-1 accent-teal-700 cursor-pointer"
                />
                <span className="font-timer w-9 text-right">
                  {Math.round(volume * 100)}%
                </span>
              </label>

              <button
                type="button"
                data-testid="test-audio-btn"
                disabled={testingAudio}
                onClick={() => void handleTestAudio()}
                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer disabled:opacity-60`}
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{testingAudio ? 'Playing Test Sound...' : 'Test Audio'}</span>
              </button>
            </div>
          </div>

          {/* Exam Mode Selector */}
          <div
            className={`mt-5 pt-4 border-t ${palette.border} flex flex-wrap items-center justify-between gap-3`}
          >
            <div className="space-y-0.5">
              <div className="text-xs font-bold uppercase tracking-wider">
                Audio Playback Mode
              </div>
              <p className={`text-xs ${palette.textMuted}`}>
                Strict Exam Mode replicates IDP exam rules — audio plays
                once continuously from Part 1 to Part 4 with no pause or seek.
              </p>
            </div>

            <div
              className="inline-flex border-collapse"
              role="radiogroup"
              aria-label="Listening audio mode"
            >
              <button
                type="button"
                role="radio"
                aria-checked={selectedExamMode === 'strict'}
                data-testid="mode-strict-btn"
                onClick={() => onChangeExamMode('strict')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border cursor-pointer whitespace-nowrap ${
                  selectedExamMode === 'strict'
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Strict Exam Mode (No Pause/Seek)</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={selectedExamMode === 'practice'}
                data-testid="mode-practice-btn"
                onClick={() => onChangeExamMode('practice')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border border-l-0 cursor-pointer whitespace-nowrap ${
                  selectedExamMode === 'practice'
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Practice Mode (Allow Pause/Replay)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mock Test Cards */}
        {tests.length === 0 ? (
          <div
            className={`border ${palette.border} ${palette.surfaceBg} p-8 text-center text-sm ${palette.textMuted}`}
          >
            No Listening tests are currently published. Open the Admin Panel to
            upload a Listening pack with audio and transcript.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tests.map((test) => {
              const saved = attemptByTestId[test.id];
              const isSelected = test.id === activeTestId;
              const isSubmitted = saved?.status === 'submitted';
              const isInProgress = saved?.status === 'in_progress';
              const hasUploadedAudio =
                Boolean(test.audioUrl?.trim()) ||
                test.sections.some((s) => Boolean(s.audioUrl?.trim()));
              const answeredCount = saved
                ? Object.values(saved.answers).filter(
                    (v) => v.trim().length > 0
                  ).length
                : 0;

              return (
                <article
                  key={test.id}
                  data-testid={`listening-card-${test.id}`}
                  className={`border ${
                    isSelected ? palette.accentBorder : palette.border
                  } ${palette.surfaceBg} flex flex-col`}
                >
                  <div
                    className={`${palette.headerBg} border-b ${palette.border} px-4 py-3 flex items-center justify-between gap-2`}
                  >
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold truncate">
                        {test.status === 'draft' ? '[Draft] ' : ''}
                        {test.title}
                      </h2>
                      {test.sourceLabel && (
                        <p className={`text-[11px] ${palette.textMuted} truncate`}>
                          {test.sourceLabel}
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold border ${palette.border} ${palette.surfaceBg} whitespace-nowrap`}
                    >
                      {hasUploadedAudio ? 'Uploaded Audio' : 'Multi-Voice Audio'}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                          {test.sections.length} Parts
                        </span>
                        <span className="font-semibold">
                          {test.totalQuestions} Questions
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {test.durationMinutes || 32} mins
                        </span>
                      </div>

                      <ul className={`space-y-1 text-xs ${palette.textMuted}`}>
                        {test.sections
                          .slice()
                          .sort((a, b) => a.partNumber - b.partNumber)
                          .map((sec) => (
                            <li key={sec.id} className="truncate">
                              <strong className={palette.textPrimary}>
                                Part {sec.partNumber}:
                              </strong>{' '}
                              {sec.title}
                            </li>
                          ))}
                      </ul>

                      {isSubmitted && saved.scoreSummary && (
                        <div
                          className={`border ${palette.border} ${palette.headerBg} px-3 py-2 text-xs flex items-center justify-between`}
                        >
                          <span>
                            Last Score:{' '}
                            <strong>
                              {saved.scoreSummary.rawScore} /{' '}
                              {saved.scoreSummary.maxScore}
                            </strong>
                          </span>
                          <span className="font-bold">
                            Band {saved.scoreSummary.estimatedBand.toFixed(1)}
                          </span>
                        </div>
                      )}

                      {isInProgress && (
                        <div
                          className={`border ${palette.border} ${palette.headerBg} px-3 py-2 text-xs flex items-center justify-between`}
                        >
                          <span>
                            Saved Progress:{' '}
                            <strong>
                              {answeredCount} / {test.totalQuestions} answered
                            </strong>
                          </span>
                          <span className="uppercase text-[10px] font-bold">
                            {saved.examMode === 'strict' ? 'Strict' : 'Practice'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {isInProgress ? (
                        <>
                          <button
                            type="button"
                            data-testid={`resume-listening-${test.id}`}
                            onClick={() => onResumeTest(test)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                          >
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Resume Attempt</span>
                          </button>
                          <button
                            type="button"
                            data-testid={`start-listening-${test.id}`}
                            onClick={() => onStartTest(test, selectedExamMode)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Start Fresh</span>
                          </button>
                        </>
                      ) : isSubmitted ? (
                        <>
                          <button
                            type="button"
                            data-testid={`view-results-${test.id}`}
                            onClick={() => onViewResults(test)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                          >
                            <span>View Results</span>
                          </button>
                          <button
                            type="button"
                            data-testid={`start-listening-${test.id}`}
                            onClick={() => onStartTest(test, selectedExamMode)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Retake</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          data-testid={`start-listening-${test.id}`}
                          onClick={() => onStartTest(test, selectedExamMode)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Start Listening Test</span>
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
