import type {
  AnyIELTSTest,
  ListeningAttempt,
  ListeningTest,
  QuestionGroup,
  QuestionType,
  ReadingAttempt,
  ReadingTest,
} from '../types/ielts';

export const WEAKNESS_DIAGNOSTIC_STORAGE_KEY =
  'et_ielts_weakness_diagnostic_v1';

export type DiagnosticCategoryId =
  | 'true_false_not_given'
  | 'yes_no_not_given'
  | 'matching_headings'
  | 'matching_info_features'
  | 'multiple_choice'
  | 'note_form_completion'
  | 'sentence_summary_completion'
  | 'map_labeling'
  | 'short_answer';

export type DiagnosticTier = 'needs_focus' | 'developing' | 'strong';

export interface DiagnosticCategoryStats {
  categoryId: DiagnosticCategoryId;
  label: string;
  correct: number;
  total: number;
  readingCorrect: number;
  readingTotal: number;
  listeningCorrect: number;
  listeningTotal: number;
  lastUpdatedAt: string;
}

export interface WeaknessDiagnosticStore {
  version: 1;
  totalTestsAnalyzed: number;
  recordedAttemptIds: string[];
  categories: Partial<Record<DiagnosticCategoryId, DiagnosticCategoryStats>>;
  lastUpdatedAt: string | null;
  resetAt?: string | null;
}

export interface DiagnosticHeatmapRow {
  categoryId: DiagnosticCategoryId;
  label: string;
  correct: number;
  total: number;
  accuracyPercent: number;
  tier: DiagnosticTier;
  tierLabel: 'Needs Focus' | 'Developing' | 'Strong';
  barColorHex: '#e11d48' | '#d97706' | '#0d9488';
  readingCorrect: number;
  readingTotal: number;
  listeningCorrect: number;
  listeningTotal: number;
}

export interface DiagnosticRecordedItem {
  categoryId: DiagnosticCategoryId;
  isCorrect: boolean;
}

export interface WeaknessPracticeRecommendation {
  categoryId: DiagnosticCategoryId;
  categoryLabel: string;
  accuracyPercent: number;
  correct: number;
  total: number;
  recommendedTestId: string;
  recommendedTestTitle: string;
  recommendedModule: 'reading' | 'listening';
  matchingQuestionCount: number;
}

export const DIAGNOSTIC_CATEGORY_LABELS: Record<DiagnosticCategoryId, string> =
  {
    true_false_not_given: 'True/False/Not Given',
    yes_no_not_given: 'Yes/No/Not Given',
    matching_headings: 'Matching Headings',
    matching_info_features: 'Matching Info & Features',
    multiple_choice: 'Multiple Choice',
    note_form_completion: 'Note/Form Completion',
    sentence_summary_completion: 'Sentence/Summary Completion',
    map_labeling: 'Map Labelling',
    short_answer: 'Short Answer',
  };

export function createEmptyWeaknessDiagnosticStore(
  resetAt: string | null = null
): WeaknessDiagnosticStore {
  return {
    version: 1,
    totalTestsAnalyzed: 0,
    recordedAttemptIds: [],
    categories: {},
    lastUpdatedAt: null,
    resetAt,
  };
}

export function mapQuestionTypeToDiagnosticCategory(
  type: QuestionType
): DiagnosticCategoryId {
  switch (type) {
    case 'true_false_not_given':
      return 'true_false_not_given';
    case 'yes_no_not_given':
      return 'yes_no_not_given';
    case 'matching_headings':
      return 'matching_headings';
    case 'matching_information':
    case 'matching_features':
    case 'matching_sentence_endings':
      return 'matching_info_features';
    case 'multiple_choice_single':
    case 'multiple_choice_multi':
      return 'multiple_choice';
    case 'note_completion':
    case 'flow_chart_completion':
      return 'note_form_completion';
    case 'sentence_completion':
    case 'summary_completion':
      return 'sentence_summary_completion';
    case 'map_labeling':
      return 'map_labeling';
    case 'short_answer':
    default:
      return 'short_answer';
  }
}

export function inferDiagnosticCategoryFromContext(input: {
  questionType?: QuestionType | string;
  instructions?: string;
  title?: string;
  prompt?: string;
  acceptedAnswers?: string[];
}): DiagnosticCategoryId {
  const rawType = typeof input.questionType === 'string' ? input.questionType : '';
  if (rawType) {
    const knownTypes: QuestionType[] = [
      'true_false_not_given',
      'yes_no_not_given',
      'multiple_choice_single',
      'multiple_choice_multi',
      'matching_headings',
      'matching_information',
      'matching_features',
      'matching_sentence_endings',
      'sentence_completion',
      'summary_completion',
      'note_completion',
      'flow_chart_completion',
      'map_labeling',
      'short_answer',
    ];
    if (knownTypes.includes(rawType as QuestionType)) {
      return mapQuestionTypeToDiagnosticCategory(rawType as QuestionType);
    }
  }

  const haystack = [
    input.instructions ?? '',
    input.title ?? '',
    input.prompt ?? '',
    ...(input.acceptedAnswers ?? []),
  ]
    .join(' ')
    .toLowerCase();

  // Order matters: check explicit TRUE/FALSE/NOT GIVEN and YES/NO/NOT GIVEN first
  if (
    /\btrue\b/.test(haystack) &&
    /\bfalse\b/.test(haystack) &&
    haystack.includes('not given')
  ) {
    return 'true_false_not_given';
  }

  if (
    /\byes\b/.test(haystack) &&
    /\bno\b/.test(haystack) &&
    haystack.includes('not given')
  ) {
    return 'yes_no_not_given';
  }

  if (
    haystack.includes('list of headings') ||
    haystack.includes('choose the correct heading') ||
    haystack.includes('matching headings') ||
    /\bheadings?\b/.test(haystack)
  ) {
    return 'matching_headings';
  }

  if (
    haystack.includes('label the map') ||
    haystack.includes('label the plan') ||
    haystack.includes('map below') ||
    haystack.includes('plan below') ||
    haystack.includes('diagram below') ||
    haystack.includes('map labeling') ||
    haystack.includes('map labelling')
  ) {
    return 'map_labeling';
  }

  if (
    haystack.includes('which paragraph contains') ||
    haystack.includes('which section contains') ||
    haystack.includes('match each statement') ||
    haystack.includes('match each') ||
    haystack.includes('sentence ending') ||
    haystack.includes('matching features') ||
    haystack.includes('matching information')
  ) {
    return 'matching_info_features';
  }

  if (
    haystack.includes('choose the correct letter') ||
    haystack.includes('choose two letters') ||
    haystack.includes('choose three letters') ||
    haystack.includes('multiple choice')
  ) {
    return 'multiple_choice';
  }

  if (
    haystack.includes('complete the notes') ||
    haystack.includes('complete the form') ||
    haystack.includes('complete the table') ||
    haystack.includes('flow-chart') ||
    haystack.includes('flow chart') ||
    haystack.includes('booking form') ||
    haystack.includes('note completion')
  ) {
    return 'note_form_completion';
  }

  if (
    haystack.includes('complete the summary') ||
    haystack.includes('summary below') ||
    haystack.includes('complete the sentences') ||
    haystack.includes('complete each sentence') ||
    haystack.includes('sentence completion')
  ) {
    return 'sentence_summary_completion';
  }

  if (
    haystack.includes('short answer') ||
    haystack.includes('answer the questions') ||
    haystack.includes('no more than')
  ) {
    return 'short_answer';
  }

  return 'short_answer';
}

export function classifyQuestionGroupCategory(
  group: QuestionGroup
): DiagnosticCategoryId {
  return inferDiagnosticCategoryFromContext({
    questionType: group.type,
    instructions: group.instructions,
    title: group.title,
    prompt: group.questions[0]?.prompt,
    acceptedAnswers: group.questions[0]?.acceptedAnswers,
  });
}

export function getDiagnosticTier(accuracyPercent: number): {
  tier: DiagnosticTier;
  tierLabel: 'Needs Focus' | 'Developing' | 'Strong';
  barColorHex: '#e11d48' | '#d97706' | '#0d9488';
} {
  if (accuracyPercent < 50) {
    return {
      tier: 'needs_focus',
      tierLabel: 'Needs Focus',
      barColorHex: '#e11d48',
    };
  }
  if (accuracyPercent < 75) {
    return {
      tier: 'developing',
      tierLabel: 'Developing',
      barColorHex: '#d97706',
    };
  }
  return {
    tier: 'strong',
    tierLabel: 'Strong',
    barColorHex: '#0d9488',
  };
}

export function loadWeaknessDiagnostic(): WeaknessDiagnosticStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyWeaknessDiagnosticStore();
    }
    const raw = window.localStorage.getItem(WEAKNESS_DIAGNOSTIC_STORAGE_KEY);
    if (!raw) return createEmptyWeaknessDiagnosticStore();
    const parsed = JSON.parse(raw) as Partial<WeaknessDiagnosticStore>;
    if (!parsed || typeof parsed !== 'object') {
      return createEmptyWeaknessDiagnosticStore();
    }
    return {
      version: 1,
      totalTestsAnalyzed:
        typeof parsed.totalTestsAnalyzed === 'number' &&
        parsed.totalTestsAnalyzed >= 0
          ? parsed.totalTestsAnalyzed
          : 0,
      recordedAttemptIds: Array.isArray(parsed.recordedAttemptIds)
        ? parsed.recordedAttemptIds.filter((x) => typeof x === 'string')
        : [],
      categories:
        parsed.categories && typeof parsed.categories === 'object'
          ? parsed.categories
          : {},
      lastUpdatedAt:
        typeof parsed.lastUpdatedAt === 'string' ? parsed.lastUpdatedAt : null,
      resetAt: typeof parsed.resetAt === 'string' ? parsed.resetAt : null,
    };
  } catch {
    return createEmptyWeaknessDiagnosticStore();
  }
}

export function saveWeaknessDiagnostic(store: WeaknessDiagnosticStore): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      WEAKNESS_DIAGNOSTIC_STORAGE_KEY,
      JSON.stringify(store)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetWeaknessDiagnostic(): WeaknessDiagnosticStore {
  const fresh = createEmptyWeaknessDiagnosticStore(new Date().toISOString());
  saveWeaknessDiagnostic(fresh);
  return fresh;
}

export function recordDiagnosticAttemptItems(input: {
  attemptId: string;
  module: 'reading' | 'listening';
  submittedAt?: string;
  items: DiagnosticRecordedItem[];
}): { store: WeaknessDiagnosticStore; didRecord: boolean } {
  const store = loadWeaknessDiagnostic();
  if (!input.attemptId || input.items.length === 0) {
    return { store, didRecord: false };
  }

  if (store.recordedAttemptIds.includes(input.attemptId)) {
    return { store, didRecord: false };
  }

  if (store.resetAt && input.submittedAt) {
    const resetMs = Date.parse(store.resetAt);
    const subMs = Date.parse(input.submittedAt);
    if (!Number.isNaN(resetMs) && !Number.isNaN(subMs) && subMs < resetMs) {
      return { store, didRecord: false };
    }
  }

  const nowIso = new Date().toISOString();
  const nextCategories = { ...store.categories };

  for (const item of input.items) {
    const existing = nextCategories[item.categoryId] ?? {
      categoryId: item.categoryId,
      label: DIAGNOSTIC_CATEGORY_LABELS[item.categoryId],
      correct: 0,
      total: 0,
      readingCorrect: 0,
      readingTotal: 0,
      listeningCorrect: 0,
      listeningTotal: 0,
      lastUpdatedAt: nowIso,
    };

    const nextEntry: DiagnosticCategoryStats = {
      ...existing,
      total: existing.total + 1,
      correct: existing.correct + (item.isCorrect ? 1 : 0),
      readingTotal:
        existing.readingTotal + (input.module === 'reading' ? 1 : 0),
      readingCorrect:
        existing.readingCorrect +
        (input.module === 'reading' && item.isCorrect ? 1 : 0),
      listeningTotal:
        existing.listeningTotal + (input.module === 'listening' ? 1 : 0),
      listeningCorrect:
        existing.listeningCorrect +
        (input.module === 'listening' && item.isCorrect ? 1 : 0),
      lastUpdatedAt: nowIso,
    };

    nextCategories[item.categoryId] = nextEntry;
  }

  const updated: WeaknessDiagnosticStore = {
    version: 1,
    totalTestsAnalyzed: store.totalTestsAnalyzed + 1,
    recordedAttemptIds: [...store.recordedAttemptIds.slice(-199), input.attemptId],
    categories: nextCategories,
    lastUpdatedAt: nowIso,
    resetAt: store.resetAt ?? null,
  };

  saveWeaknessDiagnostic(updated);
  return { store: updated, didRecord: true };
}

export function extractReadingDiagnosticItems(
  test: ReadingTest,
  attempt: ReadingAttempt
): DiagnosticRecordedItem[] {
  const summary = attempt.scoreSummary;
  if (!summary) return [];

  const groupLookup = new Map<number, QuestionGroup>();
  for (const passage of test.passages) {
    for (const group of passage.questionGroups) {
      for (const q of group.questions) {
        groupLookup.set(q.number, group);
      }
    }
  }

  const items: DiagnosticRecordedItem[] = [];
  for (const row of summary.breakdown) {
    if (row.answerKeyMissingInSource) continue;
    const group = groupLookup.get(row.questionNumber);
    const categoryId = inferDiagnosticCategoryFromContext({
      questionType: row.questionType ?? group?.type,
      instructions: group?.instructions,
      title: group?.title,
      prompt: row.prompt,
      acceptedAnswers: row.acceptedAnswers,
    });
    items.push({ categoryId, isCorrect: row.isCorrect });
  }
  return items;
}

export function extractListeningDiagnosticItems(
  test: ListeningTest,
  attempt: ListeningAttempt
): DiagnosticRecordedItem[] {
  const summary = attempt.scoreSummary;
  if (!summary) return [];

  const groupLookup = new Map<number, QuestionGroup>();
  for (const section of test.sections) {
    for (const group of section.questionGroups) {
      for (const q of group.questions) {
        groupLookup.set(q.number, group);
      }
    }
  }

  const items: DiagnosticRecordedItem[] = [];
  for (const row of summary.breakdown) {
    const group = groupLookup.get(row.questionNumber);
    const categoryId = inferDiagnosticCategoryFromContext({
      questionType: row.questionType ?? group?.type,
      instructions: group?.instructions,
      title: group?.title,
      prompt: row.prompt,
      acceptedAnswers: row.acceptedAnswers,
    });
    items.push({ categoryId, isCorrect: row.isCorrect });
  }
  return items;
}

export function recordReadingDiagnostic(
  test: ReadingTest,
  attempt: ReadingAttempt
): { store: WeaknessDiagnosticStore; didRecord: boolean } {
  if (attempt.status !== 'submitted' || !attempt.scoreSummary) {
    return { store: loadWeaknessDiagnostic(), didRecord: false };
  }
  const items = extractReadingDiagnosticItems(test, attempt);
  return recordDiagnosticAttemptItems({
    attemptId: attempt.id,
    module: 'reading',
    submittedAt: attempt.submittedAt,
    items,
  });
}

export function recordListeningDiagnostic(
  test: ListeningTest,
  attempt: ListeningAttempt
): { store: WeaknessDiagnosticStore; didRecord: boolean } {
  if (attempt.status !== 'submitted' || !attempt.scoreSummary) {
    return { store: loadWeaknessDiagnostic(), didRecord: false };
  }
  const items = extractListeningDiagnosticItems(test, attempt);
  return recordDiagnosticAttemptItems({
    attemptId: attempt.id,
    module: 'listening',
    submittedAt: attempt.submittedAt,
    items,
  });
}

export function getWeaknessDiagnosticRows(
  store: WeaknessDiagnosticStore
): DiagnosticHeatmapRow[] {
  const rows: DiagnosticHeatmapRow[] = [];
  for (const stats of Object.values(store.categories)) {
    if (!stats || stats.total <= 0) continue;
    const accuracyPercent = Math.round((stats.correct / stats.total) * 100);
    const tierInfo = getDiagnosticTier(accuracyPercent);
    rows.push({
      categoryId: stats.categoryId,
      label: stats.label || DIAGNOSTIC_CATEGORY_LABELS[stats.categoryId],
      correct: stats.correct,
      total: stats.total,
      accuracyPercent,
      tier: tierInfo.tier,
      tierLabel: tierInfo.tierLabel,
      barColorHex: tierInfo.barColorHex,
      readingCorrect: stats.readingCorrect ?? 0,
      readingTotal: stats.readingTotal ?? 0,
      listeningCorrect: stats.listeningCorrect ?? 0,
      listeningTotal: stats.listeningTotal ?? 0,
    });
  }

  return rows.sort((a, b) => {
    if (a.accuracyPercent !== b.accuracyPercent) {
      return a.accuracyPercent - b.accuracyPercent;
    }
    const aWrong = a.total - a.correct;
    const bWrong = b.total - b.correct;
    if (aWrong !== bWrong) {
      return bWrong - aWrong;
    }
    return b.total - a.total;
  });
}

function countCategoryInTest(
  test: AnyIELTSTest,
  categoryId: DiagnosticCategoryId
): number {
  if (test.module === 'reading') {
    let count = 0;
    for (const passage of test.passages) {
      for (const group of passage.questionGroups) {
        if (classifyQuestionGroupCategory(group) === categoryId) {
          count += group.questions.length;
        }
      }
    }
    return count;
  }

  if (test.module === 'listening') {
    let count = 0;
    for (const section of test.sections) {
      for (const group of section.questionGroups) {
        if (classifyQuestionGroupCategory(group) === categoryId) {
          count += group.questions.length;
        }
      }
    }
    return count;
  }

  return 0;
}

export function findRecommendedTestForWeakness(
  weakestRow: DiagnosticHeatmapRow,
  tests: AnyIELTSTest[],
  options?: { excludeTestId?: string; preferModule?: 'reading' | 'listening' }
): WeaknessPracticeRecommendation | null {
  const publishedPracticeTests = tests.filter(
    (t): t is ReadingTest | ListeningTest =>
      (t.module === 'reading' || t.module === 'listening') &&
      t.status === 'published'
  );

  const listeningMistakes =
    weakestRow.listeningTotal - weakestRow.listeningCorrect;
  const readingMistakes = weakestRow.readingTotal - weakestRow.readingCorrect;

  const preferredModule: 'reading' | 'listening' =
    options?.preferModule ??
    (weakestRow.categoryId === 'map_labeling'
      ? 'listening'
      : listeningMistakes > readingMistakes && weakestRow.listeningTotal > 0
        ? 'listening'
        : 'reading');

  interface Candidate {
    test: ReadingTest | ListeningTest;
    count: number;
    score: number;
  }

  const candidates: Candidate[] = [];
  for (const test of publishedPracticeTests) {
    const count = countCategoryInTest(test, weakestRow.categoryId);
    if (count <= 0) continue;
    let score = count;
    if (test.module === preferredModule) score += 1000;
    if (options?.excludeTestId && test.id !== options.excludeTestId) {
      score += 100;
    }
    candidates.push({ test, count, score });
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.score - a.score);
  const best = candidates[0];

  return {
    categoryId: weakestRow.categoryId,
    categoryLabel: weakestRow.label,
    accuracyPercent: weakestRow.accuracyPercent,
    correct: weakestRow.correct,
    total: weakestRow.total,
    recommendedTestId: best.test.id,
    recommendedTestTitle: best.test.title,
    recommendedModule: best.test.module,
    matchingQuestionCount: best.count,
  };
}
