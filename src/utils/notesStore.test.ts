import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STARTER_STUDY_NOTES,
  createPersonalNote,
  filterPersonalNotes,
  mergeBuiltInStudyNotes,
} from './notesStore';

test('STARTER_STUDY_NOTES preserves 3 legacy notes plus 6 official PDF study notes', () => {
  assert.equal(STARTER_STUDY_NOTES.length, 9);

  const ids = new Set(STARTER_STUDY_NOTES.map((n) => n.id));
  assert.equal(ids.size, 9);

  // Legacy 3 starter text notes remain intact
  assert.ok(ids.has('starter-wt2-structure'));
  assert.ok(ids.has('starter-listening-traps'));
  assert.ok(ids.has('starter-speaking-idioms'));

  // All 6 PDF notes exist with pdfUrl pointing to public/notes/
  const pdfNotes = STARTER_STUDY_NOTES.filter((n) => n.isPdf);
  assert.equal(pdfNotes.length, 6);
  assert.ok(pdfNotes.every((n) => n.pdfUrl?.startsWith('/notes/')));
});

test('mergeBuiltInStudyNotes merges new PDF notes for returning users without duplicating on refresh', () => {
  const existingUserNotes = [
    STARTER_STUDY_NOTES[6], // starter-wt2-structure
    STARTER_STUDY_NOTES[7], // starter-listening-traps
    {
      id: 'custom-user-note',
      title: 'My Custom IELTS Reminder',
      content: 'Check plural nouns in Listening Section 4.',
      tag: 'Listening' as const,
      createdAt: '2026-02-01T10:00:00.000Z',
      updatedAt: '2026-02-01T10:00:00.000Z',
    },
  ];

  const firstMerge = mergeBuiltInStudyNotes(existingUserNotes, [], true);
  assert.equal(firstMerge.addedCount, 6); // 6 PDFs added
  assert.equal(firstMerge.notes.length, 9);

  // Re-running on refresh adds 0 notes
  const secondMerge = mergeBuiltInStudyNotes(firstMerge.notes, firstMerge.seededIds, false);
  assert.equal(secondMerge.addedCount, 0);
  assert.equal(secondMerge.notes.length, 9);
});

test('createPersonalNote creates editable study note with requested tag', () => {
  const created = createPersonalNote('Vocabulary', '2026-12-26T10:00:00.000Z');
  assert.ok(created.id.startsWith('note-'));
  assert.equal(created.tag, 'Vocabulary');
  assert.equal(created.createdAt, '2026-12-26T10:00:00.000Z');
  assert.equal(created.isPdf, false);
});

test('filterPersonalNotes filters accurately by search query and tag', () => {
  const all = [
    ...STARTER_STUDY_NOTES,
    {
      id: 'custom-1',
      title: 'Reading TFNG Rule',
      content: 'FALSE means explicit contradiction; NOT GIVEN means absent.',
      tag: 'Reading' as const,
      createdAt: '2026-12-26T11:00:00.000Z',
      updatedAt: '2026-12-26T11:00:00.000Z',
      isPdf: false,
    },
  ];

  const readingOnly = filterPersonalNotes(all, '', 'Reading');
  assert.equal(readingOnly.length, 1);
  assert.equal(readingOnly[0].id, 'custom-1');

  const pdfOnly = filterPersonalNotes(all, 'PDF', 'All');
  assert.ok(pdfOnly.length >= 6);
});
