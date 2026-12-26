import React from 'react';
import { Flag } from 'lucide-react';
import type { HighlightRange, PartNumber4, QuestionGroup } from '../types/ielts';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import {
  HighlightableText,
  shouldSuppressClickForAnnotation,
  type TextAnnotationTrigger,
} from './HighlightableText';

interface QuestionMatrixGridProps {
  group: QuestionGroup;
  partNumber: PartNumber4;
  containerPrefix?: string;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  activeQuestionNumber: number;
  highlights: HighlightRange[];
  onSelectQuestion: (questionNumber: number) => void;
  onAnswerChange: (questionNumber: number, value: string) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById: (noteId: string) => void;
  palette: ThemePalette;
  fontScale: FontSizeScale;
}

export function QuestionMatrixGrid({
  group,
  partNumber,
  containerPrefix = 'qpane',
  answers,
  flaggedQuestions,
  activeQuestionNumber,
  highlights,
  onSelectQuestion,
  onAnswerChange,
  onToggleFlag,
  onOpenToolbar,
  onOpenNoteById,
  palette,
  fontScale,
}: QuestionMatrixGridProps) {
  const options = group.sharedOptions ?? [];
  const showLegendBox = options.some(
    (opt) =>
      opt.text.trim().toLowerCase() !== `paragraph ${opt.key.toLowerCase()}` &&
      opt.text.trim().toLowerCase() !== `section ${opt.key.toLowerCase()}` &&
      opt.text.trim().toLowerCase() !== opt.key.toLowerCase()
  );

  return (
    <div className="space-y-3">
      {/* Legend Box for Matching Features / List of People */}
      {showLegendBox && (
        <div className={`border ${palette.border} ${palette.headerBg} p-3`}>
          <div className="text-xs font-bold uppercase tracking-wider mb-2">
            <HighlightableText
              containerId={`p${partNumber}-${containerPrefix}-matrix-title-${group.id}`}
              pane="questions"
              text={
                group.type === 'matching_features'
                  ? 'List of Options'
                  : 'Options'
              }
              highlights={highlights}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              as="span"
            />
          </div>
          <ul className={`space-y-1 ${fontScale.questionText}`}>
            {options.map((opt) => (
              <li key={opt.key} className="flex items-start gap-2">
                <span className="font-bold min-w-[22px] shrink-0 select-none">
                  {opt.key}
                </span>
                <HighlightableText
                  containerId={`p${partNumber}-${containerPrefix}-matrix-opt-${group.id}-${opt.key}`}
                  pane="questions"
                  text={opt.text}
                  highlights={highlights}
                  onOpenToolbar={onOpenToolbar}
                  onOpenNoteById={onOpenNoteById}
                  palette={palette}
                  as="span"
                  className="flex-1 cursor-text"
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Official CD-IELTS Matrix / Grid Table */}
      <div className={`border ${palette.border} overflow-x-auto`}>
        <table
          className="w-full border-collapse text-left"
          role="grid"
          aria-label={group.title}
          data-testid={`matrix-grid-${group.id}`}
        >
          <thead>
            <tr className={`${palette.headerBg} border-b ${palette.border}`}>
              <th
                scope="col"
                className={`py-2.5 px-3 text-xs font-bold border-r ${palette.border}`}
              >
                Statement
              </th>
              {options.map((opt) => (
                <th
                  key={opt.key}
                  scope="col"
                  title={opt.text}
                  className={`py-2.5 px-2 text-center text-xs font-bold font-timer w-11 border-r last:border-r-0 ${palette.border}`}
                >
                  {opt.key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const isFlagged = flaggedQuestions.includes(q.number);
              const currentVal = (answers[q.number] ?? '').trim();

              return (
                <tr
                  key={q.number}
                  data-question-number={q.number}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    onSelectQuestion(q.number);
                  }}
                  className={`border-b last:border-b-0 ${palette.border} ${
                    isActive
                      ? palette.optionSelectedBg
                      : `${palette.surfaceBg} ${palette.optionHover}`
                  }`}
                >
                  <td
                    className={`py-2.5 px-3 border-r ${palette.border} align-middle`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex items-start gap-2 ${fontScale.questionText}`}
                      >
                        <span className="font-bold font-timer min-w-[24px] shrink-0 select-none">
                          {q.number}.
                        </span>
                        <HighlightableText
                          containerId={`p${partNumber}-${containerPrefix}-q-${q.number}`}
                          pane="questions"
                          text={q.prompt}
                          highlights={highlights}
                          onOpenToolbar={onOpenToolbar}
                          onOpenNoteById={onOpenNoteById}
                          palette={palette}
                          as="span"
                          className="cursor-text"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFlag(q.number);
                        }}
                        aria-label={`Mark Question ${q.number} for review`}
                        aria-pressed={isFlagged}
                        title={
                          isFlagged ? 'Remove review flag' : 'Mark for review'
                        }
                        className={`shrink-0 p-1 border cursor-pointer ${
                          isFlagged
                            ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                            : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                        }`}
                      >
                        <Flag className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </td>

                  {options.map((opt) => {
                    const checked =
                      currentVal.toLowerCase() === opt.key.toLowerCase();
                    return (
                      <td
                        key={`${q.number}-${opt.key}`}
                        className={`p-0 text-center align-middle border-r last:border-r-0 ${palette.border} ${
                          checked ? palette.optionSelectedBg : ''
                        }`}
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={checked}
                          aria-label={`Question ${q.number}, select ${opt.key}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectQuestion(q.number);
                            onAnswerChange(q.number, opt.key);
                          }}
                          className={`w-full min-h-[42px] flex items-center justify-center cursor-pointer ${palette.optionHover}`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              checked
                                ? `${palette.accentBorder} ${palette.activeTabBg}`
                                : palette.inputBorder
                            }`}
                          >
                            {checked && (
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  palette.activeTabText.includes('text-black')
                                    ? 'bg-black'
                                    : 'bg-white'
                                }`}
                              />
                            )}
                          </span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
