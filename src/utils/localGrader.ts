import type {
  AssessmentConfidence,
  LocalGradingEngineId,
  SpeakingAttempt,
  SpeakingCriterionScores,
  SpeakingGradingReport,
  SpeakingTest,
  WritingGradingReport,
  WritingTask,
  WritingTaskEvaluation,
  WritingTest,
} from '../types/ielts';
import {
  calculateSpeakingOverallBandFromAssessable,
  calculateWritingOverallBand,
  calculateWritingTaskCriteria,
  getPerformanceBadge,
} from './grader/bandCalculator';
import { analyzeCoherence } from './grader/coherenceAnalyzer';
import {
  ASSESSMENT_NOTICE,
  generateSpeakingExaminerComments,
  generateWritingTaskFeedback,
} from './grader/feedbackGenerator';
import { analyzeGrammar } from './grader/grammarAnalyzer';
import { evaluateSpeakingTranscripts } from './grader/speakingAnalyzer';
import { analyzeWritingTask } from './grader/taskAnalyzer';
import { analyzeText } from './grader/textAnalyzer';
import { analyzeVocabulary } from './grader/vocabularyAnalyzer';
import { processAndRecordSubmission } from './banglishDnaEngine';

export const LOCAL_GRADING_ENGINE_ID: LocalGradingEngineId = 'et-smart-grader-v1';
export const LOCAL_GRADING_DISPLAY_NAME = 'ET IELTS Smart Grader';

function evaluateSingleWritingTask(
  task: WritingTask,
  responseText: string,
  variant: 'academic' | 'general'
): WritingTaskEvaluation {
  const promptContext = [task.prompt, task.visualStimulusCaption ?? '']
    .filter(Boolean)
    .join(' ');
  const text = analyzeText(responseText, promptContext);
  const coherence = analyzeCoherence(text, {
    taskNumber: task.taskNumber,
    mode: 'writing',
  });
  const vocabulary = analyzeVocabulary(text, {
    mode: 'writing',
    promptText: promptContext,
  });
  const grammar = analyzeGrammar(text, {
    mode: 'writing',
    promptText: task.prompt,
  });
  const taskEval = analyzeWritingTask(task, text, coherence, variant);

  const scored = calculateWritingTaskCriteria({
    text,
    task: taskEval,
    coherence,
    vocabulary,
    grammar,
  });

  const feedback = generateWritingTaskFeedback({
    taskNumber: task.taskNumber,
    taskBand: scored.taskBand,
    confidence: scored.confidence,
    criteria: scored.criteria,
    text,
    task: taskEval,
    coherence,
    vocabulary,
    grammar,
    promptText: task.prompt,
  });

  return {
    taskNumber: task.taskNumber,
    wordCount: text.rawWordCount,
    effectiveWordCount: text.effectiveWordCount,
    copiedWordCount: text.copiedWordCount,
    sentenceCount: text.sentenceCount,
    paragraphCount: text.paragraphCount,
    uniqueWordCount: text.uniqueWordCount,
    lexicalDiversity: text.lexicalDiversity,
    confidence: scored.confidence,
    criterionConfidence: scored.criterionConfidence,
    criterionEvidence: scored.criterionEvidence,
    warnings: feedback.warnings,
    criteria: scored.criteria,
    taskBand: scored.taskBand,
    strengths: feedback.strengths,
    areasToImprove: feedback.areasToImprove,
    inlineCorrections: feedback.inlineCorrections,
    vocabularyImprovements: feedback.vocabularyImprovements,
    grammarCorrections: feedback.grammarCorrections,
    sentenceImprovements: feedback.sentenceImprovements,
    paragraphImprovements: feedback.paragraphImprovements,
    examinerSummary: feedback.examinerSummary,
    examinerFinalComments: feedback.examinerFinalComments,
  };
}

function combineConfidence(
  c1?: AssessmentConfidence,
  c2?: AssessmentConfidence
): AssessmentConfidence {
  const rank: Record<AssessmentConfidence, number> = {
    insufficient: 0,
    low: 1,
    moderate: 2,
    high: 3,
  };
  const r1 = rank[c1 ?? 'insufficient'];
  const r2 = rank[c2 ?? 'insufficient'];
  if (r1 === 0 && r2 === 0) return 'insufficient';
  const avg = Math.round((r1 + r2 * 2) / 3);
  if (avg >= 3) return 'high';
  if (avg === 2) return 'moderate';
  if (avg === 1) return 'low';
  return 'insufficient';
}

export function gradeWritingLocally(input: {
  test: WritingTest;
  responses: Record<1 | 2, string>;
}): WritingGradingReport {
  if (input.responses[1]) {
    processAndRecordSubmission(input.responses[1], 'Writing Task 1');
  }
  if (input.responses[2]) {
    processAndRecordSubmission(input.responses[2], 'Writing Task 2');
  }
  const fallbackTask1: WritingTask = {
    id: 'fallback-task-1',
    taskNumber: 1,
    recommendedMinutes: 20,
    minimumWords: 150,
    prompt: 'Summarise the information presented in the Task 1 visual.',
  };
  const fallbackTask2: WritingTask = {
    id: 'fallback-task-2',
    taskNumber: 2,
    recommendedMinutes: 40,
    minimumWords: 250,
    prompt: 'Write a structured academic essay responding to the Task 2 prompt.',
  };

  const task1Def =
    input.test.tasks.find((t) => t.taskNumber === 1) ??
    input.test.tasks[0] ??
    fallbackTask1;
  const task2Def =
    input.test.tasks.find((t) => t.taskNumber === 2) ??
    input.test.tasks[1] ??
    fallbackTask2;

  const task1 = evaluateSingleWritingTask(
    task1Def,
    input.responses[1] ?? '',
    input.test.variant
  );
  const task2 = evaluateSingleWritingTask(
    task2Def,
    input.responses[2] ?? '',
    input.test.variant
  );

  const overallBand = calculateWritingOverallBand(task1.taskBand, task2.taskBand);
  const assessmentConfidence = combineConfidence(
    task1.confidence,
    task2.confidence
  );
  const performanceBadge = getPerformanceBadge(overallBand, assessmentConfidence);

  const warnings = [
    ...(task1.warnings ?? []),
    ...(task2.warnings ?? []),
  ].slice(0, 6);

  const totalEffective =
    (task1.effectiveWordCount ?? task1.wordCount) +
    (task2.effectiveWordCount ?? task2.wordCount);

  const overallFeedback =
    totalEffective === 0
      ? 'No original writing responses were submitted for Task 1 or Task 2. Complete both tasks to receive a reliable Writing band estimate.'
      : `Overall Writing Band ${overallBand.toFixed(1)} (${performanceBadge}) computed using standard 1:2 weighting: Task 1 Band ${task1.taskBand.toFixed(1)} (${task1.wordCount} words) and Task 2 Band ${task2.taskBand.toFixed(1)} (${task2.wordCount} words).`;

  const examinerFinalComments = task2.examinerFinalComments
    ? {
        whyThisScore: overallFeedback,
        limitingFactors:
          task2.examinerFinalComments.limitingFactors ||
          task1.examinerFinalComments?.limitingFactors ||
          'Continue building grammatical accuracy and precise lexical collocations.',
        fixFirst:
          (task2.effectiveWordCount ?? 0) === 0
            ? 'Submit a full Task 2 essay first, since Task 2 carries double weight in the overall Writing band.'
            : task2.examinerFinalComments.fixFirst,
        practiceNext: task2.examinerFinalComments.practiceNext,
      }
    : undefined;

  return {
    modelUsed: LOCAL_GRADING_DISPLAY_NAME,
    gradedAt: new Date().toISOString(),
    overallBand,
    performanceBadge,
    assessmentConfidence,
    warnings,
    notice: ASSESSMENT_NOTICE,
    task1,
    task2,
    overallFeedback,
    examinerFinalComments,
  };
}

export function gradeSpeakingLocally(input: {
  test: SpeakingTest;
  part1Responses: Record<string, string>;
  part2Response: string;
  part3Responses: Record<string, string>;
  attempt?: SpeakingAttempt;
}): SpeakingGradingReport {
  const allSpeakingText = [
    ...Object.values(input.part1Responses),
    input.part2Response,
    ...Object.values(input.part3Responses),
  ].join(' ');
  if (allSpeakingText.trim()) {
    processAndRecordSubmission(allSpeakingText, 'Speaking');
  }

  const evaluation = evaluateSpeakingTranscripts({
    test: input.test,
    part1Responses: input.part1Responses,
    part2Response: input.part2Response,
    part3Responses: input.part3Responses,
  });

  const criteria: SpeakingCriterionScores = {
    fluencyAndCoherence: evaluation.fluencyAndCoherence,
    lexicalResource: evaluation.lexicalResource,
    grammaticalRangeAndAccuracy: evaluation.grammaticalRangeAndAccuracy,
    pronunciation: null,
  };

  const overallBand = calculateSpeakingOverallBandFromAssessable(criteria);
  const assessmentConfidence: AssessmentConfidence =
    evaluation.effectiveWordCount === 0
      ? 'insufficient'
      : evaluation.effectiveWordCount < 75
        ? 'low'
        : evaluation.partDetails.filter((p) => p.wordCount > 0).length >= 3 &&
            evaluation.effectiveWordCount >= 180
          ? 'high'
          : 'moderate';

  const performanceBadge = getPerformanceBadge(overallBand, assessmentConfidence);

  const comments = generateSpeakingExaminerComments({
    overallBand,
    criteria,
    evaluation,
  });

  const criterionConfidence = {
    fluencyAndCoherence: assessmentConfidence,
    lexicalResource: assessmentConfidence,
    grammaticalRangeAndAccuracy: assessmentConfidence,
    pronunciation: 'not_assessed' as const,
  };

  const partsAnswered = evaluation.partDetails.filter((p) => p.wordCount > 0).length;
  const criterionEvidence = {
    fluencyAndCoherence: `${evaluation.totalWordCount} words across ${partsAnswered}/3 Speaking parts; ${evaluation.sentenceCount} spoken sentences analyzed for discourse flow and hesitation markers.`,
    lexicalResource: `${evaluation.uniqueWordCount} unique lexical words (diversity ${Math.round(evaluation.lexicalDiversity * 100)}%); checked for paraphrasing, natural spoken idioms, and repetition.`,
    grammaticalRangeAndAccuracy: `Evaluated tense consistency, clause variety, and grammatical slips across ${evaluation.sentenceCount} transcribed sentences.`,
    pronunciation:
      'Not assessed from text transcripts — phonological clarity, stress, and intonation require acoustic audio evaluation.',
  };

  return {
    modelUsed: LOCAL_GRADING_DISPLAY_NAME,
    gradedAt: new Date().toISOString(),
    overallBand,
    performanceBadge,
    assessmentConfidence,
    wordCount: evaluation.totalWordCount,
    sentenceCount: evaluation.sentenceCount,
    paragraphCount: evaluation.partDetails.filter((p) => p.wordCount > 0).length,
    uniqueWordCount: evaluation.uniqueWordCount,
    lexicalDiversity: evaluation.lexicalDiversity,
    warnings: evaluation.warnings,
    repetitionWarnings: evaluation.repetitionWarnings,
    notice: ASSESSMENT_NOTICE,
    criteria,
    criterionConfidence,
    criterionEvidence,
    pronunciationNotes: comments.pronunciationNotes,
    overallFeedback: comments.overallFeedback,
    strengths: evaluation.strengths,
    areasToImprove: evaluation.areasToImprove,
    partFeedback: evaluation.partDetails.map((p) => p.feedback),
    corrections: evaluation.corrections,
    vocabularyImprovements: evaluation.vocabularyImprovements,
    grammarCorrections: evaluation.grammarCorrections,
    sentenceImprovements: comments.sentenceImprovements,
    examinerFinalComments: comments.examinerFinalComments,
  };
}

export { ASSESSMENT_NOTICE };
