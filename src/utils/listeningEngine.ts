import type {
  ListeningAttempt,
  ListeningQuestionResult,
  ListeningScoreSummary,
  ListeningTest,
  ListeningTypeDiagnostic,
  PartNumber4,
  QuestionGroup,
  QuestionType,
} from '../types/ielts';
import {
  evaluateQuestion,
  normalizeAnswerText,
} from './readingEngine';
import {
  formatAnswerWithOptionLabel,
  getClusterSelectedLetters,
  getMultiSelectClusters,
} from './readingInteractions';

export const LISTENING_TOTAL_SECONDS = 32 * 60; // 30:00 audio + 2:00 CD-IELTS review time
export const LISTENING_WARNING_THRESHOLD_SECONDS = 120; // Turn red under 2:00

export type ListeningTimerUrgency = 'normal' | 'warning' | 'expired';

export function getListeningTimerUrgency(
  remainingSeconds: number
): ListeningTimerUrgency {
  if (remainingSeconds <= 0) return 'expired';
  if (remainingSeconds < LISTENING_WARNING_THRESHOLD_SECONDS) return 'warning';
  return 'normal';
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  true_false_not_given: 'True / False / Not Given',
  yes_no_not_given: 'Yes / No / Not Given',
  multiple_choice_single: 'Multiple Choice (Single)',
  multiple_choice_multi: 'Multiple Choice (Multi-select)',
  matching_headings: 'Matching Headings',
  matching_information: 'Matching Information',
  matching_features: 'Matching',
  matching_sentence_endings: 'Matching Sentence Endings',
  sentence_completion: 'Sentence Completion',
  summary_completion: 'Summary Completion',
  note_completion: 'Form / Note / Table Completion',
  flow_chart_completion: 'Flow-Chart Completion',
  map_labeling: 'Map / Plan Labeling',
  short_answer: 'Short Answer',
};

/**
 * Official IDP IELTS Listening raw score (out of 40) to Band Score conversion.
 * Scales proportionally if a custom uploaded test has fewer/more than 40 items.
 */
export function convertListeningRawScoreToBand(
  rawScore: number,
  maxScore: number
): number {
  if (maxScore <= 0) return 0;
  const scaled = Math.round((rawScore / maxScore) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 32) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 26) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 18) return 5.5;
  if (scaled >= 16) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 11) return 4.0;
  if (scaled >= 8) return 3.5;
  if (scaled >= 6) return 3.0;
  if (scaled >= 4) return 2.5;
  return scaled > 0 ? 2.0 : 0;
}

function buildLineLookup(
  test: ListeningTest
): Map<string, { speakerName: string; text: string }> {
  const map = new Map<string, { speakerName: string; text: string }>();
  for (const section of test.sections) {
    for (const line of section.scriptLines ?? []) {
      map.set(line.id, { speakerName: line.speakerName, text: line.text });
    }
  }
  return map;
}

function gradeListeningGroup(
  group: QuestionGroup,
  partNumber: PartNumber4,
  answers: Record<number, string>,
  flaggedSet: Set<number>,
  lineLookup: Map<string, { speakerName: string; text: string }>
): ListeningQuestionResult[] {
  const clusters = getMultiSelectClusters(group);

  if (clusters && clusters.some((c) => c.questionNumbers.length > 1)) {
    const results: ListeningQuestionResult[] = [];
    for (const cluster of clusters) {
      if (cluster.questionNumbers.length > 1) {
        const selected = getClusterSelectedLetters(answers, cluster);
        const expectedPool = cluster.questions.map((q) =>
          normalizeAnswerText(q.acceptedAnswers[0] ?? '')
        );
        const remainingExpected = new Set(expectedPool.filter(Boolean));
        const clusterExpectedDisplay = cluster.questions
          .map((q) => q.acceptedAnswers[0])
          .filter(Boolean)
          .join(', ');

        cluster.questions.forEach((q, idx) => {
          const slotLetter = selected[idx] ?? '';
          const normLetter = normalizeAnswerText(slotLetter);
          let isCorrect = false;
          if (normLetter && remainingExpected.has(normLetter)) {
            isCorrect = true;
            remainingExpected.delete(normLetter);
          }
          const evidence = q.evidenceLineId
            ? lineLookup.get(q.evidenceLineId)
            : undefined;
          results.push({
            questionNumber: q.number,
            partNumber,
            questionType: 'multiple_choice_multi',
            prompt: q.prompt,
            userAnswer: slotLetter,
            userAnswerDisplay: slotLetter || undefined,
            acceptedAnswers: q.acceptedAnswers,
            acceptedAnswerDisplay: clusterExpectedDisplay
              ? `${q.acceptedAnswers.join(' / ')} (any order: ${clusterExpectedDisplay})`
              : undefined,
            isCorrect,
            isFlagged: flaggedSet.has(q.number),
            explanation: q.explanation,
            evidenceLineId: q.evidenceLineId,
            evidenceSpeaker: evidence?.speakerName,
            evidenceQuote: evidence?.text,
          });
        });
      } else {
        const q = cluster.questions[0];
        const userAnswer = (answers[q.number] ?? '').trim();
        const userSet = new Set(
          userAnswer
            .split(',')
            .map((s) => normalizeAnswerText(s))
            .filter(Boolean)
        );
        const expectedSet = new Set(
          q.acceptedAnswers.map((a) => normalizeAnswerText(a)).filter(Boolean)
        );
        const isCorrect =
          userSet.size === expectedSet.size &&
          expectedSet.size > 0 &&
          Array.from(expectedSet).every((ans) => userSet.has(ans));
        const evidence = q.evidenceLineId
          ? lineLookup.get(q.evidenceLineId)
          : undefined;
        results.push({
          questionNumber: q.number,
          partNumber,
          questionType: 'multiple_choice_multi',
          prompt: q.prompt,
          userAnswer,
          acceptedAnswers: q.acceptedAnswers,
          isCorrect,
          isFlagged: flaggedSet.has(q.number),
          explanation: q.explanation,
          evidenceLineId: q.evidenceLineId,
          evidenceSpeaker: evidence?.speakerName,
          evidenceQuote: evidence?.text,
        });
      }
    }
    return results;
  }

  return group.questions.map((q) => {
    const userAnswer = (answers[q.number] ?? '').trim();
    const isCorrect = evaluateQuestion(q, userAnswer);
    const userDisplay = formatAnswerWithOptionLabel(group, q, userAnswer);
    const acceptedDisplay = q.acceptedAnswers
      .map((a) => formatAnswerWithOptionLabel(group, q, a))
      .join(' / ');
    const evidence = q.evidenceLineId
      ? lineLookup.get(q.evidenceLineId)
      : undefined;

    return {
      questionNumber: q.number,
      partNumber,
      questionType: group.type,
      prompt: q.prompt,
      userAnswer,
      userAnswerDisplay: userDisplay || undefined,
      acceptedAnswers: q.acceptedAnswers,
      acceptedAnswerDisplay: acceptedDisplay || undefined,
      isCorrect,
      isFlagged: flaggedSet.has(q.number),
      explanation: q.explanation,
      evidenceLineId: q.evidenceLineId,
      evidenceSpeaker: evidence?.speakerName,
      evidenceQuote: evidence?.text,
    };
  });
}

export function calculateListeningScore(
  test: ListeningTest,
  answers: Record<number, string>,
  flaggedQuestions: number[] = []
): ListeningScoreSummary {
  const partScores: Record<PartNumber4, { correct: number; total: number }> = {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
    4: { correct: 0, total: 0 },
  };
  const typeMap = new Map<QuestionType, { correct: number; total: number }>();
  const flaggedSet = new Set(flaggedQuestions);
  const lineLookup = buildLineLookup(test);
  const breakdown: ListeningQuestionResult[] = [];
  let rawScore = 0;
  let maxScore = 0;

  for (const section of test.sections) {
    for (const group of section.questionGroups) {
      const groupResults = gradeListeningGroup(
        group,
        section.partNumber,
        answers,
        flaggedSet,
        lineLookup
      );
      for (const res of groupResults) {
        maxScore += 1;
        partScores[section.partNumber].total += 1;
        const typeEntry = typeMap.get(res.questionType) ?? {
          correct: 0,
          total: 0,
        };
        typeEntry.total += 1;
        if (res.isCorrect) {
          rawScore += 1;
          partScores[section.partNumber].correct += 1;
          typeEntry.correct += 1;
        }
        typeMap.set(res.questionType, typeEntry);
        breakdown.push(res);
      }
    }
  }

  breakdown.sort((a, b) => a.questionNumber - b.questionNumber);

  const typeDiagnostics: ListeningTypeDiagnostic[] = Array.from(
    typeMap.entries()
  )
    .map(([type, stats]) => ({
      type,
      label: QUESTION_TYPE_LABELS[type] ?? type,
      correct: stats.correct,
      total: stats.total,
      accuracyPercent:
        stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  return {
    rawScore,
    maxScore,
    estimatedBand: convertListeningRawScoreToBand(rawScore, maxScore),
    partScores,
    typeDiagnostics,
    breakdown,
  };
}

export function findPartForListeningQuestion(
  test: ListeningTest,
  questionNumber: number
): PartNumber4 {
  for (const section of test.sections) {
    for (const group of section.questionGroups) {
      if (group.questions.some((q) => q.number === questionNumber)) {
        return section.partNumber;
      }
    }
  }
  return 1;
}

export function getAllListeningQuestionNumbers(test: ListeningTest): number[] {
  const nums: number[] = [];
  for (const section of test.sections) {
    for (const group of section.questionGroups) {
      for (const q of group.questions) {
        nums.push(q.number);
      }
    }
  }
  return nums.sort((a, b) => a - b);
}

export function getListeningPartQuestionNumbers(
  test: ListeningTest,
  partNumber: PartNumber4
): number[] {
  const section = test.sections.find((s) => s.partNumber === partNumber);
  if (!section) return [];
  const nums: number[] = [];
  for (const group of section.questionGroups) {
    for (const q of group.questions) {
      nums.push(q.number);
    }
  }
  return nums.sort((a, b) => a - b);
}

export function createInitialListeningAttempt(
  test: ListeningTest,
  options?: {
    overrideSeconds?: number;
    examMode?: ListeningAttempt['examMode'];
    status?: ListeningAttempt['status'];
  }
): ListeningAttempt {
  const firstQuestion =
    test.sections[0]?.questionGroups[0]?.questions[0]?.number ?? 1;
  return {
    id: `listening-attempt-${Date.now()}`,
    testId: test.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-2026-048192',
    status: options?.status ?? 'lobby',
    examMode: options?.examMode ?? 'strict',
    volume: 0.85,
    remainingSeconds:
      typeof options?.overrideSeconds === 'number' &&
      !Number.isNaN(options.overrideSeconds)
        ? Math.max(0, Math.floor(options.overrideSeconds))
        : LISTENING_TOTAL_SECONDS,
    activePartNumber: 1,
    activeQuestionNumber: firstQuestion,
    answers: {},
    flaggedQuestions: [],
    highlights: [],
    notes: [],
    completedParts: [],
    startedAt: new Date().toISOString(),
  };
}
