import test from 'node:test';
import assert from 'node:assert/strict';
import type { HighlightRange, ReadingPassage, StudyNote } from '../types/ielts';
import {
  addHighlightWithMeta,
  clearAnnotationsForPane,
  clearSingleHighlightAndOrphanNotes,
  countAnnotationsInPane,
  resolveAnnotationPane,
} from './annotations';

const SAMPLE_PASSAGE_1: ReadingPassage = {
  id: 'passage-1',
  partNumber: 1,
  title: 'Sample Reading Passage 1',
  rubric: 'Read the passage.',
  paragraphs: [
    { id: 't1-p1-a', label: 'A', text: 'First paragraph text here.' },
    { id: 't1-p1-b', label: 'B', text: 'Second paragraph text here.' },
  ],
  questionGroups: [],
};

const SAMPLE_PASSAGE_2: ReadingPassage = {
  id: 'passage-2',
  partNumber: 2,
  title: 'Sample Reading Passage 2',
  rubric: 'Read passage 2.',
  paragraphs: [{ id: 't1-p2-a', label: 'A', text: 'Part 2 paragraph.' }],
  questionGroups: [],
};

test('resolveAnnotationPane distinguishes passage vs questions containers including legacy IDs', () => {
  const paraIds = new Set(['t1-p1-a', 't1-p1-b']);
  assert.equal(resolveAnnotationPane('t1-p1-a', undefined, paraIds), 'passage');
  assert.equal(resolveAnnotationPane('p1-ppane-title', undefined, paraIds), 'passage');
  assert.equal(resolveAnnotationPane('p1-qpane-q-1', undefined, paraIds), 'questions');
  assert.equal(resolveAnnotationPane('p1-q-4', undefined, paraIds), 'questions');
  assert.equal(resolveAnnotationPane('p2-g-inst-g2', undefined, paraIds), 'questions');
  assert.equal(resolveAnnotationPane('p1-mc-21-opt-A', undefined, paraIds), 'questions');
  assert.equal(resolveAnnotationPane('custom-id', 'questions', paraIds), 'questions');
});

test('clearAnnotationsForPane clears ONLY the targeted pane in the active part', () => {
  let highlights: HighlightRange[] = [];
  highlights = addHighlightWithMeta(highlights, {
    containerId: 't1-p1-a',
    startOffset: 0,
    endOffset: 5,
    pane: 'passage',
    partNumber: 1,
  });
  highlights = addHighlightWithMeta(highlights, {
    containerId: 'p1-qpane-q-1-opt-A',
    startOffset: 2,
    endOffset: 10,
    pane: 'questions',
    partNumber: 1,
    noteId: 'note-q1',
  });
  highlights = addHighlightWithMeta(highlights, {
    containerId: 'p1-qpane-tmpl-g2-b0-l0-s0',
    startOffset: 0,
    endOffset: 8,
    pane: 'questions',
    partNumber: 1,
  });
  highlights = addHighlightWithMeta(highlights, {
    containerId: 'p2-qpane-q-14',
    startOffset: 0,
    endOffset: 6,
    pane: 'questions',
    partNumber: 2,
  });

  const notes: StudyNote[] = [
    {
      id: 'note-p1',
      containerId: 't1-p1-a',
      partNumber: 1,
      pane: 'passage',
      quote: 'First',
      content: 'Passage note',
      x: 100,
      y: 100,
      isOpen: true,
      createdAt: '2026-01-01T00:00:00Z',
    },
    {
      id: 'note-q1',
      containerId: 'p1-qpane-q-1-opt-A',
      partNumber: 1,
      pane: 'questions',
      quote: 'option text',
      content: 'Question note',
      x: 400,
      y: 200,
      isOpen: true,
      createdAt: '2026-01-01T00:00:00Z',
    },
    {
      id: 'note-q2',
      containerId: 'p2-qpane-q-14',
      partNumber: 2,
      pane: 'questions',
      quote: 'part 2',
      content: 'Part 2 note',
      x: 420,
      y: 220,
      isOpen: true,
      createdAt: '2026-01-01T00:00:00Z',
    },
  ];

  // Counts before clearing
  assert.deepEqual(
    countAnnotationsInPane(highlights, notes, SAMPLE_PASSAGE_1, 'passage'),
    { highlightsCount: 1, notesCount: 1, total: 2 }
  );
  assert.deepEqual(
    countAnnotationsInPane(highlights, notes, SAMPLE_PASSAGE_1, 'questions'),
    { highlightsCount: 2, notesCount: 1, total: 3 }
  );

  // Clear ONLY questions pane in Part 1
  const clearedQuestions = clearAnnotationsForPane(
    highlights,
    notes,
    SAMPLE_PASSAGE_1,
    'questions'
  );

  // Part 1 passage highlight & note MUST remain intact, and Part 2 questions MUST remain intact
  assert.equal(clearedQuestions.highlights.length, 2);
  assert.ok(clearedQuestions.highlights.some((h) => h.paragraphId === 't1-p1-a'));
  assert.ok(clearedQuestions.highlights.some((h) => h.paragraphId === 'p2-qpane-q-14'));
  assert.equal(clearedQuestions.notes.length, 2);
  assert.ok(clearedQuestions.notes.some((n) => n.id === 'note-p1'));
  assert.ok(clearedQuestions.notes.some((n) => n.id === 'note-q2'));
  assert.equal(
    countAnnotationsInPane(
      clearedQuestions.highlights,
      clearedQuestions.notes,
      SAMPLE_PASSAGE_1,
      'questions'
    ).total,
    0
  );
  assert.equal(
    countAnnotationsInPane(
      clearedQuestions.highlights,
      clearedQuestions.notes,
      SAMPLE_PASSAGE_2,
      'questions'
    ).total,
    2
  );
});

test('clearSingleHighlightAndOrphanNotes removes orphaned note when highlight is fully cleared, preserves note when trimmed', () => {
  const highlights: HighlightRange[] = [
    {
      id: 'hl-1',
      paragraphId: 'p1-qpane-q-1',
      startOffset: 0,
      endOffset: 20,
      noteId: 'note-1',
      pane: 'questions',
      partNumber: 1,
    },
  ];
  const notes: StudyNote[] = [
    {
      id: 'note-1',
      containerId: 'p1-qpane-q-1',
      partNumber: 1,
      pane: 'questions',
      quote: 'statement text',
      content: 'key clue',
      x: 100,
      y: 120,
      isOpen: true,
      createdAt: '2026-01-01T00:00:00Z',
    },
  ];

  // Partial range clear keeps note linked to remaining slice
  const partial = clearSingleHighlightAndOrphanNotes(highlights, notes, {
    containerId: 'p1-qpane-q-1',
    hasSelection: true,
    startOffset: 10,
    endOffset: 20,
  });
  assert.equal(partial.highlights.length, 1);
  assert.equal(partial.highlights[0].noteId, 'note-1');
  assert.equal(partial.notes.length, 1);

  // Full clear by highlightId removes highlight and cleans up orphan note
  const full = clearSingleHighlightAndOrphanNotes(highlights, notes, {
    containerId: 'p1-qpane-q-1',
    hasSelection: false,
    startOffset: 0,
    endOffset: 0,
    overlappingHighlightId: 'hl-1',
  });
  assert.equal(full.highlights.length, 0);
  assert.equal(full.notes.length, 0);
});
