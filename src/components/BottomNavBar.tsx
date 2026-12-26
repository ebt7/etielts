import { ChevronLeft, ChevronRight, Flag, Send } from 'lucide-react';
import type { ReadingTest } from '../types/ielts';
import { getAllQuestionNumbers, isQuestionAnswered } from '../utils/readingEngine';
import type { ThemePalette } from '../utils/themeTokens';

interface BottomNavBarProps {
  test: ReadingTest;
  activePartNumber: 1 | 2 | 3;
  activeQuestionNumber: number;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  onSelectPart: (partNumber: 1 | 2 | 3) => void;
  onSelectQuestion: (questionNumber: number) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenSubmitModal: () => void;
  palette: ThemePalette;
}

export function BottomNavBar({
  test,
  activePartNumber,
  activeQuestionNumber,
  answers,
  flaggedQuestions,
  onSelectPart,
  onSelectQuestion,
  onToggleFlag,
  onOpenSubmitModal,
  palette,
}: BottomNavBarProps) {
  const extractedNums = getAllQuestionNumbers(test);
  const allQuestionNumbers =
    extractedNums.length > 0
      ? extractedNums
      : Array.from({ length: 40 }, (_, i) => i + 1);
  const availableParts = Array.from(
    new Set(test.passages.map((p) => p.partNumber))
  ).sort((a, b) => a - b);
  const currentIdx = allQuestionNumbers.indexOf(activeQuestionNumber);
  const prevQuestion = currentIdx > 0 ? allQuestionNumbers[currentIdx - 1] : null;
  const nextQuestion =
    currentIdx >= 0 && currentIdx < allQuestionNumbers.length - 1
      ? allQuestionNumbers[currentIdx + 1]
      : null;
  const currentFlagged = flaggedQuestions.includes(activeQuestionNumber);

  const getPartProgress = (partNumber: 1 | 2 | 3) => {
    const passage = test.passages.find((p) => p.partNumber === partNumber);
    if (!passage) return { answered: 0, total: 0 };
    let total = 0;
    let answered = 0;
    for (const group of passage.questionGroups) {
      for (const q of group.questions) {
        total += 1;
        if (isQuestionAnswered(answers[q.number])) {
          answered += 1;
        }
      }
    }
    return { answered, total };
  };

  return (
    <footer
      aria-label="Test Navigation and Question Palette"
      className={`${palette.footerBg} ${palette.border} border-t px-4 py-2.5 shrink-0`}
    >
      {/* Top Row: Part Tabs + Current Question Review + Prev/Next + Submit */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        {/* Part Tabs */}
        <div className="flex items-center gap-1" role="tablist" aria-label="Reading Parts">
          {availableParts.map((partNum) => {
            const isSelected = activePartNumber === partNum;
            const { answered, total } = getPartProgress(partNum);
            return (
              <button
                key={partNum}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectPart(partNum)}
                className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                Part {partNum} ({answered}/{total})
              </button>
            );
          })}
        </div>

        {/* Review Checkbox + Prev/Next + Submit Test */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <label
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border cursor-pointer select-none whitespace-nowrap ${
              currentFlagged
                ? 'border-amber-500 bg-amber-500/20'
                : `${palette.surfaceBg} ${palette.border}`
            }`}
          >
            <input
              type="checkbox"
              checked={currentFlagged}
              onChange={() => onToggleFlag(activeQuestionNumber)}
              aria-label={`Review current question ${activeQuestionNumber}`}
              className="cursor-pointer accent-amber-500"
            />
            <Flag className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span>Review (Q{activeQuestionNumber})</span>
          </label>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={prevQuestion === null}
              onClick={() => prevQuestion !== null && onSelectQuestion(prevQuestion)}
              aria-label="Previous question"
              className={`inline-flex items-center justify-center w-8 h-7 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={nextQuestion === null}
              onClick={() => nextQuestion !== null && onSelectQuestion(nextQuestion)}
              aria-label="Next question"
              className={`inline-flex items-center justify-center w-8 h-7 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed`}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSubmitModal}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Submit Test</span>
          </button>
        </div>
      </div>

      {/* Bottom Row: Numbered Question Palette */}
      <div
        className="flex flex-nowrap md:flex-wrap items-center gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0"
        data-testid="question-palette"
      >
        {allQuestionNumbers.map((num) => {
          const answered = isQuestionAnswered(answers[num]);
          const flagged = flaggedQuestions.includes(num);
          const isCurrent = activeQuestionNumber === num;

          return (
            <button
              key={num}
              type="button"
              onClick={() => onSelectQuestion(num)}
              data-question-palette-item={num}
              data-answered={answered ? 'true' : 'false'}
              data-flagged={flagged ? 'true' : 'false'}
              data-current={isCurrent ? 'true' : 'false'}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Question ${num}${answered ? ', answered' : ', unanswered'}${
                flagged ? ', flagged for review' : ''
              }`}
              className={`relative w-7 h-7 shrink-0 text-[11px] font-bold font-timer border flex items-center justify-center cursor-pointer ${
                answered ? palette.paletteAnswered : palette.paletteUnanswered
              } ${flagged ? 'rounded-full border-amber-500 border-2' : ''} ${
                isCurrent ? palette.paletteActiveRing : ''
              }`}
            >
              <span>{num}</span>
              {flagged && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-white ${palette.reviewBadgeBg}`}
                />
              )}
            </button>
          );
        })}
      </div>
    </footer>
  );
}
