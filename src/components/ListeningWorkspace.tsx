import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  Flag,
  Lock,
  Pause,
  Play,
  RotateCcw,
  StickyNote,
  Volume2,
} from 'lucide-react';
import type { UseListeningAudioResult } from '../hooks/useListeningAudio';
import type {
  ContrastTheme,
  HighlightRange,
  ListeningExamMode,
  ListeningSection,
  PartNumber4,
  QuestionGroup,
  StudyNote,
} from '../types/ielts';
import {
  getClusterSelectedLetters,
  getMultiSelectClusters,
  toggleClusterOption,
} from '../utils/readingInteractions';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import {
  HighlightableText,
  shouldSuppressClickForAnnotation,
  type TextAnnotationTrigger,
} from './HighlightableText';
import { ListeningMapDiagram } from './ListeningMapDiagram';
import { QuestionMatrixGrid } from './QuestionMatrixGrid';

interface ListeningWorkspaceProps {
  section: ListeningSection;
  examMode: ListeningExamMode;
  audio: UseListeningAudioResult;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  activeQuestionNumber: number;
  highlights: HighlightRange[];
  notes: StudyNote[];
  onSelectQuestion: (questionNumber: number) => void;
  onAnswerChange: (questionNumber: number, value: string) => void;
  onBulkAnswerUpdate: (
    nextAnswers: Record<number, string>,
    focusQuestionNumber: number
  ) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById: (noteId: string) => void;
  onOpenPartNotes: () => void;
  onClearPartAnnotations: () => void;
  onBackToLibrary: () => void;
  contrast: ContrastTheme;
  palette: ThemePalette;
  fontScale: FontSizeScale;
  paneRef: React.RefObject<HTMLDivElement | null>;
}

function renderInlineCompletionLine(params: {
  line: string;
  lineKey: string;
  group: QuestionGroup;
  partNumber: PartNumber4;
  answers: Record<number, string>;
  activeQuestionNumber: number;
  highlights: HighlightRange[];
  onSelectQuestion: (questionNumber: number) => void;
  onAnswerChange: (questionNumber: number, value: string) => void;
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById: (noteId: string) => void;
  palette: ThemePalette;
  fontScale: FontSizeScale;
}) {
  const {
    line,
    lineKey,
    group,
    partNumber,
    answers,
    activeQuestionNumber,
    highlights,
    onSelectQuestion,
    onAnswerChange,
    onOpenToolbar,
    onOpenNoteById,
    palette,
    fontScale,
  } = params;

  const segments = line.split(/(\{\{q:\d+\}\}|\{\{\d+\}\})/g);
  return (
    <div className={`${fontScale.questionText} leading-8`}>
      {segments.map((seg, idx) => {
        const match = seg.match(/^\{\{(?:q:)?(\d+)\}\}$/);
        if (match) {
          const qNum = Number(match[1]);
          const q = group.questions.find((item) => item.number === qNum);
          const isActive = activeQuestionNumber === qNum;
          const value = answers[qNum] ?? '';
          return (
            <span
              key={`${lineKey}-blank-${qNum}-${idx}`}
              data-question-number={qNum}
              className="inline-flex items-center gap-1 mx-1 align-baseline"
            >
              <input
                type="text"
                value={value}
                onFocus={() => onSelectQuestion(qNum)}
                onChange={(e) => onAnswerChange(qNum, e.target.value)}
                aria-label={`Question ${qNum}${q?.prompt ? `: ${q.prompt}` : ''}`}
                placeholder={String(qNum)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                data-testid={`listening-input-${qNum}`}
                className={`w-[155px] sm:w-[175px] px-2 py-0.5 text-sm font-medium border ${
                  isActive ? `${palette.accentBorder} ring-1` : palette.inputBorder
                } ${palette.inputBg} ${palette.inputText} rounded-sm placeholder:text-center placeholder:font-bold placeholder:font-timer focus:outline-none`}
              />
            </span>
          );
        }

        if (!seg) return null;
        return (
          <HighlightableText
            key={`${lineKey}-txt-${idx}`}
            containerId={`p${partNumber}-lpane-tpl-${group.id}-${lineKey}-${idx}`}
            pane="questions"
            text={seg}
            highlights={highlights}
            onOpenToolbar={onOpenToolbar}
            onOpenNoteById={onOpenNoteById}
            palette={palette}
            as="span"
            className="cursor-text"
          />
        );
      })}
    </div>
  );
}

export function ListeningWorkspace({
  section,
  examMode,
  audio,
  answers,
  flaggedQuestions,
  activeQuestionNumber,
  highlights,
  notes,
  onSelectQuestion,
  onAnswerChange,
  onBulkAnswerUpdate,
  onToggleFlag,
  onOpenToolbar,
  onOpenNoteById,
  onOpenPartNotes,
  onClearPartAnnotations,
  onBackToLibrary,
  contrast,
  palette,
  fontScale,
  paneRef,
}: ListeningWorkspaceProps) {
  const [hoveredPinKey, setHoveredPinKey] = useState<string | null>(null);
  const [selectedMapQuestion, setSelectedMapQuestion] = useState<number | null>(
    null
  );

  const partNumber = section.partNumber;
  const isStrict = examMode === 'strict';
  const partPrefix = `p${partNumber}-lpane-`;

  const partAnnotationsCount = useMemo(() => {
    const hCount = highlights.filter((h) =>
      h.paragraphId.startsWith(partPrefix)
    ).length;
    const nCount = notes.filter((n) =>
      n.containerId.startsWith(partPrefix)
    ).length;
    return { highlights: hCount, notes: nCount, total: hCount + nCount };
  }, [highlights, notes, partPrefix]);

  const sortedGroups = useMemo(
    () =>
      [...section.questionGroups].sort(
        (a, b) => a.questionRange.start - b.questionRange.start
      ),
    [section.questionGroups]
  );

  const mapGroup = sortedGroups.find((g) => g.type === 'map_labeling');
  const assignedByPin = useMemo(() => {
    const map: Record<string, number[]> = {};
    if (!mapGroup) return map;
    for (const q of mapGroup.questions) {
      const val = (answers[q.number] ?? '').trim().toUpperCase();
      if (!val) continue;
      if (!map[val]) map[val] = [];
      map[val].push(q.number);
    }
    return map;
  }, [answers, mapGroup]);

  const handleMapPinClick = (pinKey: string) => {
    if (!mapGroup) return;
    let targetQ = selectedMapQuestion;
    if (
      targetQ === null ||
      !mapGroup.questions.some((q) => q.number === targetQ)
    ) {
      if (
        mapGroup.questions.some((q) => q.number === activeQuestionNumber)
      ) {
        targetQ = activeQuestionNumber;
      } else {
        targetQ =
          mapGroup.questions.find((q) => !(answers[q.number] ?? '').trim())
            ?.number ?? mapGroup.questions[0]?.number;
      }
    }
    if (targetQ === undefined || targetQ === null) return;
    onSelectQuestion(targetQ);
    onAnswerChange(targetQ, pinKey);

    // Advance selection conveniently to next unanswered map question
    const nextUnanswered = mapGroup.questions.find(
      (q) => q.number > targetQ! && !(answers[q.number] ?? '').trim()
    );
    setSelectedMapQuestion(nextUnanswered?.number ?? null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      {/* Official CD-IELTS Audio Status Bar */}
      <div
        data-testid="listening-audio-strip"
        className={`${palette.headerBg} border-b ${palette.border} px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackToLibrary}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Library</span>
          </button>

          <div
            data-testid="audio-status-indicator"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 border ${palette.border} ${palette.surfaceBg} min-w-0`}
          >
            {isStrict ? (
              <Lock className="w-3.5 h-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            ) : (
              <Volume2
                className={`w-3.5 h-3.5 shrink-0 ${
                  audio.status === 'playing' || audio.status === 'waiting'
                    ? 'text-teal-600 animate-pulse'
                    : ''
                }`}
                aria-hidden="true"
              />
            )}
            <span className="truncate">{audio.statusMessage}</span>
          </div>
        </div>

        {/* Center/Right Progress & Practice Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {!isStrict && (
            <div className="inline-flex items-center border-collapse">
              <button
                type="button"
                aria-label="Replay current part"
                title="Replay current part"
                onClick={() => audio.replayCurrentPart()}
                className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Previous audio cue"
                title="Previous cue"
                disabled={audio.sourceType !== 'speech_synthesis'}
                onClick={() => audio.skipCue(-1)}
                className={`inline-flex items-center px-1.5 py-1 text-xs border border-l-0 ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer disabled:opacity-40`}
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="practice-audio-toggle-btn"
                onClick={() => {
                  if (
                    audio.status === 'idle' ||
                    audio.status === 'ended' ||
                    audio.status === 'error'
                  ) {
                    audio.startFromPart(partNumber);
                  } else {
                    audio.togglePauseResume();
                  }
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold border border-l-0 ${palette.accentBorder} ${palette.accentBg} cursor-pointer whitespace-nowrap`}
              >
                {audio.status === 'playing' || audio.status === 'waiting' ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play Audio</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Next audio cue"
                title="Next cue"
                disabled={audio.sourceType !== 'speech_synthesis'}
                onClick={() => audio.skipCue(1)}
                className={`inline-flex items-center px-1.5 py-1 text-xs border border-l-0 ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer disabled:opacity-40`}
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Browser autoplay recovery button if needed even in strict mode */}
          {isStrict && audio.status === 'paused' && (
            <button
              type="button"
              onClick={() => audio.startFromPart(partNumber)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start Audio</span>
            </button>
          )}

          {/* Subtle Progress Bar */}
          <div className="flex items-center gap-2">
            <div
              className={`w-28 sm:w-36 h-2 border ${palette.border} ${palette.surfaceBg} overflow-hidden ${
                isStrict ? 'cursor-not-allowed' : 'cursor-pointer'
              }`}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={audio.progressPercent}
              aria-label={`Part ${partNumber} audio progress`}
              onClick={(e) => {
                if (isStrict) return;
                const rect = e.currentTarget.getBoundingClientRect();
                if (rect.width > 0) {
                  audio.seekAudioRatio((e.clientX - rect.left) / rect.width);
                }
              }}
            >
              <div
                className="h-full bg-teal-700 transition-all duration-300"
                style={{ width: `${audio.progressPercent}%` }}
              />
            </div>
            <span className="text-[11px] font-timer w-8 text-right">
              {audio.progressPercent}%
            </span>
          </div>

          {partAnnotationsCount.total > 0 && (
            <div className="flex items-center gap-1.5 pl-2 border-l border-current/20">
              {partAnnotationsCount.notes > 0 && (
                <button
                  type="button"
                  onClick={onOpenPartNotes}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                >
                  <StickyNote className="w-3 h-3" aria-hidden="true" />
                  <span>Notes ({partAnnotationsCount.notes})</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClearPartAnnotations}
                className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
              >
                <Eraser className="w-3 h-3" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Scrollable Part Content */}
      <div
        ref={paneRef}
        className={`flex-1 min-h-0 overflow-y-auto ${palette.appBg}`}
        data-testid={`listening-part-${partNumber}`}
      >
        <div className="max-w-5xl mx-auto px-5 py-5 space-y-6">
          {/* Part Header Banner */}
          <div className={`border ${palette.border} ${palette.surfaceBg} px-5 py-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider">
                Part {section.partNumber}
              </span>
              <span className={`text-xs ${palette.textMuted}`}>
                Select any text to highlight or add a note
              </span>
            </div>
            <h2 className="text-lg font-bold">
              <HighlightableText
                containerId={`p${partNumber}-lpane-title`}
                pane="questions"
                text={section.title}
                highlights={highlights}
                onOpenToolbar={onOpenToolbar}
                onOpenNoteById={onOpenNoteById}
                palette={palette}
                as="span"
                className="cursor-text"
              />
            </h2>
            {section.contextDescription && (
              <p className={`mt-1 text-sm ${palette.textMuted}`}>
                <HighlightableText
                  containerId={`p${partNumber}-lpane-context`}
                  pane="questions"
                  text={section.contextDescription}
                  highlights={highlights}
                  onOpenToolbar={onOpenToolbar}
                  onOpenNoteById={onOpenNoteById}
                  palette={palette}
                  as="span"
                  className="cursor-text"
                />
              </p>
            )}
          </div>

          {/* Question Groups */}
          {sortedGroups.map((group) => {
            const isTableTemplate = Boolean(group.tableTemplate);
            const isCompletionTemplate = Boolean(group.structuredTemplate);
            const isMatchingMatrix =
              group.type === 'matching_features' ||
              group.type === 'matching_information';
            const isMultiSelect = group.type === 'multiple_choice_multi';
            const isSingleChoice = group.type === 'multiple_choice_single';
            const isMapLabeling = group.type === 'map_labeling';
            const hasReferenceImages =
              isMapLabeling && Boolean(group.referenceImages?.length);
            const diagram = group.mapDiagram ?? section.mapDiagram;

            return (
              <section
                key={group.id}
                className={`border ${palette.border} ${palette.surfaceBg}`}
              >
                {/* Group Header */}
                <div
                  className={`${palette.headerBg} border-b ${palette.border} px-5 py-3 space-y-1`}
                >
                  <h3 className="text-sm font-bold">
                    <HighlightableText
                      containerId={`p${partNumber}-lpane-gtitle-${group.id}`}
                      pane="questions"
                      text={group.title}
                      highlights={highlights}
                      onOpenToolbar={onOpenToolbar}
                      onOpenNoteById={onOpenNoteById}
                      palette={palette}
                      as="span"
                      className="cursor-text"
                    />
                  </h3>
                  <p className={`text-xs ${palette.textMuted}`}>
                    <HighlightableText
                      containerId={`p${partNumber}-lpane-ginst-${group.id}`}
                      pane="questions"
                      text={group.instructions}
                      highlights={highlights}
                      onOpenToolbar={onOpenToolbar}
                      onOpenNoteById={onOpenNoteById}
                      palette={palette}
                      as="span"
                      className="cursor-text"
                    />
                  </p>
                </div>

                {/* Group Body */}
                <div className="p-5 space-y-4">
                  {/* Table Completion Template */}
                  {isTableTemplate && group.tableTemplate ? (
                    <div className="space-y-3">
                      {group.tableTemplate.heading && (
                        <h4 className="text-sm font-bold underline underline-offset-4">
                          <HighlightableText
                            containerId={`p${partNumber}-lpane-tblhead-${group.id}`}
                            pane="questions"
                            text={group.tableTemplate.heading}
                            highlights={highlights}
                            onOpenToolbar={onOpenToolbar}
                            onOpenNoteById={onOpenNoteById}
                            palette={palette}
                            as="span"
                            className="cursor-text"
                          />
                        </h4>
                      )}
                      <div className={`overflow-x-auto border ${palette.border}`}>
                        <table
                          className="w-full border-collapse text-left"
                          data-testid={`listening-table-${group.id}`}
                        >
                          <thead>
                            <tr className={`${palette.headerBg} border-b ${palette.border}`}>
                              {group.tableTemplate.headers.map((header, hIdx) => (
                                <th
                                  key={`${group.id}-h-${hIdx}`}
                                  className={`px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide border-r last:border-r-0 ${palette.border}`}
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {group.tableTemplate.rows.map((row, rIdx) => (
                              <tr
                                key={`${group.id}-r-${rIdx}`}
                                className={`border-b last:border-b-0 ${palette.border} align-top`}
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={`${group.id}-r-${rIdx}-c-${cIdx}`}
                                    className={`px-3.5 py-3 border-r last:border-r-0 ${palette.border} ${
                                      cIdx === 0 ? 'font-semibold w-[26%]' : 'w-[37%]'
                                    }`}
                                  >
                                    {renderInlineCompletionLine({
                                      line: cell,
                                      lineKey: `tbl-${rIdx}-${cIdx}`,
                                      group,
                                      partNumber,
                                      answers,
                                      activeQuestionNumber,
                                      highlights,
                                      onSelectQuestion,
                                      onAnswerChange,
                                      onOpenToolbar,
                                      onOpenNoteById,
                                      palette,
                                      fontScale,
                                    })}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : isCompletionTemplate && group.structuredTemplate ? (
                    <div className={`border ${palette.border} p-4 space-y-4`}>
                      <h4 className="text-sm font-bold underline underline-offset-4">
                        <HighlightableText
                          containerId={`p${partNumber}-lpane-tplhead-${group.id}`}
                          pane="questions"
                          text={group.structuredTemplate.heading}
                          highlights={highlights}
                          onOpenToolbar={onOpenToolbar}
                          onOpenNoteById={onOpenNoteById}
                          palette={palette}
                          as="span"
                          className="cursor-text"
                        />
                      </h4>
                      <div className="space-y-4">
                        {group.structuredTemplate.blocks.map((block, bIdx) => (
                          <div key={`${group.id}-b-${bIdx}`} className="space-y-2">
                            {block.subheading && (
                              <div className="text-xs font-bold uppercase tracking-wider">
                                <HighlightableText
                                  containerId={`p${partNumber}-lpane-tplsub-${group.id}-${bIdx}`}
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
                            <ul
                              className={
                                group.structuredTemplate?.layout === 'bullet_notes'
                                  ? 'list-disc pl-5 space-y-2'
                                  : 'space-y-2'
                              }
                            >
                              {block.lines.map((line, lIdx) => (
                                <li key={`${group.id}-b-${bIdx}-l-${lIdx}`}>
                                  {renderInlineCompletionLine({
                                    line,
                                    lineKey: `${bIdx}-${lIdx}`,
                                    group,
                                    partNumber,
                                    answers,
                                    activeQuestionNumber,
                                    highlights,
                                    onSelectQuestion,
                                    onAnswerChange,
                                    onOpenToolbar,
                                    onOpenNoteById,
                                    palette,
                                    fontScale,
                                  })}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : hasReferenceImages && group.referenceImages ? (
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {group.referenceImages.map((img, idx) => (
                          <figure
                            key={`${group.id}-img-${idx}`}
                            className={`border ${palette.border} ${palette.surfaceBg} p-3 space-y-2`}
                          >
                            {img.label && (
                              <div className="text-xs font-bold uppercase tracking-wider">
                                {img.label}
                              </div>
                            )}
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-auto block border border-slate-200 bg-white"
                            />
                            {img.caption && (
                              <figcaption className={`text-xs ${palette.textMuted}`}>
                                {img.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>

                      {group.sharedOptions && group.sharedOptions.length > 0 && (
                        <div className={`border ${palette.border} ${palette.headerBg} p-3.5`}>
                          <div className="text-xs font-bold uppercase tracking-wider mb-2">
                            Options
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
                            {group.sharedOptions.map((opt) => (
                              <div key={opt.key} className="flex items-start gap-2">
                                <span className="font-bold font-timer min-w-[20px]">
                                  {opt.key}.
                                </span>
                                <span>{opt.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2.5">
                        {group.questions.map((q) => {
                          const isActive = activeQuestionNumber === q.number;
                          const isFlagged = flaggedQuestions.includes(q.number);
                          const currentVal = (answers[q.number] ?? '')
                            .trim()
                            .toUpperCase();

                          return (
                            <div
                              key={q.number}
                              data-question-number={q.number}
                              onClick={(e) => {
                                if (shouldSuppressClickForAnnotation(e)) return;
                                onSelectQuestion(q.number);
                              }}
                              className={`border ${
                                isActive
                                  ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                                  : `${palette.border} ${palette.surfaceBg}`
                              } p-3 flex flex-wrap items-center justify-between gap-3 cursor-pointer`}
                            >
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="font-bold font-timer text-sm min-w-[24px] shrink-0">
                                  {q.number}.
                                </span>
                                <HighlightableText
                                  containerId={`p${partNumber}-lpane-q-${q.number}`}
                                  pane="questions"
                                  text={q.prompt}
                                  highlights={highlights}
                                  onOpenToolbar={onOpenToolbar}
                                  onOpenNoteById={onOpenNoteById}
                                  palette={palette}
                                  as="span"
                                  className={`${fontScale.questionText} cursor-text`}
                                />
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <select
                                  aria-label={`Question ${q.number} map option`}
                                  data-testid={`map-select-${q.number}`}
                                  value={currentVal}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => {
                                    onSelectQuestion(q.number);
                                    onAnswerChange(q.number, e.target.value);
                                  }}
                                  className={`px-2.5 py-1.5 text-xs font-bold border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
                                >
                                  <option value="">Select letter…</option>
                                  {(group.sharedOptions ?? []).map((opt) => (
                                    <option key={opt.key} value={opt.key}>
                                      {opt.key} — {opt.text}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleFlag(q.number);
                                  }}
                                  aria-label={`Mark Question ${q.number} for review`}
                                  aria-pressed={isFlagged}
                                  className={`p-1.5 border cursor-pointer ${
                                    isFlagged
                                      ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                                      : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                                  }`}
                                >
                                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : isMapLabeling && diagram ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className="lg:col-span-7">
                        <ListeningMapDiagram
                          diagram={diagram}
                          contrast={contrast}
                          palette={palette}
                          assignedByPin={assignedByPin}
                          activePinKey={
                            selectedMapQuestion !== null
                              ? (answers[selectedMapQuestion] ?? '').toUpperCase()
                              : (answers[activeQuestionNumber] ?? '').toUpperCase()
                          }
                          hoveredPinKey={hoveredPinKey}
                          onPinClick={handleMapPinClick}
                          onPinHover={setHoveredPinKey}
                        />
                      </div>

                      <div className="lg:col-span-5 space-y-2.5">
                        <div className={`text-xs ${palette.textMuted} pb-1`}>
                          Select a question row and click a map pin (A–
                          {diagram.pins[diagram.pins.length - 1]?.key ?? 'H'}),
                          or choose a letter from the dropdown.
                        </div>
                        {group.questions.map((q) => {
                          const isActive =
                            selectedMapQuestion === q.number ||
                            activeQuestionNumber === q.number;
                          const isFlagged = flaggedQuestions.includes(q.number);
                          const currentVal = (answers[q.number] ?? '')
                            .trim()
                            .toUpperCase();

                          return (
                            <div
                              key={q.number}
                              data-question-number={q.number}
                              onClick={(e) => {
                                if (shouldSuppressClickForAnnotation(e)) return;
                                setSelectedMapQuestion(q.number);
                                onSelectQuestion(q.number);
                              }}
                              onMouseEnter={() => {
                                if (currentVal) setHoveredPinKey(currentVal);
                              }}
                              onMouseLeave={() => setHoveredPinKey(null)}
                              className={`border ${
                                isActive
                                  ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                                  : `${palette.border} ${palette.surfaceBg}`
                              } p-3 flex items-center justify-between gap-3 cursor-pointer`}
                            >
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="font-bold font-timer text-sm min-w-[24px] shrink-0">
                                  {q.number}.
                                </span>
                                <HighlightableText
                                  containerId={`p${partNumber}-lpane-q-${q.number}`}
                                  pane="questions"
                                  text={q.prompt}
                                  highlights={highlights}
                                  onOpenToolbar={onOpenToolbar}
                                  onOpenNoteById={onOpenNoteById}
                                  palette={palette}
                                  as="span"
                                  className={`${fontScale.questionText} cursor-text`}
                                />
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <select
                                  aria-label={`Question ${q.number} map letter`}
                                  data-testid={`map-select-${q.number}`}
                                  value={currentVal}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => {
                                    onSelectQuestion(q.number);
                                    onAnswerChange(q.number, e.target.value);
                                    setSelectedMapQuestion(q.number);
                                  }}
                                  className={`px-2 py-1 text-xs font-bold font-timer border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
                                >
                                  <option value="">—</option>
                                  {(group.sharedOptions ?? diagram.pins.map((p) => ({ key: p.key, text: p.key }))).map(
                                    (opt) => (
                                      <option key={opt.key} value={opt.key}>
                                        {opt.key}
                                      </option>
                                    )
                                  )}
                                </select>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleFlag(q.number);
                                  }}
                                  aria-label={`Mark Question ${q.number} for review`}
                                  aria-pressed={isFlagged}
                                  className={`p-1 border cursor-pointer ${
                                    isFlagged
                                      ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                                      : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                                  }`}
                                >
                                  <Flag className="w-3 h-3" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : isMatchingMatrix ? (
                    <QuestionMatrixGrid
                      group={group}
                      partNumber={partNumber}
                      containerPrefix="lpane"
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
                  ) : isMultiSelect ? (
                    <div className="space-y-4">
                      {(getMultiSelectClusters(group) ?? []).map((cluster) => {
                        const firstQ = cluster.questions[0];
                        const maxSel = cluster.questionNumbers.length;
                        const selected = getClusterSelectedLetters(
                          answers,
                          cluster
                        );
                        const isAnyFlagged = cluster.questionNumbers.some((n) =>
                          flaggedQuestions.includes(n)
                        );
                        return (
                          <div
                            key={`cluster-${cluster.questionNumbers.join('-')}`}
                            data-question-number={firstQ.number}
                            className={`border ${
                              cluster.questionNumbers.includes(
                                activeQuestionNumber
                              )
                                ? palette.accentBorder
                                : palette.border
                            } p-4 space-y-3`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <div className="text-xs font-bold uppercase tracking-wider font-timer">
                                  Questions {cluster.questionNumbers.join(' & ')} — Choose {maxSel}
                                </div>
                                <p className={fontScale.questionText}>
                                  <HighlightableText
                                    containerId={`p${partNumber}-lpane-q-${firstQ.number}`}
                                    pane="questions"
                                    text={cluster.prompt}
                                    highlights={highlights}
                                    onOpenToolbar={onOpenToolbar}
                                    onOpenNoteById={onOpenNoteById}
                                    palette={palette}
                                    as="span"
                                    className="font-semibold cursor-text"
                                  />
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  className={`px-2 py-0.5 text-[11px] font-bold border ${palette.border} ${palette.headerBg}`}
                                >
                                  {selected.length} / {maxSel} selected
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onToggleFlag(firstQ.number)}
                                  aria-label={`Mark Questions ${cluster.questionNumbers.join(' and ')} for review`}
                                  className={`p-1 border cursor-pointer ${
                                    isAnyFlagged
                                      ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                                      : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                                  }`}
                                >
                                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              {cluster.options.map((opt) => {
                                const isChecked = selected.includes(opt.key);
                                const isMaxReached =
                                  !isChecked && selected.length >= maxSel;
                                return (
                                  <div
                                    key={`${firstQ.number}-${opt.key}`}
                                    role="checkbox"
                                    aria-checked={isChecked}
                                    data-testid={`multi-opt-${firstQ.number}-${opt.key}`}
                                    onClick={(e) => {
                                      if (shouldSuppressClickForAnnotation(e)) {
                                        return;
                                      }
                                      if (isMaxReached) return;
                                      const next = toggleClusterOption(
                                        answers,
                                        cluster,
                                        opt.key
                                      );
                                      onBulkAnswerUpdate(next, firstQ.number);
                                    }}
                                    className={`flex items-start gap-2.5 px-3 py-2 border ${
                                      isChecked
                                        ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                                        : `${palette.border} ${palette.surfaceBg} ${
                                            isMaxReached
                                              ? 'opacity-55 cursor-not-allowed'
                                              : `${palette.optionHover} cursor-pointer`
                                          }`
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      disabled={isMaxReached}
                                      onChange={() => undefined}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (isMaxReached) return;
                                        const next = toggleClusterOption(
                                          answers,
                                          cluster,
                                          opt.key
                                        );
                                        onBulkAnswerUpdate(next, firstQ.number);
                                      }}
                                      aria-label={`${opt.key}: ${opt.text}`}
                                      className="mt-1 w-4 h-4 accent-teal-700 cursor-pointer shrink-0"
                                    />
                                    <span className="font-bold min-w-[20px] shrink-0 select-none">
                                      {opt.key}.
                                    </span>
                                    <HighlightableText
                                      containerId={`p${partNumber}-lpane-mopt-${firstQ.number}-${opt.key}`}
                                      pane="questions"
                                      text={opt.text}
                                      highlights={highlights}
                                      onOpenToolbar={onOpenToolbar}
                                      onOpenNoteById={onOpenNoteById}
                                      palette={palette}
                                      as="span"
                                      className={`${fontScale.questionText} flex-1 cursor-text`}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : isSingleChoice ? (
                    <div className="space-y-4">
                      {group.questions.map((q) => {
                        const isActive = activeQuestionNumber === q.number;
                        const isFlagged = flaggedQuestions.includes(q.number);
                        const currentVal = (answers[q.number] ?? '').trim();
                        return (
                          <div
                            key={q.number}
                            data-question-number={q.number}
                            className={`border ${
                              isActive ? palette.accentBorder : palette.border
                            } p-4 space-y-2.5`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2">
                                <span className="font-bold font-timer min-w-[24px] shrink-0">
                                  {q.number}.
                                </span>
                                <HighlightableText
                                  containerId={`p${partNumber}-lpane-q-${q.number}`}
                                  pane="questions"
                                  text={q.prompt}
                                  highlights={highlights}
                                  onOpenToolbar={onOpenToolbar}
                                  onOpenNoteById={onOpenNoteById}
                                  palette={palette}
                                  as="span"
                                  className={`${fontScale.questionText} font-semibold cursor-text`}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => onToggleFlag(q.number)}
                                aria-label={`Mark Question ${q.number} for review`}
                                aria-pressed={isFlagged}
                                className={`p-1 border shrink-0 cursor-pointer ${
                                  isFlagged
                                    ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                                    : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="space-y-1.5 pl-6">
                              {(q.options ?? []).map((opt) => {
                                const checked =
                                  currentVal.toUpperCase() ===
                                  opt.key.toUpperCase();
                                return (
                                  <div
                                    key={`${q.number}-${opt.key}`}
                                    role="radio"
                                    aria-checked={checked}
                                    data-testid={`mcq-opt-${q.number}-${opt.key}`}
                                    onClick={(e) => {
                                      if (shouldSuppressClickForAnnotation(e)) {
                                        return;
                                      }
                                      onSelectQuestion(q.number);
                                      onAnswerChange(q.number, opt.key);
                                    }}
                                    className={`flex items-start gap-2.5 px-3 py-2 border cursor-pointer ${
                                      checked
                                        ? `${palette.accentBorder} ${palette.optionSelectedBg}`
                                        : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`listening-q-${q.number}`}
                                      checked={checked}
                                      onChange={() => undefined}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectQuestion(q.number);
                                        onAnswerChange(q.number, opt.key);
                                      }}
                                      aria-label={`Question ${q.number}, option ${opt.key}`}
                                      className="mt-1 w-4 h-4 accent-teal-700 cursor-pointer shrink-0"
                                    />
                                    <span className="font-bold min-w-[20px] shrink-0 select-none">
                                      {opt.key}.
                                    </span>
                                    <HighlightableText
                                      containerId={`p${partNumber}-lpane-opt-${q.number}-${opt.key}`}
                                      pane="questions"
                                      text={opt.text}
                                      highlights={highlights}
                                      onOpenToolbar={onOpenToolbar}
                                      onOpenNoteById={onOpenNoteById}
                                      palette={palette}
                                      as="span"
                                      className={`${fontScale.questionText} flex-1 cursor-text`}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* Fallback linear inputs for short answer / un-templated completion */
                    <div className="space-y-3">
                      {group.questions.map((q) => {
                        const isActive = activeQuestionNumber === q.number;
                        const isFlagged = flaggedQuestions.includes(q.number);
                        return (
                          <div
                            key={q.number}
                            data-question-number={q.number}
                            className={`border ${
                              isActive ? palette.accentBorder : palette.border
                            } p-3 flex flex-wrap items-center justify-between gap-3`}
                          >
                            <div className="flex items-start gap-2 flex-1 min-w-[220px]">
                              <span className="font-bold font-timer min-w-[24px] shrink-0">
                                {q.number}.
                              </span>
                              <HighlightableText
                                containerId={`p${partNumber}-lpane-q-${q.number}`}
                                pane="questions"
                                text={q.prompt}
                                highlights={highlights}
                                onOpenToolbar={onOpenToolbar}
                                onOpenNoteById={onOpenNoteById}
                                palette={palette}
                                as="span"
                                className={`${fontScale.questionText} cursor-text`}
                              />
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <input
                                type="text"
                                value={answers[q.number] ?? ''}
                                onFocus={() => onSelectQuestion(q.number)}
                                onChange={(e) =>
                                  onAnswerChange(q.number, e.target.value)
                                }
                                placeholder={`Q${q.number}`}
                                autoComplete="off"
                                autoCorrect="off"
                                autoCapitalize="off"
                                spellCheck={false}
                                data-testid={`listening-input-${q.number}`}
                                className={`w-48 px-2.5 py-1 text-sm border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText}`}
                              />
                              <button
                                type="button"
                                onClick={() => onToggleFlag(q.number)}
                                aria-label={`Mark Question ${q.number} for review`}
                                className={`p-1.5 border cursor-pointer ${
                                  isFlagged
                                    ? 'border-amber-500 bg-amber-500/20 text-amber-600'
                                    : `${palette.border} ${palette.surfaceBg} ${palette.textMuted}`
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
