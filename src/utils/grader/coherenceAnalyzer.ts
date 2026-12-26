import type { WritingInlineCorrection } from '../../types/ielts';
import { STOP_WORDS, simpleStem, type TextAnalysisResult } from './textAnalyzer';

export interface LinkerErrorMatch {
  original: string;
  suggestion: string;
  explanation: string;
}

export interface CoherenceAnalysisResult {
  paragraphCount: number;
  hasSingleParagraphProblem: boolean;
  hasIntro: boolean;
  hasConclusionOrSummary: boolean;
  bodyParagraphCount: number;
  linkerCount: number;
  uniqueLinkerCount: number;
  linkerDensity: number;
  mechanicalStarterRatio: number;
  linkerOveruse: boolean;
  repeatedLinkers: string[];
  linkerErrors: LinkerErrorMatch[];
  inlineCohesionCorrections: WritingInlineCorrection[];
  referentialCohesionCount: number;
  adjacentLexicalFlow: number;
  topicSentenceScore: number;
  contradictionWarnings: string[];
  scoreEstimate: number;
}

const MECHANICAL_STARTERS = [
  'firstly', 'secondly', 'thirdly', 'finally', 'moreover', 'furthermore',
  'in addition', 'additionally', 'besides', 'however', 'nevertheless',
  'nonetheless', 'on the other hand', 'consequently', 'therefore', 'thus',
  'hence', 'for example', 'for instance', 'in conclusion', 'to conclude',
  'to summarize', 'to summarise', 'overall', 'all in all',
];

const LINKING_LEXICON: Record<string, string[]> = {
  sequence: ['firstly', 'secondly', 'thirdly', 'subsequently', 'initially', 'eventually', 'meanwhile', 'finally'],
  addition: ['moreover', 'furthermore', 'in addition', 'additionally', 'not only'],
  contrast: ['however', 'nevertheless', 'nonetheless', 'conversely', 'on the other hand', 'whereas', 'although', 'even though', 'despite', 'in spite of', 'while', 'yet'],
  causeEffect: ['consequently', 'therefore', 'thus', 'hence', 'as a result', 'due to', 'because', 'since', 'leading to', 'result in'],
  example: ['for example', 'for instance', 'such as', 'specifically', 'in particular', 'namely'],
  overviewConclusion: ['overall', 'in general', 'broadly speaking', 'in conclusion', 'to conclude', 'to sum up', 'to summarise', 'to summarize'],
};

const REFERENTIAL_WORDS = [
  'this', 'these', 'those', 'such', 'their', 'they', 'it', 'its', 'which', 'former', 'latter',
];

interface WrongLinkerRule {
  pattern: RegExp;
  suggestion: string;
  explanation: string;
}

const WRONG_LINKER_RULES: WrongLinkerRule[] = [
  {
    pattern: /\bdespite\s+of\b/i,
    suggestion: 'Despite (or In spite of)',
    explanation: '"Despite" is never followed by "of"; write "Despite..." or "In spite of...".',
  },
  {
    pattern: /\b(?:although|even\s+though|though)\b[^.!?\n]{4,80},\s*but\b/i,
    suggestion: 'Remove "but" after "although / even though"',
    explanation: 'Do not pair "although/even though" with "but" in the same sentence; use one contrast marker only.',
  },
  {
    pattern: /\bbecause\b[^.!?\n]{4,80},\s*so\b/i,
    suggestion: 'Remove "so" when starting with "because"',
    explanation: 'Do not use both "because" and "so" in the same sentence.',
  },
  {
    pattern: /\bin\s+the\s+other\s+hand\b/i,
    suggestion: 'On the other hand',
    explanation: 'The fixed English idiom is "On the other hand", not "In the other hand".',
  },
  {
    pattern: /\bin\s+a\s+conclusion\b|\bto\s+conclusion\b/i,
    suggestion: 'In conclusion / To conclude',
    explanation: 'Use "In conclusion" without an article, or "To conclude".',
  },
  {
    pattern: /\bfor\s+an\s+example\b|\bby\s+example\b/i,
    suggestion: 'For example / For instance',
    explanation: 'Use "For example" (without "an") to introduce supporting illustrations.',
  },
];

export function analyzeCoherence(
  analysis: TextAnalysisResult,
  options: {
    taskNumber?: 1 | 2;
    mode: 'writing' | 'speaking';
  }
): CoherenceAnalysisResult {
  if (analysis.effectiveWordCount === 0) {
    return {
      paragraphCount: 0,
      hasSingleParagraphProblem: false,
      hasIntro: false,
      hasConclusionOrSummary: false,
      bodyParagraphCount: 0,
      linkerCount: 0,
      uniqueLinkerCount: 0,
      linkerDensity: 0,
      mechanicalStarterRatio: 0,
      linkerOveruse: false,
      repeatedLinkers: [],
      linkerErrors: [],
      inlineCohesionCorrections: [],
      referentialCohesionCount: 0,
      adjacentLexicalFlow: 0,
      topicSentenceScore: 0,
      contradictionWarnings: [],
      scoreEstimate: 1.0,
    };
  }

  const lowerFull = analysis.rawText.toLowerCase();
  const paragraphCount = analysis.paragraphCount;
  const hasSingleParagraphProblem =
    options.mode === 'writing' && analysis.rawWordCount >= 85 && paragraphCount <= 1;

  const firstParaLower = analysis.paragraphs[0]?.text.toLowerCase() ?? '';
  const lastParaLower =
    analysis.paragraphs[analysis.paragraphs.length - 1]?.text.toLowerCase() ?? '';

  const hasIntro =
    paragraphCount >= 2 ||
    /\b(the\s+(?:chart|graph|table|diagram|map|pie|bar|line)|it\s+is\s+(?:often\s+)?argued|in\s+recent\s+years|nowadays|today)\b/.test(
      firstParaLower
    );

  const hasConclusionOrSummary =
    (paragraphCount >= 3 &&
      (options.taskNumber === 1
        ? /\b(overall|in\s+general|broadly|in\s+summary|clearly)\b/.test(
            lowerFull
          )
        : /\b(in\s+conclusion|to\s+conclude|to\s+sum\s+up|overall|to\s+summarise|to\s+summarize)\b/.test(
            lastParaLower
          ))) ||
    (options.taskNumber === 1 &&
      /\b(overall|in\s+general|broadly\s+speaking)\b/.test(lowerFull));

  const bodyParagraphCount =
    paragraphCount >= 3
      ? paragraphCount - 2
      : paragraphCount === 2
        ? 1
        : 0;

  // Count linker frequency & variety
  const linkerOccurrences = new Map<string, number>();
  let totalLinkers = 0;

  for (const group of Object.values(LINKING_LEXICON)) {
    for (const linker of group) {
      const escaped = linker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
      const matches = analysis.rawText.match(regex);
      if (matches && matches.length > 0) {
        linkerOccurrences.set(linker, matches.length);
        totalLinkers += matches.length;
      }
    }
  }

  // Mechanical sentence starters check (anti-linker stuffing)
  let mechanicalStarterCount = 0;
  for (const sentence of analysis.sentences) {
    const sLower = sentence.text.trim().toLowerCase();
    if (
      MECHANICAL_STARTERS.some(
        (m) => sLower.startsWith(`${m},`) || sLower.startsWith(`${m} `)
      )
    ) {
      mechanicalStarterCount++;
    }
  }

  const sentenceCount = Math.max(1, analysis.sentenceCount);
  const mechanicalStarterRatio = Number(
    (mechanicalStarterCount / sentenceCount).toFixed(3)
  );
  const linkerDensity = Number((totalLinkers / sentenceCount).toFixed(3));
  const repeatedLinkers = [...linkerOccurrences.entries()]
    .filter(([, count]) => count >= 3)
    .map(([linker]) => linker);

  const linkerOveruse =
    (analysis.sentenceCount >= 5 && mechanicalStarterRatio > 0.52) ||
    repeatedLinkers.length >= 2 ||
    linkerDensity > 1.25;

  // Wrong linker errors
  const linkerErrors: LinkerErrorMatch[] = [];
  const inlineCohesionCorrections: WritingInlineCorrection[] = [];

  for (const rule of WRONG_LINKER_RULES) {
    const m = rule.pattern.exec(analysis.rawText);
    if (m) {
      linkerErrors.push({
        original: m[0],
        suggestion: rule.suggestion,
        explanation: rule.explanation,
      });
      inlineCohesionCorrections.push({
        original: m[0],
        suggestion: rule.suggestion,
        category: 'cohesion',
        explanation: rule.explanation,
      });
    }
  }

  // Check Task 1 misuse of "In conclusion"
  if (options.mode === 'writing' && options.taskNumber === 1) {
    const conclMatch = /\bin\s+conclusion\b|\bto\s+conclude\b/i.exec(
      analysis.rawText
    );
    if (conclMatch) {
      linkerErrors.push({
        original: conclMatch[0],
        suggestion: 'Overall, ...',
        explanation:
          'Academic Task 1 reports require an "Overall" summary of main trends rather than an argumentative "In conclusion" paragraph.',
      });
      inlineCohesionCorrections.push({
        original: conclMatch[0],
        suggestion: 'Overall',
        category: 'cohesion',
        explanation:
          'Use "Overall" instead of "In conclusion" in IELTS Writing Task 1.',
      });
    }
  }

  // Referential cohesion (pronouns / demonstratives linking back to prior ideas)
  let referentialCohesionCount = 0;
  for (const tok of analysis.tokens) {
    if (REFERENTIAL_WORDS.includes(tok)) referentialCohesionCount++;
  }

  // Adjacent sentence lexical/stem overlap (natural flow without mechanical linkers)
  let flowPairs = 0;
  let connectedPairs = 0;
  for (let i = 1; i < analysis.sentences.length; i++) {
    const prevStems = new Set(
      analysis.sentences[i - 1].tokens
        .filter((t) => t.length >= 4 && !STOP_WORDS.has(t))
        .map(simpleStem)
    );
    const currStems = analysis.sentences[i].tokens
      .filter((t) => t.length >= 4 && !STOP_WORDS.has(t))
      .map(simpleStem);
    if (prevStems.size > 0 && currStems.length > 0) {
      flowPairs++;
      const hasShared =
        currStems.some((s) => prevStems.has(s)) ||
        REFERENTIAL_WORDS.some((r) => analysis.sentences[i].tokens.includes(r));
      if (hasShared) connectedPairs++;
    }
  }
  const adjacentLexicalFlow =
    flowPairs > 0 ? Number((connectedPairs / flowPairs).toFixed(3)) : 0;

  // Topic sentence quality in body paragraphs
  let topicSentenceScore = 0;
  if (analysis.paragraphs.length >= 2) {
    const bodyParas =
      analysis.paragraphs.length >= 3
        ? analysis.paragraphs.slice(1, -1)
        : analysis.paragraphs.slice(1);
    const wellFramed = bodyParas.filter((p) => {
      const firstSent = p.sentences[0];
      return firstSent && firstSent.wordCount >= 8 && p.sentenceCount >= 2;
    }).length;
    topicSentenceScore =
      bodyParas.length > 0
        ? Number((wellFramed / bodyParas.length).toFixed(2))
        : 0.5;
  }

  // Simple internal contradiction warnings
  const contradictionWarnings: string[] = [];
  if (
    options.mode === 'writing' &&
    options.taskNumber === 2 &&
    /\bi\s+(?:completely|totally|strongly)\s+agree\b/i.test(firstParaLower) &&
    /\bi\s+(?:completely|totally|strongly)\s+disagree\b/i.test(lastParaLower)
  ) {
    contradictionWarnings.push(
      'Your thesis in the opening ("completely agree") appears to contradict your closing stance ("completely disagree"). Keep your position consistent throughout.'
    );
  }

  // Compute Coherence & Cohesion score estimate
  let score = 4.2;

  if (options.mode === 'writing') {
    if (paragraphCount >= 4) score += 1.4;
    else if (paragraphCount === 3) score += 1.0;
    else if (paragraphCount === 2) score += 0.45;
    else if (hasSingleParagraphProblem) score -= 1.2;

    if (hasIntro) score += 0.4;
    if (hasConclusionOrSummary) score += 0.55;
    score += topicSentenceScore * 0.7;
  } else {
    // Speaking coherence values connected clauses + discourse flow more than paragraph breaks
    score += Math.min(1.4, analysis.sentenceCount * 0.14);
  }

  // Reward linker variety moderately (capped so stuffing gives zero benefit!)
  const uniqueLinkers = linkerOccurrences.size;
  score += Math.min(1.15, uniqueLinkers * 0.22);
  score += Math.min(0.75, adjacentLexicalFlow * 0.95);
  score += Math.min(
    0.45,
    (referentialCohesionCount / Math.max(1, analysis.rawWordCount)) * 12
  );

  // Penalties
  if (linkerOveruse) score -= 0.9;
  if (repeatedLinkers.length > 0) score -= Math.min(0.6, repeatedLinkers.length * 0.25);
  score -= Math.min(1.0, linkerErrors.length * 0.35);
  score -= Math.min(0.8, contradictionWarnings.length * 0.6);

  if (hasSingleParagraphProblem) {
    score = Math.min(score, 5.0);
  }
  if (analysis.effectiveWordCount < 35) {
    score = Math.min(score, 4.0);
  }
  if (analysis.effectiveWordCount < 15) {
    score = Math.min(score, 2.5);
  }

  return {
    paragraphCount,
    hasSingleParagraphProblem,
    hasIntro,
    hasConclusionOrSummary,
    bodyParagraphCount,
    linkerCount: totalLinkers,
    uniqueLinkerCount: uniqueLinkers,
    linkerDensity,
    mechanicalStarterRatio,
    linkerOveruse,
    repeatedLinkers,
    linkerErrors,
    inlineCohesionCorrections,
    referentialCohesionCount,
    adjacentLexicalFlow,
    topicSentenceScore,
    contradictionWarnings,
    scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
  };
}
