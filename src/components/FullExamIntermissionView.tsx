import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  FULL_EXAM_INTERMISSION_SECONDS,
  FULL_EXAM_STAGE_META,
  type FullExamStage,
} from '../utils/fullExamEngine';
import { t, type SupportedLanguage } from '../utils/i18n';

interface FullExamIntermissionViewProps {
  completedStage: FullExamStage;
  nextStage: FullExamStage;
  onProceedNow: () => void;
  contrast: ContrastTheme;
  language: SupportedLanguage;
}

export function FullExamIntermissionView({
  completedStage,
  nextStage,
  onProceedNow,
  contrast,
  language,
}: FullExamIntermissionViewProps) {
  const [secondsLeft, setSecondsLeft] = useState(FULL_EXAM_INTERMISSION_SECONDS);

  useEffect(() => {
    setSecondsLeft(FULL_EXAM_INTERMISSION_SECONDS);
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [completedStage, nextStage]);

  useEffect(() => {
    if (secondsLeft === 0) {
      onProceedNow();
    }
  }, [secondsLeft, onProceedNow]);

  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';
  const progressPct =
    ((FULL_EXAM_INTERMISSION_SECONDS - secondsLeft) /
      FULL_EXAM_INTERMISSION_SECONDS) *
    100;

  return (
    <div
      data-testid="full-exam-intermission"
      className={`flex-1 flex items-center justify-center p-6 ${
        isYellow
          ? 'bg-black text-[#FEF08A]'
          : isDark
            ? 'bg-[#090d11] text-slate-100'
            : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      <div
        className={`w-full max-w-lg rounded-2xl border p-8 sm:p-10 text-center space-y-6 shadow-xl ${
          isYellow
            ? 'bg-[#110f00] border-yellow-600'
            : isDark
              ? 'bg-[#111821] border-slate-700'
              : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center ${
            isYellow
              ? 'bg-[#262200] text-[#FDE047]'
              : isDark
                ? 'bg-teal-950 text-teal-300'
                : 'bg-[#f0fdfa] text-[#0f766e]'
          }`}
        >
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider opacity-75">
            {FULL_EXAM_STAGE_META[completedStage].label} Answers Auto-Saved
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-bold leading-snug">
            {t('fullExamIntermissionTitle', language)}{' '}
            <span
              className={
                isYellow
                  ? 'text-[#FDE047]'
                  : isDark
                    ? 'text-teal-300'
                    : 'text-[#0f766e]'
              }
            >
              {FULL_EXAM_STAGE_META[nextStage].label}
            </span>
            ...
          </h1>
          <p className="text-sm opacity-75">
            Your responses are locked and stored securely. Scores and feedback will
            be revealed together once all 4 modules finish.
          </p>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 font-timer text-3xl font-bold">
            <Clock className="w-5 h-5 opacity-70" aria-hidden="true" />
            <span data-testid="intermission-countdown">{secondsLeft}s</span>
          </div>
          <div
            className={`w-full h-2 rounded-full overflow-hidden ${
              isYellow ? 'bg-yellow-950' : isDark ? 'bg-slate-800' : 'bg-slate-200'
            }`}
          >
            <div
              className={`h-full transition-all duration-700 ease-linear ${
                isYellow ? 'bg-[#FDE047]' : 'bg-[#0f766e]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          data-testid="intermission-start-now-btn"
          onClick={onProceedNow}
          className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
            isYellow
              ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
              : isDark
                ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
          }`}
        >
          <span>{t('fullExamStartNowBtn', language)}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
