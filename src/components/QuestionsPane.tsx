import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  Eraser,
  Flag,
  GripVertical,
  StickyNote,
  X,
} from 'lucide-react';
import type {
  AnnotationPane,
  HighlightRange,
  OptionItem,
  QuestionGroup,
  ReadingPassage,
  StudyNote,
} from '../types/ielts';
import { countAnnotationsInPane } from '../utils/annotations';
import {
  buildMatchingHeadingsLayout,
  getAssignedQuestionsForOption,
  getClusterSelectedLetters,
  getMultiSelectClusters,
  hasWordBank,
  isMatrixGridGroup,
  type MultiSelectCluster,
} from '../utils/readingInteractions';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import {
  HighlightableText,
  shouldSuppressClickForAnnotation,
  type TextAnnotationTrigger,
} from './HighlightableText';
import { HEADING_DRAG_MIME } from './PassagePane';
import { QuestionMatrixGrid } from './QuestionMatrixGrid';

const CHIP_DRAG_MIME = 'application/x-ielts-wordchip';

interface QuestionsPaneProps {
  passage: ReadingPassage;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  activeQuestionNumber: number;
  selectedHeading: { groupId: string; key: string } | null;
  onSelectHeading: (selection: { groupId: string; key: string } | null) => void;
  onAssignHeading: (
    group: QuestionGroup,
    questionNumber: number,
    headingKey: string
  ) => void;
  onClearHeading: (questionNumber: number) => void;
  onSelectQuestion: (questionNumber: number) => void;
  onAnswerChange: (questionNumber: number, value: string) => void;
  onBulkAnswerUpdate: (
    nextAnswers: Record<number, string>,
    focusQuestionNumber: number
  ) => void;
  onToggleFlag: (questionNumber: number) => void;
  highlights: HighlightRange[];
  notes: StudyNote[];
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById: (noteId: string) => void;
  onOpenPaneNotes: (pane: AnnotationPane) => void;
  onClearPaneAnnotations: (pane: AnnotationPane) => void;
  palette: ThemePalette;
  fontScale: FontSizeScale;
  paneRef: React.RefObject<HTMLElement | null>;
}

export function QuestionsPane({
  passage,
  answers,
  flaggedQuestions,
  activeQuestionNumber,
  selectedHeading,
  onSelectHeading,
  onAssignHeading,
  onClearHeading,
  onSelectQuestion,
  onAnswerChange,
  onBulkAnswerUpdate,
  onToggleFlag,
  highlights,
  notes,
  onOpenToolbar,
  onOpenNoteById,
  onOpenPaneNotes,
  onClearPaneAnnotations,
  palette,
  fontScale,
  paneRef,
}: QuestionsPaneProps) {
  const [selectedChip, setSelectedChip] = useState<{
    groupId: string;
    key: string;
  } | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [bankReturnHover, setBankReturnHover] = useState<string | null>(null);

  const headingsLayout = useMemo(
    () => buildMatchingHeadingsLayout(passage),
    [passage]
  );

  const questionPaneCounts = useMemo(
    () => countAnnotationsInPane(highlights, notes, passage, 'questions'),
    [highlights, notes, passage]
  );

  const renderReviewBadgeCheckbox = (
    questionNumber: number,
    showQPrefix = false
  ) => {
    const isFlagged = flaggedQuestions.includes(questionNumber);
    const isActive = activeQuestionNumber === questionNumber;

    return (
      <label
        onClick={(e) => e.stopPropagation()}
        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 border cursor-pointer select-none whitespace-nowrap shrink-0 ${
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
        <span>{showQPrefix ? `Q${questionNumber} Review` : 'Review'}</span>
      </label>
    );
  };

  const assignChipToSlot = (
    group: QuestionGroup,
    qNum: number,
    optionKey: string
  ) => {
    const allowReuse = Boolean(group.allowReuseOptions);
    const next: Record<number, string> = { ...answers };
    const existingTargetVal = (next[qNum] ?? '').trim();

    if (!allowReuse) {
      const previousHolder = group.questions.find(
        (q) =>
          q.number !== qNum &&
          (next[q.number] ?? '').trim().toLowerCase() ===
            optionKey.trim().toLowerCase()
      );
      if (previousHolder) {
        next[previousHolder.number] = existingTargetVal || '';
      }
    }
    next[qNum] = optionKey;
    onBulkAnswerUpdate(next, qNum);
    setSelectedChip(null);
  };

  const renderDraggableDropSlot = (
    group: QuestionGroup,
    qNum: number,
    options: OptionItem[],
    inline = true,
    optionContainerPrefix = 'wb'
  ) => {
    const currentVal = (answers[qNum] ?? '').trim();
    const matchedOpt = currentVal
      ? options.find((o) => o.key.toLowerCase() === currentVal.toLowerCase())
      : undefined;
    const isActive = activeQuestionNumber === qNum;
    const isDragTarget = dragOverSlot === qNum;
    const canClickAssign =
      selectedChip !== null && selectedChip.groupId === group.id;

    return (
      <span
        data-question-number={qNum}
        data-drop-slot={qNum}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          if (dragOverSlot !== qNum) setDragOverSlot(qNum);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setDragOverSlot(null);
          }
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverSlot(null);
          const raw =
            e.dataTransfer.getData(CHIP_DRAG_MIME) ||
            e.dataTransfer.getData('text/plain');
          if (!raw) return;
          try {
            const parsed = JSON.parse(raw) as {
              groupId?: string;
              key?: string;
            };
            if (parsed.groupId === group.id && parsed.key) {
              assignChipToSlot(group, qNum, parsed.key);
            }
          } catch {
            const opt = options.find(
              (o) => o.key.toLowerCase() === raw.trim().toLowerCase()
            );
            if (opt) assignChipToSlot(group, qNum, opt.key);
          }
        }}
        onClick={(e) => {
          if (shouldSuppressClickForAnnotation(e)) return;
          e.stopPropagation();
          if (canClickAssign && selectedChip) {
            assignChipToSlot(group, qNum, selectedChip.key);
          } else {
            onSelectQuestion(qNum);
          }
        }}
        role="region"
        aria-label={`Drop zone for Question ${qNum}`}
        className={`${
          inline ? 'inline-flex align-middle mx-1' : 'flex w-full mt-2'
        } items-center gap-1.5 px-2 py-1 min-w-[140px] min-h-[32px] text-xs cursor-pointer transition-colors ${
          isDragTarget
            ? `border-2 border-solid ${palette.accentBorder} ${palette.optionSelectedBg}`
            : matchedOpt
              ? `border ${palette.accentBorder} ${palette.optionSelectedBg}`
              : canClickAssign || isActive
                ? `border-2 border-dashed ${palette.accentBorder} ${palette.headerBg}`
                : `border border-dashed ${palette.border} ${palette.headerBg}`
        }`}
      >
        <span
          className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[11px] font-bold font-timer border shrink-0 select-none ${
            matchedOpt || isActive
              ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
              : `${palette.surfaceBg} ${palette.border}`
          }`}
        >
          {qNum}
        </span>
        {matchedOpt ? (
          <span className="inline-flex items-center gap-1.5 flex-1 min-w-0 font-medium">
            <span
              draggable
              title="Drag to move or return to bank"
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move';
                const payload = JSON.stringify({
                  groupId: group.id,
                  key: matchedOpt.key,
                  fromQuestion: qNum,
                });
                e.dataTransfer.setData(CHIP_DRAG_MIME, payload);
                e.dataTransfer.setData('text/plain', payload);
              }}
              className="inline-flex items-center gap-1 font-bold shrink-0 cursor-grab active:cursor-grabbing select-none"
            >
              <GripVertical
                className={`w-3 h-3 ${palette.textMuted}`}
                aria-hidden="true"
              />
              <span>{matchedOpt.key}</span>
            </span>
            <HighlightableText
              containerId={`p${passage.partNumber}-qpane-${optionContainerPrefix}-${group.id}-${matchedOpt.key}`}
              pane="questions"
              text={matchedOpt.text}
              highlights={highlights}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              as="span"
              className="truncate cursor-text"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAnswerChange(qNum, '');
              }}
              aria-label={`Clear Question ${qNum}`}
              className={`ml-auto inline-flex items-center justify-center w-4 h-4 shrink-0 border ${palette.border} ${palette.surfaceBg} cursor-pointer`}
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </span>
        ) : (
          <span
            className={`select-none ${
              canClickAssign ? palette.accentText : palette.textMuted
            }`}
          >
            {canClickAssign && selectedChip
              ? `Place ${selectedChip.key}`
              : 'Drop here'}
          </span>
        )}
      </span>
    );
  };

  const renderTemplateLineWithBlanks = (
    line: string,
    group: QuestionGroup,
    lineKey: string
  ) => {
    const parts = line.split(/(\{\{q:\d+\}\})/g);
    const wordBankMode = hasWordBank(group);

    return (
      <span>
        {parts.map((part, idx) => {
          const match = part.match(/^\{\{q:(\d+)\}\}$/);
          if (!match) {
            if (!part) return null;
            return (
              <HighlightableText
                key={`txt-${lineKey}-${idx}`}
                containerId={`p${passage.partNumber}-qpane-tmpl-${group.id}-${lineKey}-s${idx}`}
                pane="questions"
                text={part}
                highlights={highlights}
                onOpenToolbar={onOpenToolbar}
                onOpenNoteById={onOpenNoteById}
                palette={palette}
                as="span"
                className="cursor-text"
              />
            );
          }
          const qNum = Number(match[1]);
          if (wordBankMode && group.sharedOptions) {
            return (
              <React.Fragment key={`wb-q-${qNum}-${idx}`}>
                {renderDraggableDropSlot(
                  group,
                  qNum,
                  group.sharedOptions,
                  true,
                  'wb'
                )}
              </React.Fragment>
            );
          }

          const val = answers[qNum] ?? '';
          const isActive = activeQuestionNumber === qNum;
          return (
            <span
              key={`inline-q-${qNum}-${idx}`}
              data-question-number={qNum}
              className="inline-flex items-center mx-1 align-baseline"
            >
              <span
                className={`inline-flex items-center justify-center min-w-[24px] h-[28px] px-1.5 text-xs font-bold font-timer border border-r-0 select-none ${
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
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={
                  group.wordLimit
                    ? group.wordLimit.maxWords === 1
                      ? '1 word'
                      : `max ${group.wordLimit.maxWords} words`
                    : ''
                }
                onFocus={() => onSelectQuestion(qNum)}
                onClick={() => onSelectQuestion(qNum)}
                onChange={(e) => onAnswerChange(qNum, e.target.value)}
                className={`w-40 h-[28px] px-2 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:outline-none focus:ring-1`}
              />
            </span>
          );
        })}
      </span>
    );
  };

  const renderMatchingHeadingsGroup = (group: QuestionGroup) => {
    const options = group.sharedOptions ?? [];
    const mappedQuestionNums = new Set(
      Object.values(headingsLayout?.slotByParagraphId ?? {}).map(
        (s) => s.question.number
      )
    );

    const handleDropBackToBank = (e: React.DragEvent) => {
      e.preventDefault();
      setBankReturnHover(null);
      const raw =
        e.dataTransfer.getData(HEADING_DRAG_MIME) ||
        e.dataTransfer.getData('text/plain');
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw) as {
          kind?: string;
          fromQuestion?: number;
        };
        if (
          parsed.kind === 'matching_headings' &&
          typeof parsed.fromQuestion === 'number'
        ) {
          onClearHeading(parsed.fromQuestion);
        }
      } catch {
        // Ignore non-JSON drops
      }
    };

    return (
      <div className="space-y-4">
        {/* Click-to-Assign Guidance Banner */}
        {selectedHeading?.groupId === group.id && (
          <div
            className={`flex items-center justify-between gap-2 px-3 py-2 border ${palette.accentBorder} ${palette.optionSelectedBg} text-xs`}
          >
            <span>
              Selected heading <strong>{selectedHeading.key}</strong>. Click any
              dashed numbered box above a paragraph in the passage to place it.
            </span>
            <button
              type="button"
              onClick={() => onSelectHeading(null)}
              className={`px-2 py-0.5 font-semibold border ${palette.border} ${palette.surfaceBg} cursor-pointer whitespace-nowrap`}
            >
              Cancel
            </button>
          </div>
        )}

        {/* Official CD-IELTS Draggable List of Headings Bank (Conflict-free Drag Handle + Highlightable Text) */}
        <div
          data-testid={`headings-bank-${group.id}`}
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (bankReturnHover !== group.id) setBankReturnHover(group.id);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setBankReturnHover(null);
            }
          }}
          onDrop={handleDropBackToBank}
          className={`border p-3 transition-colors ${
            bankReturnHover === group.id
              ? `${palette.accentBorder} ${palette.optionSelectedBg}`
              : `${palette.border} ${palette.headerBg}`
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider">
              <HighlightableText
                containerId={`p${passage.partNumber}-qpane-mh-banktitle-${group.id}`}
                pane="questions"
                text="List of Headings"
                highlights={highlights}
                onOpenToolbar={onOpenToolbar}
                onOpenNoteById={onOpenNoteById}
                palette={palette}
                as="span"
              />
            </span>
            <span className={`text-[11px] ${palette.textMuted}`}>
              Drag handle to passage or click to assign
            </span>
          </div>

          <div className="space-y-1.5">
            {options.map((opt) => {
              const assignedQs = getAssignedQuestionsForOption(
                answers,
                group,
                opt.key
              );
              const isPlaced = assignedQs.length > 0;
              const isSelectedForClick =
                selectedHeading?.groupId === group.id &&
                selectedHeading.key === opt.key;

              const toggleSelectHeading = () => {
                if (isSelectedForClick) {
                  onSelectHeading(null);
                } else {
                  onSelectHeading({ groupId: group.id, key: opt.key });
                }
              };

              return (
                <div
                  key={opt.key}
                  data-heading-card={opt.key}
                  data-placed={isPlaced ? 'true' : 'false'}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    toggleSelectHeading();
                  }}
                  className={`w-full text-left flex items-start gap-2 px-2.5 py-2 border transition-colors ${
                    fontScale.questionText
                  } ${
                    isSelectedForClick
                      ? `border-2 ${palette.accentBorder} ${palette.optionSelectedBg} font-semibold`
                      : isPlaced
                        ? `${palette.border} ${palette.surfaceBg} opacity-55 hover:opacity-85`
                        : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
                  }`}
                >
                  <button
                    type="button"
                    draggable
                    data-heading-handle={opt.key}
                    aria-pressed={isSelectedForClick}
                    aria-label={`Heading ${opt.key}: ${opt.text}${
                      isPlaced
                        ? ` (Placed in Question ${assignedQs.join(', ')})`
                        : ''
                    }`}
                    title="Drag to place in passage or click to select"
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = 'move';
                      const payload = JSON.stringify({
                        kind: 'matching_headings',
                        groupId: group.id,
                        key: opt.key,
                      });
                      e.dataTransfer.setData(HEADING_DRAG_MIME, payload);
                      e.dataTransfer.setData('text/plain', payload);
                      const card = e.currentTarget.closest('[data-heading-card]');
                      if (card instanceof HTMLElement) {
                        e.dataTransfer.setDragImage(card, 24, 16);
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelectHeading();
                    }}
                    className="inline-flex items-center gap-1.5 pt-0.5 shrink-0 cursor-grab active:cursor-grabbing select-none focus:outline-none"
                  >
                    <GripVertical
                      className={`w-4 h-4 shrink-0 ${palette.textMuted}`}
                      aria-hidden="true"
                    />
                    <span className="font-bold min-w-[24px] text-left">
                      {opt.key}
                    </span>
                  </button>
                  <HighlightableText
                    containerId={`p${passage.partNumber}-qpane-opt-${group.id}-${opt.key}`}
                    pane="questions"
                    text={opt.text}
                    highlights={highlights}
                    onOpenToolbar={onOpenToolbar}
                    onOpenNoteById={onOpenNoteById}
                    palette={palette}
                    as="span"
                    className="flex-1 cursor-text"
                  />
                  {isPlaced && (
                    <span
                      className={`text-[11px] font-bold font-timer shrink-0 select-none ${palette.textMuted}`}
                    >
                      Q{assignedQs.join(',')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Question Tracker (Focus + Review + Unmapped Fallback Slots) */}
        <div className={`border ${palette.border} divide-y ${palette.border}`}>
          {group.questions.map((q) => {
            const isActive = activeQuestionNumber === q.number;
            const val = (answers[q.number] ?? '').trim();
            const matchedOpt = val
              ? options.find((o) => o.key.toLowerCase() === val.toLowerCase())
              : undefined;
            const isMappedInPassage = mappedQuestionNums.has(q.number);

            return (
              <div
                key={q.number}
                data-question-number={q.number}
                onClick={(e) => {
                  if (shouldSuppressClickForAnnotation(e)) return;
                  if (
                    !isMappedInPassage &&
                    selectedHeading?.groupId === group.id
                  ) {
                    onAssignHeading(group, q.number, selectedHeading.key);
                  } else {
                    onSelectQuestion(q.number);
                  }
                }}
                onDragOver={(e) => {
                  if (isMappedInPassage) return;
                  e.preventDefault();
                  setDragOverSlot(q.number);
                }}
                onDragLeave={() => setDragOverSlot(null)}
                onDrop={(e) => {
                  if (isMappedInPassage) return;
                  e.preventDefault();
                  setDragOverSlot(null);
                  const raw =
                    e.dataTransfer.getData(HEADING_DRAG_MIME) ||
                    e.dataTransfer.getData('text/plain');
                  try {
                    const parsed = JSON.parse(raw) as { key?: string };
                    if (parsed.key) {
                      onAssignHeading(group, q.number, parsed.key);
                    }
                  } catch {
                    // ignore
                  }
                }}
                className={`px-3 py-2 flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                  isActive || dragOverSlot === q.number
                    ? palette.optionSelectedBg
                    : palette.surfaceBg
                }`}
              >
                <div className="flex items-center gap-2 text-xs min-w-0 flex-1">
                  <span className="font-bold font-timer min-w-[24px] shrink-0 select-none">
                    {q.number}.
                  </span>
                  <HighlightableText
                    containerId={`p${passage.partNumber}-qpane-mh-row-${q.number}`}
                    pane="questions"
                    text={q.prompt}
                    highlights={highlights}
                    onOpenToolbar={onOpenToolbar}
                    onOpenNoteById={onOpenNoteById}
                    palette={palette}
                    as="span"
                    className="font-semibold shrink-0 cursor-text"
                  />
                  <span className={`${palette.textMuted} truncate`}>
                    {matchedOpt
                      ? `→ ${matchedOpt.key} — ${matchedOpt.text}`
                      : isMappedInPassage
                        ? '→ Drop in passage box'
                        : '→ Drop or click to assign'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {matchedOpt && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClearHeading(q.number);
                      }}
                      aria-label={`Remove heading from Question ${q.number}`}
                      className={`inline-flex items-center justify-center w-5 h-5 border ${palette.border} ${palette.surfaceBg} cursor-pointer`}
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  )}
                  {renderReviewBadgeCheckbox(q.number)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMultiSelectCluster = (
    cluster: MultiSelectCluster,
    group: QuestionGroup
  ) => {
    const selected = getClusterSelectedLetters(answers, cluster);
    const isActive = cluster.questionNumbers.includes(activeQuestionNumber);
    const maxReached = selected.length >= cluster.maxSelections;
    const rangeLabel =
      cluster.questionNumbers.length > 1
        ? `Questions ${cluster.questionNumbers[0]}–${
            cluster.questionNumbers[cluster.questionNumbers.length - 1]
          }`
        : `Question ${cluster.questionNumbers[0]}`;

    const handleToggleChoice = (optionKey: string) => {
      let nextSelected: string[];
      if (selected.includes(optionKey)) {
        nextSelected = selected.filter((k) => k !== optionKey);
      } else {
        if (selected.length >= cluster.maxSelections) return;
        nextSelected = [...selected, optionKey].sort();
      }
      const nextAnswers: Record<number, string> = { ...answers };
      if (cluster.questionNumbers.length === 1) {
        nextAnswers[cluster.questionNumbers[0]] = nextSelected.join(', ');
      } else {
        cluster.questionNumbers.forEach((qNum, idx) => {
          nextAnswers[qNum] = nextSelected[idx] ?? '';
        });
      }
      onBulkAnswerUpdate(nextAnswers, cluster.questionNumbers[0]);
    };

    return (
      <div
        key={cluster.id}
        data-question-number={cluster.questionNumbers[0]}
        data-multi-select-cluster={cluster.questionNumbers.join('-')}
        onClick={(e) => {
          if (shouldSuppressClickForAnnotation(e)) return;
          onSelectQuestion(cluster.questionNumbers[0]);
        }}
        className={`p-3.5 border ${
          isActive
            ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
            : palette.border
        }`}
      >
        {/* Anchor markers for secondary question numbers so palette scroll works for Q22, Q24, Q26 too */}
        {cluster.questionNumbers.slice(1).map((secNum) => (
          <span
            key={secNum}
            data-question-number={secNum}
            className="sr-only"
          />
        ))}

        <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
          <div className="flex-1 min-w-[200px]">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold font-timer uppercase">
                {rangeLabel}
              </span>
              <span className={`text-xs ${palette.textMuted}`}>
                · Selected {selected.length} of {cluster.maxSelections}
              </span>
            </div>
            <HighlightableText
              containerId={`p${passage.partNumber}-qpane-mc-${cluster.questionNumbers[0]}`}
              pane="questions"
              text={cluster.prompt}
              highlights={highlights}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              as="p"
              className={`${fontScale.questionText} font-medium cursor-text`}
            />
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            {cluster.questionNumbers.map((qNum) => (
              <React.Fragment key={`rev-mc-${group.id}-${qNum}`}>
                {renderReviewBadgeCheckbox(
                  qNum,
                  cluster.questionNumbers.length > 1
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="space-y-1.5 pl-1">
          {cluster.options.map((opt) => {
            const checked = selected.includes(opt.key);
            const disabled = !checked && maxReached;
            return (
              <label
                key={opt.key}
                data-option-row={`mc-${cluster.questionNumbers[0]}-${opt.key}`}
                onClick={(e) => {
                  if (shouldSuppressClickForAnnotation(e)) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
                className={`flex items-start gap-2.5 px-3 py-2 border transition-colors ${
                  fontScale.questionText
                } ${
                  checked
                    ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder} font-medium cursor-pointer`
                    : disabled
                      ? `${palette.border} ${palette.surfaceBg} opacity-50 cursor-not-allowed`
                      : `${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  aria-label={`${rangeLabel}, option ${opt.key}: ${opt.text}`}
                  onChange={() => handleToggleChoice(opt.key)}
                  className="mt-1 cursor-pointer disabled:cursor-not-allowed accent-[#006B76] shrink-0"
                />
                <span className="flex-1">
                  <strong className="mr-1.5 select-none">{opt.key}.</strong>
                  <HighlightableText
                    containerId={`p${passage.partNumber}-qpane-mc-${cluster.questionNumbers[0]}-opt-${opt.key}`}
                    pane="questions"
                    text={opt.text}
                    highlights={highlights}
                    onOpenToolbar={onOpenToolbar}
                    onOpenNoteById={onOpenNoteById}
                    palette={palette}
                    as="span"
                    className="cursor-text"
                  />
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  };

  const renderGroup = (group: QuestionGroup) => {
    const isTfng =
      group.type === 'true_false_not_given' || group.type === 'yes_no_not_given';
    const tfngOptions =
      group.type === 'yes_no_not_given'
        ? ['YES', 'NO', 'NOT GIVEN']
        : ['TRUE', 'FALSE', 'NOT GIVEN'];

    const isFillInTheBlanks =
      group.type === 'sentence_completion' ||
      group.type === 'summary_completion' ||
      group.type === 'note_completion' ||
      group.type === 'flow_chart_completion';

    const multiClusters =
      group.type === 'multiple_choice_single' ||
      group.type === 'multiple_choice_multi'
        ? getMultiSelectClusters(group)
        : null;

    const wordBankMode = hasWordBank(group);

    return (
      <div
        key={group.id}
        className={`border ${palette.border} ${palette.surfaceBg} mb-6`}
      >
        {/* Group Header (Highlightable Title & Instructions) */}
        <div
          className={`${palette.headerBg} ${palette.border} border-b px-4 py-3`}
        >
          <h2 className="text-sm font-bold">
            <HighlightableText
              containerId={`p${passage.partNumber}-qpane-g-title-${group.id}`}
              pane="questions"
              text={group.title}
              highlights={highlights}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              as="span"
              className="cursor-text"
            />
          </h2>
          <HighlightableText
            containerId={`p${passage.partNumber}-qpane-g-inst-${group.id}`}
            pane="questions"
            text={group.instructions}
            highlights={highlights}
            onOpenToolbar={onOpenToolbar}
            onOpenNoteById={onOpenNoteById}
            palette={palette}
            as="p"
            className={`${fontScale.instructionText} ${palette.textMuted} mt-1 cursor-text`}
          />
        </div>

        <div className="p-4 space-y-4">
          {/* 1. Matching Headings (Draggable Bank + Passage Drop Zones) */}
          {group.type === 'matching_headings' &&
            renderMatchingHeadingsGroup(group)}

          {/* 2. Matching Information / Matching Features (Official CD-IELTS Matrix Grid) */}
          {isMatrixGridGroup(group) && (
            <QuestionMatrixGrid
              group={group}
              partNumber={passage.partNumber}
              answers={answers}
              flaggedQuestions={flaggedQuestions}
              activeQuestionNumber={activeQuestionNumber}
              highlights={highlights}
              onSelectQuestion={onSelectQuestion}
              onAnswerChange={onAnswerChange}
              onToggleFlag={onToggleFlag}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              fontScale={fontScale}
            />
          )}

          {/* 3. Matching Sentence Endings (Draggable Endings Bank + Drop Slots) */}
          {group.type === 'matching_sentence_endings' && group.sharedOptions && (
            <div className="space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setBankReturnHover(group.id);
                }}
                onDragLeave={() => setBankReturnHover(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setBankReturnHover(null);
                  const raw = e.dataTransfer.getData(CHIP_DRAG_MIME);
                  try {
                    const parsed = JSON.parse(raw) as { fromQuestion?: number };
                    if (typeof parsed.fromQuestion === 'number') {
                      onAnswerChange(parsed.fromQuestion, '');
                    }
                  } catch {
                    // ignore
                  }
                }}
                className={`border p-3 ${
                  bankReturnHover === group.id
                    ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                    : `${palette.border} ${palette.headerBg}`
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    <HighlightableText
                      containerId={`p${passage.partNumber}-qpane-se-banktitle-${group.id}`}
                      pane="questions"
                      text="Sentence Endings Bank"
                      highlights={highlights}
                      onOpenToolbar={onOpenToolbar}
                      onOpenNoteById={onOpenNoteById}
                      palette={palette}
                      as="span"
                    />
                  </span>
                  <span className={`text-[11px] ${palette.textMuted}`}>
                    Drag handle into box or click to assign
                  </span>
                </div>
                <div className="space-y-1.5">
                  {group.sharedOptions.map((opt) => {
                    const usedBy = getAssignedQuestionsForOption(
                      answers,
                      group,
                      opt.key
                    );
                    const isUsed = usedBy.length > 0 && !group.allowReuseOptions;
                    const isSelected =
                      selectedChip?.groupId === group.id &&
                      selectedChip.key === opt.key;

                    const toggleChip = () =>
                      setSelectedChip(
                        isSelected ? null : { groupId: group.id, key: opt.key }
                      );

                    return (
                      <div
                        key={opt.key}
                        data-sentence-ending-card={opt.key}
                        onClick={(e) => {
                          if (shouldSuppressClickForAnnotation(e)) return;
                          toggleChip();
                        }}
                        className={`w-full text-left flex items-start gap-2 px-2.5 py-1.5 border transition-colors ${
                          fontScale.questionText
                        } ${
                          isSelected
                            ? `border-2 ${palette.accentBorder} ${palette.optionSelectedBg} font-semibold`
                            : isUsed
                              ? `${palette.border} ${palette.surfaceBg} opacity-50`
                              : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
                        }`}
                      >
                        <button
                          type="button"
                          draggable
                          aria-pressed={isSelected}
                          aria-label={`Sentence ending ${opt.key}: ${opt.text}`}
                          title="Drag to place or click to select"
                          onDragStart={(e) => {
                            const payload = JSON.stringify({
                              groupId: group.id,
                              key: opt.key,
                            });
                            e.dataTransfer.setData(CHIP_DRAG_MIME, payload);
                            e.dataTransfer.setData('text/plain', payload);
                            const card = e.currentTarget.closest(
                              '[data-sentence-ending-card]'
                            );
                            if (card instanceof HTMLElement) {
                              e.dataTransfer.setDragImage(card, 24, 14);
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleChip();
                          }}
                          className="inline-flex items-center gap-1.5 pt-0.5 shrink-0 cursor-grab active:cursor-grabbing select-none focus:outline-none"
                        >
                          <GripVertical
                            className={`w-3.5 h-3.5 shrink-0 ${palette.textMuted}`}
                            aria-hidden="true"
                          />
                          <span className="font-bold">{opt.key}</span>
                        </button>
                        <HighlightableText
                          containerId={`p${passage.partNumber}-qpane-se-${group.id}-${opt.key}`}
                          pane="questions"
                          text={opt.text}
                          highlights={highlights}
                          onOpenToolbar={onOpenToolbar}
                          onOpenNoteById={onOpenNoteById}
                          palette={palette}
                          as="span"
                          className="flex-1 cursor-text"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                {group.questions.map((q) => {
                  const isActive = activeQuestionNumber === q.number;
                  return (
                    <div
                      key={q.number}
                      onClick={(e) => {
                        if (shouldSuppressClickForAnnotation(e)) return;
                        onSelectQuestion(q.number);
                      }}
                      className={`p-3 border ${
                        isActive
                          ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                          : palette.border
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className={`flex-1 ${fontScale.questionText}`}>
                          <span className="font-bold font-timer mr-2 select-none">
                            {q.number}.
                          </span>
                          <HighlightableText
                            containerId={`p${passage.partNumber}-qpane-q-${q.number}`}
                            pane="questions"
                            text={q.prompt.replace(/\s*___+\s*$/, '')}
                            highlights={highlights}
                            onOpenToolbar={onOpenToolbar}
                            onOpenNoteById={onOpenNoteById}
                            palette={palette}
                            as="span"
                            className="cursor-text"
                          />
                        </div>
                        {renderReviewBadgeCheckbox(q.number)}
                      </div>
                      {renderDraggableDropSlot(
                        group,
                        q.number,
                        group.sharedOptions!,
                        false,
                        'se'
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. True/False/Not Given & Yes/No/Not Given (Official Stacked Vertical Radio Cards) */}
          {isTfng &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    onSelectQuestion(q.number);
                  }}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : palette.border
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div
                      className={`flex items-start gap-2 flex-1 ${fontScale.questionText} font-medium`}
                    >
                      <span className="font-bold font-timer shrink-0 select-none">
                        {q.number}.
                      </span>
                      <HighlightableText
                        containerId={`p${passage.partNumber}-qpane-q-${q.number}`}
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
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  {/* Vertically stacked clickable radio cards (Official CD-IELTS layout) */}
                  <div
                    role="radiogroup"
                    aria-label={`Question ${q.number} choices`}
                    className="space-y-1.5 pl-6"
                  >
                    {tfngOptions.map((choice) => {
                      const checked = currentVal === choice;
                      return (
                        <label
                          key={choice}
                          onClick={(e) => {
                            if (shouldSuppressClickForAnnotation(e)) {
                              e.preventDefault();
                              e.stopPropagation();
                            }
                          }}
                          className={`flex items-center gap-2.5 px-3 py-2 border text-xs font-semibold cursor-pointer transition-colors ${
                            checked
                              ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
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
                            className="cursor-pointer accent-[#006B76] shrink-0"
                          />
                          <HighlightableText
                            containerId={`p${passage.partNumber}-qpane-q-${q.number}-choice-${choice.replace(/\s+/g, '_')}`}
                            pane="questions"
                            text={choice}
                            highlights={highlights}
                            onOpenToolbar={onOpenToolbar}
                            onOpenNoteById={onOpenNoteById}
                            palette={palette}
                            as="span"
                            className="cursor-text"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          {/* 5. Multiple Choice Multi-Select ("Choose TWO/THREE letters") */}
          {multiClusters &&
            multiClusters.map((cluster) =>
              renderMultiSelectCluster(cluster, group)
            )}

          {/* 6. Multiple Choice Single ("Choose ONE letter") */}
          {group.type === 'multiple_choice_single' &&
            !multiClusters &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    onSelectQuestion(q.number);
                  }}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : palette.border
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`flex items-start gap-2 flex-1 ${fontScale.questionText} font-medium`}
                    >
                      <span className="font-bold font-timer shrink-0 select-none">
                        {q.number}.
                      </span>
                      <HighlightableText
                        containerId={`p${passage.partNumber}-qpane-q-${q.number}`}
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
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  <div className="space-y-1.5 pl-4">
                    {q.options?.map((opt) => {
                      const checked = currentVal === opt.key;
                      return (
                        <label
                          key={opt.key}
                          data-option-row={`mcq-${q.number}-${opt.key}`}
                          onClick={(e) => {
                            if (shouldSuppressClickForAnnotation(e)) {
                              e.preventDefault();
                              e.stopPropagation();
                            }
                          }}
                          className={`flex items-start gap-2.5 px-3 py-2 border cursor-pointer transition-colors ${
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
                            className="mt-1 cursor-pointer accent-[#006B76] shrink-0"
                          />
                          <span className="flex-1">
                            <strong className="mr-1.5 select-none">
                              {opt.key}.
                            </strong>
                            <HighlightableText
                              containerId={`p${passage.partNumber}-qpane-q-${q.number}-opt-${opt.key}`}
                              pane="questions"
                              text={opt.text}
                              highlights={highlights}
                              onOpenToolbar={onOpenToolbar}
                              onOpenNoteById={onOpenNoteById}
                              palette={palette}
                              as="span"
                              className="cursor-text"
                            />
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          {/* 7. Summary / Sentence / Note / Flow-Chart Completion (With or Without Word Bank) */}
          {isFillInTheBlanks && group.structuredTemplate && (
            <div className="space-y-3">
              {/* Optional Draggable Word Bank (Conflict-free Drag Handle + Highlightable Text) */}
              {wordBankMode && group.sharedOptions && (
                <div
                  data-testid={`word-bank-${group.id}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setBankReturnHover(group.id);
                  }}
                  onDragLeave={() => setBankReturnHover(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setBankReturnHover(null);
                    const raw = e.dataTransfer.getData(CHIP_DRAG_MIME);
                    try {
                      const parsed = JSON.parse(raw) as {
                        fromQuestion?: number;
                      };
                      if (typeof parsed.fromQuestion === 'number') {
                        onAnswerChange(parsed.fromQuestion, '');
                      }
                    } catch {
                      // ignore
                    }
                  }}
                  className={`border p-3 ${
                    bankReturnHover === group.id
                      ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                      : `${palette.border} ${palette.headerBg}`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider">
                      <HighlightableText
                        containerId={`p${passage.partNumber}-qpane-wb-title-${group.id}`}
                        pane="questions"
                        text="Word Bank"
                        highlights={highlights}
                        onOpenToolbar={onOpenToolbar}
                        onOpenNoteById={onOpenNoteById}
                        palette={palette}
                        as="span"
                      />
                    </span>
                    <span className={`text-[11px] ${palette.textMuted}`}>
                      Drag handle into blanks or click to assign
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.sharedOptions.map((opt) => {
                      const usedBy = getAssignedQuestionsForOption(
                        answers,
                        group,
                        opt.key
                      );
                      const isUsed =
                        usedBy.length > 0 && !group.allowReuseOptions;
                      const isSelected =
                        selectedChip?.groupId === group.id &&
                        selectedChip.key === opt.key;

                      const toggleChip = () =>
                        setSelectedChip(
                          isSelected ? null : { groupId: group.id, key: opt.key }
                        );

                      return (
                        <div
                          key={opt.key}
                          data-wordbank-chip={opt.key}
                          onClick={(e) => {
                            if (shouldSuppressClickForAnnotation(e)) return;
                            toggleChip();
                          }}
                          className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs border transition-colors ${
                            isSelected
                              ? `border-2 ${palette.accentBorder} ${palette.optionSelectedBg} font-bold`
                              : isUsed
                                ? `${palette.border} ${palette.surfaceBg} opacity-45`
                                : `${palette.border} ${palette.surfaceBg} ${palette.optionHover} font-medium`
                          }`}
                        >
                          <button
                            type="button"
                            draggable
                            aria-pressed={isSelected}
                            aria-label={`Word bank option ${opt.key}: ${opt.text}`}
                            title="Drag to blank or click to select"
                            onDragStart={(e) => {
                              const payload = JSON.stringify({
                                groupId: group.id,
                                key: opt.key,
                              });
                              e.dataTransfer.setData(CHIP_DRAG_MIME, payload);
                              e.dataTransfer.setData('text/plain', payload);
                              const chip = e.currentTarget.closest(
                                '[data-wordbank-chip]'
                              );
                              if (chip instanceof HTMLElement) {
                                e.dataTransfer.setDragImage(chip, 16, 12);
                              }
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleChip();
                            }}
                            className="inline-flex items-center gap-1 font-bold cursor-grab active:cursor-grabbing select-none focus:outline-none"
                          >
                            <GripVertical
                              className={`w-3 h-3 ${palette.textMuted}`}
                              aria-hidden="true"
                            />
                            <span>{opt.key}</span>
                          </button>
                          <HighlightableText
                            containerId={`p${passage.partNumber}-qpane-wb-${group.id}-${opt.key}`}
                            pane="questions"
                            text={opt.text}
                            highlights={highlights}
                            onOpenToolbar={onOpenToolbar}
                            onOpenNoteById={onOpenNoteById}
                            palette={palette}
                            as="span"
                            className="cursor-text"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className={`border ${palette.border} p-4 space-y-3`}>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-gray-400/50">
                  <h3 className="text-sm font-bold">
                    <HighlightableText
                      containerId={`p${passage.partNumber}-qpane-tmpl-head-${group.id}`}
                      pane="questions"
                      text={group.structuredTemplate.heading}
                      highlights={highlights}
                      onOpenToolbar={onOpenToolbar}
                      onOpenNoteById={onOpenNoteById}
                      palette={palette}
                      as="span"
                      className="cursor-text"
                    />
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {group.questions.map((q) => (
                      <span
                        key={`rev-pill-${q.number}`}
                        className="inline-flex items-center gap-1"
                      >
                        <span className="text-xs font-semibold font-timer select-none">
                          Q{q.number}:
                        </span>
                        {renderReviewBadgeCheckbox(q.number)}
                      </span>
                    ))}
                  </div>
                </div>

                {group.structuredTemplate.blocks.map((block, bIdx) => (
                  <div key={bIdx} className="space-y-2.5">
                    {block.subheading && (
                      <div className="text-xs font-bold uppercase tracking-wide">
                        <HighlightableText
                          containerId={`p${passage.partNumber}-qpane-tmpl-sub-${group.id}-b${bIdx}`}
                          pane="questions"
                          text={block.subheading}
                          highlights={highlights}
                          onOpenToolbar={onOpenToolbar}
                          onOpenNoteById={onOpenNoteById}
                          palette={palette}
                          as="span"
                          className="cursor-text"
                        />
                      </div>
                    )}

                    {group.structuredTemplate?.layout === 'flow_chart' ? (
                      <div className="space-y-1.5">
                        {block.lines.map((line, lIdx) => {
                          const trimmed = line.trim();
                          if (
                            trimmed === '↓' ||
                            trimmed === '⬇' ||
                            trimmed === 'v'
                          ) {
                            return (
                              <div
                                key={lIdx}
                                className="flex justify-center py-0.5"
                                aria-hidden="true"
                              >
                                <ArrowDown
                                  className={`w-4 h-4 ${palette.textMuted}`}
                                />
                              </div>
                            );
                          }
                          return (
                            <div
                              key={lIdx}
                              className={`border ${palette.border} ${palette.headerBg} px-3.5 py-2.5 leading-8 ${fontScale.questionText}`}
                            >
                              {renderTemplateLineWithBlanks(
                                line,
                                group,
                                `b${bIdx}-l${lIdx}`
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : group.structuredTemplate?.layout === 'bullet_notes' ? (
                      <ul
                        className={`list-disc pl-5 space-y-3 ${fontScale.questionText}`}
                      >
                        {block.lines.map((line, lIdx) => (
                          <li key={lIdx} className="leading-8">
                            {renderTemplateLineWithBlanks(
                              line,
                              group,
                              `b${bIdx}-l${lIdx}`
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className={`space-y-3 ${fontScale.questionText}`}>
                        {block.lines.map((line, lIdx) => (
                          <p key={lIdx} className="leading-9">
                            {renderTemplateLineWithBlanks(
                              line,
                              group,
                              `b${bIdx}-l${lIdx}`
                            )}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7b. Fallback for Completion Groups without structuredTemplate */}
          {isFillInTheBlanks &&
            !group.structuredTemplate &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    onSelectQuestion(q.number);
                  }}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : palette.border
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div
                      className={`flex items-start gap-2 flex-1 ${fontScale.questionText}`}
                    >
                      <span className="font-bold font-timer shrink-0 select-none">
                        {q.number}.
                      </span>
                      <HighlightableText
                        containerId={`p${passage.partNumber}-qpane-q-${q.number}`}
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
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>
                  <div className="pl-6 flex items-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[28px] h-[32px] px-1.5 text-xs font-bold font-timer border border-r-0 select-none ${
                        isActive
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : `${palette.headerBg} ${palette.border}`
                      }`}
                    >
                      {q.number}
                    </span>
                    <input
                      type="text"
                      value={currentVal}
                      aria-label={`Question ${q.number} answer`}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      onFocus={() => onSelectQuestion(q.number)}
                      onClick={() => onSelectQuestion(q.number)}
                      onChange={(e) => onAnswerChange(q.number, e.target.value)}
                      className={`w-full max-w-sm h-[32px] px-2.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:outline-none focus:ring-1`}
                    />
                  </div>
                </div>
              );
            })}

          {/* 8. Short Answer Questions (No Browser Autocomplete/Spellcheck) */}
          {group.type === 'short_answer' &&
            group.questions.map((q) => {
              const isActive = activeQuestionNumber === q.number;
              const currentVal = answers[q.number] ?? '';
              return (
                <div
                  key={q.number}
                  data-question-number={q.number}
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    onSelectQuestion(q.number);
                  }}
                  className={`p-3.5 border ${
                    isActive
                      ? `${palette.optionSelectedBg} ${palette.optionSelectedBorder}`
                      : palette.border
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div
                      className={`flex items-start gap-2 flex-1 ${fontScale.questionText} font-medium`}
                    >
                      <span className="font-bold font-timer shrink-0 select-none">
                        {q.number}.
                      </span>
                      <HighlightableText
                        containerId={`p${passage.partNumber}-qpane-q-${q.number}`}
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
                    {renderReviewBadgeCheckbox(q.number)}
                  </div>

                  <div className="pl-6 flex items-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[28px] h-[34px] px-1.5 text-xs font-bold font-timer border border-r-0 select-none ${
                        isActive
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : `${palette.headerBg} ${palette.border}`
                      }`}
                    >
                      {q.number}
                    </span>
                    <input
                      type="text"
                      value={currentVal}
                      aria-label={`Question ${q.number} answer`}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      placeholder={
                        group.wordLimit
                          ? group.wordLimit.instructionText
                          : 'Type your answer'
                      }
                      onFocus={() => onSelectQuestion(q.number)}
                      onClick={() => onSelectQuestion(q.number)}
                      onChange={(e) => onAnswerChange(q.number, e.target.value)}
                      className={`w-full max-w-sm h-[34px] px-2.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:outline-none focus:ring-1`}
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
      data-pane="questions"
      className={`h-full overflow-y-auto cd-scroll px-6 py-5 ${palette.surfaceBg}`}
    >
      {/* Compact Questions-Pane Annotation Controls (only shown when highlights or notes exist in this pane) */}
      {questionPaneCounts.total > 0 && (
        <div
          data-testid="questions-pane-annotation-bar"
          className={`border ${palette.border} ${palette.headerBg} px-3 py-1.5 mb-4 flex flex-wrap items-center justify-between gap-2`}
        >
          <span className={`text-xs ${palette.textMuted}`}>
            Questions highlights &amp; notes ({questionPaneCounts.total})
          </span>
          <div className="flex items-center gap-1.5">
            {questionPaneCounts.notesCount > 0 && (
              <button
                type="button"
                onClick={() => onOpenPaneNotes('questions')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
              >
                <StickyNote
                  className="w-3.5 h-3.5 text-amber-500"
                  aria-hidden="true"
                />
                <span>Notes ({questionPaneCounts.notesCount})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onClearPaneAnnotations('questions')}
              title="Clear all highlights and notes in the Questions pane"
              aria-label="Clear Questions Highlights"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
            >
              <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All ({questionPaneCounts.total})</span>
            </button>
          </div>
        </div>
      )}

      <div className="pb-10">
        {passage.questionGroups.map((group) => renderGroup(group))}
      </div>
    </section>
  );
}
