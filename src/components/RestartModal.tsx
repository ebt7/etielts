import { AlertTriangle, RotateCcw, X } from 'lucide-react';
import type { IELTSModule } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';

interface RestartModalProps {
  isOpen: boolean;
  module: IELTSModule;
  testTitle: string;
  durationMinutes?: number;
  onCancel: () => void;
  onConfirmRestart: () => void;
  palette: ThemePalette;
}

export function RestartModal({
  isOpen,
  module,
  testTitle,
  durationMinutes,
  onCancel,
  onConfirmRestart,
  palette,
}: RestartModalProps) {
  if (!isOpen) return null;

  const isWriting = module === 'writing';
  const isListening = module === 'listening';
  const effectiveMinutes =
    typeof durationMinutes === 'number' && durationMinutes > 0
      ? Math.round(durationMinutes)
      : isListening
        ? 32
        : 60;
  const timerLabel = `${String(effectiveMinutes).padStart(2, '0')}:00`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restart-modal-title"
    >
      <div
        className={`w-full max-w-md border ${palette.border} ${palette.modalBg} shadow-xl`}
      >
        <div
          className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}
        >
          <h2 id="restart-modal-title" className="text-sm font-bold">
            Confirm Restart Exam
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close restart dialog"
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="w-5 h-5 text-amber-500 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-semibold">{testTitle}</p>
              <p className={palette.textMuted}>
                {isListening
                  ? `Restarting will stop the current audio, clear all answers, review flags, highlights, and notes, and reset the exam timer to ${timerLabel}.`
                  : isWriting
                    ? `Restarting will clear both your Task 1 and Task 2 drafts and reset the exam timer to ${timerLabel}.`
                    : `Restarting will clear all current answers, review flags, highlights, and notes, and reset the exam timer to ${timerLabel}.`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Cancel
            </button>
            <button
              type="button"
              data-testid="confirm-restart-exam-btn"
              onClick={onConfirmRestart}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restart Exam ({timerLabel})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
