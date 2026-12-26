import { LogOut, X } from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';

interface FullExamExitModalProps {
  isOpen: boolean;
  completedCount: number;
  onCancel: () => void;
  onSaveAndExit: () => void;
  onEndAndGradeNow: () => void;
  contrast: ContrastTheme;
}

export function FullExamExitModal({
  isOpen,
  completedCount,
  onCancel,
  onSaveAndExit,
  onEndAndGradeNow,
  contrast,
}: FullExamExitModalProps) {
  if (!isOpen) return null;

  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-exam-exit-title"
      data-testid="full-exam-exit-modal"
      onClick={onCancel}
    >
      <div
        className={`relative z-10 w-full max-w-md rounded-xl border p-6 space-y-5 shadow-2xl ${
          isYellow
            ? 'bg-[#100e00] border-yellow-600 text-[#FEF08A]'
            : isDark
              ? 'bg-[#111821] border-slate-700 text-slate-100'
              : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75">
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit Full Mock Exam?</span>
            </div>
            <h2 id="full-exam-exit-title" className="font-display text-lg font-bold">
              Pause or End This Sitting
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close exit dialog"
            className="p-1.5 rounded-lg border border-current/20 opacity-75 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm leading-relaxed opacity-85">
          Your progress will be saved so you can resume later, or you can end and
          grade completed modules now.
        </p>

        <p className="text-xs opacity-70">
          Modules completed so far: <strong>{completedCount} / 4</strong>
        </p>

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            data-testid="full-exam-save-exit-btn"
            onClick={onSaveAndExit}
            className={`w-full py-2.5 px-4 rounded-lg text-sm font-bold cursor-pointer transition-colors ${
              isYellow
                ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
                : isDark
                  ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
            }`}
          >
            Save &amp; Exit to Resume Later
          </button>

          <button
            type="button"
            data-testid="full-exam-end-grade-btn"
            onClick={onEndAndGradeNow}
            className={`w-full py-2.5 px-4 rounded-lg border text-sm font-semibold cursor-pointer transition-colors ${
              isYellow
                ? 'border-yellow-600 text-[#FEF08A] hover:bg-[#1e1b00]'
                : isDark
                  ? 'border-slate-600 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            End &amp; Grade Completed Modules Now
          </button>

          <button
            type="button"
            data-testid="full-exam-cancel-exit-btn"
            onClick={onCancel}
            className="w-full py-2 px-4 rounded-lg text-xs font-semibold opacity-75 hover:opacity-100 cursor-pointer"
          >
            Cancel &amp; Continue Exam
          </button>
        </div>
      </div>
    </div>
  );
}
