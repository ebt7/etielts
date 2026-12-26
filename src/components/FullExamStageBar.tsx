import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  LogOut,
} from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  FULL_EXAM_STAGE_META,
  FULL_EXAM_STAGE_ORDER,
  type FullExamStage,
} from '../utils/fullExamEngine';
import { t, type SupportedLanguage } from '../utils/i18n';
import { formatCountdown } from '../utils/readingEngine';

interface FullExamStageBarProps {
  currentStage: FullExamStage;
  completedStages: FullExamStage[];
  remainingSeconds: number;
  setLabel: string;
  onFinishStage: () => void;
  onOpenExitModal: () => void;
  contrast: ContrastTheme;
  language: SupportedLanguage;
  isIntermission?: boolean;
  nextStage?: FullExamStage;
}

export function FullExamStageBar({
  currentStage,
  completedStages,
  remainingSeconds,
  setLabel,
  onFinishStage,
  onOpenExitModal,
  contrast,
  language,
  isIntermission = false,
  nextStage,
}: FullExamStageBarProps) {
  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';
  const isFinalStage = currentStage === 'speaking';
  const isUrgent = remainingSeconds <= 300;

  const barClass = isYellow
    ? 'bg-[#0d0c00] border-yellow-600 text-[#FEF08A]'
    : isDark
      ? 'bg-[#0f161f] border-slate-700 text-slate-100'
      : 'bg-white border-slate-200 text-slate-900 shadow-xs';

  const mutedText = isYellow
    ? 'text-yellow-300/75'
    : isDark
      ? 'text-slate-400'
      : 'text-slate-500';

  const activeChip = isYellow
    ? 'bg-[#FDE047] text-black border-[#FDE047]'
    : isDark
      ? 'bg-teal-500 text-slate-950 border-teal-500'
      : 'bg-[#0f766e] text-white border-[#0f766e]';

  const completedChip = isYellow
    ? 'bg-[#1f1c00] text-[#FDE047] border-yellow-600'
    : isDark
      ? 'bg-teal-950/60 text-teal-300 border-teal-500/40'
      : 'bg-[#f0fdfa] text-[#0f766e] border-[#0d9488]/35';

  const upcomingChip = isYellow
    ? 'bg-transparent text-yellow-200/70 border-yellow-800'
    : isDark
      ? 'bg-transparent text-slate-400 border-slate-700'
      : 'bg-slate-50 text-slate-500 border-slate-200';

  const primaryBtn = isYellow
    ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
    : isDark
      ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
      : 'bg-[#0f766e] text-white hover:bg-[#0d9488]';

  return (
    <div
      className={`border-b px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2.5 shrink-0 ${barClass}`}
      data-testid="full-exam-stage-bar"
    >
      {/* Left: Stage Progress Pipeline */}
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        <span className={`hidden xl:inline text-[11px] font-bold uppercase tracking-wider mr-1.5 ${mutedText}`}>
          {setLabel}
        </span>
        {FULL_EXAM_STAGE_ORDER.map((stage, idx) => {
          const isCompleted = completedStages.includes(stage);
          const isCurrent = currentStage === stage;
          const chipStyle = isCurrent
            ? activeChip
            : isCompleted
              ? completedChip
              : upcomingChip;
          return (
            <div key={stage} className="flex items-center gap-1">
              <span
                data-testid={`stage-pill-${stage}`}
                data-state={isCurrent ? 'active' : isCompleted ? 'completed' : 'upcoming'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-semibold whitespace-nowrap ${chipStyle}`}
              >
                {isCompleted && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{FULL_EXAM_STAGE_META[stage].label}</span>
              </span>
              {idx < FULL_EXAM_STAGE_ORDER.length - 1 && (
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${mutedText}`} aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Stage Timer, Advance & Safe Exit */}
      <div className="flex items-center gap-2 shrink-0 flex-wrap">
        {isIntermission ? (
          <span
            className={`px-2.5 py-1 rounded-md border text-xs font-semibold whitespace-nowrap ${completedChip}`}
          >
            {nextStage
              ? `Next: ${FULL_EXAM_STAGE_META[nextStage].label}`
              : 'Transitioning...'}
          </span>
        ) : (
          <>
            <div
              data-testid="full-exam-timer"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs sm:text-sm font-bold font-timer whitespace-nowrap ${
                isUrgent
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : isYellow
                    ? 'border-yellow-600 bg-[#181600] text-[#FEF08A]'
                    : isDark
                      ? 'border-slate-700 bg-slate-900 text-slate-100'
                      : 'border-slate-300 bg-slate-50 text-slate-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{formatCountdown(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              data-testid="full-exam-finish-stage-btn"
              onClick={onFinishStage}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${primaryBtn}`}
            >
              <span>
                {isFinalStage
                  ? t('fullExamFinishGradeBtn', language)
                  : t('fullExamFinishNextBtn', language)}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </>
        )}

        <button
          type="button"
          data-testid="full-exam-exit-btn"
          onClick={onOpenExitModal}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-semibold whitespace-nowrap cursor-pointer ${
            isYellow
              ? 'border-yellow-700 text-[#FEF08A] hover:bg-[#1f1c00]'
              : isDark
                ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                : 'border-slate-300 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('fullExamExitBtn', language)}</span>
        </button>
      </div>
    </div>
  );
}
