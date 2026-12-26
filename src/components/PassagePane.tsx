import React, { useMemo, useState } from 'react';
import { Eraser, GripVertical, StickyNote, X } from 'lucide-react';
import type {
  AnnotationPane,
  HighlightRange,
  QuestionGroup,
  ReadingPassage,
  StudyNote,
} from '../types/ielts';
import { countAnnotationsInPane } from '../utils/annotations';
import { buildMatchingHeadingsLayout } from '../utils/readingInteractions';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import {
  HighlightableText,
  shouldSuppressClickForAnnotation,
  type TextAnnotationTrigger,
} from './HighlightableText';

export const HEADING_DRAG_MIME = 'application/x-ielts-heading';

interface PassagePaneProps {
  passage: ReadingPassage;
  answers: Record<number, string>;
  activeQuestionNumber: number;
  selectedHeading: { groupId: string; key: string } | null;
  onAssignHeading: (
    group: QuestionGroup,
    questionNumber: number,
    headingKey: string
  ) => void;
  onClearHeading: (questionNumber: number) => void;
  onSelectQuestion: (questionNumber: number) => void;
  highlights: HighlightRange[];
  notes: StudyNote[];
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById: (noteId: string) => void;
  onOpenPaneNotes: (pane: AnnotationPane) => void;
  onClearPaneAnnotations: (pane: AnnotationPane) => void;
  paneRef: React.RefObject<HTMLElement | null>;
  palette: ThemePalette;
  fontScale: FontSizeScale;
}

export function PassagePane({
  passage,
  answers,
  activeQuestionNumber,
  selectedHeading,
  onAssignHeading,
  onClearHeading,
  onSelectQuestion,
  highlights,
  notes,
  onOpenToolbar,
  onOpenNoteById,
  onOpenPaneNotes,
  onClearPaneAnnotations,
  paneRef,
  palette,
  fontScale,
}: PassagePaneProps) {
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);

  const headingsLayout = useMemo(
    () => buildMatchingHeadingsLayout(passage),
    [passage]
  );

  const passageCounts = useMemo(
    () => countAnnotationsInPane(highlights, notes, passage, 'passage'),
    [highlights, notes, passage]
  );

  const handleDropOnParagraphSlot = (
    e: React.DragEvent,
    group: QuestionGroup,
    questionNumber: number
  ) => {
    e.preventDefault();
    setDragOverSlot(null);
    const raw =
      e.dataTransfer.getData(HEADING_DRAG_MIME) ||
      e.dataTransfer.getData('text/plain');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        kind?: string;
        groupId?: string;
        key?: string;
      };
      if (
        parsed.kind === 'matching_headings' &&
        parsed.groupId === group.id &&
        parsed.key
      ) {
        onAssignHeading(group, questionNumber, parsed.key);
      }
    } catch {
      const match = group.sharedOptions?.find(
        (opt) => opt.key.toLowerCase() === raw.trim().toLowerCase()
      );
      if (match) {
        onAssignHeading(group, questionNumber, match.key);
      }
    }
  };

  return (
    <section
      ref={paneRef as React.RefObject<HTMLElement>}
      aria-label={`Reading Passage ${passage.partNumber}`}
      data-pane="passage"
      className={`h-full overflow-y-auto cd-scroll px-6 py-5 ${palette.surfaceBg}`}
    >
      {/* Part Banner */}
      <div
        className={`border ${palette.border} ${palette.headerBg} px-4 py-2.5 mb-5 flex flex-wrap items-center justify-between gap-2`}
      >
        <div>
          <div className="text-xs font-bold uppercase tracking-wider">
            Part {passage.partNumber}
          </div>
          <p className={`text-xs ${palette.textMuted} mt-0.5`}>
            <HighlightableText
              containerId={`p${passage.partNumber}-ppane-rubric`}
              pane="passage"
              text={passage.rubric}
              highlights={highlights}
              onOpenToolbar={onOpenToolbar}
              onOpenNoteById={onOpenNoteById}
              palette={palette}
              as="span"
            />
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {passageCounts.notesCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenPaneNotes('passage')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
            >
              <StickyNote
                className="w-3.5 h-3.5 text-amber-500"
                aria-hidden="true"
              />
              <span>Notes ({passageCounts.notesCount})</span>
            </button>
          )}
          {passageCounts.total > 0 && (
            <button
              type="button"
              onClick={() => onClearPaneAnnotations('passage')}
              title="Clear all highlights and notes in the Passage pane"
              aria-label="Clear Passage Highlights"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
            >
              <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All ({passageCounts.total})</span>
            </button>
          )}
        </div>
      </div>

      {/* Passage Title */}
      <h1 className={`${fontScale.passageTitle} font-bold mb-1.5`}>
        <HighlightableText
          containerId={`p${passage.partNumber}-ppane-title`}
          pane="passage"
          text={passage.title}
          highlights={highlights}
          onOpenToolbar={onOpenToolbar}
          onOpenNoteById={onOpenNoteById}
          palette={palette}
          as="span"
        />
      </h1>
      {passage.subtitle && (
        <p
          className={`italic ${fontScale.questionText} ${palette.textMuted} mb-2.5`}
        >
          <HighlightableText
            containerId={`p${passage.partNumber}-ppane-subtitle`}
            pane="passage"
            text={passage.subtitle}
            highlights={highlights}
            onOpenToolbar={onOpenToolbar}
            onOpenNoteById={onOpenNoteById}
            palette={palette}
            as="span"
          />
        </p>
      )}
      <p className={`text-xs ${palette.textMuted} mb-5`}>
        Select or right-click text in the passage or questions to Highlight or
        add a Note.
        {headingsLayout
          ? ' Drag headings from the right panel (or click a heading, then click a box) into the numbered boxes above each paragraph.'
          : ''}
      </p>

      {/* Passage Paragraphs + Optional Matching Headings Drop Zones */}
      <div className="space-y-5 pb-10">
        {passage.paragraphs.map((para) => {
          const headingSlot = headingsLayout?.slotByParagraphId[para.id];
          const placedKey = headingSlot
            ? (answers[headingSlot.question.number] ?? '').trim()
            : '';
          const placedOption =
            headingSlot && placedKey
              ? headingSlot.group.sharedOptions?.find(
                  (opt) => opt.key.toLowerCase() === placedKey.toLowerCase()
                )
              : undefined;
          const isSlotActive =
            headingSlot?.question.number === activeQuestionNumber;
          const isDragTarget =
            headingSlot !== undefined &&
            dragOverSlot === headingSlot.question.number;
          const canClickAssign =
            headingSlot !== undefined &&
            selectedHeading !== null &&
            selectedHeading.groupId === headingSlot.group.id;

          return (
            <div key={para.id} data-paragraph-id={para.id} className="space-y-2">
              {/* Official CD-IELTS Matching Headings Drop Zone Directly Above Paragraph */}
              {headingSlot && (
                <div
                  data-passage-heading-slot={headingSlot.question.number}
                  data-question-number-passage={headingSlot.question.number}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    if (dragOverSlot !== headingSlot.question.number) {
                      setDragOverSlot(headingSlot.question.number);
                    }
                  }}
                  onDragLeave={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setDragOverSlot(null);
                    }
                  }}
                  onDrop={(e) =>
                    handleDropOnParagraphSlot(
                      e,
                      headingSlot.group,
                      headingSlot.question.number
                    )
                  }
                  onClick={(e) => {
                    if (shouldSuppressClickForAnnotation(e)) return;
                    if (canClickAssign && selectedHeading) {
                      onAssignHeading(
                        headingSlot.group,
                        headingSlot.question.number,
                        selectedHeading.key
                      );
                    } else {
                      onSelectQuestion(headingSlot.question.number);
                    }
                  }}
                  role="region"
                  aria-label={`Heading drop zone for Question ${headingSlot.question.number}, Paragraph ${headingSlot.paragraphLabel}`}
                  className={`flex items-center gap-2.5 px-3 py-2 min-h-[44px] cursor-pointer ${
                    isDragTarget
                      ? `border-2 border-solid ${palette.accentBorder} ${palette.optionSelectedBg}`
                      : placedOption
                        ? `border ${palette.accentBorder} ${palette.optionSelectedBg}`
                        : canClickAssign
                          ? `border-2 border-dashed ${palette.accentBorder} ${palette.optionSelectedBg}`
                          : isSlotActive
                            ? `border-2 border-dashed ${palette.accentBorder} ${palette.headerBg}`
                            : `border border-dashed ${palette.border} ${palette.headerBg}`
                  }`}
                >
                  {/* Question Number Badge */}
                  <span
                    className={`inline-flex items-center justify-center min-w-[26px] h-[26px] px-1.5 text-xs font-bold font-timer border shrink-0 select-none ${
                      placedOption || isSlotActive
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : `${palette.surfaceBg} ${palette.border}`
                    }`}
                  >
                    {headingSlot.question.number}
                  </span>

                  {placedOption ? (
                    <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-2 min-w-0 text-sm font-medium flex-1">
                        <span
                          draggable
                          title="Drag to move heading to another paragraph or back to list"
                          onDragStart={(e) => {
                            e.dataTransfer.effectAllowed = 'move';
                            const payload = JSON.stringify({
                              kind: 'matching_headings',
                              groupId: headingSlot.group.id,
                              key: placedOption.key,
                              fromQuestion: headingSlot.question.number,
                            });
                            e.dataTransfer.setData(HEADING_DRAG_MIME, payload);
                            e.dataTransfer.setData('text/plain', payload);
                            const row = e.currentTarget.closest(
                              '[data-passage-heading-slot]'
                            );
                            if (row instanceof HTMLElement) {
                              e.dataTransfer.setDragImage(row, 24, 18);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 shrink-0 cursor-grab active:cursor-grabbing select-none"
                        >
                          <GripVertical
                            className={`w-3.5 h-3.5 shrink-0 ${palette.textMuted}`}
                            aria-hidden="true"
                          />
                          <span className="font-bold">{placedOption.key}</span>
                        </span>
                        <HighlightableText
                          containerId={`p${passage.partNumber}-qpane-opt-${headingSlot.group.id}-${placedOption.key}`}
                          pane="questions"
                          text={placedOption.text}
                          highlights={highlights}
                          onOpenToolbar={onOpenToolbar}
                          onOpenNoteById={onOpenNoteById}
                          palette={palette}
                          as="span"
                          className="truncate sm:whitespace-normal cursor-text"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onClearHeading(headingSlot.question.number);
                        }}
                        aria-label={`Remove heading from Question ${headingSlot.question.number}`}
                        title="Remove heading and return to bank"
                        className={`inline-flex items-center justify-center w-6 h-6 shrink-0 border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`text-xs select-none ${
                        canClickAssign || isDragTarget
                          ? `font-semibold ${palette.accentText}`
                          : palette.textMuted
                      }`}
                    >
                      {isDragTarget
                        ? `Release to place heading for Paragraph ${headingSlot.paragraphLabel}`
                        : canClickAssign && selectedHeading
                          ? `Click here to assign heading "${selectedHeading.key}" to Paragraph ${headingSlot.paragraphLabel}`
                          : `Drop heading for Paragraph ${headingSlot.paragraphLabel} here`}
                    </span>
                  )}
                </div>
              )}

              {/* Paragraph Label & Highlightable Body */}
              <div className={`flex items-start gap-3 ${fontScale.passageBody}`}>
                {para.label && (
                  <span
                    className={`font-bold shrink-0 w-6 pt-0.5 select-none ${palette.accentText}`}
                  >
                    {para.label}
                  </span>
                )}
                <HighlightableText
                  containerId={para.id}
                  pane="passage"
                  text={para.text}
                  highlights={highlights}
                  onOpenToolbar={onOpenToolbar}
                  onOpenNoteById={onOpenNoteById}
                  palette={palette}
                  className="flex-1 whitespace-pre-line"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
