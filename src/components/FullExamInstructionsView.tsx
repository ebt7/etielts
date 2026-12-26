import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Headphones,
  Maximize2,
  Mic,
  PenTool,
  Play,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  FULL_EXAM_SETS,
  FULL_EXAM_STAGE_META,
  FULL_EXAM_STAGE_ORDER,
  type FullExamSession,
  type FullExamStage,
} from '../utils/fullExamEngine';
import { t, type SupportedLanguage } from '../utils/i18n';

interface FullExamInstructionsViewProps {
  selectedSetId: string;
  onSelectSetId: (setId: string) => void;
  candidateName: string;
  onChangeCandidateName: (name: string) => void;
  fullscreenRecommended: boolean;
  onToggleFullscreenRecommended: (value: boolean) => void;
  savedSession: FullExamSession | null;
  onBeginExam: () => void;
  onResumeExam: () => void;
  onDiscardSavedSession: () => void;
  contrast: ContrastTheme;
  language: SupportedLanguage;
}

const STAGE_ICONS: Record<FullExamStage, typeof Headphones> = {
  listening: Headphones,
  reading: BookOpen,
  writing: PenTool,
  speaking: Mic,
};

export function FullExamInstructionsView({
  selectedSetId,
  onSelectSetId,
  candidateName,
  onChangeCandidateName,
  fullscreenRecommended,
  onToggleFullscreenRecommended,
  savedSession,
  onBeginExam,
  onResumeExam,
  onDiscardSavedSession,
  contrast,
  language,
}: FullExamInstructionsViewProps) {
  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

  const pageBg = isYellow
    ? 'bg-black text-[#FEF08A]'
    : isDark
      ? 'bg-[#090d11] text-slate-100'
      : 'bg-[#f8fafc] text-slate-900';

  const cardSurface = isYellow
    ? 'bg-[#100e00] border-yellow-600/80'
    : isDark
      ? 'bg-[#111821] border-slate-800'
      : 'bg-white border-slate-200 shadow-[0_12px_36px_-22px_rgba(15,23,42,0.18)]';

  const mutedText = isYellow
    ? 'text-yellow-200/80'
    : isDark
      ? 'text-slate-400'
      : 'text-slate-600';

  const accentText = isYellow
    ? 'text-[#FDE047]'
    : isDark
      ? 'text-teal-300'
      : 'text-[#0f766e]';

  const primaryBtn = isYellow
    ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
    : isDark
      ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
      : 'bg-[#0f766e] text-white hover:bg-[#0d9488]';

  const subtleBorder = isYellow
    ? 'border-yellow-700/70'
    : isDark
      ? 'border-slate-800'
      : 'border-slate-200';

  const selectedSetCard = isYellow
    ? 'bg-[#1e1b00] border-[#FDE047]'
    : isDark
      ? 'bg-teal-950/45 border-teal-400'
      : 'bg-[#f0fdfa] border-[#0f766e]';

  const unselectedSetCard = isYellow
    ? 'bg-[#0c0b00] border-yellow-800/70 hover:border-yellow-500'
    : isDark
      ? 'bg-[#0c1219] border-slate-800 hover:border-slate-600'
      : 'bg-white border-slate-200 hover:border-slate-300';

  const hasResumableSession =
    savedSession &&
    (savedSession.phase === 'active' || savedSession.phase === 'intermission');

  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto cd-scroll ${pageBg}`}
      data-testid="full-exam-instructions"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Title Banner */}
        <div className="space-y-3">
          <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${accentText}`}>
            <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('fullExamTitle', language)} · 4-Module Continuous Mode</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Full Mock Exam Instructions
          </h1>
          <p className={`text-sm sm:text-base max-w-3xl leading-relaxed ${mutedText}`}>
            Sit all four modules back-to-back in one uninterrupted computer-delivered
            sitting. Total duration is approximately <strong>2 hours 45 minutes</strong>.
            Answers are auto-saved continuously, and all scores remain sealed until the
            entire exam is complete.
          </p>
        </div>

        {/* Resume Saved Exam Banner */}
        {hasResumableSession && savedSession && (
          <div
            data-testid="full-exam-resume-banner"
            className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isYellow
                ? 'bg-[#1a1800] border-[#FDE047]'
                : isDark
                  ? 'bg-teal-950/50 border-teal-500/50'
                  : 'bg-[#f0fdfa] border-[#0d9488]/40'
            }`}
          >
            <div className="space-y-1">
              <p className={`text-sm font-bold ${accentText}`}>
                Saved Full Mock Exam In Progress
              </p>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                Current stage:{' '}
                <strong className={isDark || isYellow ? '' : 'text-slate-900'}>
                  {FULL_EXAM_STAGE_META[savedSession.currentStage].label}
                </strong>{' '}
                · Completed: {savedSession.completedStages.length} / 4 modules
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="full-exam-resume-btn"
                onClick={onResumeExam}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${primaryBtn}`}
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('fullExamResumeBtn', language)}</span>
              </button>
              <button
                type="button"
                data-testid="full-exam-discard-btn"
                onClick={onDiscardSavedSession}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer ${subtleBorder} ${mutedText}`}
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Discard</span>
              </button>
            </div>
          </div>
        )}

        {/* Total Duration Breakdown */}
        <section className={`rounded-xl border p-6 space-y-5 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold">
              Exam Sequence &amp; Duration Breakdown
            </h2>
            <div className={`inline-flex items-center gap-1.5 text-sm font-semibold font-timer ${accentText}`}>
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Total: ~2 hrs 45 mins</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {FULL_EXAM_STAGE_ORDER.map((stage, index) => {
              const meta = FULL_EXAM_STAGE_META[stage];
              const Icon = STAGE_ICONS[stage];
              return (
                <div
                  key={stage}
                  className={`rounded-xl border p-4 space-y-2 ${unselectedSetCard}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold font-timer ${mutedText}`}>
                      Stage {index + 1}
                    </span>
                    <Icon className={`w-4 h-4 shrink-0 ${accentText}`} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold">{meta.label}</h3>
                  <p className={`text-xs font-semibold font-timer ${accentText}`}>
                    {meta.durationLabel}
                  </p>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    {meta.shortDescription}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={`pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-3 text-xs ${subtleBorder} ${mutedText}`}>
            <div className="flex items-start gap-2">
              <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} aria-hidden="true" />
              <span>No pausing or replaying during the Listening audio stage.</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} aria-hidden="true" />
              <span>10-second transition between modules with automatic answer saving.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} aria-hidden="true" />
              <span>All grading and model answers unlock together at the very end.</span>
            </div>
          </div>
        </section>

        {/* Test Set Selector & Candidate Details */}
        <section className={`rounded-xl border p-6 space-y-6 ${cardSurface}`}>
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold">
              Choose a Full Exam Set
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {FULL_EXAM_SETS.map((setDef) => {
                const isSelected = selectedSetId === setDef.id;
                return (
                  <button
                    key={setDef.id}
                    type="button"
                    data-testid={`full-exam-set-${setDef.id}`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectSetId(setDef.id)}
                    className={`text-left rounded-xl border p-4 space-y-1.5 transition-all cursor-pointer ${
                      isSelected ? selectedSetCard : unselectedSetCard
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{setDef.label}</span>
                      {isSelected && (
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${accentText}`} aria-hidden="true" />
                      )}
                    </div>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      {setDef.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`pt-5 border-t grid grid-cols-1 md:grid-cols-2 gap-5 items-center ${subtleBorder}`}>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold uppercase tracking-wide">
                Candidate Name (for Official Report &amp; Band Card)
              </span>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => onChangeCandidateName(e.target.value)}
                placeholder="Enter your full name (optional)"
                data-testid="full-exam-candidate-name"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none ${
                  isYellow
                    ? 'bg-[#090800] border-yellow-600 text-[#FEF08A]'
                    : isDark
                      ? 'bg-[#090d11] border-slate-700 text-white'
                      : 'bg-white border-slate-300 text-slate-900 focus:border-[#0f766e]'
                }`}
              />
            </label>

            <label
              className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-4 cursor-pointer ${unselectedSetCard}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Maximize2 className={`w-4 h-4 shrink-0 ${accentText}`} aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold">Fullscreen Recommended</div>
                  <div className={`text-xs ${mutedText}`}>
                    Enter distraction-free exam view when starting.
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={fullscreenRecommended}
                onChange={(e) => onToggleFullscreenRecommended(e.target.checked)}
                data-testid="full-exam-fullscreen-toggle"
                className="w-4 h-4 accent-[#0f766e] cursor-pointer shrink-0"
              />
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <p className={`text-xs ${mutedText}`}>
              By starting, you agree to sit through Listening, Reading, Writing, and
              Speaking sequentially. You may safely exit and resume later at any time.
            </p>
            <button
              type="button"
              data-testid="full-exam-begin-btn"
              onClick={onBeginExam}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all hover:-translate-y-0.5 ${primaryBtn}`}
            >
              <span>{t('fullExamBeginBtn', language)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
