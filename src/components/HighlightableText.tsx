import React, { useRef } from 'react';
import { StickyNote } from 'lucide-react';
import type { AnnotationPane, HighlightRange } from '../types/ielts';
import { splitTextWithHighlights } from '../utils/readingEngine';
import type { ThemePalette } from '../utils/themeTokens';

export interface TextAnnotationTrigger {
  containerId: string;
  pane: AnnotationPane;
  startOffset: number;
  endOffset: number;
  selectedText: string;
  x: number;
  y: number;
  overlappingHighlightId?: string;
  hasSelection: boolean;
}

/**
 * Timestamp of the most recent non-empty text selection gesture or <mark> interaction.
 * Prevents the immediate synthetic `click` event fired after a drag-select `mouseup`
 * from accidentally toggling a wrapping `<label>` radio button, checkbox, or card.
 */
let lastSelectionGestureAt = 0;

export function markAnnotationSelectionGesture(): void {
  lastSelectionGestureAt = Date.now();
}

export function resetAnnotationSelectionGuard(): void {
  lastSelectionGestureAt = 0;
}

/**
 * Returns true if a click event should be suppressed because the user just
 * selected text to highlight/annotate or clicked directly on an existing highlight.
 */
export function shouldSuppressClickForAnnotation(
  event?: React.MouseEvent | MouseEvent
): boolean {
  if (event?.target instanceof Element) {
    if (
      event.target.closest('mark[data-highlight-id]') ||
      event.target.closest('[data-highlight-toolbar="true"]') ||
      event.target.closest('[data-study-note="true"]')
    ) {
      return true;
    }
  }
  if (typeof window !== 'undefined') {
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
      return true;
    }
  }
  if (Date.now() - lastSelectionGestureAt < 350) {
    return true;
  }
  return false;
}

interface HighlightableTextProps {
  containerId: string;
  pane?: AnnotationPane;
  text: string;
  highlights: HighlightRange[];
  noteHighlightIds?: Set<string>;
  onOpenToolbar: (trigger: TextAnnotationTrigger) => void;
  onOpenNoteById?: (noteId: string) => void;
  palette: ThemePalette;
  className?: string;
  as?: 'div' | 'span' | 'p';
}

function getClampedOffsetsWithinContainer(
  container: HTMLElement,
  range: Range
): { startOffset: number; endOffset: number; selectedText: string } | null {
  if (!range.intersectsNode(container)) return null;

  const containerRange = document.createRange();
  containerRange.selectNodeContents(container);
  const totalLength = containerRange.toString().length;
  if (totalLength === 0) return null;

  let startOffset: number;
  if (container.contains(range.startContainer)) {
    const startRange = document.createRange();
    startRange.selectNodeContents(container);
    startRange.setEnd(range.startContainer, range.startOffset);
    startOffset = startRange.toString().length;
  } else if (
    range.compareBoundaryPoints(Range.START_TO_START, containerRange) <= 0
  ) {
    startOffset = 0;
  } else {
    return null;
  }

  let endOffset: number;
  if (container.contains(range.endContainer)) {
    const endRange = document.createRange();
    endRange.selectNodeContents(container);
    endRange.setEnd(range.endContainer, range.endOffset);
    endOffset = endRange.toString().length;
  } else if (
    range.compareBoundaryPoints(Range.END_TO_END, containerRange) >= 0
  ) {
    endOffset = totalLength;
  } else {
    return null;
  }

  const min = Math.max(0, Math.min(startOffset, endOffset));
  const max = Math.min(totalLength, Math.max(startOffset, endOffset));
  if (max <= min) return null;

  const fullText = containerRange.toString();
  const slice = fullText.slice(min, max);
  if (!slice.trim()) return null;

  return {
    startOffset: min,
    endOffset: max,
    selectedText: slice.trim(),
  };
}

export function clampToolbarCoords(clientX: number, clientY: number) {
  const maxW = Math.max(12, window.innerWidth - 330);
  const x = Math.max(12, Math.min(clientX, maxW));
  const y = Math.max(56, Math.min(clientY, window.innerHeight - 96));
  return { x, y };
}

export function HighlightableText({
  containerId,
  pane = 'passage',
  text,
  highlights,
  onOpenToolbar,
  onOpenNoteById,
  palette,
  className = '',
  as = 'div',
}: HighlightableTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const localHighlights = highlights.filter((h) => h.paragraphId === containerId);
  const segments = splitTextWithHighlights(text, localHighlights);

  const computeSelection = (): {
    startOffset: number;
    endOffset: number;
    selectedText: string;
    rect: DOMRect;
  } | null => {
    const container = containerRef.current;
    const sel = window.getSelection();
    if (!container || !sel || sel.rangeCount === 0 || sel.isCollapsed) {
      return null;
    }
    const range = sel.getRangeAt(0);
    if (!range.toString().trim()) return null;

    const clamped = getClampedOffsetsWithinContainer(container, range);
    if (!clamped) return null;

    const rangeRect = range.getBoundingClientRect();
    const rect =
      rangeRect.width > 0 || rangeRect.height > 0
        ? rangeRect
        : container.getBoundingClientRect();

    return {
      ...clamped,
      rect,
    };
  };

  const triggerSelectionToolbar = () => {
    const selInfo = computeSelection();
    if (!selInfo) return;

    markAnnotationSelectionGesture();

    const overlapping = localHighlights.find(
      (h) => h.endOffset > selInfo.startOffset && h.startOffset < selInfo.endOffset
    );
    const { x, y } = clampToolbarCoords(
      selInfo.rect.left + selInfo.rect.width / 2 - 125,
      selInfo.rect.top - 44
    );

    onOpenToolbar({
      containerId,
      pane,
      startOffset: selInfo.startOffset,
      endOffset: selInfo.endOffset,
      selectedText: selInfo.selectedText,
      x,
      y,
      overlappingHighlightId: overlapping?.id,
      hasSelection: true,
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    // Listen for mouseup on window so drags that release slightly past the edge
    // of an inline option, chip, or table cell still trigger the highlight toolbar.
    const onWindowMouseUp = () => {
      triggerSelectionToolbar();
    };
    window.addEventListener('mouseup', onWindowMouseUp, { once: true });
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    const selInfo = computeSelection();
    const targetMark = (e.target as HTMLElement | null)?.closest(
      'mark[data-highlight-id]'
    ) as HTMLElement | null;
    const clickedHighlightId = targetMark?.dataset.highlightId;

    if (!selInfo && !clickedHighlightId) return;

    e.preventDefault();
    e.stopPropagation();
    markAnnotationSelectionGesture();

    const { x, y } = clampToolbarCoords(e.clientX, e.clientY + 6);

    if (selInfo) {
      const overlapping = localHighlights.find(
        (h) => h.endOffset > selInfo.startOffset && h.startOffset < selInfo.endOffset
      );
      onOpenToolbar({
        containerId,
        pane,
        startOffset: selInfo.startOffset,
        endOffset: selInfo.endOffset,
        selectedText: selInfo.selectedText,
        x,
        y,
        overlappingHighlightId: overlapping?.id ?? clickedHighlightId,
        hasSelection: true,
      });
    } else if (clickedHighlightId) {
      onOpenToolbar({
        containerId,
        pane,
        startOffset: 0,
        endOffset: 0,
        selectedText: '',
        x,
        y,
        overlappingHighlightId: clickedHighlightId,
        hasSelection: false,
      });
    }
  };

  const handleMarkClick = (
    e: React.MouseEvent,
    highlightId: string,
    noteId?: string
  ) => {
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    markAnnotationSelectionGesture();
    if (noteId && onOpenNoteById) {
      onOpenNoteById(noteId);
    }
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const { x, y } = clampToolbarCoords(rect.left, rect.top - 42);
    onOpenToolbar({
      containerId,
      pane,
      startOffset: 0,
      endOffset: 0,
      selectedText: '',
      x,
      y,
      overlappingHighlightId: highlightId,
      hasSelection: false,
    });
  };

  const content = segments.map((seg, idx) => {
    if (!seg.highlightId) {
      return (
        <React.Fragment key={`${containerId}-s-${idx}`}>
          {seg.text}
        </React.Fragment>
      );
    }
    const hlObj = localHighlights.find((h) => h.id === seg.highlightId);
    const noteId = hlObj?.noteId;
    return (
      <mark
        key={`${containerId}-s-${idx}`}
        data-highlight-id={seg.highlightId}
        data-highlight-pane={pane}
        data-highlight-container={containerId}
        onClick={(e) => handleMarkClick(e, seg.highlightId!, noteId)}
        title={
          noteId
            ? 'Click to open note or clear highlight'
            : 'Click or right-click to clear highlight'
        }
        className={`${palette.highlightBg} ${palette.highlightText} px-0.5 cursor-pointer rounded-[1px]`}
      >
        {seg.text}
        {noteId && (
          <StickyNote
            className="inline-block w-3 h-3 ml-0.5 -mt-0.5 align-middle opacity-85"
            aria-hidden="true"
          />
        )}
      </mark>
    );
  });

  const sharedProps = {
    ref: containerRef as React.RefObject<never>,
    onMouseDown: handleMouseDown,
    onContextMenu: handleContextMenu,
    'data-annotatable-id': containerId,
    'data-annotatable-pane': pane,
    className: `select-text ${className}`,
  };

  if (as === 'span') {
    return <span {...sharedProps}>{content}</span>;
  }
  if (as === 'p') {
    return <p {...sharedProps}>{content}</p>;
  }
  return <div {...sharedProps}>{content}</div>;
}
