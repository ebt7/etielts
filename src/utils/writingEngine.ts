import type {
  ExtractionModelOption,
  WritingCorrectionCategory,
  WritingCriterionScores,
  WritingGradingReport,
  WritingInlineCorrection,
  WritingParagraphImprovement,
  WritingTaskEvaluation,
} from '../types/ielts';

/**
 * Counts words using official IELTS word-count conventions:
 * splits on whitespace and ignores standalone punctuation tokens.
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed
    .split(/\s+/)
    .filter((token) => /[A-Za-z0-9]/.test(token)).length;
}

/**
 * Rounds any numeric score to the nearest official IELTS 0.5 band increment,
 * clamped to [0, 9].
 */
export function roundToIeltsBand(score: number): number {
  if (!Number.isFinite(score)) return 0;
  const clamped = Math.max(0, Math.min(9, score));
  return Math.round(clamped * 2) / 2;
}

/**
 * Computes a single Writing Task band score from the 4 official IELTS criteria.
 * Official IELTS Writing task bands are averaged across the 4 equal-weight criteria
 * and rounded to the nearest 0.5 band.
 */
export function calculateTaskBand(criteria: WritingCriterionScores): number {
  const avg =
    (roundToIeltsBand(criteria.taskAchievementOrResponse) +
      roundToIeltsBand(criteria.coherenceAndCohesion) +
      roundToIeltsBand(criteria.lexicalResource) +
      roundToIeltsBand(criteria.grammaticalRangeAndAccuracy)) /
    4;
  return roundToIeltsBand(avg);
}

/**
 * Computes the official weighted Overall Writing Band Score:
 * Task 2 carries twice the weight of Task 1: (Task 1 + 2 * Task 2) / 3,
 * rounded to the nearest 0.5 band.
 */
export function calculateWeightedOverallWritingBand(
  task1Band: number,
  task2Band: number
): number {
  const weighted = (roundToIeltsBand(task1Band) + 2 * roundToIeltsBand(task2Band)) / 3;
  return roundToIeltsBand(weighted);
}

const VALID_CATEGORIES = new Set<WritingCorrectionCategory>([
  'grammar',
  'vocabulary',
  'cohesion',
  'spelling',
  'style',
]);

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);
}

function normalizeCriteria(raw: unknown): WritingCriterionScores {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const parseScore = (v: unknown): number => {
    const n = typeof v === 'number' ? v : Number(v);
    return Number.isFinite(n) ? roundToIeltsBand(n) : 0;
  };
  return {
    taskAchievementOrResponse: parseScore(obj.taskAchievementOrResponse),
    coherenceAndCohesion: parseScore(obj.coherenceAndCohesion),
    lexicalResource: parseScore(obj.lexicalResource),
    grammaticalRangeAndAccuracy: parseScore(obj.grammaticalRangeAndAccuracy),
  };
}

function normalizeInlineCorrections(raw: unknown): WritingInlineCorrection[] {
  if (!Array.isArray(raw)) return [];
  const results: WritingInlineCorrection[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const original = typeof obj.original === 'string' ? obj.original.trim() : '';
    const suggestion = typeof obj.suggestion === 'string' ? obj.suggestion.trim() : '';
    const explanation = typeof obj.explanation === 'string' ? obj.explanation.trim() : '';
    if (!original || !suggestion) continue;
    const rawCat = typeof obj.category === 'string' ? obj.category.toLowerCase().trim() : 'grammar';
    const category: WritingCorrectionCategory = VALID_CATEGORIES.has(
      rawCat as WritingCorrectionCategory
    )
      ? (rawCat as WritingCorrectionCategory)
      : 'grammar';
    results.push({ original, suggestion, category, explanation });
  }
  return results;
}

function normalizeParagraphImprovements(
  raw: unknown
): WritingParagraphImprovement[] {
  if (!Array.isArray(raw)) return [];
  const results: WritingParagraphImprovement[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const originalParagraph =
      typeof obj.originalParagraph === 'string' ? obj.originalParagraph.trim() : '';
    const weaknessSummary =
      typeof obj.weaknessSummary === 'string' ? obj.weaknessSummary.trim() : '';
    const band8Rewrite =
      typeof obj.band8Rewrite === 'string' ? obj.band8Rewrite.trim() : '';
    if (!band8Rewrite) continue;
    const paragraphIndex =
      typeof obj.paragraphIndex === 'number' && Number.isFinite(obj.paragraphIndex)
        ? Math.max(1, Math.floor(obj.paragraphIndex))
        : i + 1;
    results.push({
      paragraphIndex,
      originalParagraph,
      weaknessSummary,
      band8Rewrite,
    });
  }
  return results;
}

function normalizeTaskEvaluation(
  raw: unknown,
  taskNumber: 1 | 2,
  actualWordCount: number
): WritingTaskEvaluation {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const criteria = normalizeCriteria(obj.criteria);
  const taskBand =
    actualWordCount === 0 ? 0 : calculateTaskBand(criteria);

  return {
    taskNumber,
    wordCount: actualWordCount,
    criteria:
      actualWordCount === 0
        ? {
            taskAchievementOrResponse: 0,
            coherenceAndCohesion: 0,
            lexicalResource: 0,
            grammaticalRangeAndAccuracy: 0,
          }
        : criteria,
    taskBand,
    strengths: normalizeStringArray(obj.strengths),
    areasToImprove: normalizeStringArray(obj.areasToImprove),
    inlineCorrections: normalizeInlineCorrections(obj.inlineCorrections),
    paragraphImprovements: normalizeParagraphImprovements(obj.paragraphImprovements),
    examinerSummary:
      typeof obj.examinerSummary === 'string' ? obj.examinerSummary.trim() : '',
  };
}

/**
 * Validates and normalizes the raw structured JSON returned by Gemini,
 * deterministically recomputing each task band and the weighted overall band.
 */
export function normalizeWritingGradingReport(
  raw: unknown,
  modelUsed: ExtractionModelOption | string,
  wordCounts: { task1: number; task2: number }
): WritingGradingReport {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const task1 = normalizeTaskEvaluation(obj.task1, 1, wordCounts.task1);
  const task2 = normalizeTaskEvaluation(obj.task2, 2, wordCounts.task2);
  const overallBand = calculateWeightedOverallWritingBand(
    task1.taskBand,
    task2.taskBand
  );

  return {
    modelUsed,
    gradedAt: new Date().toISOString(),
    overallBand,
    task1,
    task2,
    overallFeedback:
      typeof obj.overallFeedback === 'string' ? obj.overallFeedback.trim() : '',
  };
}

/**
 * Splits a candidate essay into non-empty paragraphs for annotated review.
 */
export function splitEssayParagraphs(text: string): string[] {
  return text
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Finds non-overlapping inline correction spans inside a single text string
 * so the results screen can render exact inline highlights.
 */
export interface AnnotatedSegment {
  text: string;
  correctionIndex?: number;
}

export function annotateTextWithCorrections(
  text: string,
  corrections: WritingInlineCorrection[]
): AnnotatedSegment[] {
  if (!text || corrections.length === 0) {
    return [{ text }];
  }

  interface MatchSpan {
    start: number;
    end: number;
    correctionIndex: number;
  }

  const matches: MatchSpan[] = [];
  const lowerText = text.toLowerCase();

  corrections.forEach((corr, idx) => {
    const needle = corr.original.trim();
    if (needle.length < 2) return;
    let searchFrom = 0;
    while (searchFrom < text.length) {
      const exactIdx = text.indexOf(needle, searchFrom);
      const foundIdx =
        exactIdx !== -1 ? exactIdx : lowerText.indexOf(needle.toLowerCase(), searchFrom);
      if (foundIdx === -1) break;
      const end = foundIdx + needle.length;
      const overlaps = matches.some((m) => foundIdx < m.end && end > m.start);
      if (!overlaps) {
        matches.push({ start: foundIdx, end, correctionIndex: idx });
        break;
      }
      searchFrom = foundIdx + 1;
    }
  });

  if (matches.length === 0) {
    return [{ text }];
  }

  matches.sort((a, b) => a.start - b.start);

  const segments: AnnotatedSegment[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({ text: text.slice(cursor, m.start) });
    }
    segments.push({
      text: text.slice(m.start, m.end),
      correctionIndex: m.correctionIndex,
    });
    cursor = m.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) });
  }

  return segments;
}
