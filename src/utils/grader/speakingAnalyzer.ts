import type {
  SpeakingCorrection,
  SpeakingPartFeedback,
  SpeakingQuestionItem,
  SpeakingTest,
} from '../../types/ielts';
import { getPartQuestionsWithTopic } from '../speakingEngine';
import { analyzeCoherence } from './coherenceAnalyzer';
import { analyzeGrammar } from './grammarAnalyzer';
import { analyzeText, STOP_WORDS, simpleStem } from './textAnalyzer';
import { analyzeVocabulary } from './vocabularyAnalyzer';

export interface SpeakingPartEvaluationDetail {
  partNumber: 1 | 2 | 3;
  wordCount: number;
  answeredCount: number;
  totalExpected: number;
  fluencyScore: number;
  lexicalScore: number;
  grammarScore: number;
  partBand: number;
  parrotedRatio: number;
  fillerCount: number;
  feedback: SpeakingPartFeedback;
  corrections: SpeakingCorrection[];
}

export interface SpeakingTranscriptEvaluation {
  totalWordCount: number;
  effectiveWordCount: number;
  sentenceCount: number;
  uniqueWordCount: number;
  lexicalDiversity: number;
  fluencyAndCoherence: number;
  lexicalResource: number;
  grammaticalRangeAndAccuracy: number;
  partDetails: SpeakingPartEvaluationDetail[];
  corrections: SpeakingCorrection[];
  repetitionWarnings: string[];
  warnings: string[];
  vocabularyImprovements: ReturnType<typeof analyzeVocabulary>['improvements'];
  grammarCorrections: ReturnType<typeof analyzeGrammar>['corrections'];
  sentencePool: Array<{ partNumber: 1 | 2 | 3; sentence: string }>;
  strengths: string[];
  areasToImprove: string[];
}

const DISCOURSE_MARKERS_SPEAKING = [
  'well', 'actually', 'to be honest', 'honestly', 'personally', 'in fact',
  'for example', 'for instance', 'such as', 'because', 'since', 'so',
  'however', 'although', 'on the other hand', 'as a result', 'especially',
  'particularly', 'generally', 'usually', 'nowadays', 'moreover', 'overall',
  'in my opinion', 'from my perspective', 'having said that', 'that said',
];

function countFillers(text: string): number {
  const matches = text.match(/\b(?:um+|uh+|er+|erm+|hmm+)\b/gi) ?? [];
  const likeFillers = text.match(/,\s*like\s*,/gi) ?? [];
  const youKnow = text.match(/\byou know\b/gi) ?? [];
  return (
    matches.length +
    likeFillers.length +
    Math.max(0, youKnow.length - 1)
  );
}

function measurePromptParroting(response: string, prompt: string): number {
  const rTokens = response
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !STOP_WORDS.has(w))
    .map(simpleStem);
  if (rTokens.length === 0) return 0;

  const pSet = new Set(
    prompt
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4 && !STOP_WORDS.has(w))
      .map(simpleStem)
  );
  if (pSet.size === 0) return 0;

  const overlap = rTokens.filter((t) => pSet.has(t)).length;
  return Number((overlap / rTokens.length).toFixed(3));
}

function countNaturalConnectors(text: string): number {
  const lower = text.toLowerCase();
  return DISCOURSE_MARKERS_SPEAKING.filter((m) => lower.includes(m)).length;
}

function scoreSpeakingPart(opts: {
  partNumber: 1 | 2 | 3;
  responses: Array<{ prompt: string; answer: string }>;
  targetWordsPerTurn: number;
  isNarrativePastCue?: boolean;
}): SpeakingPartEvaluationDetail {
  const nonEmpty = opts.responses.filter((r) => r.answer.trim().length > 0);
  const combinedText = nonEmpty.map((r) => r.answer.trim()).join('\n');
  const combinedPrompts = opts.responses.map((r) => r.prompt).join(' ');

  const textStats = analyzeText(combinedText, combinedPrompts);
  const vocab = analyzeVocabulary(textStats, {
    mode: 'speaking',
    promptText: combinedPrompts,
  });
  const coherence = analyzeCoherence(textStats, { mode: 'speaking' });
  const grammar = analyzeGrammar(textStats, { mode: 'speaking' });

  const fillerCount = countFillers(combinedText);
  const discourseCount = countNaturalConnectors(combinedText);

  let parrotedRatio = 0;
  if (nonEmpty.length > 0) {
    const avgParrot =
      nonEmpty.reduce(
        (sum, r) => sum + measurePromptParroting(r.answer, r.prompt),
        0
      ) / nonEmpty.length;
    parrotedRatio = Number(avgParrot.toFixed(3));
  }

  const corrections: SpeakingCorrection[] = [];
  for (const gc of grammar.inlineCorrections.slice(0, 3)) {
    corrections.push({
      partNumber: opts.partNumber,
      original: gc.original,
      suggestion: gc.suggestion,
      category: 'grammar',
      explanation: gc.explanation,
    });
  }
  for (const vc of vocab.improvements.slice(0, 2)) {
    corrections.push({
      partNumber: opts.partNumber,
      original: vc.original,
      suggestion: vc.betterAlternative,
      category: 'vocabulary',
      explanation: vc.explanation,
    });
  }
  for (const cliche of vocab.clichePhrasesFound.slice(0, 1)) {
    corrections.push({
      partNumber: opts.partNumber,
      original: cliche,
      suggestion: 'Use natural conversational phrasing instead of memorized idioms',
      category: 'fluency',
      explanation:
        'Examiners recognize memorized speaking templates; state your point directly in natural everyday phrasing.',
    });
  }

  if (textStats.effectiveWordCount === 0) {
    return {
      partNumber: opts.partNumber,
      wordCount: 0,
      answeredCount: 0,
      totalExpected: opts.responses.length,
      fluencyScore: 1.0,
      lexicalScore: 1.0,
      grammarScore: 1.0,
      partBand: 1.0,
      parrotedRatio: 0,
      fillerCount: 0,
      feedback: {
        partNumber: opts.partNumber,
        band: 1.0,
        wordCount: 0,
        strengths: [],
        improvements: [
          `Complete Part ${opts.partNumber} responses with full spoken turns so your fluency, vocabulary, and grammar can be assessed.`,
        ],
        examinerComment: `No spoken transcript was recorded for Part ${opts.partNumber}.`,
      },
      corrections: [],
    };
  }

  const avgWordsPerAnswer = textStats.rawWordCount / Math.max(1, nonEmpty.length);
  const completionRatio = nonEmpty.length / Math.max(1, opts.responses.length);
  const lengthFit = Math.min(1, avgWordsPerAnswer / opts.targetWordsPerTurn);

  let fluency = 3.8 + lengthFit * 2.2 + completionRatio * 1.1;
  fluency += Math.min(1.1, discourseCount * 0.22);
  fluency += Math.min(0.6, coherence.adjacentLexicalFlow * 0.8);
  fluency -= Math.min(1.2, fillerCount * 0.25);
  if (parrotedRatio > 0.55) fluency -= 0.9;
  if (vocab.repetitionSeverity === 'moderate') fluency -= 0.4;
  if (vocab.repetitionSeverity === 'severe') fluency -= 0.9;

  // Check past-time narrative cue in Part 2
  let narrativeBonus = 0;
  if (opts.partNumber === 2 && opts.isNarrativePastCue) {
    const pastVerbs = (
      combinedText.match(
        /\b(was|were|had|went|visited|learned|saw|felt|spent|decided|realised|realized|tried|helped|started|became|met|made)\b/gi
      ) ?? []
    ).length;
    if (pastVerbs >= 3) narrativeBonus = 0.25;
    else if (textStats.rawWordCount >= 60) {
      fluency -= 0.35;
      corrections.push({
        partNumber: 2,
        original: 'Narrative tense control',
        suggestion: 'Use consistent past simple verbs (e.g., "went", "visited", "realised") for completed past events.',
        category: 'grammar',
        explanation:
          'This Cue Card asks about a past experience; maintaining clear past tenses strengthens accuracy.',
      });
    }
  }

  let lexical = vocab.scoreEstimate;
  if (parrotedRatio > 0.5) lexical -= 0.7;
  if (lengthFit < 0.45) lexical = Math.min(lexical, 5.0);

  let gram = grammar.scoreEstimate + narrativeBonus;
  if (lengthFit < 0.45) gram = Math.min(gram, 5.0);

  // Conservative clamping
  fluency = Math.max(1.0, Math.min(9.0, fluency));
  lexical = Math.max(1.0, Math.min(9.0, lexical));
  gram = Math.max(1.0, Math.min(9.0, gram));

  const partAvg = (fluency + lexical + gram) / 3;
  const roundedPartBand = Math.round(Math.max(1.0, Math.min(9.0, partAvg)) * 2) / 2;

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (lengthFit >= 0.8) {
    strengths.push(
      opts.partNumber === 2
        ? `Sustained Part 2 long turn (${textStats.rawWordCount} words) covering narrative detail cleanly.`
        : `Well-extended Part ${opts.partNumber} turns averaging ${Math.round(avgWordsPerAnswer)} words per question.`
    );
  } else {
    improvements.push(
      opts.partNumber === 2
        ? `Extend your Cue Card response toward 140–220 words by elaborating on examples and personal reflections.`
        : `Develop Part ${opts.partNumber} answers with a reason and brief example (aiming for ~${opts.targetWordsPerTurn}+ words per response).`
    );
  }

  if (discourseCount >= 3) {
    strengths.push('Uses natural spoken discourse markers to connect ideas smoothly.');
  } else {
    improvements.push(
      'Link ideas more naturally using spoken signposts such as "to be honest", "for instance", or "on the other hand".'
    );
  }

  if (vocab.idiomaticPhraseCount > 0 || textStats.lexicalDiversity >= 0.62) {
    strengths.push('Demonstrates varied vocabulary and natural phrasing.');
  }
  if (vocab.repetitionSeverity !== 'none') {
    improvements.push(
      `Avoid repeating words such as "${vocab.repeatedWords.slice(0, 2).map((r) => r.word).join('", "')}" across turns.`
    );
  }
  if (grammar.errorCount > 0) {
    improvements.push(
      `Review sentence accuracy (${grammar.errorCount} grammar/usage issue${grammar.errorCount === 1 ? '' : 's'} detected in Part ${opts.partNumber}).`
    );
  }
  if (fillerCount >= 3) {
    improvements.push('Reduce hesitation fillers ("um", "uh", "er") by pausing briefly between clauses.');
  }
  if (completionRatio < 1) {
    improvements.push(
      `Answered ${nonEmpty.length} of ${opts.responses.length} prompts in Part ${opts.partNumber}; complete every prompt for full coverage.`
    );
  }

  const examinerComment =
    avgWordsPerAnswer < 15
      ? `Part ${opts.partNumber} responses are too brief (${textStats.rawWordCount} words total) to demonstrate sustained fluency or grammatical range.`
      : roundedPartBand >= 7.0
        ? `Part ${opts.partNumber} shows steady spoken flow (${textStats.rawWordCount} words across ${nonEmpty.length} prompt${nonEmpty.length === 1 ? '' : 's'}) with clear organization and relevant vocabulary.`
        : `Part ${opts.partNumber} communicates core ideas (${textStats.rawWordCount} words), though greater elaboration, tighter grammar control, and fresher phrasing would raise your score.`;

  return {
    partNumber: opts.partNumber,
    wordCount: textStats.rawWordCount,
    answeredCount: nonEmpty.length,
    totalExpected: opts.responses.length,
    fluencyScore: fluency,
    lexicalScore: lexical,
    grammarScore: gram,
    partBand: roundedPartBand,
    parrotedRatio,
    fillerCount,
    feedback: {
      partNumber: opts.partNumber,
      band: roundedPartBand,
      wordCount: textStats.rawWordCount,
      strengths: strengths.slice(0, 3),
      improvements: improvements.slice(0, 3),
      examinerComment,
    },
    corrections,
  };
}

export function evaluateSpeakingTranscripts(opts: {
  test: SpeakingTest;
  part1Responses: Record<string, string>;
  part2Response: string;
  part3Responses: Record<string, string>;
}): SpeakingTranscriptEvaluation {
  const part1Questions: SpeakingQuestionItem[] = getPartQuestionsWithTopic(
    opts.test,
    1
  );
  const part3Questions: SpeakingQuestionItem[] = getPartQuestionsWithTopic(
    opts.test,
    3
  );

  const part1Pairs = part1Questions.map((q) => ({
    prompt: q.text,
    answer: opts.part1Responses[q.id] ?? '',
  }));
  const part2Title = `${opts.test.part2.cueCardTitle} ${opts.test.part2.prompts.join(' ')}`;
  const isNarrativePastCue = /\b(time when|happened|changed|learned|solved|remember|memorable|trip|event)\b/i.test(
    opts.test.part2.cueCardTitle
  );
  const part2Pairs = [{ prompt: part2Title, answer: opts.part2Response ?? '' }];
  const part3Pairs = part3Questions.map((q) => ({
    prompt: q.text,
    answer: opts.part3Responses[q.id] ?? '',
  }));

  const p1 = scoreSpeakingPart({
    partNumber: 1,
    responses: part1Pairs,
    targetWordsPerTurn: 28,
  });
  const p2 = scoreSpeakingPart({
    partNumber: 2,
    responses: part2Pairs,
    targetWordsPerTurn: 145,
    isNarrativePastCue,
  });
  const p3 = scoreSpeakingPart({
    partNumber: 3,
    responses: part3Pairs,
    targetWordsPerTurn: 48,
  });

  const combinedText = [
    ...part1Pairs.map((p) => p.answer),
    opts.part2Response ?? '',
    ...part3Pairs.map((p) => p.answer),
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join('\n\n');

  const combinedPrompts = [
    ...part1Pairs.map((p) => p.prompt),
    part2Title,
    ...part3Pairs.map((p) => p.prompt),
  ].join(' ');

  const overallText = analyzeText(combinedText, combinedPrompts);
  const overallVocab = analyzeVocabulary(overallText, {
    mode: 'speaking',
    promptText: combinedPrompts,
  });
  const overallGrammar = analyzeGrammar(overallText, { mode: 'speaking' });

  const totalWords = overallText.rawWordCount;
  const warnings: string[] = [];

  if (totalWords === 0) {
    warnings.push(
      'No Speaking transcripts were provided. Complete at least Part 1, Part 2, or Part 3 before evaluating.'
    );
    return {
      totalWordCount: 0,
      effectiveWordCount: 0,
      sentenceCount: 0,
      uniqueWordCount: 0,
      lexicalDiversity: 0,
      fluencyAndCoherence: 1.0,
      lexicalResource: 1.0,
      grammaticalRangeAndAccuracy: 1.0,
      partDetails: [p1, p2, p3],
      corrections: [],
      repetitionWarnings: [],
      warnings,
      vocabularyImprovements: [],
      grammarCorrections: [],
      sentencePool: [],
      strengths: [],
      areasToImprove: [
        'Record or enter spoken answers across Part 1, Part 2, and Part 3 to receive a full Band estimate.',
      ],
    };
  }

  // Weight criteria across attempted parts (giving Part 2 & Part 3 stronger weight per IELTS depth)
  const weights = [
    { detail: p1, w: p1.wordCount > 0 ? 1.0 : 0.2 },
    { detail: p2, w: p2.wordCount > 0 ? 1.5 : 0.35 },
    { detail: p3, w: p3.wordCount > 0 ? 1.5 : 0.35 },
  ];
  const weightSum = weights.reduce((acc, item) => acc + item.w, 0);

  let fluencyAndCoherence =
    weights.reduce((acc, item) => acc + item.detail.fluencyScore * item.w, 0) /
    weightSum;
  let lexicalResource =
    (weights.reduce((acc, item) => acc + item.detail.lexicalScore * item.w, 0) /
      weightSum +
      overallVocab.scoreEstimate) /
    2;
  let grammaticalRangeAndAccuracy =
    (weights.reduce((acc, item) => acc + item.detail.grammarScore * item.w, 0) /
      weightSum +
      overallGrammar.scoreEstimate) /
    2;

  const partsAttempted = [p1, p2, p3].filter((p) => p.wordCount > 0).length;
  if (partsAttempted < 3) {
    warnings.push(
      `Only ${partsAttempted} of 3 Speaking parts contain responses. Complete all three parts for the most accurate band estimate.`
    );
  }
  if (overallText.effectiveWordCount < 50) {
    warnings.push(
      `Total spoken transcript length is very short (${overallText.effectiveWordCount} original words). Scores are capped conservatively due to insufficient evidence.`
    );
    fluencyAndCoherence = Math.min(fluencyAndCoherence, 4.0);
    lexicalResource = Math.min(lexicalResource, 4.0);
    grammaticalRangeAndAccuracy = Math.min(grammaticalRangeAndAccuracy, 4.0);
  }
  if (overallText.copiedRatio >= 0.4) {
    warnings.push(
      'Large portions of your responses closely mirror the examiner prompt wording. Paraphrase ideas in your own words.'
    );
    lexicalResource = Math.min(lexicalResource, 4.5);
  }

  const repetitionWarnings = overallVocab.repeatedWords
    .slice(0, 4)
    .map(
      (r) =>
        `Repeated "${r.word}" ${r.count} times (${r.densityPercent}% of spoken words) — vary phrasing with natural synonyms or pronouns.`
    );
  if (overallVocab.clichePhrasesFound.length > 0) {
    repetitionWarnings.push(
      `Memorized cliché detected (${overallVocab.clichePhrasesFound.join(', ')}) — examiners prefer spontaneous conversational phrasing.`
    );
  }

  const roundHalf = (n: number) =>
    Math.round(Math.max(1.0, Math.min(9.0, n)) * 2) / 2;

  const fcBand = roundHalf(fluencyAndCoherence);
  const lrBand = roundHalf(lexicalResource);
  const graBand = roundHalf(grammaticalRangeAndAccuracy);

  const corrections = [...p1.corrections, ...p2.corrections, ...p3.corrections].slice(
    0,
    10
  );

  const sentencePool: Array<{ partNumber: 1 | 2 | 3; sentence: string }> = [];
  for (const s of analyzeText(part1Pairs.map((x) => x.answer).join(' ')).sentences) {
    sentencePool.push({ partNumber: 1, sentence: s.text });
  }
  for (const s of analyzeText(opts.part2Response ?? '').sentences) {
    sentencePool.push({ partNumber: 2, sentence: s.text });
  }
  for (const s of analyzeText(part3Pairs.map((x) => x.answer).join(' ')).sentences) {
    sentencePool.push({ partNumber: 3, sentence: s.text });
  }

  const strengths: string[] = [];
  const areasToImprove: string[] = [];

  if (fcBand >= 6.5) {
    strengths.push('Sustains connected speech with helpful discourse markers across answers.');
  } else {
    areasToImprove.push('Extend answers with specific reasons and examples so ideas flow continuously.');
  }

  if (lrBand >= 6.5) {
    strengths.push('Uses varied vocabulary and natural expressions without heavy prompt parroting.');
  } else {
    areasToImprove.push('Broaden vocabulary range and paraphrase the examiner question rather than repeating its wording.');
  }

  if (graBand >= 6.5) {
    strengths.push('Balances simple and complex clause structures with reliable tense control.');
  } else {
    areasToImprove.push('Tighten verb agreement, articles, and complex clause accuracy during spontaneous turns.');
  }

  return {
    totalWordCount: totalWords,
    effectiveWordCount: overallText.effectiveWordCount,
    sentenceCount: overallText.sentenceCount,
    uniqueWordCount: overallText.uniqueWordCount,
    lexicalDiversity: overallText.lexicalDiversity,
    fluencyAndCoherence: fcBand,
    lexicalResource: lrBand,
    grammaticalRangeAndAccuracy: graBand,
    partDetails: [p1, p2, p3],
    corrections,
    repetitionWarnings,
    warnings,
    vocabularyImprovements: overallVocab.improvements,
    grammarCorrections: overallGrammar.corrections,
    sentencePool,
    strengths,
    areasToImprove,
  };
}
