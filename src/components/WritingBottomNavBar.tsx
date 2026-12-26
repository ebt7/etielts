import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import type { ThemePalette } from '../utils/themeTokens';

interface WritingBottomNavBarProps {
  activeTaskNumber: 1 | 2;
  task1WordCount: number;
  task2WordCount: number;
  task1Minimum: number;
  task2Minimum: number;
  onSelectTask: (taskNumber: 1 | 2) => void;
  onOpenSubmitModal: () => void;
  palette: ThemePalette;
}

export function WritingBottomNavBar({
  activeTaskNumber,
  task1WordCount,
  task2WordCount,
  task1Minimum,
  task2Minimum,
  onSelectTask,
  onOpenSubmitModal,
  palette,
}: WritingBottomNavBarProps) {
  return (
    <footer
      aria-label="Writing Test Navigation"
      className={`${palette.footerBg} ${palette.border} border-t px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0`}
    >
      {/* Left: Part 1 (Task 1) & Part 2 (Task 2) Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Writing Parts">
        <button
          type="button"
          role="tab"
          aria-selected={activeTaskNumber === 1}
          data-testid="writing-tab-task-1"
          onClick={() => onSelectTask(1)}
          className={`px-3.5 py-2 text-xs font-bold border cursor-pointer transition-colors flex items-center gap-2 ${
            activeTaskNumber === 1
              ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
              : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
          }`}
        >
          <span>Part 1 (Task 1)</span>
          <span className="font-timer opacity-90">
            {task1WordCount}/{task1Minimum}+ w
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTaskNumber === 2}
          data-testid="writing-tab-task-2"
          onClick={() => onSelectTask(2)}
          className={`px-3.5 py-2 text-xs font-bold border cursor-pointer transition-colors flex items-center gap-2 ${
            activeTaskNumber === 2
              ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
              : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
          }`}
        >
          <span>Part 2 (Task 2)</span>
          <span className="font-timer opacity-90">
            {task2WordCount}/{task2Minimum}+ w
          </span>
        </button>

        <div className="hidden sm:inline-flex items-center gap-1 ml-1">
          <button
            type="button"
            disabled={activeTaskNumber === 1}
            onClick={() => onSelectTask(1)}
            aria-label="Previous part"
            className={`p-1.5 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed`}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={activeTaskNumber === 2}
            onClick={() => onSelectTask(2)}
            aria-label="Next part"
            className={`p-1.5 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed`}
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Right: ET IELTS Smart Grader indicator & Submit Writing Test */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`hidden sm:inline-flex items-center px-2.5 py-1 text-[11px] font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.textMuted}`}
        >
          ET IELTS Smart Grader · Instant Local
        </span>

        <button
          type="button"
          data-testid="open-writing-submit-btn"
          onClick={onOpenSubmitModal}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Submit Writing Test</span>
        </button>
      </div>
    </footer>
  );
}
