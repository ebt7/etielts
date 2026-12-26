import type {
  AssessmentConfidence,
  ExaminerFinalComments,
  GrammarCorrectionItem,
  SentenceImprovementItem,
  SpeakingCriterionScores,
  VocabularyImprovementItem,
  WritingCriterionScores,
  WritingInlineCorrection,
  WritingParagraphImprovement,
} from '../../types/ielts';
import type { CoherenceAnalysisResult } from './coherenceAnalyzer';
import type { GrammarAnalysisResult } from './grammarAnalyzer';
import type { SpeakingTranscriptEvaluation } from './speakingAnalyzer';
import type { TaskAnalysisResult } from './taskAnalyzer';
import type { TextAnalysisResult } from './textAnalyzer';
import type { VocabularyAnalysisResult } from './vocabularyAnalyzer';

export const ASSESSMENT_NOTICE =
  'ET IELTS Smart Grader provides an automated practice assessment based on linguistic and structural indicators. Scores are estimates and may differ from real IELTS examiner scores.';

function upgradeSentencePhrase(sentence: string): {
  improvedSentence: string;
  reason: string;
} | null {
  let updated = sentence.trim();
  const changes: string[] = [];

  const replacements: Array<{
    regex: RegExp;
    replacement: string | ((m: string, ...args: string[]) => string);
    reason: string;
  }> = [
    {
      regex: /\b(?:very\s+|really\s+)?good\s+(impact|effect|influence|result|outcome|solution|habit|approach)\b/i,
      replacement: (_m, noun) => `beneficial ${noun.toLowerCase()}`,
      reason: 'Replaced vague modifier "good" with the stronger academic collocation "beneficial".',
    },
    {
      regex: /\b(?:very\s+|really\s+)?bad\s+(impact|effect|influence|consequence|problem|situation|habit)\b/i,
      replacement: (_m, noun) => `detrimental ${noun.toLowerCase()}`,
      reason: 'Replaced basic modifier "bad" with the formal collocation "detrimental".',
    },
    {
      regex: /\b(?:very\s+|really\s+)important\b/i,
      replacement: 'crucial',
      reason: 'Upgraded "very/really important" to a more concise academic adjective ("crucial").',
    },
    {
      regex: /\bbig\s+(increase|rise|drop|decline|difference|gap|problem|challenge|impact)\b/i,
      replacement: (_m, noun) => `substantial ${noun.toLowerCase()}`,
      reason: 'Used "substantial" instead of "big" for precise academic register.',
    },
    {
      regex: /\ba\s+lot\s+of\s+(time|money|effort|energy|pollution|water|traffic|information|work)\b/i,
      replacement: (_m, noun) => `a considerable amount of ${noun.toLowerCase()}`,
      reason: 'Replaced informal quantifier "a lot of" with "a considerable amount of".',
    },
    {
      regex: /\ba\s+lot\s+of\s+([a-z]+s)\b/i,
      replacement: (_m, noun) => `a substantial number of ${noun.toLowerCase()}`,
      reason: 'Replaced informal quantifier "a lot of" with "a substantial number of".',
    },
    {
      regex: /\bkids\b/gi,
      replacement: 'children',
      reason: 'Used formal academic noun "children" instead of colloquial "kids".',
    },
    {
      regex: /\b(many|several|different|some|these|those)\s+things\b/i,
      replacement: (_m, det) => `${det} aspects`,
      reason: 'Replaced vague noun "things" with the more specific noun "aspects".',
    },
    {
      regex: /\bdespite\s+of\b/gi,
      replacement: 'Despite',
      reason: 'Corrected preposition usage ("Despite" without "of").',
    },
    {
      regex: /\bi\s+am\s+agree\b/gi,
      replacement: 'I agree',
      reason: 'Removed unnecessary auxiliary "am" before main verb "agree".',
    },
    {
      regex: /\b(people|students|children|governments|countries)\s+is\b/i,
      replacement: (_m, subj) => `${subj} are`,
      reason: 'Aligned subject-verb agreement to plural "are".',
    },
  ];

  for (const rule of replacements) {
    if (rule.regex.test(updated)) {
      updated = updated.replace(
        rule.regex,
        rule.replacement as (...args: string[]) => string
      );
      changes.push(rule.reason);
    }
  }

  // Capitalize initial character cleanly
  if (updated.length > 0 && /^[a-z]/.test(updated)) {
    updated = updated.charAt(0).toUpperCase() + updated.slice(1);
    if (changes.length === 0) {
      changes.push('Capitalized sentence opening for formal punctuation accuracy.');
    }
  }

  if (updated === sentence.trim() || changes.length === 0) {
    return null;
  }

  return {
    improvedSentence: updated,
    reason: changes.slice(0, 2).join(' '),
  };
}

export function generateWritingTaskFeedback(opts: {
  taskNumber: 1 | 2;
  taskBand: number;
  confidence: AssessmentConfidence;
  criteria: WritingCriterionScores;
  text: TextAnalysisResult;
  task: TaskAnalysisResult;
  coherence: CoherenceAnalysisResult;
  vocabulary: VocabularyAnalysisResult;
  grammar: GrammarAnalysisResult;
  promptText: string;
}): {
  warnings: string[];
  strengths: string[];
  areasToImprove: string[];
  inlineCorrections: WritingInlineCorrection[];
  vocabularyImprovements: VocabularyImprovementItem[];
  grammarCorrections: GrammarCorrectionItem[];
  sentenceImprovements: SentenceImprovementItem[];
  paragraphImprovements: WritingParagraphImprovement[];
  examinerSummary: string;
  examinerFinalComments: ExaminerFinalComments;
} {
  const {
    taskNumber,
    taskBand,
    criteria,
    text,
    task,
    coherence,
    vocabulary,
    grammar,
  } = opts;

  const warnings: string[] = [...task.warnings];
  if (coherence.linkerOveruse) {
    warnings.push(
      'Frequent mechanical sentence starters (e.g., "Firstly,", "Moreover,") were detected. Vary cohesion using pronouns, relative clauses, and natural lexical links.'
    );
  }
  if (coherence.contradictionWarnings.length > 0) {
    warnings.push(...coherence.contradictionWarnings);
  }
  if (vocabulary.repetitionSeverity === 'moderate' || vocabulary.repetitionSeverity === 'severe') {
    warnings.push(
      `Noticeable word repetition (${vocabulary.repeatedWords
        .slice(0, 3)
        .map((r) => `"${r.word}" ×${r.count}`)
        .join(', ')}) lowers Lexical Resource.`
    );
  }

  const strengths: string[] = [];
  const areasToImprove: string[] = [];

  if (text.effectiveWordCount === 0) {
    areasToImprove.push(
      `Complete Task ${taskNumber} with at least ${task.minimumWords} words of original writing.`
    );
    return {
      warnings,
      strengths: [],
      areasToImprove,
      inlineCorrections: [],
      vocabularyImprovements: [],
      grammarCorrections: [],
      sentenceImprovements: [],
      paragraphImprovements: [],
      examinerSummary: `No original text was submitted for Task ${taskNumber}.`,
      examinerFinalComments: {
        whyThisScore: `Task ${taskNumber} received Band 1.0 because no original response was available for evaluation.`,
        limitingFactors: 'Missing or prompt-copied submission prevents criterion assessment.',
        fixFirst: `Draft a full response in your own words targeting ${task.minimumWords}+ words.`,
        practiceNext:
          taskNumber === 1
            ? 'Outline an introduction paraphrase, a clear Overview paragraph, and two grouped data paragraphs.'
            : 'Plan a four-paragraph essay with a clear thesis, two developed body paragraphs with examples, and a concise conclusion.',
      },
    };
  }

  // Strengths
  if (task.meetsMinimumWords) {
    strengths.push(
      `Meets the recommended Task ${taskNumber} word count (${text.rawWordCount} words written against ${task.minimumWords}+ target).`
    );
  } else {
    areasToImprove.push(
      `Expand Task ${taskNumber} to at least ${task.minimumWords} words (currently ${text.rawWordCount} words) to support fuller development.`
    );
  }

  if (taskNumber === 1) {
    if (task.hasOverview) {
      strengths.push('Includes an explicit overview summarizing the main visual trend or key feature.');
    } else {
      areasToImprove.push(
        'Add a dedicated "Overall" overview paragraph highlighting the highest/lowest figures or main shift without listing every detail.'
      );
    }
    if (task.visualDataMatchCount >= 2) {
      strengths.push(
        `Incorporates accurate reference figures/years from the stimulus (${task.visualDataMatchCount} matched data points).`
      );
    }
    if (task.hasDataComparison) {
      strengths.push('Uses comparative language ("whereas", "higher than", "compared with") to group key features.');
    }
  } else {
    if (task.hasClearPosition) {
      strengths.push('Establishes a clear personal position aligned with the essay prompt.');
    } else {
      areasToImprove.push('State your thesis and position explicitly in the introduction and conclusion.');
    }
    if (task.hasSupportingExamples) {
      strengths.push('Supports main arguments with concrete explanations or illustrative examples.');
    } else {
      areasToImprove.push('Add specific real-world examples ("For example...", "For instance...") inside each body paragraph.');
    }
  }

  if (coherence.paragraphCount >= 3 && !coherence.hasSingleParagraphProblem) {
    strengths.push(
      `Organized into ${coherence.paragraphCount} distinct paragraphs creating clear visual progression.`
    );
  } else if (coherence.hasSingleParagraphProblem) {
    areasToImprove.push(
      'Break your response into 4 clear paragraphs (Introduction, Overview/Body 1, Body 2, Conclusion) instead of a single wall of text.'
    );
  }

  if (vocabulary.academicWordCount >= 8 && vocabulary.lexicalDiversity >= 0.58) {
    strengths.push(
      `Shows strong academic lexical variety (${text.uniqueWordCount} unique words, ${vocabulary.academicWordCount} academic vocabulary items).`
    );
  } else if (vocabulary.repetitionSeverity !== 'none') {
    areasToImprove.push(
      `Reduce repetition of words such as ${vocabulary.repeatedWords
        .slice(0, 3)
        .map((r) => `"${r.word}"`)
        .join(', ')} by using synonyms or referencing pronouns.`
    );
  }

  if (grammar.complexStructureCount >= 3 && grammar.errorRatePer100Words < 2.0) {
    strengths.push(
      `Combines complex clause structures (${grammar.complexStructureCount} verified complex sentences) with solid grammatical control.`
    );
  } else if (grammar.errorCount > 0 || grammar.runOnCount > 0) {
    areasToImprove.push(
      `Address grammatical and clause-boundary issues (${grammar.errorCount} error(s) detected, including ${grammar.runOnCount} overly long run-on sentence(s)).`
    );
  }

  if (text.spellingMistakes.length > 0) {
    areasToImprove.push(
      `Proofread common spelling errors (${text.spellingMistakes
        .slice(0, 3)
        .map((s) => `"${s.misspelled}" → "${s.correction}"`)
        .join(', ')}).`
    );
  }

  // Merge inline corrections without duplicate original spans
  const inlineCorrections: WritingInlineCorrection[] = [];
  const usedOriginals = new Set<string>();
  const pushInline = (item: WritingInlineCorrection) => {
    const key = item.original.trim().toLowerCase();
    if (key.length < 2 || usedOriginals.has(key) || inlineCorrections.length >= 10) {
      return;
    }
    usedOriginals.add(key);
    inlineCorrections.push(item);
  };

  for (const sp of text.spellingMistakes) {
    pushInline({
      original: sp.misspelled,
      suggestion: sp.correction,
      category: 'spelling',
      explanation: `Correct spelling to "${sp.correction}".`,
    });
  }
  for (const gc of grammar.inlineCorrections) pushInline(gc);
  for (const cc of coherence.inlineCohesionCorrections) pushInline(cc);
  for (const vi of vocabulary.improvements) {
    pushInline({
      original: vi.original,
      suggestion: vi.betterAlternative,
      category: 'vocabulary',
      explanation: vi.explanation,
    });
  }

  // Grammar corrections table (combines grammar rules + spelling + punctuation)
  const grammarCorrections: GrammarCorrectionItem[] = [
    ...grammar.corrections,
  ];
  for (const sp of text.spellingMistakes) {
    if (grammarCorrections.length >= 10) break;
    const escaped = sp.misspelled.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    grammarCorrections.push({
      originalSentence: sp.sentence,
      correctedSentence: sp.sentence.replace(
        new RegExp(`\\b${escaped}\\b`, 'i'),
        sp.correction
      ),
      explanation: `Spelling correction: replace "${sp.misspelled}" with "${sp.correction}".`,
      category: 'spelling',
    });
  }

  // Sentence improvements built from real candidate sentences
  const sentenceImprovements: SentenceImprovementItem[] = [];
  for (const s of text.sentences) {
    if (sentenceImprovements.length >= 4) break;
    const upgraded = upgradeSentencePhrase(s.text);
    if (upgraded) {
      sentenceImprovements.push({
        originalSentence: s.text,
        improvedSentence: upgraded.improvedSentence,
        reason: upgraded.reason,
      });
    }
  }
  if (sentenceImprovements.length === 0 && text.sentences.length > 0) {
    const shortSent = text.sentences.find(
      (s) => s.wordCount >= 4 && s.wordCount <= 9
    );
    if (shortSent) {
      sentenceImprovements.push({
        originalSentence: shortSent.text,
        improvedSentence: `${shortSent.text.replace(/[.!?]+$/, '')}, which directly shapes the overall outcome.`,
        reason:
          'Extending brief simple sentences with a non-defining relative clause ("which...") boosts Grammatical Range.',
      });
    }
  }

  // Paragraph improvements for weak paragraphs (e.g., short, missing overview, or containing errors)
  const paragraphImprovements: WritingParagraphImprovement[] = [];
  for (const para of text.paragraphs) {
    if (paragraphImprovements.length >= 2) break;
    let rewrittenText = para.text;
    for (const sp of text.spellingMistakes) {
      const esc = sp.misspelled.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      rewrittenText = rewrittenText.replace(
        new RegExp(`\\b${esc}\\b`, 'gi'),
        sp.correction
      );
    }
    const upgradedPara = upgradeSentencePhrase(rewrittenText);
    const hasChanges = upgradedPara !== null || rewrittenText !== para.text;
    const isShortPara = para.wordCount < (taskNumber === 1 ? 35 : 50);

    if (hasChanges || isShortPara) {
      const finalRewrite = upgradedPara ? upgradedPara.improvedSentence : rewrittenText;
      paragraphImprovements.push({
        paragraphIndex: para.index,
        originalParagraph: para.text,
        weaknessSummary: isShortPara
          ? `Paragraph ${para.index} is concise (${para.wordCount} words); develop it with concrete evidence or comparisons.`
          : 'Vocabulary precision and grammatical control can be tightened for Band 8.0+ academic style.',
        band8Rewrite: isShortPara && !hasChanges
          ? `${finalRewrite.replace(/[.!?]+$/, '')}, a pattern that highlights a clear contrast across the key categories examined.`
          : finalRewrite,
      });
    }
  }

  // Identify lowest criterion for targeted final examiner guidance
  const criterionEntries: Array<{ key: string; label: string; score: number }> = [
    {
      key: 'ta',
      label: taskNumber === 1 ? 'Task Achievement' : 'Task Response',
      score: criteria.taskAchievementOrResponse,
    },
    {
      key: 'cc',
      label: 'Coherence & Cohesion',
      score: criteria.coherenceAndCohesion,
    },
    {
      key: 'lr',
      label: 'Lexical Resource',
      score: criteria.lexicalResource,
    },
    {
      key: 'gra',
      label: 'Grammatical Range & Accuracy',
      score: criteria.grammaticalRangeAndAccuracy,
    },
  ];
  criterionEntries.sort((a, b) => a.score - b.score);
  const weakest = criterionEntries[0];
  const strongest = criterionEntries[criterionEntries.length - 1];

  const examinerSummary = `Task ${taskNumber} achieved an estimated Band ${taskBand.toFixed(1)} (${text.effectiveWordCount} original words across ${text.paragraphCount} paragraph${text.paragraphCount === 1 ? '' : 's'}). Strongest performance in ${strongest.label} (${strongest.score.toFixed(1)}), while ${weakest.label} (${weakest.score.toFixed(1)}) currently holds back the overall task score.`;

  const examinerFinalComments: ExaminerFinalComments = {
    whyThisScore: examinerSummary,
    limitingFactors:
      areasToImprove[0] ??
      `Further refinement in ${weakest.label} (Band ${weakest.score.toFixed(1)}) is needed to move smoothly into the next half-band.`,
    fixFirst:
      areasToImprove[1] ??
      areasToImprove[0] ??
      'Eliminate small article/agreement slips and strengthen topic-specific academic collocations.',
    practiceNext:
      taskNumber === 1
        ? 'Practise grouping related chart data into two balanced body paragraphs preceded by a concise 2-sentence Overview.'
        : 'Outline both body paragraphs before typing so every topic sentence is backed by a clear causal chain and a concrete example.',
  };

  return {
    warnings,
    strengths: strengths.slice(0, 4),
    areasToImprove: areasToImprove.slice(0, 4),
    inlineCorrections,
    vocabularyImprovements: vocabulary.improvements,
    grammarCorrections,
    sentenceImprovements,
    paragraphImprovements,
    examinerSummary,
    examinerFinalComments,
  };
}

export function generateSpeakingExaminerComments(opts: {
  overallBand: number;
  criteria: SpeakingCriterionScores;
  evaluation: SpeakingTranscriptEvaluation;
}): {
  overallFeedback: string;
  pronunciationNotes: string;
  sentenceImprovements: SentenceImprovementItem[];
  examinerFinalComments: ExaminerFinalComments;
} {
  const { overallBand, criteria, evaluation } = opts;

  const pronunciationNotes =
    'Pronunciation is marked "Not Assessed" because transcript-only evaluation analyzes written text rather than audio phonology. Syllable stress, vowel clarity, connected speech, and intonation can only be judged from live or recorded audio.';

  const sentenceImprovements: SentenceImprovementItem[] = [];
  for (const item of evaluation.sentencePool) {
    if (sentenceImprovements.length >= 4) break;
    const upgraded = upgradeSentencePhrase(item.sentence);
    if (upgraded) {
      sentenceImprovements.push({
        partNumber: item.partNumber,
        originalSentence: item.sentence,
        improvedSentence: upgraded.improvedSentence,
        reason: upgraded.reason,
      });
    }
  }
  if (sentenceImprovements.length === 0) {
    const briefTurn = evaluation.sentencePool.find(
      (s) => s.sentence.split(/\s+/).length >= 4 && s.sentence.split(/\s+/).length <= 8
    );
    if (briefTurn) {
      sentenceImprovements.push({
        partNumber: briefTurn.partNumber,
        originalSentence: briefTurn.sentence,
        improvedSentence: `To be honest, ${briefTurn.sentence.charAt(0).toLowerCase() + briefTurn.sentence.slice(1).replace(/[.!?]+$/, '')}, mainly because it gives me a genuine sense of balance.`,
        reason:
          'Adding a natural conversational opener ("To be honest...") and a causal extension raises Fluency & Coherence.',
      });
    }
  }

  const assessable = [
    { label: 'Fluency & Coherence', score: criteria.fluencyAndCoherence },
    { label: 'Lexical Resource', score: criteria.lexicalResource },
    { label: 'Grammatical Range & Accuracy', score: criteria.grammaticalRangeAndAccuracy },
  ].sort((a, b) => a.score - b.score);

  const weakest = assessable[0];
  const strongest = assessable[assessable.length - 1];

  const overallFeedback =
    evaluation.totalWordCount === 0
      ? 'No spoken responses were submitted. Record or type answers across Parts 1, 2, and 3 to receive a Band assessment.'
      : `Estimated Speaking Band ${overallBand.toFixed(1)} across ${evaluation.totalWordCount} transcribed words (calculated from Fluency & Coherence, Lexical Resource, and Grammatical Range & Accuracy; Pronunciation is Not Assessed from text transcripts). Strongest area: ${strongest.label} (${strongest.score.toFixed(1)}).`;

  const examinerFinalComments: ExaminerFinalComments = {
    whyThisScore: overallFeedback,
    limitingFactors:
      evaluation.areasToImprove[0] ??
      `${weakest.label} (${weakest.score.toFixed(1)}) is the primary criterion limiting a higher band.`,
    fixFirst:
      evaluation.repetitionWarnings[0] ??
      evaluation.areasToImprove[1] ??
      'Extend Part 2 and Part 3 answers with personal examples, contrasts, and natural spoken transitions.',
    practiceNext:
      'Use the 1-minute Part 2 timer to jot 4 keyword triggers (past context, specific moment, challenge, reflection) and speak continuously for a full 2 minutes, then review your audio playback for pronunciation rhythm.',
  };

  return {
    overallFeedback,
    pronunciationNotes,
    sentenceImprovements,
    examinerFinalComments,
  };
}
