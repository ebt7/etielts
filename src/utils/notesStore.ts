import { sanitizePdfUrl } from './urlSafety';

export type StudyNoteTag =
  | 'General'
  | 'Reading'
  | 'Listening'
  | 'Writing'
  | 'Speaking'
  | 'Vocabulary';

export const STUDY_NOTE_TAGS: StudyNoteTag[] = [
  'General',
  'Reading',
  'Listening',
  'Writing',
  'Speaking',
  'Vocabulary',
];

export interface PersonalStudyNote {
  id: string;
  title: string;
  content: string;
  tag: StudyNoteTag;
  createdAt: string;
  updatedAt: string;
  isPdf?: boolean;
  pdfUrl?: string;
  fileName?: string;
}

export const PERSONAL_NOTES_STORAGE_KEY = 'et_ielts_study_notes_v2';
export const PERSONAL_NOTES_SEEDED_IDS_KEY = 'et_ielts_study_notes_seeded_ids_v2';
export const SIDEBAR_EXPANDED_STORAGE_KEY = 'et_ielts_sidebar_expanded_v1';

const LEGACY_STARTER_IDS = new Set([
  'starter-wt2-structure',
  'starter-listening-traps',
  'starter-speaking-idioms',
]);

export const STARTER_STUDY_NOTES: PersonalStudyNote[] = [
  // 1. Official Built-in PDF Notes (Exact Original PDF Layouts)
  {
    id: 'pdf-note-whiteboard-task1-speaking',
    title: 'IELTS Writing Task 1 & Speaking Whiteboard Notes',
    tag: 'Writing',
    createdAt: '2026-12-26T08:00:00.000Z',
    updatedAt: '2026-12-26T08:00:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTSsir_Task1_and_Speaking_Whiteboard_Handwritten_Notes.pdf',
    fileName: 'IELTSsir_Task1_and_Speaking_Whiteboard_Handwritten_Notes.pdf',
    content: 'Whiteboard layout notes covering Task 1 (Line, Bar, Pie, Mixed Charts, Maps, Process) and Speaking Parts 1–3 planning frameworks.',
  },
  {
    id: 'pdf-note-whiteboard-task2',
    title: 'IELTS Writing Task 2 Whiteboard-Style Master Note',
    tag: 'Writing',
    createdAt: '2026-12-26T08:01:00.000Z',
    updatedAt: '2026-12-26T08:01:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTSsir_Writing_Task_2_Whiteboard_Style_Notes.pdf',
    fileName: 'IELTSsir_Writing_Task_2_Whiteboard_Style_Notes.pdf',
    content: 'Whiteboard master guide covering all 5 essay types (Positive/Negative, Cause/Effect, Discussion, Double-Question) and the C-P-E-R formula.',
  },
  {
    id: 'pdf-note-speaking-v3-real-exam',
    title: 'IELTS Speaking V3 Complete Real-Exam Notebook (Tests 1–10)',
    tag: 'Speaking',
    createdAt: '2026-12-26T08:02:00.000Z',
    updatedAt: '2026-12-26T08:02:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTS_Speaking_V3_Complete_Real_Exam_Updated_Band9.pdf',
    fileName: 'IELTS_Speaking_V3_Complete_Real_Exam_Updated_Band9.pdf',
    content: 'Complete Band 9 real-exam question & answer notebook with Tests 1–10, Part 1–3 strategies, and 6 required speaking phrases.',
  },
  {
    id: 'pdf-note-speaking-v3-handwritten',
    title: 'IELTS Speaking V3 Handwritten 280-Word Cue Cards & Revision',
    tag: 'Speaking',
    createdAt: '2026-12-26T08:03:00.000Z',
    updatedAt: '2026-12-26T08:03:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTS_Speaking_V3_Updated_Band9_Handwritten_280_Words.pdf',
    fileName: 'IELTS_Speaking_V3_Updated_Band9_Handwritten_280_Words.pdf',
    content: 'Band 9 handwritten-style speaking revision notebook with 280-word minimum model answers and examiner guidance.',
  },
  {
    id: 'pdf-note-grammar-vocabulary',
    title: 'IELTS Grammar & Vocabulary: Beginner to Pro Complete Guide',
    tag: 'General',
    createdAt: '2026-12-26T08:04:00.000Z',
    updatedAt: '2026-12-26T08:04:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTS_Grammar_Vocabulary_Notes.pdf',
    fileName: 'IELTS_Grammar_Vocabulary_Notes.pdf',
    content: 'Comprehensive 16-page guide covering singular/plural nouns, subject-verb agreement, 4 sentence types, tenses, articles, and topic vocabulary.',
  },
  {
    id: 'pdf-note-writing-master',
    title: 'IELTS Writing Master Note (Task 1 & Task 2 Examiner Guide)',
    tag: 'Writing',
    createdAt: '2026-12-26T08:05:00.000Z',
    updatedAt: '2026-12-26T08:05:00.000Z',
    isPdf: true,
    pdfUrl: '/notes/IELTS_Writing_Master_Note.pdf',
    fileName: 'IELTS_Writing_Master_Note.pdf',
    content: 'Examiner-style study guide with Task 1 4-paragraph I-O-B-B structure, Task 2 PEEL method, time plans, and vocabulary upgrades.',
  },
  // 2. Original Starter Text Notes
  {
    id: 'starter-wt2-structure',
    title: 'IELTS Writing Task 2 Structure Tips',
    tag: 'Writing',
    createdAt: '2026-01-01T09:00:00.000Z',
    updatedAt: '2026-01-01T09:00:00.000Z',
    content: [
      '1. Introduction (40–50 words): Paraphrase the prompt + state a clear thesis position directly.',
      '',
      '2. Body Paragraph 1 (95–110 words):',
      '   • Topic sentence expressing the main claim',
      '   • Explanation (why/how mechanism)',
      '   • Concrete real-world or policy example',
      '',
      '3. Body Paragraph 2 (95–110 words):',
      '   • Second distinct argument or balanced counter-perspective',
      '   • Avoid overusing "Nowadays" or "a lot of" — favour "In the contemporary era" and "a substantial proportion of"',
      '',
      '4. Conclusion (35–45 words): Restate stance cleanly with zero new ideas.',
    ].join('\n'),
  },
  {
    id: 'starter-listening-traps',
    title: 'Common Listening Trap Reminders',
    tag: 'Listening',
    createdAt: '2026-01-01T09:05:00.000Z',
    updatedAt: '2026-01-01T09:05:00.000Z',
    content: [
      '• Self-Corrections: Speakers frequently mention a date, price, or postcode, then correct themselves ("Oh wait, that was £45 last month—this term it’s £52"). Always wait until the sentence concludes.',
      '• Singular vs Plural: Check surrounding grammar ("many ___", "a ___") to catch missing trailing -s.',
      '• Map Labelling Orientation: Locate the "You are here / Entrance" anchor first, then track "just past", "opposite", and "adjacent to".',
      '• Strict Word Limits: Respect ONE WORD ONLY or NO MORE THAN TWO WORDS AND/OR A NUMBER.',
    ].join('\n'),
  },
  {
    id: 'starter-speaking-idioms',
    title: 'Band 8+ Speaking Collocations & Starters',
    tag: 'Speaking',
    createdAt: '2026-01-01T09:10:00.000Z',
    updatedAt: '2026-01-01T09:10:00.000Z',
    content: [
      'Part 1 Natural Openers:',
      '• "I’m an avid [hobbyist/reader], mainly because..."',
      '• "To be completely honest, I’m really drawn to..."',
      '',
      'Part 3 Balanced Speculation:',
      '• "Looking ahead, I’d hazard a guess that..."',
      '• "On top of that, what really stands out is..."',
      '• "It really boils down to whether policymakers invest in..."',
    ].join('\n'),
  },
];

function normalizeNoteItem(item: PersonalStudyNote): PersonalStudyNote {
  const safePdfUrl = sanitizePdfUrl(item.pdfUrl);
  return {
    ...item,
    tag: STUDY_NOTE_TAGS.includes(item.tag) ? item.tag : 'General',
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString(),
    isPdf: Boolean(item.isPdf),
    pdfUrl: safePdfUrl || undefined,
    fileName: item.fileName,
  };
}

export function mergeBuiltInStudyNotes(
  existingNotes: PersonalStudyNote[],
  alreadySeededIds: string[] = [],
  treatLegacyStartersAsSeeded: boolean = false
): { notes: PersonalStudyNote[]; seededIds: string[]; addedCount: number } {
  const existingIds = new Set(existingNotes.map((n) => n.id));
  const seededSet = new Set(alreadySeededIds);
  const missingBuiltIns: PersonalStudyNote[] = [];

  for (const starter of STARTER_STUDY_NOTES) {
    const isLegacyAndAlreadyHadStorage =
      treatLegacyStartersAsSeeded && LEGACY_STARTER_IDS.has(starter.id);
    if (
      !existingIds.has(starter.id) &&
      !seededSet.has(starter.id) &&
      !isLegacyAndAlreadyHadStorage
    ) {
      missingBuiltIns.push({ ...starter });
    }
    seededSet.add(starter.id);
  }

  return {
    notes: [...existingNotes, ...missingBuiltIns],
    seededIds: Array.from(seededSet),
    addedCount: missingBuiltIns.length,
  };
}

function readSeededIds(): string[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PERSONAL_NOTES_SEEDED_IDS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === 'string')
      : null;
  } catch {
    return null;
  }
}

function saveSeededIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PERSONAL_NOTES_SEEDED_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadPersonalNotes(): PersonalStudyNote[] {
  if (typeof window === 'undefined') {
    return STARTER_STUDY_NOTES.map((n) => ({ ...n }));
  }
  try {
    const raw = window.localStorage.getItem(PERSONAL_NOTES_STORAGE_KEY);
    if (!raw) {
      const seeded = STARTER_STUDY_NOTES.map((n) => ({ ...n }));
      savePersonalNotes(seeded);
      saveSeededIds(STARTER_STUDY_NOTES.map((n) => n.id));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = STARTER_STUDY_NOTES.map((n) => ({ ...n }));
      savePersonalNotes(seeded);
      saveSeededIds(STARTER_STUDY_NOTES.map((n) => n.id));
      return seeded;
    }
    const validExisting = parsed
      .filter(
        (item): item is PersonalStudyNote =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          typeof item.content === 'string'
      )
      .map(normalizeNoteItem);

    const storedSeededIds = readSeededIds();
    const { notes: merged, seededIds, addedCount } = mergeBuiltInStudyNotes(
      validExisting,
      storedSeededIds ?? [],
      storedSeededIds === null
    );

    if (addedCount > 0) {
      savePersonalNotes(merged);
    }
    if (storedSeededIds === null || seededIds.length !== storedSeededIds.length) {
      saveSeededIds(seededIds);
    }

    return merged;
  } catch {
    return STARTER_STUDY_NOTES.map((n) => ({ ...n }));
  }
}

export function savePersonalNotes(notes: PersonalStudyNote[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PERSONAL_NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Ignore storage quota errors
  }
}

export function createPersonalNote(
  tag: StudyNoteTag = 'General',
  nowIso: string = new Date().toISOString()
): PersonalStudyNote {
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'Untitled Study Note',
    content: '',
    tag,
    createdAt: nowIso,
    updatedAt: nowIso,
    isPdf: false,
  };
}

export function filterPersonalNotes(
  notes: PersonalStudyNote[],
  query: string,
  tagFilter: StudyNoteTag | 'All'
): PersonalStudyNote[] {
  const q = query.trim().toLowerCase();
  return [...notes]
    .filter((note) => {
      if (tagFilter !== 'All' && note.tag !== tagFilter) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q) ||
        note.tag.toLowerCase().includes(q) ||
        (note.isPdf && 'pdf'.includes(q))
      );
    })
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
}

export function loadSidebarExpandedPref(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SIDEBAR_EXPANDED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveSidebarExpandedPref(expanded: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      SIDEBAR_EXPANDED_STORAGE_KEY,
      expanded ? 'true' : 'false'
    );
  } catch {
    // Ignore storage errors
  }
}
