import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Highlighter } from 'lucide-react';
import type { HighlightRange, ReadingPassage } from '../types/ielts';
import { splitTextWithHighlights } from '../utils/readingEngine';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';

interface PassagePaneProps {
  passage: ReadingPassage;
  highlights: HighlightRange[];
  onAddHighlight: (range: Omit<HighlightRange, 'id'>) => void;
  onClearHighlightById: (highlightId: string) => void;
  onClearHighlightsInRange: (
    paragraphId: string,
    startOffset: number,
    endOffset: number
  ) => void;
  onClearParagraphHighlights: (paragraphId: string) => void;
  palette: ThemePalette;
  fontScale: FontSizeScale;
}

interface FloatingToolbarState {
  paragraphId: string;
  startOffset: number;
  endOffset: number;
  x: number;
  y: number;
  overlappingHighlightId?: string;
  hasSelection: boolean;
}

function getTextOffsetWithinContainer(
  container: HTMLElement,
  targetNode: Node,
  targetOffset: number
): number | null {
  if (!container.contains(targetNode)) return null;
  const range = document.createRange();
  range.selectNodeContents(container);
  range.setEnd(targetNode, targetOffset);
  return range.toString().length;
}

export function PassagePane({
  passage,
  highlights,
  onAddHighlight,
  onClearHighlightById,
  onClearHighlightsInRange,
  onClearParagraphHighlights,
  palette,
  fontScale,
}: PassagePaneProps) {
  const paneRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [toolbar, setToolbar] = useState<FloatingToolbarState | null>(null);

  useEffect(() => {
    const handleOutsideMouseDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('[data-highlight-toolbar="true"]')) {
        return;
      }
      setToolbar(null);
    };
    window.addEventListener('mousedown', handleOutsideMouseDown);
    return () => window.removeEventListener('mousedown', handleOutsideMouseDown);
  }, []);

  // Close floating toolbar when switching passages
  useEffect(() => {
    setToolbar(null);
  }, [passage.id]);

  const computeSelectionForParagraph = (
    paragraphId: string
  ): { startOffset: number; endOffset: number; rect: DOMRect } | null => {
    const container = paragraphRefs.current[paragraphId];
    const sel = window.getSelection();
    if (!container || !sel || sel.rangeCount === 0 || sel.isCollapsed) {
      return null;
    }
    const range = sel.getRangeAt(0);
    if (!range.toString().trim()) return null;

    const startOffset = getTextOffsetWithinContainer(
      container,
      range.startContainer,
      range.startOffset
    );
    const endOffset = getTextOffsetWithinContainer(
      container,
      range.endContainer,
      range.endOffset
    );

    if (startOffset === null || endOffset === null) return null;
    const min = Math.min(startOffset, endOffset);
    const max = Math.max(startOffset, endOffset);
    if (max <= min) return null;

    return {
      startOffset: min,
      endOffset: max,
      rect: range.getBoundingClientRect(),
    };
  };

  const clampCoordinates = (clientX: number, clientY: number) => {
    const maxW = window.innerWidth - 220;
    const x = Math.max(12, Math.min(clientX, maxW));
    const y = Math.max(56, clientY);
    return { x, y };
  };

  const handleParagraphMouseUp = (paragraphId: string) => {
    const selectionInfo = computeSelectionForParagraph(paragraphId);
    if (!selectionInfo) return;

    const overlapping = highlights.find(
      (h) =>
        h.paragraphId === paragraphId &&
        h.endOffset > selectionInfo.startOffset &&
        h.startOffset < selectionInfo.endOffset
    );

    const { x, y } = clampCoordinates(
      selectionInfo.rect.left + selectionInfo.rect.width / 2 - 80,
      selectionInfo.rect.top - 44
    );

    setToolbar({
      paragraphId,
      startOffset: selectionInfo.startOffset,
      endOffset: selectionInfo.endOffset,
      x,
      y,
      overlappingHighlightId: overlapping?.id,
      hasSelection: true,
    });
  };

  const handleParagraphContextMenu = (
    e: React.MouseEvent,
    paragraphId: string
  ) => {
    const selectionInfo = computeSelectionForParagraph(paragraphId);
    const targetMark = (e.target as HTMLElement | null)?.closest(
      'mark[data-highlight-id]'
    ) as HTMLElement | null;
    const clickedHighlightId = targetMark?.dataset.highlightId;

    if (!selectionInfo && !clickedHighlightId) {
      return;
    }

    e.preventDefault();
    const { x, y } = clampCoordinates(e.clientX, e.clientY + 6);

    if (selectionInfo) {
      const overlapping = highlights.find(
        (h) =>
          h.paragraphId === paragraphId &&
          h.endOffset > selectionInfo.startOffset &&
          h.startOffset < selectionInfo.endOffset
      );
      setToolbar({
        paragraphId,
        startOffset: selectionInfo.startOffset,
        endOffset: selectionInfo.endOffset,
        x,
        y,
        overlappingHighlightId: overlapping?.id ?? clickedHighlightId,
        hasSelection: true,
      });
    } else if (clickedHighlightId) {
      setToolbar({
        paragraphId,
        startOffset: 0,
        endOffset: 0,
        x,
        y,
        overlappingHighlightId: clickedHighlightId,
        hasSelection: false,
      });
    }
  };

  const handleApplyHighlight = () => {
    if (!toolbar || !toolbar.hasSelection) return;
    onAddHighlight({
      paragraphId: toolbar.paragraphId,
      startOffset: toolbar.startOffset,
      endOffset: toolbar.endOffset,
    });
    window.getSelection()?.removeAllRanges();
    setToolbar(null);
  };

  const handleClearHighlight = () => {
    if (!toolbar) return;
    if (toolbar.hasSelection) {
      onClearHighlightsInRange(
        toolbar.paragraphId,
        toolbar.startOffset,
        toolbar.endOffset
      );
    } else if (toolbar.overlappingHighlightId) {
      onClearHighlightById(toolbar.overlappingHighlightId);
    }
    window.getSelection()?.removeAllRanges();
    setToolbar(null);
  };

  const handleMarkClick = (e: React.MouseEvent, paragraphId: string, highlightId: string) => {
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
      return;
    }
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const { x, y } = clampCoordinates(rect.left, rect.top - 42);
    setToolbar({
      paragraphId,
      startOffset: 0,
      endOffset: 0,
      x,
      y,
      overlappingHighlightId: highlightId,
      hasSelection: false,
    });
  };

  const passageHighlightsCount = highlights.filter((h) =>
    passage.paragraphs.some((p) => p.id === h.paragraphId)
  ).length;

  return (
    <section
      ref={paneRef}
      aria-label={`Reading Passage ${passage.partNumber}`}
      className={`h-full overflow-y-auto cd-scroll px-6 py-5 ${palette.surfaceBg}`}
    >
      {/* Part Banner */}
      <div className={`border ${palette.border} ${palette.headerBg} px-4 py-2.5 mb-5 flex flex-wrap items-center justify-between gap-2`}>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider">
            Part {passage.partNumber}
          </div>
          <p className={`text-xs ${palette.textMuted} mt-0.5`}>{passage.rubric}</p>
        </div>
        {passageHighlightsCount > 0 && (
          <button
            type="button"
            onClick={() =>
              passage.paragraphs.forEach((p) => onClearParagraphHighlights(p.id))
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear All Highlights ({passageHighlightsCount})</span>
          </button>
        )}
      </div>

      {/* Passage Title */}
      <h1 className={`${fontScale.passageTitle} font-bold mb-1.5`}>
        {passage.title}
      </h1>
      {passage.subtitle && (
        <p className={`italic ${fontScale.questionText} ${palette.textMuted} mb-2.5`}>
          {passage.subtitle}
        </p>
      )}
      <p className={`text-xs ${palette.textMuted} mb-5`}>
        Tip: Select any text in the passage to highlight it, or right-click highlighted text to clear.
      </p>

      {/* Passage Paragraphs */}
      <div className="space-y-4 pb-10">
        {passage.paragraphs.map((para) => {
          const paraHighlights = highlights.filter((h) => h.paragraphId === para.id);
          const segments = splitTextWithHighlights(para.text, paraHighlights);

          return (
            <div
              key={para.id}
              data-paragraph-id={para.id}
              className={`flex items-start gap-3 ${fontScale.passageBody}`}
            >
              {para.label && (
                <span
                  className={`font-bold shrink-0 w-6 pt-0.5 select-none ${palette.accentText}`}
                >
                  {para.label}
                </span>
              )}
              <div
                ref={(el) => {
                  paragraphRefs.current[para.id] = el;
                }}
                onMouseUp={() => handleParagraphMouseUp(para.id)}
                onContextMenu={(e) => handleParagraphContextMenu(e, para.id)}
                className="flex-1 select-text whitespace-pre-line"
              >
                {segments.map((seg, idx) =>
                  seg.highlightId ? (
                    <mark
                      key={`${para.id}-seg-${idx}`}
                      data-highlight-id={seg.highlightId}
                      onClick={(e) =>
                        handleMarkClick(e, para.id, seg.highlightId!)
                      }
                      title="Click or right-click to clear highlight"
                      className={`${palette.highlightBg} ${palette.highlightText} px-0.5 cursor-pointer`}
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <span key={`${para.id}-seg-${idx}`}>{seg.text}</span>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating / Right-Click Highlight Context Toolbar */}
      {toolbar && (
        <div
          data-highlight-toolbar="true"
          role="toolbar"
          aria-label="Passage Highlight Controls"
          style={{ left: `${toolbar.x}px`, top: `${toolbar.y}px` }}
          className={`fixed z-50 flex items-center gap-1 p-1 border shadow-md ${palette.popoverBg} ${palette.popoverBorder}`}
        >
          {toolbar.hasSelection && (
            <button
              type="button"
              onClick={handleApplyHighlight}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
            >
              <Highlighter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Highlight</span>
            </button>
          )}
          {(toolbar.overlappingHighlightId || !toolbar.hasSelection) && (
            <button
              type="button"
              onClick={handleClearHighlight}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
            >
              <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Highlight</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
