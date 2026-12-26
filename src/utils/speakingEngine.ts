import type {
  ExtractionModelOption,
  SpeakingAttempt,
  SpeakingCorrection,
  SpeakingCorrectionCategory,
  SpeakingCriterionScores,
  SpeakingGradingReport,
  SpeakingPartFeedback,
  SpeakingQuestionItem,
  SpeakingSampleAnswerSource,
  SpeakingTest,
} from '../types/ielts';
import { roundToIeltsBand } from './writingEngine';

export function formatMinuteSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getSpeakingSampleSourceLabel(
  source?: SpeakingSampleAnswerSource
): string {
  return source === 'pdf_v3'
    ? 'From IELTS Speaking V3 (1) (1).pdf'
    : 'AI-Generated Band 9 Model Answer';
}

export function calculateOverallSpeakingBand(
  criteria: SpeakingCriterionScores
): number {
  const scores = [
    roundToIeltsBand(criteria.fluencyAndCoherence),
    roundToIeltsBand(criteria.lexicalResource),
    roundToIeltsBand(criteria.grammaticalRangeAndAccuracy),
  ];
  if (
    typeof criteria.pronunciation === 'number' &&
    Number.isFinite(criteria.pronunciation)
  ) {
    scores.push(roundToIeltsBand(criteria.pronunciation));
  }
  const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  return roundToIeltsBand(avg);
}

export function getPartQuestionsWithTopic(
  test: SpeakingTest,
  partNumber: 1 | 3
): SpeakingQuestionItem[] {
  const section = partNumber === 1 ? test.part1 : test.part3;
  if (Array.isArray(section.topicGroups) && section.topicGroups.length > 0) {
    return section.topicGroups.flatMap((group) =>
      group.questions.map((q) => ({
        ...q,
        topic: q.topic || group.topic,
      }))
    );
  }
  return section.questions.map((q) => ({
    ...q,
    topic: q.topic || section.topic,
  }));
}

export function sortSpeakingTestsSerially(
  tests: SpeakingTest[]
): SpeakingTest[] {
  return [...tests].sort((a, b) => {
    const numA = typeof a.testNumber === 'number' ? a.testNumber : 9999;
    const numB = typeof b.testNumber === 'number' ? b.testNumber : 9999;
    if (numA !== numB) return numA - numB;
    return a.title.localeCompare(b.title);
  });
}

export function hasSpeakingAttemptProgress(attempt?: SpeakingAttempt): boolean {
  if (!attempt) return false;
  if (attempt.status === 'submitted') return true;
  if (attempt.part2Response.trim().length > 0) return true;
  if (attempt.part2Notes.trim().length > 0) return true;
  if (
    Object.values(attempt.part1Responses).some((text) => text.trim().length > 0)
  ) {
    return true;
  }
  if (
    Object.values(attempt.part3Responses).some((text) => text.trim().length > 0)
  ) {
    return true;
  }
  return false;
}

export function countSpeakingAttemptResponses(
  test: SpeakingTest,
  attempt?: SpeakingAttempt
): { answered: number; total: number } {
  const part1Questions = getPartQuestionsWithTopic(test, 1);
  const part3Questions = getPartQuestionsWithTopic(test, 3);
  const total = part1Questions.length + 1 + part3Questions.length;

  if (!attempt) return { answered: 0, total };

  let answered = 0;
  for (const q of part1Questions) {
    if ((attempt.part1Responses[q.id] ?? '').trim().length > 0) answered += 1;
  }
  if (attempt.part2Response.trim().length > 0) answered += 1;
  for (const q of part3Questions) {
    if ((attempt.part3Responses[q.id] ?? '').trim().length > 0) answered += 1;
  }

  return { answered, total };
}

export interface SpeakingAttemptSummary {
  status: 'not_started' | 'in_progress' | 'completed';
  answeredCount: number;
  totalQuestions: number;
  lastBandScore?: number;
}

export function buildSpeakingAttemptSummary(
  test: SpeakingTest,
  attempt?: SpeakingAttempt
): SpeakingAttemptSummary {
  const { answered, total } = countSpeakingAttemptResponses(test, attempt);
  if (!attempt) {
    return {
      status: 'not_started',
      answeredCount: 0,
      totalQuestions: total,
    };
  }
  if (attempt.status === 'submitted') {
    return {
      status: 'completed',
      answeredCount: answered,
      totalQuestions: total,
      lastBandScore: attempt.gradingReport?.overallBand,
    };
  }
  if (hasSpeakingAttemptProgress(attempt)) {
    return {
      status: 'in_progress',
      answeredCount: answered,
      totalQuestions: total,
    };
  }
  return {
    status: 'not_started',
    answeredCount: 0,
    totalQuestions: total,
  };
}

const VALID_SPEAKING_CATEGORIES = new Set<SpeakingCorrectionCategory>([
  'grammar',
  'vocabulary',
  'fluency',
  'pronunciation',
]);

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);
}

function normalizeSpeakingCriteria(raw: unknown): SpeakingCriterionScores {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<
    string,
    unknown
  >;
  const parse = (v: unknown) => {
    const n = typeof v === 'number' ? v : Number(v);
    return Number.isFinite(n) ? roundToIeltsBand(n) : 0;
  };
  const parseNullable = (v: unknown): number | null => {
    if (v === null || v === undefined || v === '') return null;
    const n = typeof v === 'number' ? v : Number(v);
    return Number.isFinite(n) ? roundToIeltsBand(n) : null;
  };
  return {
    fluencyAndCoherence: parse(obj.fluencyAndCoherence),
    lexicalResource: parse(obj.lexicalResource),
    grammaticalRangeAndAccuracy: parse(obj.grammaticalRangeAndAccuracy),
    pronunciation: parseNullable(obj.pronunciation),
  };
}

export function normalizeSpeakingGradingReport(
  raw: unknown,
  modelUsed: ExtractionModelOption | string,
  hasAnyCandidateText: boolean
): SpeakingGradingReport {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<
    string,
    unknown
  >;
  const criteria: SpeakingCriterionScores = hasAnyCandidateText
    ? normalizeSpeakingCriteria(obj.criteria)
    : {
        fluencyAndCoherence: 0,
        lexicalResource: 0,
        grammaticalRangeAndAccuracy: 0,
        pronunciation: null,
      };
  const overallBand = hasAnyCandidateText
    ? calculateOverallSpeakingBand(criteria)
    : 0;

  const rawPartFeedback = Array.isArray(obj.partFeedback)
    ? obj.partFeedback
    : [];
  const partFeedback: SpeakingPartFeedback[] = ([1, 2, 3] as const).map(
    (partNum) => {
      const match = rawPartFeedback.find(
        (item) =>
          item &&
          typeof item === 'object' &&
          Number((item as Record<string, unknown>).partNumber) === partNum
      ) as Record<string, unknown> | undefined;
      const rawBand = match ? Number(match.band) : overallBand;
      return {
        partNumber: partNum,
        band: hasAnyCandidateText && Number.isFinite(rawBand)
          ? roundToIeltsBand(rawBand)
          : 0,
        strengths: match ? normalizeStringArray(match.strengths) : [],
        improvements: match ? normalizeStringArray(match.improvements) : [],
        examinerComment:
          match && typeof match.examinerComment === 'string'
            ? match.examinerComment.trim()
            : 'Complete responses in this part to receive targeted feedback.',
      };
    }
  );

  const rawCorrections = Array.isArray(obj.corrections) ? obj.corrections : [];
  const corrections: SpeakingCorrection[] = [];
  for (const item of rawCorrections) {
    if (!item || typeof item !== 'object') continue;
    const c = item as Record<string, unknown>;
    const original = typeof c.original === 'string' ? c.original.trim() : '';
    const suggestion =
      typeof c.suggestion === 'string' ? c.suggestion.trim() : '';
    const explanation =
      typeof c.explanation === 'string' ? c.explanation.trim() : '';
    if (!original || !suggestion) continue;
    const partNumber =
      Number(c.partNumber) === 1
        ? 1
        : Number(c.partNumber) === 2
          ? 2
          : 3;
    const rawCat =
      typeof c.category === 'string' ? c.category.toLowerCase().trim() : 'grammar';
    const category: SpeakingCorrectionCategory = VALID_SPEAKING_CATEGORIES.has(
      rawCat as SpeakingCorrectionCategory
    )
      ? (rawCat as SpeakingCorrectionCategory)
      : 'grammar';
    corrections.push({
      partNumber,
      original,
      suggestion,
      category,
      explanation,
    });
  }

  return {
    modelUsed,
    gradedAt: new Date().toISOString(),
    overallBand,
    criteria,
    pronunciationNotes:
      typeof obj.pronunciationNotes === 'string' &&
      obj.pronunciationNotes.trim()
        ? obj.pronunciationNotes.trim()
        : 'Record or transcribe fuller spoken turns so syllable stress, rhythm, and sentence intonation can be evaluated accurately.',
    overallFeedback:
      typeof obj.overallFeedback === 'string' && obj.overallFeedback.trim()
        ? obj.overallFeedback.trim()
        : 'Assessment complete.',
    partFeedback,
    corrections,
  };
}
