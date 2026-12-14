import React from 'react';
import { Flag } from 'lucide-react';
import type { QuestionGroup, ReadingPassage } from '../types/ielts';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';

interface QuestionsPaneProps {
  passage: ReadingPassage;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  activeQuestionNumber: number;
  onSelectQuestion: (questionNumber: number) => void;
  onAnswerChange: (questionNumber: number, value: string) => void;
  onToggleFlag: (questionNumber: number) => void;
  palette: ThemePalette;
  fontScale: FontSizeScale;
  paneRef: React.RefObject<HTMLElement | null>;
}

export function QuestionsPane({
  passage,
  answers,
  flaggedQuestions,
  activeQuestionNumber,
  onSelectQuestion,
  onAnswerChange,
  onToggleFlag,
  palette,
  fontScale,
  paneRef,
}: QuestionsPaneProps) {
  const renderReviewBadgeCheckbox = (questionNumber: number) => {
    const isFlagged = flaggedQuestions.includes(questionNumber);
    const isActive = activeQuestionNumber === questionNumber;

    return (
      <label
        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 border cursor-pointer select-none whitespace-nowrap ${
          isFlagged
            ? 'border-amber-500 bg-amber-500/20'
            : `${palette.border} ${palette.surfaceBg}`
        } ${isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'}`}
      >
        <input
          type="checkbox"
          checked={isFlagged}
          onChange={() => onToggleFlag(questionNumber)}
          aria-label={`Mark Question ${questionNumber} for review`}
          className="cursor-pointer accent-amber-500"
        />
        <Flag className="w-3 h-3 text-amber-500" aria-hidden="true" />
        <span>Review</span>
      </label>
    );
  };

  const renderTemplateLineWithBlanks = (line: string, group: QuestionGroup) => {
    const parts = line.split(/(\{\{q:\d+\}\})/g);
    return (
      <span>
        {parts.map((part, idx) => {
          const match = part.match(/^\{\{q:(\d+)\}\}$/);
          if (!match) {
            return <React.Fragment key={idx}>{part}</React.Fragment>;
          }
          const qNum = Number(match[1]);
          const val = answers[qNum] ?? '';
          const isActive = activeQuestionNumber === qNum;
          return (
            <span
              key={`inline-q-${qNum}-${idx}`}
              data-question-number={qNum}
              className="inline-flex items-center gap-1 mx-1 align-baseline"
            >
              <span
                className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1 text-xs font-bold border ${
                  isActive
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.headerBg} ${palette.border}`
                }`}
              >
                {qNum}
              </span>
              <input
                type="text"
                value={val}
                aria-label={`Question ${qNum} answer`}
                placeholder={
                  group.wordLimit
                    ? `${group.wordLimit.maxWords === 1 ? '1 word' : `max ${group.wordLimit.maxWords} words`}`
                    : 'Type answer'
                }
                onFocus={() => onSelectQuestion(qNum)}
                onClick={() => onSelectQuestion(qNum)}
                onChange={(e) => onAnswerChange(qNum, e.target.value)}
                className={`w-44 px-2 py-0.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:outline-none focus:ring-1`}
              />
            </span>
          );
        })}
      </span>
    );
  };

  const renderGroup = (group: QuestionGroup) => {
    const isTfng =
      group.type === 'true_false_not_given' || group.type === 'yes_no_not_given';
    const tfngOptions =
      group.type === 'yes_no_not_given'
        ? ['YES', 'NO', 'NOT GIVEN']
        : ['TRUE', 'FALSE', 'NOT GIVEN'];

    const isMatchingDropdown =
      group.type === 'matching_headings' ||
      group.type === 'matching_information' ||
      group.type === 'matching_features' ||
      group.type === 'matching_sentence_endings';

    const isFillInTheBlanks =
      group.type === 'sentence_completion' ||
      group.type === 'summary_completion' ||
      group.type === 'note_completion' ||
      group.type === 'flow_chart_completion';

    return (
      <div
        key={group.id}
        className={`border ${palette.border} ${palette.surfaceBg} mb-6`}
      >
        {/* Group Header */}
        <div className={`${palette.headerBg} ${palette.border} border-b px-4 py-3`}>
          <h2 className="text-sm font-bold">{group.title}</h2>
          <p className={`${fontScale.instructionText} ${palette.textMuted} mt-1`}>
            {group.instructions}
          </p>
        </div>

        <div className="p-4 space-y-4">
          {/* Reference Box for Shared Options (Headings / List of People) */}
          {isMatchingDropdown && group.sharedOptions && (
            <div className={`border ${palette.border} ${palette.headerBg} p-3`}>
              <div className="text-xs font-bold uppercase tracking-wider mb-2">
                {group.type === 'matching_headings'
                  ? 'List of Headings'
                  : 'List of Options'}
              </div>
              <ul className={`space-y-1 ${fontScale.questionText}`}>
                {group.sharedOptions.map((opt) => (
                  <li key={opt.key} className="flex items-start gap-2">
                    <span className="font-bold min-w-[22px]">{opt.key}</span>
                    <span>{opt.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Matching Dropdown Questions */}
          {isMatchingDropdown &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={() => onSelectQuestion(q.number)}
                  className={`p-3 border transition-colors ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : `${palette.border}`
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className={`flex items-center gap-2.5 flex-1 min-w-[220px] ${fontScale.questionText}`}>
                      <span className="font-bold min-w-[24px]">{q.number}.</span>
                      <span className="font-medium">{q.prompt}</span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <select
                        aria-label={`Question ${q.number} selection`}
                        value={currentVal}
                        onFocus={() => onSelectQuestion(q.number)}
                        onChange={(e) => onAnswerChange(q.number, e.target.value)}
                        className={`px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} cursor-pointer min-w-[190px]`}
                      >
                        <option value="">-- Select --</option>
                        {group.sharedOptions?.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.key} — {opt.text}
                          </option>
                        ))}
                      </select>
                      {renderReviewBadgeCheckbox(q.number)}
                    </div>
                  </div>
                </div>
              );
            })}

          {/* True/False/Not Given or Yes/No/Not Given */}
          {isTfng &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={() => onSelectQuestion(q.number)}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : `${palette.border}`
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <p className={`${fontScale.questionText} font-medium`}>
                      <span className="font-bold mr-2">{q.number}.</span>
                      {q.prompt}
                    </p>
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  <div className="flex flex-wrap gap-2 pl-6">
                    {tfngOptions.map((choice) => {
                      const checked = currentVal === choice;
                      return (
                        <label
                          key={choice}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 border text-xs font-semibold cursor-pointer select-none ${
                            checked
                              ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                              : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.number}`}
                            value={choice}
                            checked={checked}
                            onChange={() => {
                              onSelectQuestion(q.number);
                              onAnswerChange(q.number, choice);
                            }}
                            className="cursor-pointer"
                          />
                          <span>{choice}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          {/* Multiple Choice Single */}
          {group.type === 'multiple_choice_single' &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={() => onSelectQuestion(q.number)}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : `${palette.border}`
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className={`${fontScale.questionText} font-medium`}>
                      <span className="font-bold mr-2">{q.number}.</span>
                      {q.prompt}
                    </p>
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  <div className="space-y-1.5 pl-4">
                    {q.options?.map((opt) => {
                      const checked = currentVal === opt.key;
                      return (
                        <label
                          key={opt.key}
                          className={`flex items-start gap-2.5 p-2 border cursor-pointer ${
                            fontScale.questionText
                          } ${
                            checked
                              ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder} font-medium`
                              : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.number}`}
                            value={opt.key}
                            checked={checked}
                            onChange={() => {
                              onSelectQuestion(q.number);
                              onAnswerChange(q.number, opt.key);
                            }}
                            className="mt-1 cursor-pointer"
                          />
                          <span>
                            <strong className="mr-1.5">{opt.key}.</strong>
                            {opt.text}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          {/* Fill-in-the-Blanks (Sentence / Summary / Note Completion) */}
          {isFillInTheBlanks && group.structuredTemplate && (
            <div className={`border ${palette.border} p-4 space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-gray-400/50">
                <h3 className="text-sm font-bold">
                  {group.structuredTemplate.heading}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  {group.questions.map((q) => (
                    <span
                      key={`rev-pill-${q.number}`}
                      className="inline-flex items-center gap-1"
                    >
                      <span className="text-xs font-semibold">Q{q.number}:</span>
                      {renderReviewBadgeCheckbox(q.number)}
                    </span>
                  ))}
                </div>
              </div>

              {group.structuredTemplate.blocks.map((block, bIdx) => (
                <div key={bIdx} className="space-y-2.5">
                  {block.subheading && (
                    <div className="text-xs font-bold uppercase tracking-wide">
                      {block.subheading}
                    </div>
                  )}
                  {group.structuredTemplate?.layout === 'bullet_notes' ? (
                    <ul className={`list-disc pl-5 space-y-3 ${fontScale.questionText}`}>
                      {block.lines.map((line, lIdx) => (
                        <li key={lIdx} className="leading-8">
                          {renderTemplateLineWithBlanks(line, group)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className={`space-y-3 ${fontScale.questionText}`}>
                      {block.lines.map((line, lIdx) => (
                        <p key={lIdx} className="leading-8">
                          {renderTemplateLineWithBlanks(line, group)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Short Answer Questions */}
          {group.type === 'short_answer' &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={() => onSelectQuestion(q.number)}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : `${palette.border}`
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <p className={`${fontScale.questionText} font-medium`}>
                      <span className="font-bold mr-2">{q.number}.</span>
                      {q.prompt}
                    </p>
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  <div className="pl-6">
                    <input
                      type="text"
                      value={currentVal}
                      aria-label={`Question ${q.number} answer`}
                      placeholder={
                        group.wordLimit
                          ? group.wordLimit.instructionText
                          : 'Type your answer'
                      }
                      onFocus={() => onSelectQuestion(q.number)}
                      onClick={() => onSelectQuestion(q.number)}
                      onChange={(e) => onAnswerChange(q.number, e.target.value)}
                      className={`w-full max-w-sm px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:outline-none focus:ring-1`}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    );
  };

  return (
    <section
      ref={paneRef as React.RefObject<HTMLElement>}
      aria-label={`Questions for Part ${passage.partNumber}`}
      className={`h-full overflow-y-auto cd-scroll px-6 py-5 ${palette.surfaceBg}`}
    >
      <div className="pb-10">
        {passage.questionGroups.map((group) => renderGroup(group))}
      </div>
    </section>
  );
}
