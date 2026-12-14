import { AlertTriangle, X } from 'lucide-react';
import type { ThemePalette } from '../utils/themeTokens';

interface SubmitModalProps {
  isOpen: boolean;
  totalQuestions: number;
  answeredCount: number;
  flaggedCount: number;
  onCancel: () => void;
  onConfirmSubmit: () => void;
  palette: ThemePalette;
}

export function SubmitModal({
  isOpen,
  totalQuestions,
  answeredCount,
  flaggedCount,
  onCancel,
  onConfirmSubmit,
  palette,
}: SubmitModalProps) {
  if (!isOpen) return null;

  const unansweredCount = Math.max(0, totalQuestions - answeredCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
    >
      <div className={`w-full max-w-md border ${palette.border} ${palette.modalBg} shadow-xl`}>
        <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}>
          <h2 id="submit-modal-title" className="text-sm font-bold">
            Confirm Test Submission
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm">
            Are you sure you want to finish and submit your Reading test? Once submitted, you cannot change your answers.
          </p>

          <div className={`border ${palette.border} ${palette.headerBg} p-3.5 grid grid-cols-3 gap-3 text-center`}>
            <div>
              <div className="text-lg font-bold font-timer">{answeredCount}</div>
              <div className={`text-xs ${palette.textMuted}`}>Answered</div>
            </div>
            <div>
              <div className="text-lg font-bold font-timer">{unansweredCount}</div>
              <div className={`text-xs ${palette.textMuted}`}>Unanswered</div>
            </div>
            <div>
              <div className="text-lg font-bold font-timer text-amber-500">
                {flaggedCount}
              </div>
              <div className={`text-xs ${palette.textMuted}`}>Flagged</div>
            </div>
          </div>

          {unansweredCount > 0 && (
            <div className="flex items-start gap-2.5 p-3 border border-amber-500 bg-amber-500/10 text-xs">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                You still have <strong>{unansweredCount}</strong> unanswered question
                {unansweredCount === 1 ? '' : 's'}. You can return to the test to complete them before submitting.
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Return to Test
            </button>
            <button
              type="button"
              onClick={onConfirmSubmit}
              className={`px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              Confirm Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
