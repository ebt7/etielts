import type {
  HighlightRange,
  QuestionResult,
  ReadingQuestion,
  ReadingTest,
  ScoreSummary,
} from '../types/ielts';

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export type TimerUrgency = 'normal' | 'warning' | 'expired';

export function getTimerUrgency(remainingSeconds: number): TimerUrgency {
  if (remainingSeconds <= 0) return 'expired';
  if (remainingSeconds < 300) return 'warning';
  return 'normal';
}

export function isQuestionAnswered(value: string | undefined): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function normalizeAnswerText(value: string, caseSensitive = false): string {
  const collapsed = value.trim().replace(/\s+/g, ' ');
  return caseSensitive ? collapsed : collapsed.toLowerCase();
}

export function evaluateQuestion(
  question: ReadingQuestion,
  userAnswer: string | undefined
): boolean {
  if (!isQuestionAnswered(userAnswer)) return false;
  const normalizedUser = normalizeAnswerText(
    userAnswer!,
    Boolean(question.caseSensitive)
  );
  return question.acceptedAnswers.some(
    (accepted) =>
      normalizeAnswerText(accepted, Boolean(question.caseSensitive)) ===
      normalizedUser
  );
}

/**
 * Official IELTS Academic Reading 40-question raw score to Band Score conversion.
 * Scales proportionally if a test has fewer than 40 questions.
 */
export function convertRawScoreToBand(rawScore: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  const scaled = Math.round((rawScore / maxScore) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 33) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 27) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 19) return 5.5;
  if (scaled >= 15) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 8) return 3.5;
  if (scaled >= 6) return 3.0;
  if (scaled >= 4) return 2.5;
  return scaled > 0 ? 2.0 : 0;
}

export function calculateReadingScore(
  test: ReadingTest,
  answers: Record<number, string>
): ScoreSummary {
  const partScores: Record<1 | 2 | 3, { correct: number; total: number }> = {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
  };
  const breakdown: QuestionResult[] = [];
  let rawScore = 0;
  let maxScore = 0;

  for (const passage of test.passages) {
    for (const group of passage.questionGroups) {
      for (const q of group.questions) {
        const isUnkeyed = Boolean(q.answerKeyMissingInSource);
        const userAnswer = answers[q.number] ?? '';
        const isCorrect = isUnkeyed ? false : evaluateQuestion(q, userAnswer);
        if (!isUnkeyed) {
          maxScore += 1;
          partScores[passage.partNumber].total += 1;
          if (isCorrect) {
            rawScore += 1;
            partScores[passage.partNumber].correct += 1;
          }
        }
        breakdown.push({
          questionNumber: q.number,
          partNumber: passage.partNumber,
          prompt: q.prompt,
          userAnswer: userAnswer.trim(),
          acceptedAnswers: q.acceptedAnswers,
          answerKeyMissingInSource: isUnkeyed || undefined,
          isCorrect,
          explanation: q.explanation,
          evidenceParagraph: q.evidenceParagraph,
        });
      }
    }
  }

  breakdown.sort((a, b) => a.questionNumber - b.questionNumber);

  return {
    rawScore,
    maxScore,
    estimatedBand: convertRawScoreToBand(rawScore, maxScore),
    partScores,
    breakdown,
  };
}

/**
 * Adds a highlight range and merges any overlapping or adjacent ranges
 * in the same paragraph so highlight spans stay normalized and non-overlapping.
 */
export function mergeOrAddHighlight(
  highlights: HighlightRange[],
  candidate: Omit<HighlightRange, 'id'> & { id?: string }
): HighlightRange[] {
  const start = Math.max(0, Math.min(candidate.startOffset, candidate.endOffset));
  const end = Math.max(candidate.startOffset, candidate.endOffset);
  if (end <= start) return highlights;

  const sameParagraph = highlights.filter(
    (h) => h.paragraphId === candidate.paragraphId
  );
  const others = highlights.filter(
    (h) => h.paragraphId !== candidate.paragraphId
  );

  const combined: HighlightRange[] = [
    ...sameParagraph,
    {
      id: candidate.id ?? `hl-${candidate.paragraphId}-${start}-${end}`,
      paragraphId: candidate.paragraphId,
      startOffset: start,
      endOffset: end,
    },
  ].sort((a, b) => a.startOffset - b.startOffset);

  const merged: HighlightRange[] = [];
  for (const item of combined) {
    const prev = merged[merged.length - 1];
    if (prev && item.startOffset <= prev.endOffset) {
      prev.endOffset = Math.max(prev.endOffset, item.endOffset);
    } else {
      merged.push({ ...item });
    }
  }

  return [...others, ...merged];
}

/**
 * Clears highlights overlapping [startOffset, endOffset] in a paragraph,
 * trimming or splitting partially overlapped highlights cleanly.
 */
export function clearHighlightsInRange(
  highlights: HighlightRange[],
  paragraphId: string,
  clearStart: number,
  clearEnd: number
): HighlightRange[] {
  const start = Math.min(clearStart, clearEnd);
  const end = Math.max(clearStart, clearEnd);
  if (end <= start) return highlights;

  const result: HighlightRange[] = [];
  for (const h of highlights) {
    if (h.paragraphId !== paragraphId || h.endOffset <= start || h.startOffset >= end) {
      result.push(h);
      continue;
    }
    if (h.startOffset < start) {
      result.push({
        id: `${h.id}-L`,
        paragraphId,
        startOffset: h.startOffset,
        endOffset: start,
      });
    }
    if (h.endOffset > end) {
      result.push({
        id: `${h.id}-R`,
        paragraphId,
        startOffset: end,
        endOffset: h.endOffset,
      });
    }
  }
  return result;
}

export function removeHighlightById(
  highlights: HighlightRange[],
  highlightId: string
): HighlightRange[] {
  return highlights.filter((h) => h.id !== highlightId);
}

export interface TextSegment {
  text: string;
  highlightId?: string;
  startOffset: number;
  endOffset: number;
}

export function splitTextWithHighlights(
  text: string,
  paragraphHighlights: HighlightRange[]
): TextSegment[] {
  if (!paragraphHighlights.length) {
    return [{ text, startOffset: 0, endOffset: text.length }];
  }

  const sorted = [...paragraphHighlights]
    .map((h) => ({
      ...h,
      startOffset: Math.max(0, Math.min(text.length, h.startOffset)),
      endOffset: Math.max(0, Math.min(text.length, h.endOffset)),
    }))
    .filter((h) => h.endOffset > h.startOffset)
    .sort((a, b) => a.startOffset - b.startOffset);

  const segments: TextSegment[] = [];
  let cursor = 0;

  for (const h of sorted) {
    if (h.startOffset > cursor) {
      segments.push({
        text: text.slice(cursor, h.startOffset),
        startOffset: cursor,
        endOffset: h.startOffset,
      });
    }
    const clampedStart = Math.max(cursor, h.startOffset);
    if (h.endOffset > clampedStart) {
      segments.push({
        text: text.slice(clampedStart, h.endOffset),
        highlightId: h.id,
        startOffset: clampedStart,
        endOffset: h.endOffset,
      });
      cursor = h.endOffset;
    }
  }

  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      startOffset: cursor,
      endOffset: text.length,
    });
  }

  return segments;
}

export function findPartForQuestion(
  test: ReadingTest,
  questionNumber: number
): 1 | 2 | 3 {
  for (const passage of test.passages) {
    for (const group of passage.questionGroups) {
      if (group.questions.some((q) => q.number === questionNumber)) {
        return passage.partNumber;
      }
    }
  }
  return 1;
}

export function getAllQuestionNumbers(test: ReadingTest): number[] {
  const nums: number[] = [];
  for (const passage of test.passages) {
    for (const group of passage.questionGroups) {
      for (const q of group.questions) {
        nums.push(q.number);
      }
    }
  }
  return nums.sort((a, b) => a - b);
}
