import { ChevronLeft, ChevronRight, Flag, Send } from 'lucide-react';
import type { ListeningTest, PartNumber4 } from '../types/ielts';
import {
  getAllListeningQuestionNumbers,
  getListeningPartQuestionNumbers,
} from '../utils/listeningEngine';
import { isQuestionAnswered } from '../utils/readingEngine';
import type { ThemePalette } from '../utils/themeTokens';

interface ListeningBottomNavBarProps {
  test: ListeningTest;
  activePartNumber: PartNumber4;
  activeQuestionNumber: number;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  onSelectPart: (partNumber: PartNumber4) => void;
  onSelectQuestion: (questionNumber: number) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenSubmitModal: () => void;
  palette: ThemePalette;
}

export function ListeningBottomNavBar({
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
}: ListeningBottomNavBarProps) {
  const allQuestionNumbers = getAllListeningQuestionNumbers(test);
  const currentIdx = allQuestionNumbers.indexOf(activeQuestionNumber);
  const prevQ = currentIdx > 0 ? allQuestionNumbers[currentIdx - 1] : null;
  const nextQ =
    currentIdx >= 0 && currentIdx < allQuestionNumbers.length - 1
      ? allQuestionNumbers[currentIdx + 1]
      : null;

  const isCurrentFlagged = flaggedQuestions.includes(activeQuestionNumber);

  const sortedSections = [...test.sections].sort(
    (a, b) => a.partNumber - b.partNumber
  );

  return (
    <footer
      data-testid="listening-bottom-nav"
      className={`${palette.footerBg} border-t ${palette.border} px-3 py-2 shrink-0`}
    >
      <div className="flex flex-col gap-2">
        {/* Top row: Part 1–4 tabs + Current Question Review + Prev/Next + Submit */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Listening Parts">
            {sortedSections.map((sec) => {
              const qNums = getListeningPartQuestionNumbers(
                test,
                sec.partNumber
              );
              const answeredInPart = qNums.filter((n) =>
                isQuestionAnswered(answers[n] ?? '')
              ).length;
              const isActivePart = activePartNumber === sec.partNumber;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isActivePart}
                  data-testid={`listening-part-tab-${sec.partNumber}`}
                  onClick={() => onSelectPart(sec.partNumber)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold border cursor-pointer whitespace-nowrap ${
                    isActivePart
                      ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                      : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                  }`}
                >
                  <span>Part {sec.partNumber}</span>
                  <span className="font-timer text-[11px] opacity-85">
                    {answeredInPart}/{qNums.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer select-none px-2 py-1 border border-transparent hover:opacity-85">
              <input
                type="checkbox"
                checked={isCurrentFlagged}
                onChange={() => onToggleFlag(activeQuestionNumber)}
                data-testid="listening-review-checkbox"
                className="w-3.5 h-3.5 accent-amber-500 cursor-pointer"
              />
              <Flag
                className={`w-3.5 h-3.5 ${
                  isCurrentFlagged ? 'text-amber-500' : palette.textMuted
                }`}
                aria-hidden="true"
              />
              <span>Review Q{activeQuestionNumber}</span>
            </label>

            <div className="inline-flex items-center border-collapse">
              <button
                type="button"
                disabled={prevQ === null}
                aria-label="Previous question"
                onClick={() => prevQ !== null && onSelectQuestion(prevQ)}
                className={`p-1.5 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={nextQ === null}
                aria-label="Next question"
                onClick={() => nextQ !== null && onSelectQuestion(nextQ)}
                className={`p-1.5 border border-l-0 ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              data-testid="submit-listening-btn"
              onClick={onOpenSubmitModal}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Submit Listening Test</span>
            </button>
          </div>
        </div>

        {/* Bottom row: Numbered question palette (1–40) */}
        <div
          className="flex items-center gap-1 overflow-x-auto pb-0.5"
          role="navigation"
          aria-label="Listening question palette"
        >
          {allQuestionNumbers.map((num) => {
            const answered = isQuestionAnswered(answers[num] ?? '');
            const flagged = flaggedQuestions.includes(num);
            const current = activeQuestionNumber === num;

            return (
              <button
                key={num}
                type="button"
                data-testid={`listening-palette-q-${num}`}
                aria-label={`Question ${num}${answered ? ', answered' : ', unanswered'}${flagged ? ', flagged for review' : ''}`}
                aria-current={current ? 'step' : undefined}
                onClick={() => onSelectQuestion(num)}
                className={`relative min-w-[26px] h-[26px] px-1 text-[11px] font-timer font-bold border shrink-0 cursor-pointer flex items-center justify-center ${
                  answered ? palette.paletteAnswered : palette.paletteUnanswered
                } ${current ? palette.paletteActiveRing : ''} ${
                  flagged ? 'rounded-full' : ''
                }`}
              >
                <span>{num}</span>
                {flagged && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500 border border-black/30"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
