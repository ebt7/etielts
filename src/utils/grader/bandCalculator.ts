import type {
  AssessmentConfidence,
  CriterionConfidence,
  SpeakingCriterionScores,
  WritingCriterionScores,
} from '../../types/ielts';
import type { CoherenceAnalysisResult } from './coherenceAnalyzer';
import type { GrammarAnalysisResult } from './grammarAnalyzer';
import type { TaskAnalysisResult } from './taskAnalyzer';
import type { TextAnalysisResult } from './textAnalyzer';
import type { VocabularyAnalysisResult } from './vocabularyAnalyzer';

/**
 * Rounds any numeric score to the nearest official IELTS 0.5 band increment,
 * strictly clamped to [1.0, 9.0] for graded assessments.
 */
export function roundToAssessmentBand(score: number): number {
  if (!Number.isFinite(score)) return 1.0;
  const clamped = Math.max(1.0, Math.min(9.0, score));
  return Math.round(clamped * 2) / 2;
}

export function getPerformanceBadge(band: number, confidence: AssessmentConfidence): string {
  if (confidence === 'insufficient' || band < 2.0) return 'Insufficient Evidence';
  if (band >= 8.5) return 'Very Good to Expert User';
  if (band >= 7.5) return 'Very Good User';
  if (band >= 6.5) return 'Competent to Good User';
  if (band >= 5.5) return 'Modest to Competent User';
  if (band >= 4.0) return 'Limited User';
  return 'Foundation Builder';
}

export function calculateWritingTaskCriteria(opts: {
  text: TextAnalysisResult;
  task: TaskAnalysisResult;
  coherence: CoherenceAnalysisResult;
  vocabulary: VocabularyAnalysisResult;
  grammar: GrammarAnalysisResult;
}): {
  criteria: WritingCriterionScores;
  taskBand: number;
  confidence: AssessmentConfidence;
  criterionConfidence: Record<keyof WritingCriterionScores, CriterionConfidence>;
  criterionEvidence: Record<keyof WritingCriterionScores, string>;
} {
  const { text, task, coherence, vocabulary, grammar } = opts;

  if (text.effectiveWordCount === 0) {
    const zeroCriteria: WritingCriterionScores = {
      taskAchievementOrResponse: 1.0,
      coherenceAndCohesion: 1.0,
      lexicalResource: 1.0,
      grammaticalRangeAndAccuracy: 1.0,
    };
    const noEvidence =
      'No original candidate text was available to evaluate this criterion.';
    return {
      criteria: zeroCriteria,
      taskBand: 1.0,
      confidence: 'insufficient',
      criterionConfidence: {
        taskAchievementOrResponse: 'insufficient',
        coherenceAndCohesion: 'insufficient',
        lexicalResource: 'insufficient',
        grammaticalRangeAndAccuracy: 'insufficient',
      },
      criterionEvidence: {
        taskAchievementOrResponse: noEvidence,
        coherenceAndCohesion: noEvidence,
        lexicalResource: noEvidence,
        grammaticalRangeAndAccuracy: noEvidence,
      },
    };
  }

  let ta = task.scoreEstimate;
  let cc = coherence.scoreEstimate;
  let lr = vocabulary.scoreEstimate;
  let gra = grammar.scoreEstimate;

  // Enforce strict holistic integrity caps across all 4 criteria when response is severely limited or off-topic
  if (text.effectiveWordCount < 30) {
    ta = Math.min(ta, 2.5);
    cc = Math.min(cc, 2.5);
    lr = Math.min(lr, 3.0);
    gra = Math.min(gra, 3.0);
  } else if (text.effectiveWordCount < 75) {
    ta = Math.min(ta, 4.5);
    cc = Math.min(cc, 4.5);
    lr = Math.min(lr, 5.0);
    gra = Math.min(gra, 5.0);
  }

  if (task.isOffTopic) {
    ta = Math.min(ta, 4.0);
    cc = Math.min(cc, 5.5);
  }

  if (text.copiedRatio >= 0.4) {
    ta = Math.min(ta, 4.0);
    lr = Math.min(lr, 4.0);
    gra = Math.min(gra, 4.5);
  }

  const criteria: WritingCriterionScores = {
    taskAchievementOrResponse: roundToAssessmentBand(ta),
    coherenceAndCohesion: roundToAssessmentBand(cc),
    lexicalResource: roundToAssessmentBand(lr),
    grammaticalRangeAndAccuracy: roundToAssessmentBand(gra),
  };

  const taskBand = roundToAssessmentBand(
    (criteria.taskAchievementOrResponse +
      criteria.coherenceAndCohesion +
      criteria.lexicalResource +
      criteria.grammaticalRangeAndAccuracy) /
      4
  );

  const minWords = task.minimumWords;
  const confidence: AssessmentConfidence =
    text.effectiveWordCount < 35
      ? 'insufficient'
      : text.effectiveWordCount < Math.round(minWords * 0.7) || task.isOffTopic
        ? 'low'
        : text.effectiveWordCount >= minWords && text.paragraphCount >= 3
          ? 'high'
          : 'moderate';

  const criterionConfidence: Record<
    keyof WritingCriterionScores,
    CriterionConfidence
  > = {
    taskAchievementOrResponse: confidence,
    coherenceAndCohesion:
      text.paragraphCount <= 1 && text.effectiveWordCount >= 40
        ? 'moderate'
        : confidence,
    lexicalResource: confidence,
    grammaticalRangeAndAccuracy: confidence,
  };

  const criterionEvidence: Record<keyof WritingCriterionScores, string> = {
    taskAchievementOrResponse:
      task.taskNumber === 1
        ? `${text.effectiveWordCount} original words (target ${minWords}+), overview ${task.hasOverview ? 'present' : 'missing'}, ${task.visualDataMatchCount} visual figures/years & ${task.visualLabelMatchCount} chart labels referenced.`
        : `${text.effectiveWordCount} original words (target ${minWords}+), topic alignment ${Math.round(task.topicRelevance * 100)}%, supporting examples ${task.hasSupportingExamples ? 'present' : 'limited'}.`,
    coherenceAndCohesion: `${text.paragraphCount} paragraph(s), ${coherence.uniqueLinkerCount} distinct linking devices (${coherence.linkerOveruse ? 'over-reliance flagged' : 'balanced usage'}), ${Math.round(coherence.adjacentLexicalFlow * 100)}% sentence-to-sentence referential/lexical flow.`,
    lexicalResource: `${text.uniqueWordCount} unique lexical words (diversity index ${Math.round(vocabulary.lexicalDiversity * 100)}%), ${vocabulary.academicWordCount} academic items, ${text.spellingMistakes.length} spelling & ${vocabulary.collocationErrors.length} collocation error(s).`,
    grammaticalRangeAndAccuracy: `${grammar.complexStructureCount} verified complex structure(s) across ${text.sentenceCount} sentences, ${grammar.errorCount} grammar/punctuation issue(s) (${grammar.errorRatePer100Words} per 100 words).`,
  };

  return {
    criteria,
    taskBand,
    confidence,
    criterionConfidence,
    criterionEvidence,
  };
}

export function calculateWritingOverallBand(
  task1Band: number,
  task2Band: number
): number {
  return roundToAssessmentBand((task1Band + 2 * task2Band) / 3);
}

/**
 * Computes Speaking Overall Band across the 3 transcript-assessable criteria
 * (Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy),
 * strictly excluding Pronunciation when Pronunciation is null ("Not Assessed").
 */
export function calculateSpeakingOverallBandFromAssessable(
  criteria: SpeakingCriterionScores
): number {
  const numericValues = [
    criteria.fluencyAndCoherence,
    criteria.lexicalResource,
    criteria.grammaticalRangeAndAccuracy,
  ];
  if (typeof criteria.pronunciation === 'number' && Number.isFinite(criteria.pronunciation)) {
    numericValues.push(criteria.pronunciation);
  }
  const avg =
    numericValues.reduce((sum, n) => sum + roundToAssessmentBand(n), 0) /
    numericValues.length;
  return roundToAssessmentBand(avg);
}
