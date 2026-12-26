import { AlertTriangle, Send, X } from 'lucide-react';
import type { ThemePalette } from '../utils/themeTokens';

interface ListeningSubmitModalProps {
  isOpen: boolean;
  totalQuestions: number;
  answeredCount: number;
  flaggedCount: number;
  onCancel: () => void;
  onConfirmSubmit: () => void;
  palette: ThemePalette;
}

export function ListeningSubmitModal({
  isOpen,
  totalQuestions,
  answeredCount,
  flaggedCount,
  onCancel,
  onConfirmSubmit,
  palette,
}: ListeningSubmitModalProps) {
  if (!isOpen) return null;

  const unansweredCount = Math.max(0, totalQuestions - answeredCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="listening-submit-modal-title"
    >
      <div
        className={`w-full max-w-md border ${palette.border} ${palette.modalBg} shadow-xl`}
      >
        <div
          className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}
        >
          <h2 id="listening-submit-modal-title" className="text-sm font-bold">
            Submit Listening Test
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close submit dialog"
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className={`border ${palette.border} ${palette.headerBg} p-2.5`}>
              <div className="text-lg font-bold font-timer">{answeredCount}</div>
              <div className={`text-[11px] ${palette.textMuted}`}>Answered</div>
            </div>
            <div className={`border ${palette.border} ${palette.headerBg} p-2.5`}>
              <div className="text-lg font-bold font-timer">
                {unansweredCount}
              </div>
              <div className={`text-[11px] ${palette.textMuted}`}>Unanswered</div>
            </div>
            <div className={`border ${palette.border} ${palette.headerBg} p-2.5`}>
              <div className="text-lg font-bold font-timer">{flaggedCount}</div>
              <div className={`text-[11px] ${palette.textMuted}`}>Flagged</div>
            </div>
          </div>

          {unansweredCount > 0 && (
            <div className="flex items-start gap-2 text-xs p-2.5 border border-amber-500/60 bg-amber-500/10">
              <AlertTriangle
                className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                You still have <strong>{unansweredCount}</strong> unanswered{' '}
                {unansweredCount === 1 ? 'question' : 'questions'}. There is no
                negative marking in IELTS Listening.
              </span>
            </div>
          )}

          <p className={`text-xs ${palette.textMuted}`}>
            Once submitted, audio playback stops and your IDP Listening
            Band Score, weak-area diagnostics, and full transcript evidence will
            be displayed.
          </p>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Return to Test
            </button>
            <button
              type="button"
              data-testid="confirm-submit-listening-btn"
              onClick={onConfirmSubmit}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Confirm Submit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
