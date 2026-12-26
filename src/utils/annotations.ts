import type {
  AnnotationPane,
  HighlightRange,
  PartNumber4,
  ReadingPassage,
  StudyNote,
} from '../types/ielts';
import {
  clearHighlightsInRange,
  mergeOrAddHighlight,
  removeHighlightById,
} from './readingEngine';

/**
 * Infers which split-pane ('passage' or 'questions') an annotation belongs to,
 * supporting both newly tagged annotations and legacy localStorage records.
 */
export function resolveAnnotationPane(
  containerId: string,
  explicitPane?: AnnotationPane,
  passageParagraphIds?: Set<string>
): AnnotationPane {
  if (explicitPane === 'passage' || explicitPane === 'questions') {
    return explicitPane;
  }
  if (passageParagraphIds?.has(containerId)) {
    return 'passage';
  }
  if (containerId.includes('-ppane-')) {
    return 'passage';
  }
  if (
    containerId.includes('-qpane-') ||
    containerId.includes('-lpane-') ||
    /^p[1234]-(?:q-|mc-|g-|tmpl-|opt-|wb-|se-|matrix-|mh-)/.test(containerId)
  ) {
    return 'questions';
  }
  return 'passage';
}

/**
 * Infers the part number (1, 2, or 3) for a HighlightRange from explicit metadata,
 * matching passage paragraph IDs, or standardized `p{1|2|3}-` container ID prefix.
 */
export function resolveHighlightPartNumber(
  highlight: HighlightRange,
  passage: ReadingPassage,
  passageParagraphIds?: Set<string>
): 1 | 2 | 3 | null {
  if (
    highlight.partNumber === 1 ||
    highlight.partNumber === 2 ||
    highlight.partNumber === 3
  ) {
    return highlight.partNumber;
  }
  const paraSet =
    passageParagraphIds ?? new Set(passage.paragraphs.map((p) => p.id));
  if (paraSet.has(highlight.paragraphId)) {
    return passage.partNumber;
  }
  const prefixMatch = highlight.paragraphId.match(/^p([123])-/);
  if (prefixMatch) {
    return Number(prefixMatch[1]) as 1 | 2 | 3;
  }
  return null;
}

export function isHighlightInPartAndPane(
  highlight: HighlightRange,
  passage: ReadingPassage,
  pane: AnnotationPane,
  passageParagraphIds?: Set<string>
): boolean {
  const paraSet =
    passageParagraphIds ?? new Set(passage.paragraphs.map((p) => p.id));
  const part = resolveHighlightPartNumber(highlight, passage, paraSet);
  if (part !== passage.partNumber) return false;
  const resolvedPane = resolveAnnotationPane(
    highlight.paragraphId,
    highlight.pane,
    paraSet
  );
  return resolvedPane === pane;
}

export function isNoteInPartAndPane(
  note: StudyNote,
  passage: ReadingPassage,
  pane: AnnotationPane,
  passageParagraphIds?: Set<string>
): boolean {
  if (note.partNumber !== passage.partNumber) return false;
  const paraSet =
    passageParagraphIds ?? new Set(passage.paragraphs.map((p) => p.id));
  const resolvedPane = resolveAnnotationPane(
    note.containerId,
    note.pane,
    paraSet
  );
  return resolvedPane === pane;
}

export function countAnnotationsInPane(
  highlights: HighlightRange[],
  notes: StudyNote[],
  passage: ReadingPassage,
  pane: AnnotationPane
): { highlightsCount: number; notesCount: number; total: number } {
  const paraSet = new Set(passage.paragraphs.map((p) => p.id));
  const highlightsCount = highlights.filter((h) =>
    isHighlightInPartAndPane(h, passage, pane, paraSet)
  ).length;
  const notesCount = notes.filter((n) =>
    isNoteInPartAndPane(n, passage, pane, paraSet)
  ).length;
  return {
    highlightsCount,
    notesCount,
    total: highlightsCount + notesCount,
  };
}

/**
 * Adds or merges a highlight with pane and partNumber metadata preserved.
 */
export function addHighlightWithMeta(
  highlights: HighlightRange[],
  candidate: {
    containerId: string;
    startOffset: number;
    endOffset: number;
    pane: AnnotationPane;
    partNumber: PartNumber4;
    noteId?: string;
  }
): HighlightRange[] {
  return mergeOrAddHighlight(highlights, {
    paragraphId: candidate.containerId,
    startOffset: candidate.startOffset,
    endOffset: candidate.endOffset,
    pane: candidate.pane,
    partNumber: candidate.partNumber,
    noteId: candidate.noteId,
  });
}

/**
 * Clears either a selected range or a single highlight by ID, and removes any
 * linked sticky note whose highlight was completely removed.
 */
export function clearSingleHighlightAndOrphanNotes(
  highlights: HighlightRange[],
  notes: StudyNote[],
  options: {
    containerId: string;
    hasSelection: boolean;
    startOffset: number;
    endOffset: number;
    overlappingHighlightId?: string;
  }
): { highlights: HighlightRange[]; notes: StudyNote[] } {
  const previousLinkedNoteIds = new Set(
    highlights
      .filter((h) => h.paragraphId === options.containerId && h.noteId)
      .map((h) => h.noteId!)
  );

  let nextHighlights = highlights;
  if (options.hasSelection) {
    nextHighlights = clearHighlightsInRange(
      highlights,
      options.containerId,
      options.startOffset,
      options.endOffset
    );
  } else if (options.overlappingHighlightId) {
    nextHighlights = removeHighlightById(
      highlights,
      options.overlappingHighlightId
    );
  }

  const remainingLinkedNoteIds = new Set(
    nextHighlights
      .filter((h) => h.paragraphId === options.containerId && h.noteId)
      .map((h) => h.noteId!)
  );

  const removedNoteIds = new Set<string>();
  previousLinkedNoteIds.forEach((id) => {
    if (!remainingLinkedNoteIds.has(id)) {
      removedNoteIds.add(id);
    }
  });

  const nextNotes =
    removedNoteIds.size > 0
      ? notes.filter((n) => !removedNoteIds.has(n.id))
      : notes;

  return {
    highlights: nextHighlights,
    notes: nextNotes,
  };
}

/**
 * Clears all highlights and sticky notes belonging strictly to the given pane
 * ('passage' or 'questions') of the active part, leaving the opposite pane and
 * all other parts completely untouched.
 */
export function clearAnnotationsForPane(
  highlights: HighlightRange[],
  notes: StudyNote[],
  passage: ReadingPassage,
  pane: AnnotationPane
): { highlights: HighlightRange[]; notes: StudyNote[] } {
  const paraSet = new Set(passage.paragraphs.map((p) => p.id));
  return {
    highlights: highlights.filter(
      (h) => !isHighlightInPartAndPane(h, passage, pane, paraSet)
    ),
    notes: notes.filter((n) => !isNoteInPartAndPane(n, passage, pane, paraSet)),
  };
}
