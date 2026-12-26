import React, { useEffect, useRef } from 'react';
import {
  Eraser,
  GripHorizontal,
  Highlighter,
  Minus,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import type { StudyNote } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';
import type { TextAnnotationTrigger } from './HighlightableText';

interface AnnotationToolbarProps {
  trigger: TextAnnotationTrigger | null;
  paneAnnotationsCount: number;
  onHighlight: () => void;
  onAddNote: () => void;
  onClearOne: () => void;
  onClearAllInPane: () => void;
  palette: ThemePalette;
}

export function AnnotationToolbar({
  trigger,
  paneAnnotationsCount,
  onHighlight,
  onAddNote,
  onClearOne,
  onClearAllInPane,
  palette,
}: AnnotationToolbarProps) {
  if (!trigger) return null;

  const paneLabel = trigger.pane === 'questions' ? 'Questions' : 'Passage';

  return (
    <div
      data-highlight-toolbar="true"
      data-toolbar-pane={trigger.pane}
      role="toolbar"
      aria-label="Highlight and Note Controls"
      onMouseDown={(e) => {
        // Prevent mousedown on toolbar buttons from collapsing the active text selection
        e.preventDefault();
        e.stopPropagation();
      }}
      style={{ left: `${trigger.x}px`, top: `${trigger.y}px` }}
      className={`fixed z-50 flex items-center gap-0.5 p-1 border shadow-md ${palette.popoverBg} ${palette.popoverBorder}`}
    >
      {trigger.hasSelection && (
        <>
          <button
            type="button"
            onClick={onHighlight}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
          >
            <Highlighter className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Highlight</span>
          </button>
          <span className="w-px h-4 bg-current opacity-25" aria-hidden="true" />
          <button
            type="button"
            onClick={onAddNote}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
          >
            <StickyNote className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Note</span>
          </button>
        </>
      )}

      {(trigger.overlappingHighlightId || !trigger.hasSelection) && (
        <>
          {trigger.hasSelection && (
            <span className="w-px h-4 bg-current opacity-25" aria-hidden="true" />
          )}
          <button
            type="button"
            onClick={onClearOne}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </>
      )}

      {paneAnnotationsCount > 0 && (
        <>
          <span className="w-px h-4 bg-current opacity-25" aria-hidden="true" />
          <button
            type="button"
            onClick={onClearAllInPane}
            title={`Clear all highlights and notes in the ${paneLabel} pane`}
            aria-label={`Clear All in ${paneLabel}`}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-3 h-3" aria-hidden="true" />
            <span>Clear All</span>
          </button>
        </>
      )}
    </div>
  );
}

interface DraggableNoteCardProps {
  note: StudyNote;
  onUpdateContent: (noteId: string, content: string) => void;
  onMove: (noteId: string, x: number, y: number) => void;
  onToggleOpen: (noteId: string, isOpen: boolean) => void;
  onDelete: (noteId: string) => void;
  palette: ThemePalette;
}

function DraggableNoteCard({
  note,
  onUpdateContent,
  onMove,
  onToggleOpen,
  onDelete,
  palette,
}: DraggableNoteCardProps) {
  const dragOffsetRef = useRef<{ dx: number; dy: number } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!note.content && textareaRef.current) {
      textareaRef.current.focus();
    }
    // Focus only on initial open of a newly created empty note
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOffsetRef.current = {
      dx: e.clientX - note.x,
      dy: e.clientY - note.y,
    };
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOffsetRef.current) return;
    const nextX = Math.max(
      12,
      Math.min(window.innerWidth - 276, e.clientX - dragOffsetRef.current.dx)
    );
    const nextY = Math.max(
      54,
      Math.min(window.innerHeight - 190, e.clientY - dragOffsetRef.current.dy)
    );
    onMove(note.id, nextX, nextY);
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragOffsetRef.current) {
      dragOffsetRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    }
  };

  const paneBadge = note.pane === 'questions' ? 'Questions' : 'Passage';

  return (
    <div
      data-testid={`study-note-${note.id}`}
      data-study-note="true"
      data-note-pane={note.pane ?? 'passage'}
      style={{ left: `${note.x}px`, top: `${note.y}px` }}
      className={`fixed z-40 w-64 border shadow-lg ${palette.border} ${palette.modalBg}`}
    >
      {/* Draggable Sticky Note Header */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 border-b cursor-move select-none ${palette.border} bg-amber-300 text-gray-950`}
      >
        <div className="flex items-center gap-1.5 text-xs font-bold min-w-0">
          <GripHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Note</span>
          <span className="text-[10px] font-semibold uppercase tracking-wide px-1 py-0.5 bg-black/10 text-gray-950 shrink-0">
            {paneBadge}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleOpen(note.id, false)}
            aria-label="Minimize note"
            title="Minimize note"
            className="p-0.5 hover:bg-black/10 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
            title="Delete note"
            className="p-0.5 hover:bg-black/10 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quoted Passage/Question Excerpt */}
      {note.quote && (
        <div
          className={`px-2.5 py-1.5 text-[11px] italic border-b truncate ${palette.border} ${palette.headerBg} ${palette.textMuted}`}
          title={note.quote}
        >
          “{note.quote}”
        </div>
      )}

      {/* Note Textarea */}
      <div className="p-2">
        <textarea
          ref={textareaRef}
          value={note.content}
          onChange={(e) => onUpdateContent(note.id, e.target.value)}
          aria-label="Study note text"
          placeholder="Type your note here..."
          rows={4}
          autoComplete="off"
          spellCheck={false}
          className={`w-full text-xs p-1.5 border resize-y focus:outline-none focus:ring-1 placeholder:opacity-60 ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
        />
      </div>
    </div>
  );
}

interface StudyNotesOverlayProps {
  notes: StudyNote[];
  activePartNumber: 1 | 2 | 3 | 4;
  onUpdateContent: (noteId: string, content: string) => void;
  onMove: (noteId: string, x: number, y: number) => void;
  onToggleOpen: (noteId: string, isOpen: boolean) => void;
  onDelete: (noteId: string) => void;
  palette: ThemePalette;
}

export function StudyNotesOverlay({
  notes,
  activePartNumber,
  onUpdateContent,
  onMove,
  onToggleOpen,
  onDelete,
  palette,
}: StudyNotesOverlayProps) {
  const openNotes = notes.filter(
    (n) => n.partNumber === activePartNumber && n.isOpen
  );
  if (openNotes.length === 0) return null;

  return (
    <>
      {openNotes.map((note) => (
        <DraggableNoteCard
          key={note.id}
          note={note}
          onUpdateContent={onUpdateContent}
          onMove={onMove}
          onToggleOpen={onToggleOpen}
          onDelete={onDelete}
          palette={palette}
        />
      ))}
    </>
  );
}
