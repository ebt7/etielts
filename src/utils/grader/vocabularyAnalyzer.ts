import type { VocabularyImprovementItem } from '../../types/ielts';
import {
  STOP_WORDS,
  simpleStem,
  type TextAnalysisResult,
} from './textAnalyzer';

export interface RepeatedWordInfo {
  word: string;
  count: number;
  densityPercent: number;
}

export interface CollocationErrorMatch {
  original: string;
  suggestion: string;
  explanation: string;
}

export interface VocabularyAnalysisResult {
  lexicalDiversity: number;
  academicWordCount: number;
  academicWordRatio: number;
  basicWordCount: number;
  basicWordRatio: number;
  idiomaticPhraseCount: number;
  clichePhrasesFound: string[];
  repeatedWords: RepeatedWordInfo[];
  repetitionSeverity: 'none' | 'mild' | 'moderate' | 'severe';
  collocationErrors: CollocationErrorMatch[];
  improvements: VocabularyImprovementItem[];
  scoreEstimate: number; // Raw continuous score in [1.0, 9.0]
}

const BASIC_WORDS = new Set<string>([
  'good', 'bad', 'big', 'small', 'nice', 'happy', 'sad', 'easy', 'hard',
  'thing', 'things', 'stuff', 'many', 'lots', 'very', 'really', 'get', 'got',
  'getting', 'make', 'made', 'making', 'do', 'did', 'people', 'kids', 'boy',
  'girl', 'old', 'new', 'fast', 'slow', 'great', 'huge', 'tiny', 'fun',
  'boring', 'awesome', 'terrible', 'super', 'totally', 'pretty', 'quite',
]);

const ACADEMIC_WORDS = new Set<string>([
  'achieve', 'acquisition', 'adequate', 'adjacent', 'advantageous', 'adverse',
  'advocate', 'affect', 'aggregate', 'allocate', 'allocation', 'alleviate',
  'alter', 'alternative', 'ambiguous', 'amplify', 'analyse', 'analyze',
  'annual', 'annually', 'anticipate', 'apparent', 'appreciable', 'approach',
  'appropriate', 'approximately', 'arbitrary', 'aspect', 'assess', 'assessment',
  'assign', 'assist', 'assistance', 'associate', 'assume', 'assumption',
  'attain', 'attribute', 'automate', 'automation', 'autonomous', 'available',
  'beneficial', 'benefit', 'broadly', 'capacity', 'category', 'cease',
  'challenge', 'circumstance', 'clarify', 'coherent', 'coincide', 'collapse',
  'collective', 'commence', 'commercial', 'commission', 'commodity', 'comparable',
  'comparatively', 'compensate', 'compile', 'complement', 'complex', 'complexity',
  'component', 'comprehensive', 'comprise', 'compulsory', 'concentrate', 'concept',
  'conclude', 'conclusive', 'concurrent', 'conduct', 'confer', 'confine',
  'confirm', 'conflict', 'conform', 'consequence', 'consequent', 'consequently',
  'considerable', 'considerably', 'consist', 'consistent', 'constitute', 'constrain',
  'constraint', 'construct', 'consume', 'consumption', 'contemporary', 'context',
  'continuous', 'contrast', 'contribute', 'contribution', 'controversial', 'converse',
  'conversely', 'convert', 'convince', 'cooperate', 'coordinate', 'core',
  'corporate', 'correlate', 'correlation', 'corresponding', 'counteract',
  'counterproductive', 'criteria', 'criterion', 'crucial', 'culminate', 'cultural',
  'cumulative', 'cycle', 'decade', 'decline', 'decrease', 'dedicate', 'deficiency',
  'define', 'definite', 'degrade', 'degradation', 'demonstrate', 'demographic',
  'denote', 'depend', 'dependent', 'depict', 'derive', 'designate', 'despite',
  'deteriorate', 'determine', 'detrimental', 'deviate', 'device', 'devote',
  'diminish', 'discrepancy', 'disparity', 'displace', 'display', 'disproportionate',
  'distinct', 'distinction', 'distribute', 'distribution', 'diverse', 'diversity',
  'domestic', 'dominant', 'dominate', 'dramatic', 'dramatically', 'duration',
  'dynamic', 'economic', 'economical', 'ecosystem', 'effective', 'efficiency',
  'efficient', 'elaborate', 'elderly', 'eliminate', 'emerge', 'emphasis',
  'emphasize', 'empirical', 'enable', 'encounter', 'encourage', 'enhance',
  'enormous', 'ensure', 'enterprise', 'environment', 'environmental', 'equate',
  'equivalent', 'erode', 'erosion', 'essential', 'establish', 'estimate', 'ethic',
  'ethical', 'evaluate', 'eventual', 'eventually', 'evident', 'evidently',
  'evolve', 'evolution', 'exacerbate', 'exceed', 'exclude', 'exclusive',
  'execute', 'exhibit', 'expand', 'expansion', 'expenditure', 'explicit',
  'exploit', 'expose', 'exposure', 'extensive', 'external', 'extract',
  'facilitate', 'factor', 'feasible', 'feature', 'federal', 'fiscal', 'flexible',
  'flexibility', 'fluctuate', 'fluctuation', 'focus', 'forecast', 'former',
  'formulate', 'foster', 'foundation', 'framework', 'frequency', 'fundamental',
  'fundamentally', 'furthermore', 'generate', 'globalisation', 'globalization',
  'gradual', 'gradually', 'grant', 'guarantee', 'habitat', 'hierarchy',
  'highlight', 'hypothesis', 'identical', 'identify', 'ideology', 'illustrate',
  'impact', 'implement', 'implementation', 'implication', 'imply', 'impose',
  'incentive', 'incidence', 'incline', 'incorporate', 'increase', 'increasingly',
  'indicate', 'indication', 'indigenous', 'indispensable', 'individual', 'induce',
  'inevitable', 'inevitably', 'infer', 'infrastructure', 'inherent', 'inhibit',
  'initial', 'initially', 'initiate', 'initiative', 'innovate', 'innovation',
  'input', 'insight', 'inspect', 'instance', 'institute', 'institution',
  'integrate', 'integration', 'integrity', 'intense', 'intensify', 'interact',
  'interaction', 'intermediate', 'internal', 'interpret', 'intervention', 'intrinsic',
  'invest', 'investigate', 'investment', 'involve', 'isolate', 'issue',
  'justify', 'labour', 'labor', 'legislation', 'legitimate', 'likewise',
  'limit', 'limitation', 'locate', 'location', 'maintain', 'maintenance',
  'major', 'majority', 'manipulate', 'margin', 'marginal', 'marginally',
  'maximise', 'maximize', 'mechanism', 'mediate', 'medium', 'methodology',
  'migrate', 'migration', 'minimise', 'minimize', 'minimum', 'minor',
  'minority', 'mitigate', 'moderate', 'moderately', 'modify', 'monitor',
  'moreover', 'motivate', 'motivation', 'mutual', 'negate', 'negative',
  'neglect', 'nevertheless', 'nonetheless', 'notable', 'notably', 'noticeable',
  'noticeably', 'notion', 'nuclear', 'numerous', 'objective', 'obtain',
  'obvious', 'obviously', 'occupy', 'occur', 'occurrence', 'offset',
  'ongoing', 'option', 'orient', 'outcome', 'output', 'outweigh', 'overall',
  'overcome', 'overlook', 'overtake', 'overwhelm', 'paradigm', 'parallel',
  'parameter', 'participate', 'peak', 'perceive', 'perception', 'percent',
  'percentage', 'period', 'permanent', 'persist', 'persistent', 'perspective',
  'phase', 'phenomenon', 'pivotal', 'plateau', 'plausible', 'plummet',
  'policy', 'portion', 'pose', 'positive', 'potential', 'potentially',
  'poverty', 'pragmatic', 'precede', 'precise', 'precisely', 'predict',
  'predominant', 'predominantly', 'prefer', 'preference', 'preliminary',
  'preserve', 'presume', 'prevail', 'prevalent', 'previous', 'previously',
  'primary', 'primarily', 'prime', 'principal', 'principle', 'prior',
  'prioritise', 'prioritize', 'priority', 'proceed', 'process', 'produce',
  'productive', 'productivity', 'prohibit', 'project', 'proliferate',
  'proliferation', 'prominent', 'promote', 'proportion', 'proportional',
  'proportionally', 'propose', 'prospect', 'prosperity', 'protect',
  'provide', 'provision', 'psychological', 'publish', 'purchase', 'pursue',
  'qualitative', 'quantify', 'quantitative', 'radical', 'radically', 'random',
  'range', 'ratio', 'rational', 'react', 'reaction', 'reallocate', 'realise',
  'realize', 'recover', 'recovery', 'reduce', 'reduction', 'refine', 'reflect',
  'reform', 'regard', 'regardless', 'regime', 'region', 'regional', 'register',
  'regulate', 'regulation', 'regulatory', 'reinforce', 'reject', 'relate',
  'relative', 'relatively', 'relevant', 'reliance', 'reluctant', 'rely',
  'remain', 'remarkable', 'remarkably', 'remove', 'render', 'renewable',
  'replace', 'require', 'requirement', 'research', 'resemble', 'reserve',
  'reside', 'resident', 'resilient', 'resilience', 'resolve', 'resource',
  'respectively', 'respond', 'response', 'restore', 'restrain', 'restrict',
  'restriction', 'retain', 'reveal', 'revenue', 'reverse', 'revise',
  'revolution', 'rigid', 'role', 'route', 'rural', 'scarce', 'scarcity',
  'scenario', 'schedule', 'scheme', 'scope', 'section', 'sector', 'secure',
  'seek', 'segment', 'select', 'sequence', 'series', 'severe', 'severely',
  'sharp', 'sharply', 'shift', 'significant', 'significantly', 'similar',
  'similarly', 'simultaneous', 'simultaneously', 'situated', 'soar',
  'solely', 'somewhat', 'source', 'specific', 'specifically', 'specify',
  'sphere', 'stable', 'stability', 'stabilise', 'stabilize', 'statistic',
  'statistical', 'statistics', 'status', 'steady', 'steadily', 'steep',
  'steeply', 'stimulate', 'strategy', 'strategic', 'stress', 'strict',
  'strictly', 'structure', 'structural', 'subsequent', 'subsequently',
  'subsidise', 'subsidize', 'subsidy', 'substantial', 'substantially',
  'substitute', 'sufficient', 'sufficiently', 'summary', 'summarise',
  'summarize', 'supplement', 'supply', 'support', 'surpass', 'survey',
  'survive', 'suspend', 'sustain', 'sustainable', 'sustainability', 'symbol',
  'tackle', 'target', 'task', 'technical', 'technique', 'technology',
  'technological', 'temporary', 'tendency', 'terminate', 'theme', 'theory',
  'theoretical', 'thereby', 'therefore', 'threshold', 'thrive', 'tolerance',
  'topic', 'trace', 'tradition', 'traditional', 'trajectory', 'transfer',
  'transform', 'transformation', 'transit', 'transition', 'transmit',
  'transport', 'transportation', 'trend', 'trigger', 'trough', 'ubiquitous',
  'ultimate', 'ultimately', 'undergo', 'underlie', 'underlying', 'undermine',
  'undertake', 'unemployment', 'uniform', 'unique', 'urban', 'urbanisation',
  'urbanization', 'utilise', 'utilize', 'valid', 'validity', 'variable',
  'variation', 'varied', 'variety', 'various', 'vast', 'vehicle', 'verify',
  'versus', 'viable', 'via', 'virtual', 'virtually', 'visible', 'vision',
  'visual', 'vital', 'volume', 'voluntary', 'vulnerable', 'welfare',
  'whereas', 'whereby', 'widespread',
]);

const NATURAL_SPOKEN_EXPRESSIONS = [
  'to be honest',
  'in the long run',
  'from my perspective',
  'as far as i am concerned',
  "as far as i'm concerned",
  'out of my comfort zone',
  'peace of mind',
  'recharge my batteries',
  'day-to-day',
  'every now and then',
  'catch up with',
  'make a big difference',
  'makes a difference',
  'keep up with',
  'cut down on',
  'on top of that',
  'it depends on',
  'to some extent',
  'not necessarily',
  'break away from',
  'quality time',
  'in the mood for',
  'pros and cons',
  'take a break',
  'play a role',
  'plays a role',
  'make ends meet',
  'on the one hand',
  'on the other hand',
];

const MEMORIZED_CLICHES = [
  'every coin has two sides',
  'with the development of society',
  'with the rapid development of',
  'beyond a shadow of a doubt',
  'last but not least',
  'undoubtedly a hot topic',
  'heatedly debated topic',
  'in a nutshell',
  'since time immemorial',
  'from dawn till dusk',
];

interface ContextualUpgradeRule {
  pattern: RegExp;
  betterAlternative: string;
  explanation: string;
  writingOnly?: boolean;
}

const CONTEXTUAL_UPGRADE_RULES: ContextualUpgradeRule[] = [
  {
    pattern: /\b(?:very\s+|really\s+)?good\s+(impact|effect|influence|result|outcome|solution|method|approach|habit|health|idea|policy)\b/i,
    betterAlternative: 'beneficial / effective',
    explanation: 'Use a precise academic adjective such as "beneficial" (for outcomes/habits) or "effective" (for solutions/methods) instead of "good".',
  },
  {
    pattern: /\b(?:very\s+|really\s+)?bad\s+(impact|effect|influence|consequence|outcome|problem|situation|habit|pollution)\b/i,
    betterAlternative: 'detrimental / adverse',
    explanation: 'Replace "bad" before impacts or problems with stronger collocations such as "detrimental" or "adverse".',
  },
  {
    pattern: /\b(?:very\s+|really\s+)important\s+(role|factor|aspect|part|issue|step|change|decision)\b/i,
    betterAlternative: 'crucial / pivotal / essential',
    explanation: 'Instead of "very important", choose a single stronger modifier like "crucial", "pivotal", or "essential".',
  },
  {
    pattern: /\b(?:very\s+)?big\s+(increase|rise|drop|decline|difference|gap|problem|challenge|impact|change|proportion|number)\b/i,
    betterAlternative: 'substantial / considerable / significant',
    explanation: 'In formal IELTS prose, "substantial", "considerable", or "significant" collocates far better with trends and differences than "big".',
  },
  {
    pattern: /\bmany\s+(people|students|countries|governments|factors|problems|reasons|cities|workers|individuals)\b/i,
    betterAlternative: 'numerous / a considerable number of',
    explanation: 'Varying basic quantifiers like "many" with "numerous" or "a wide range of" raises Lexical Resource.',
    writingOnly: true,
  },
  {
    pattern: /\b(?:a\s+lot\s+of|lots\s+of)\s+(time|money|effort|energy|pollution|water|traffic|information|work)\b/i,
    betterAlternative: 'a considerable amount of',
    explanation: 'Replace conversational "a lot of" before uncountable nouns with "a considerable amount of" in academic writing.',
    writingOnly: true,
  },
  {
    pattern: /\b(?:a\s+lot\s+of|lots\s+of)\s+([a-z]+s)\b/i,
    betterAlternative: 'a substantial number of / numerous',
    explanation: 'Replace informal "a lot of" before plural nouns with "a substantial number of" or "numerous".',
    writingOnly: true,
  },
  {
    pattern: /\b(many|several|different|some|these|those|bad|good)\s+things\b/i,
    betterAlternative: 'aspects / factors / issues',
    explanation: 'Replace the vague noun "things" with a specific noun such as "aspects", "factors", or "issues".',
  },
  {
    pattern: /\bkids\b/i,
    betterAlternative: 'children / young people',
    explanation: 'Use "children" or "young people" instead of the colloquial term "kids" in academic essays.',
    writingOnly: true,
  },
  {
    pattern: /\bget\s+better\b/i,
    betterAlternative: 'improve / recover',
    explanation: 'Replace the phrasal phrase "get better" with the more concise verb "improve" (or "recover" for health/economy).',
    writingOnly: true,
  },
  {
    pattern: /\bmore\s+and\s+more\s+([a-z]+)\b/i,
    betterAlternative: 'an increasing number of / increasingly',
    explanation: 'Avoid repeating "more and more"; use "an increasing number of" or the adverb "increasingly".',
  },
  {
    pattern: /\bvery\s+much\b/i,
    betterAlternative: 'significantly / considerably',
    explanation: 'Use precise degree adverbs like "significantly" or "considerably" instead of "very much".',
    writingOnly: true,
  },
];

interface CollocationRule {
  pattern: RegExp;
  suggestion: string;
  explanation: string;
}

const COLLOCATION_RULES: CollocationRule[] = [
  {
    pattern: /\b(do|did|does|doing|done)\s+(?:a|an|some|many|the)?\s*mistakes?\b/i,
    suggestion: 'make a mistake / make mistakes',
    explanation: 'The natural English collocation is "make a mistake", not "do a mistake".',
  },
  {
    pattern: /\b(make|made|making)\s+(?:a\s+)?research(?:es)?\b/i,
    suggestion: 'conduct research / carry out research',
    explanation: 'Use "conduct" or "carry out" with the uncountable noun "research".',
  },
  {
    pattern: /\bdiscuss(?:ed|ing|es)?\s+about\b/i,
    suggestion: 'discuss (without "about")',
    explanation: '"Discuss" is a transitive verb and does not take the preposition "about".',
  },
  {
    pattern: /\bmention(?:ed|ing|s)?\s+about\b/i,
    suggestion: 'mention (without "about")',
    explanation: '"Mention" takes a direct object without "about".',
  },
  {
    pattern: /\bemphasize\s+on\b/i,
    suggestion: 'emphasize (or "place emphasis on")',
    explanation: 'Use either the verb "emphasize" directly or the noun phrase "place emphasis on".',
  },
  {
    pattern: /\bbig\s+traffic\b/i,
    suggestion: 'heavy traffic / severe congestion',
    explanation: 'Traffic collocates with "heavy" or "severe", rather than "big".',
  },
  {
    pattern: /\bstrong\s+rain\b/i,
    suggestion: 'heavy rain / torrential rain',
    explanation: 'Rain collocates with "heavy" rather than "strong".',
  },
  {
    pattern: /\baccording\s+to\s+me\b/i,
    suggestion: 'in my opinion / from my perspective',
    explanation: '"According to" refers to external sources; use "in my opinion" or "from my perspective" for your own view.',
  },
  {
    pattern: /\bmore\s+(easier|better|faster|harder|cheaper|higher|lower|bigger|smaller|worse)\b/i,
    suggestion: 'single comparative (e.g., easier / better / higher)',
    explanation: 'Avoid double comparatives such as "more easier" or "more better".',
  },
  {
    pattern: /\bcope\s+up\s+with\b/i,
    suggestion: 'cope with',
    explanation: 'The correct phrasal verb is "cope with" without "up".',
  },
  {
    pattern: /\breturn\s+back\b/i,
    suggestion: 'return (or go back)',
    explanation: '"Return" already means "back", so "return back" is redundant.',
  },
  {
    pattern: /\bin\s+nowadays\b/i,
    suggestion: 'nowadays / today',
    explanation: 'Do not use the preposition "in" before "nowadays".',
  },
  {
    pattern: /\bevery\s+people\b/i,
    suggestion: 'everyone / all people',
    explanation: 'Use singular "everyone" or "all people" instead of "every people".',
  },
  {
    pattern: /\bmost\s+of\s+people\b/i,
    suggestion: 'most people (or "most of the people")',
    explanation: 'For general statements, say "most people" without "of".',
  },
];

export function analyzeVocabulary(
  analysis: TextAnalysisResult,
  options: {
    mode: 'writing' | 'speaking';
    promptText?: string;
  }
): VocabularyAnalysisResult {
  if (analysis.effectiveWordCount === 0) {
    return {
      lexicalDiversity: 0,
      academicWordCount: 0,
      academicWordRatio: 0,
      basicWordCount: 0,
      basicWordRatio: 0,
      idiomaticPhraseCount: 0,
      clichePhrasesFound: [],
      repeatedWords: [],
      repetitionSeverity: 'none',
      collocationErrors: [],
      improvements: [],
      scoreEstimate: 1.0,
    };
  }

  const promptStems = new Set(
    (options.promptText ?? '')
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4)
      .map(simpleStem)
  );

  const lexicalTokens = analysis.tokens.filter((t) => /^[a-z]+$/.test(t));
  let academicWordCount = 0;
  let basicWordCount = 0;

  for (const tok of lexicalTokens) {
    if (ACADEMIC_WORDS.has(tok) || ACADEMIC_WORDS.has(simpleStem(tok))) {
      academicWordCount++;
    }
    if (BASIC_WORDS.has(tok)) {
      basicWordCount++;
    }
  }

  const totalLex = Math.max(1, lexicalTokens.length);
  const academicWordRatio = Number((academicWordCount / totalLex).toFixed(3));
  const basicWordRatio = Number((basicWordCount / totalLex).toFixed(3));

  const lowerFull = analysis.rawText.toLowerCase();
  const idiomaticPhraseCount = NATURAL_SPOKEN_EXPRESSIONS.filter((phrase) =>
    lowerFull.includes(phrase)
  ).length;
  const clichePhrasesFound = MEMORIZED_CLICHES.filter((phrase) =>
    lowerFull.includes(phrase)
  );

  // Content-word repetition tracking (excluding stopwords & primary prompt stems unless extreme)
  const wordFreq = new Map<string, number>();
  for (const tok of lexicalTokens) {
    if (tok.length < 4 || STOP_WORDS.has(tok)) continue;
    wordFreq.set(tok, (wordFreq.get(tok) ?? 0) + 1);
  }

  const repeatedWords: RepeatedWordInfo[] = [];
  for (const [word, count] of wordFreq.entries()) {
    const stem = simpleStem(word);
    const isPromptTopicWord = promptStems.has(stem);
    const density = (count / totalLex) * 100;
    const minCountThreshold = isPromptTopicWord ? 7 : 4;
    const minDensityThreshold = isPromptTopicWord ? 5.5 : 3.2;
    if (count >= minCountThreshold && density >= minDensityThreshold) {
      repeatedWords.push({
        word,
        count,
        densityPercent: Number(density.toFixed(1)),
      });
    }
  }
  repeatedWords.sort((a, b) => b.count - a.count);

  const repetitionSeverity: VocabularyAnalysisResult['repetitionSeverity'] =
    repeatedWords.length >= 4 || (repeatedWords[0]?.densityPercent ?? 0) >= 8
      ? 'severe'
      : repeatedWords.length >= 2 || (repeatedWords[0]?.densityPercent ?? 0) >= 5.5
        ? 'moderate'
        : repeatedWords.length === 1
          ? 'mild'
          : 'none';

  // Detect collocation mistakes
  const collocationErrors: CollocationErrorMatch[] = [];
  for (const rule of COLLOCATION_RULES) {
    const match = rule.pattern.exec(analysis.rawText);
    if (match) {
      collocationErrors.push({
        original: match[0],
        suggestion: rule.suggestion,
        explanation: rule.explanation,
      });
    }
  }

  // Build contextual vocabulary upgrades
  const improvements: VocabularyImprovementItem[] = [];
  const seenOriginal = new Set<string>();

  for (const rule of CONTEXTUAL_UPGRADE_RULES) {
    if (options.mode === 'speaking' && rule.writingOnly) continue;
    const match = rule.pattern.exec(analysis.rawText);
    if (match) {
      const matched = match[0];
      const key = matched.toLowerCase();
      if (!seenOriginal.has(key)) {
        seenOriginal.add(key);
        const ownerSentence =
          analysis.sentences.find((s) =>
            s.text.toLowerCase().includes(key)
          )?.text ?? matched;
        improvements.push({
          original: matched,
          betterAlternative: rule.betterAlternative,
          explanation: rule.explanation,
          contextSnippet: ownerSentence,
        });
      }
    }
    if (improvements.length >= 6) break;
  }

  for (const coll of collocationErrors) {
    if (improvements.length >= 8) break;
    const key = coll.original.toLowerCase();
    if (!seenOriginal.has(key)) {
      seenOriginal.add(key);
      improvements.push({
        original: coll.original,
        betterAlternative: coll.suggestion,
        explanation: coll.explanation,
      });
    }
  }

  // Conservative vocabulary score computation (1.0 - 9.0 continuous before rounding)
  let score = 4.3;
  score += analysis.lexicalDiversity * 3.1; // up to +3.1 for genuine length-aware richness

  if (options.mode === 'writing') {
    score += Math.min(1.6, academicWordRatio * 9.5);
    score -= Math.min(1.1, Math.max(0, basicWordRatio - 0.04) * 9.0);
  } else {
    // Speaking rewards natural idiomatic range + moderate precision without robotic academic tone
    score += Math.min(1.2, academicWordRatio * 7.0);
    score += Math.min(1.2, idiomaticPhraseCount * 0.35);
    score -= Math.min(0.8, Math.max(0, basicWordRatio - 0.07) * 7.0);
  }

  // Penalties for mistakes, spelling, repetition, and memorized clichés
  score -= Math.min(1.3, analysis.spellingMistakes.length * 0.3);
  score -= Math.min(1.2, collocationErrors.length * 0.4);
  if (repetitionSeverity === 'mild') score -= 0.35;
  if (repetitionSeverity === 'moderate') score -= 0.85;
  if (repetitionSeverity === 'severe') score -= 1.4;
  score -= Math.min(0.9, clichePhrasesFound.length * 0.45);

  if (analysis.effectiveWordCount < 40) {
    score = Math.min(score, 4.0);
  }
  if (analysis.effectiveWordCount < 15) {
    score = Math.min(score, 2.5);
  }

  return {
    lexicalDiversity: analysis.lexicalDiversity,
    academicWordCount,
    academicWordRatio,
    basicWordCount,
    basicWordRatio,
    idiomaticPhraseCount,
    clichePhrasesFound,
    repeatedWords: repeatedWords.slice(0, 6),
    repetitionSeverity,
    collocationErrors,
    improvements,
    scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
  };
}
