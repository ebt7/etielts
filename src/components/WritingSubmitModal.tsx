import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import type { ThemePalette } from '../utils/themeTokens';

interface WritingSubmitModalProps {
  isOpen: boolean;
  task1WordCount: number;
  task2WordCount: number;
  task1Minimum: number;
  task2Minimum: number;
  onCancel: () => void;
  onConfirmSubmit: () => void;
  palette: ThemePalette;
}

export function WritingSubmitModal({
  isOpen,
  task1WordCount,
  task2WordCount,
  task1Minimum,
  task2Minimum,
  onCancel,
  onConfirmSubmit,
  palette,
}: WritingSubmitModalProps) {
  if (!isOpen) return null;

  const task1Short = task1WordCount < task1Minimum;
  const task2Short = task2WordCount < task2Minimum;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="writing-submit-modal-title"
    >
      <div
        className={`w-full max-w-md border ${palette.border} ${palette.modalBg} shadow-xl`}
      >
        <div
          className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}
        >
          <h2 id="writing-submit-modal-title" className="text-sm font-bold">
            Confirm Academic Writing Test Submission
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close submission dialog"
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <p className={palette.textMuted}>
            Once submitted, both essays will be locked and evaluated immediately in your
            browser across all four Academic Writing Band Descriptors by{' '}
            <strong className={palette.textPrimary}>ET IELTS Smart Grader</strong>.
          </p>

          <div className={`border ${palette.border} divide-y ${palette.border}`}>
            <div className="px-3.5 py-2.5 flex items-center justify-between">
              <span className="font-semibold">Part 1 — Task 1</span>
              <span className="font-timer font-bold flex items-center gap-1.5">
                {task1Short ? (
                  <AlertTriangle className="w-4 h-4 text-amber-500" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                )}
                {task1WordCount} / {task1Minimum}+ words
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between">
              <span className="font-semibold">Part 2 — Task 2 (2× weight)</span>
              <span className="font-timer font-bold flex items-center gap-1.5">
                {task2Short ? (
                  <AlertTriangle className="w-4 h-4 text-amber-500" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                )}
                {task2WordCount} / {task2Minimum}+ words
              </span>
            </div>
          </div>

          {(task1Short || task2Short) && (
            <div className="border border-amber-500 bg-amber-500/10 p-3 text-xs leading-relaxed">
              <strong>Word Count Notice:</strong>{' '}
              {task1Short && task2Short
                ? 'Both Task 1 and Task 2 are currently below the recommended minimum word counts.'
                : task1Short
                  ? `Task 1 is below the recommended ${task1Minimum}-word minimum.`
                  : `Task 2 is below the recommended ${task2Minimum}-word minimum.`}{' '}
              You can still submit now, or return to the exam to add more detail.
            </div>
          )}

          <div
            className={`border ${palette.border} ${palette.headerBg} px-3.5 py-2.5 text-xs ${palette.textMuted}`}
          >
            Runs 100% offline in your browser with instant criterion scoring, grammar &amp;
            vocabulary tables, and Band 8.0+ paragraph rewrites.
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Return to Exam
            </button>
            <button
              type="button"
              data-testid="confirm-writing-submit-btn"
              onClick={onConfirmSubmit}
              className={`px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              Confirm &amp; Grade Writing Test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
