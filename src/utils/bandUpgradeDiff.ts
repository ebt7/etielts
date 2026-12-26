export type UpgradeCategory = 'writing_task_1' | 'writing_task_2' | 'speaking';

export type IeltsCriterion =
  | 'Lexical Resource'
  | 'Coherence & Cohesion'
  | 'Grammatical Range';

export interface DiffSegment {
  text: string;
  highlight?: 'weak' | 'strong';
}

export interface BandUpgradePair {
  id: string;
  category: UpgradeCategory;
  criterion: IeltsCriterion;
  title: string;
  band7Segments: DiffSegment[];
  band9Segments: DiffSegment[];
  band7Plain: string;
  band9Plain: string;
  whyHigher: string;
  source: 'live' | 'curated';
  matchedPhrases?: string[];
}

export const UPGRADE_CATEGORY_LABELS: Record<UpgradeCategory, string> = {
  writing_task_1: 'Writing Task 1 Trends',
  writing_task_2: 'Writing Task 2 Essays',
  speaking: 'Speaking Fluency',
};

interface RawCuratedPair {
  id: string;
  category: UpgradeCategory;
  criterion: IeltsCriterion;
  title: string;
  band7Segments: DiffSegment[];
  band9Segments: DiffSegment[];
  whyHigher: string;
}

function segmentsToText(segments: DiffSegment[]): string {
  return segments.map((s) => s.text).join('');
}

const RAW_CURATED_UPGRADES: RawCuratedPair[] = [
  // Writing Task 1 Trends (5 pairs)
  {
    id: 'curated-wt1-1',
    category: 'writing_task_1',
    criterion: 'Lexical Resource',
    title: 'Precision Trend Verbs & Multipliers',
    band7Segments: [
      { text: 'Solar energy output ' },
      { text: 'went up very fast', highlight: 'weak' },
      { text: ' from 20% in 2010 to 65% in 2020.' },
    ],
    band9Segments: [
      { text: 'Solar energy output ' },
      { text: 'experienced a dramatic surge, more than tripling', highlight: 'strong' },
      { text: ' from 20% in 2010 to 65% in 2020.' },
    ],
    whyHigher:
      'Replaces informal "went up very fast" with high-precision data verbs and proportional quantification.',
  },
  {
    id: 'curated-wt1-2',
    category: 'writing_task_1',
    criterion: 'Lexical Resource',
    title: 'Peaks & Stability Phrasing',
    band7Segments: [
      { text: 'Internet subscriptions ' },
      { text: 'reached the highest point', highlight: 'weak' },
      { text: ' in 2015 and then ' },
      { text: 'stayed the same', highlight: 'weak' },
      { text: ' until 2022.' },
    ],
    band9Segments: [
      { text: 'Internet subscriptions ' },
      { text: 'peaked at 84%', highlight: 'strong' },
      { text: ' in 2015 before ' },
      { text: 'plateauing', highlight: 'strong' },
      { text: ' for the remainder of the period.' },
    ],
    whyHigher:
      'Uses concise chart verbs ("peaked", "plateauing") and anchors the figure with exact numerical detail.',
  },
  {
    id: 'curated-wt1-3',
    category: 'writing_task_1',
    criterion: 'Coherence & Cohesion',
    title: 'Contrastive Data Transitions',
    band7Segments: [
      { text: 'On the other hand, coal consumption ' },
      { text: 'went down a lot', highlight: 'weak' },
      { text: ' over the same ten years.' },
    ],
    band9Segments: [
      { text: 'Conversely, coal consumption ' },
      { text: 'underwent a pronounced contraction', highlight: 'strong' },
      { text: ' across the corresponding decade.' },
    ],
    whyHigher:
      'Uses a crisp academic discourse marker ("Conversely") paired with formal noun-phrase collocation.',
  },
  {
    id: 'curated-wt1-4',
    category: 'writing_task_1',
    criterion: 'Grammatical Range',
    title: 'Subordination & Proportion Framing',
    band7Segments: [
      { text: 'A lot of people', highlight: 'weak' },
      { text: ' used buses in the city, while ' },
      { text: 'not many people', highlight: 'weak' },
      { text: ' chose cycling.' },
    ],
    band9Segments: [
      { text: 'Bus patronage ' },
      { text: 'accounted for the vast majority', highlight: 'strong' },
      { text: ' of urban commuters, ' },
      { text: 'whereas', highlight: 'strong' },
      { text: ' cycling represented only a marginal share.' },
    ],
    whyHigher:
      'Demonstrates C1 academic nominalisation and accurate proportional comparison instead of vague quantifiers.',
  },
  {
    id: 'curated-wt1-5',
    category: 'writing_task_1',
    criterion: 'Grammatical Range',
    title: 'Future Projection Hedging',
    band7Segments: [
      { text: 'Overall, ' },
      { text: 'we can see that', highlight: 'weak' },
      { text: ' both figures ' },
      { text: 'will go up', highlight: 'weak' },
      { text: ' by 2040.' },
    ],
    band9Segments: [
      { text: 'Overall, both indicators ' },
      { text: 'are projected to maintain a steady upward trajectory', highlight: 'strong' },
      { text: ' through to 2040.' },
    ],
    whyHigher:
      'Eliminates conversational "we can see" and deploys passive projection grammar suited to Task 1 forecasts.',
  },

  // Writing Task 2 Opinion / Discussion Essays (5 pairs)
  {
    id: 'curated-wt2-1',
    category: 'writing_task_2',
    criterion: 'Lexical Resource',
    title: 'Academic Framing & C2 Adjectives',
    band7Segments: [
      { text: 'Nowadays', highlight: 'weak' },
      { text: ', digital literacy is ' },
      { text: 'very important', highlight: 'weak' },
      { text: ' for young professionals.' },
    ],
    band9Segments: [
      { text: 'In the contemporary era', highlight: 'strong' },
      { text: ', digital literacy plays a ' },
      { text: 'paramount role', highlight: 'strong' },
      { text: ' in shaping career mobility.' },
    ],
    whyHigher:
      'Upgrades overused "Nowadays" + "very important" to precise C1/C2 academic phrasing.',
  },
  {
    id: 'curated-wt2-2',
    category: 'writing_task_2',
    criterion: 'Coherence & Cohesion',
    title: 'Objective Position & Attribution',
    band7Segments: [
      { text: 'In my opinion', highlight: 'weak' },
      { text: ', ' },
      { text: 'many people think', highlight: 'weak' },
      { text: ' remote work is ' },
      { text: 'good for', highlight: 'weak' },
      { text: ' family life.' },
    ],
    band9Segments: [
      { text: 'From my perspective', highlight: 'strong' },
      { text: ', ' },
      { text: 'it is widely contended that', highlight: 'strong' },
      { text: ' telecommuting is highly ' },
      { text: 'conducive to', highlight: 'strong' },
      { text: ' work-life balance.' },
    ],
    whyHigher:
      'Combines balanced personal stance with impersonal reporting structure and prepositional precision.',
  },
  {
    id: 'curated-wt2-3',
    category: 'writing_task_2',
    criterion: 'Grammatical Range',
    title: 'Participle Cause-Effect Clauses',
    band7Segments: [
      { text: 'More and more', highlight: 'weak' },
      { text: ' cars create a ' },
      { text: 'big problem', highlight: 'weak' },
      { text: ' in cities, ' },
      { text: 'because of this', highlight: 'weak' },
      { text: ' air quality ' },
      { text: 'gets worse', highlight: 'weak' },
      { text: '.' },
    ],
    band9Segments: [
      { text: 'The ' },
      { text: 'proliferation of private vehicles', highlight: 'strong' },
      { text: ' poses an ' },
      { text: 'escalating urban challenge', highlight: 'strong' },
      { text: ', ' },
      { text: 'thereby exacerbating', highlight: 'strong' },
      { text: ' atmospheric pollution.' },
    ],
    whyHigher:
      'Avoids comma-spliced "because of this" by using a Band 9 participle result clause ("thereby exacerbating").',
  },
  {
    id: 'curated-wt2-4',
    category: 'writing_task_2',
    criterion: 'Lexical Resource',
    title: 'Policy & Resource Collocations',
    band7Segments: [
      { text: 'Governments should ' },
      { text: 'spend a lot of money on', highlight: 'weak' },
      { text: ' public universities to ' },
      { text: 'make the economy better', highlight: 'weak' },
      { text: '.' },
    ],
    band9Segments: [
      { text: 'Policymakers ought to ' },
      { text: 'allocate substantial public funding to', highlight: 'strong' },
      { text: ' tertiary education in order to ' },
      { text: 'bolster long-term economic resilience', highlight: 'strong' },
      { text: '.' },
    ],
    whyHigher:
      'Deploys domain-specific policy collocations ("allocate funding", "bolster resilience") instead of generic verbs.',
  },
  {
    id: 'curated-wt2-5',
    category: 'writing_task_2',
    criterion: 'Grammatical Range',
    title: 'Concessive Complex Sentence',
    band7Segments: [
      { text: 'Even though social media has ' },
      { text: 'some bad effects', highlight: 'weak' },
      { text: ', it helps friends ' },
      { text: 'stay connected', highlight: 'weak' },
      { text: '.' },
    ],
    band9Segments: [
      { text: 'Notwithstanding', highlight: 'strong' },
      { text: ' its ' },
      { text: 'detrimental impacts on attention spans', highlight: 'strong' },
      { text: ', social media remains ' },
      { text: 'instrumental in fostering cross-border connectivity', highlight: 'strong' },
      { text: '.' },
    ],
    whyHigher:
      'Opens with a formal concessive preposition ("Notwithstanding") to compress contrast cleanly in one clause.',
  },

  // Speaking Part 1/2/3 Natural Idioms & Discourse Markers (5 pairs)
  {
    id: 'curated-sp-1',
    category: 'speaking',
    criterion: 'Lexical Resource',
    title: 'Part 1 Natural Idiomatic Expression',
    band7Segments: [
      { text: 'I ' },
      { text: 'really like', highlight: 'weak' },
      { text: ' reading novels because it is ' },
      { text: 'very relaxing', highlight: 'weak' },
      { text: ' after work.' },
    ],
    band9Segments: [
      { text: "I'm " },
      { text: 'an avid reader', highlight: 'strong' },
      { text: ', mainly because ' },
      { text: 'immersing myself in a gripping story helps me unwind', highlight: 'strong' },
      { text: ' after a hectic day.' },
    ],
    whyHigher:
      'Uses natural spoken collocations ("avid reader", "unwind", "hectic day") without sounding memorized.',
  },
  {
    id: 'curated-sp-2',
    category: 'speaking',
    criterion: 'Coherence & Cohesion',
    title: 'Part 3 Speculation & Natural Hedging',
    band7Segments: [
      { text: 'I think that maybe', highlight: 'weak' },
      { text: ' cities will become ' },
      { text: 'very crowded', highlight: 'weak' },
      { text: ' in the future.' },
    ],
    band9Segments: [
      { text: "To be completely candid, " },
      { text: "I'd hazard a guess that", highlight: 'strong' },
      { text: ' metropolitan centres are ' },
      { text: 'poised to become markedly more congested', highlight: 'strong' },
      { text: ' over the coming decades.' },
    ],
    whyHigher:
      'Demonstrates authentic native-like hedging and C1 adjectives rather than repetitive "I think maybe".',
  },
  {
    id: 'curated-sp-3',
    category: 'speaking',
    criterion: 'Coherence & Cohesion',
    title: 'Spoken Discourse Linking',
    band7Segments: [
      { text: 'And also, another good thing', highlight: 'weak' },
      { text: ' about regular exercise is it ' },
      { text: 'is good for', highlight: 'weak' },
      { text: ' your mind.' },
    ],
    band9Segments: [
      { text: 'On top of that, what really stands out', highlight: 'strong' },
      { text: ' about staying active is that it ' },
      { text: 'works wonders for', highlight: 'strong' },
      { text: ' mental clarity and stress relief.' },
    ],
    whyHigher:
      'Replaces mechanical essay connectors ("And also") with smooth spoken framing and an authentic idiom.',
  },
  {
    id: 'curated-sp-4',
    category: 'speaking',
    criterion: 'Lexical Resource',
    title: 'Part 2 Vivid Storytelling',
    band7Segments: [
      { text: 'That trip to the mountains was ' },
      { text: 'very good', highlight: 'weak' },
      { text: ' and I will ' },
      { text: 'always remember it', highlight: 'weak' },
      { text: '.' },
    ],
    band9Segments: [
      { text: 'That mountain getaway was ' },
      { text: 'nothing short of breathtaking', highlight: 'strong' },
      { text: ' — an experience that ' },
      { text: 'left an indelible impression on me', highlight: 'strong' },
      { text: '.' },
    ],
    whyHigher:
      'Brings Part 2 cue-card narratives to life with expressive, idiomatic evaluation.',
  },
  {
    id: 'curated-sp-5',
    category: 'speaking',
    criterion: 'Grammatical Range',
    title: 'Inverted Second Conditional in Part 3',
    band7Segments: [
      { text: 'If companies give', highlight: 'weak' },
      { text: ' staff fewer hours, people will feel ' },
      { text: 'more happy', highlight: 'weak' },
      { text: ' and work better.' },
    ],
    band9Segments: [
      { text: 'Were employers to adopt', highlight: 'strong' },
      { text: ' a four-day week, teams would arguably ' },
      { text: 'experience higher morale and sustained productivity', highlight: 'strong' },
      { text: '.' },
    ],
    whyHigher:
      'Showcases natural inverted conditional syntax ("Were employers to...") paired with accurate comparatives.',
  },
];

export const CURATED_BAND_UPGRADES: BandUpgradePair[] = RAW_CURATED_UPGRADES.map(
  (item) => ({
    ...item,
    band7Plain: segmentsToText(item.band7Segments),
    band9Plain: segmentsToText(item.band9Segments),
    source: 'curated',
  })
);

interface LiveUpgradeRule {
  id: string;
  pattern: RegExp;
  replacement: string;
  criterion: IeltsCriterion;
  whyHigher: string;
  contexts?: UpgradeCategory[];
}

const LIVE_UPGRADE_RULES: LiveUpgradeRule[] = [
  {
    id: 'rule-very-important',
    pattern: /\bvery important\b/gi,
    replacement: 'paramount',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces basic intensifier "very important" with C1 academic adjective "paramount".',
  },
  {
    id: 'rule-nowadays',
    pattern: /\b(nowadays|these days)\b/gi,
    replacement: 'in the contemporary era',
    criterion: 'Lexical Resource',
    whyHigher: 'Upgrades cliché opener "nowadays / these days" to formal time framing.',
  },
  {
    id: 'rule-people-think',
    pattern: /\b((?:many|some|most)\s+)?people\s+(?:think|believe|say)(?:\s+that)?\b/gi,
    replacement: 'it is widely contended that',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Uses impersonal academic hedging ("it is widely contended that") for stronger formal tone.',
    contexts: ['writing_task_2', 'writing_task_1'],
  },
  {
    id: 'rule-in-my-opinion',
    pattern: /\b(in my opinion|from my point of view|in my view)\b/gi,
    replacement: 'from my perspective',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Shifts overused template phrases into crisp, natural stance framing.',
  },
  {
    id: 'rule-i-think',
    pattern: /\bi think(?:\s+that)?\b/gi,
    replacement: 'I would argue that',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Replaces repetitive "I think" with measured argumentative or speculative phrasing.',
  },
  {
    id: 'rule-a-lot-of',
    pattern: /\b(a lot of|lots of)\b/gi,
    replacement: 'a substantial number of',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces conversational quantifier "a lot of" with formal academic precision.',
  },
  {
    id: 'rule-more-and-more',
    pattern: /\bmore and more\b/gi,
    replacement: 'an increasing number of',
    criterion: 'Lexical Resource',
    whyHigher: 'Avoids informal repetition in favour of concise C1 quantification.',
  },
  {
    id: 'rule-because-of-this',
    pattern: /\bbecause of this\b/gi,
    replacement: 'consequently',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Upgrades basic causal phrasing to a cohesive Band 9 adverbial transition.',
  },
  {
    id: 'rule-big-problem',
    pattern: /\b(a\s+)?(big|huge)\s+problem\b/gi,
    replacement: 'a pressing challenge',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces vague "big/huge problem" with a natural C1 collocation.',
  },
  {
    id: 'rule-good-for',
    pattern: /\bgood for\b/gi,
    replacement: 'conducive to',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces basic "good for" with precise academic phrasing ("conducive to").',
  },
  {
    id: 'rule-bad-for',
    pattern: /\bbad for\b/gi,
    replacement: 'detrimental to',
    criterion: 'Lexical Resource',
    whyHigher: 'Upgrades basic "bad for" to high-scoring C1 adjective + preposition ("detrimental to").',
  },
  {
    id: 'rule-bad-effects',
    pattern: /\bbad\s+(effects?|impacts?|results?)\b/gi,
    replacement: 'adverse repercussions',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces "bad effects" with high-band academic collocation.',
  },
  {
    id: 'rule-get-better',
    pattern: /\bget better\b/gi,
    replacement: 'improve markedly',
    criterion: 'Lexical Resource',
    whyHigher: 'Replaces informal "get better" with precise verb + adverb collocation.',
  },
  {
    id: 'rule-went-up',
    pattern: /\b(went up|rose a lot|increased a lot|grow fast)\b/gi,
    replacement: 'surged markedly',
    criterion: 'Lexical Resource',
    whyHigher: 'Uses crisp Band 9 trend vocabulary instead of phrasal verbs or "a lot".',
  },
  {
    id: 'rule-went-down',
    pattern: /\b(went down|dropped a lot|decreased a lot)\b/gi,
    replacement: 'declined precipitously',
    criterion: 'Lexical Resource',
    whyHigher: 'Uses formal Task 1 trend collocation ("declined precipitously") over casual phrasing.',
  },
  {
    id: 'rule-very-good',
    pattern: /\b(very|really)\s+good\b/gi,
    replacement: 'highly beneficial',
    criterion: 'Lexical Resource',
    whyHigher: 'Eliminates generic intensifier "very/really good" in favour of exact evaluative vocabulary.',
  },
  {
    id: 'rule-very-bad',
    pattern: /\b(very|really)\s+bad\b/gi,
    replacement: 'severely detrimental',
    criterion: 'Lexical Resource',
    whyHigher: 'Elevates vague negative phrasing with formal C1 adverb-adjective pairing.',
  },
  {
    id: 'rule-i-very-like',
    pattern: /\bi\s+(very|really)\s+like\b/gi,
    replacement: 'I have a genuine passion for',
    criterion: 'Lexical Resource',
    whyHigher: 'Fixes non-idiomatic "very like" and introduces natural Band 9 spoken fluency.',
    contexts: ['speaking'],
  },
  {
    id: 'rule-for-example-start',
    pattern: /^for example\b/gi,
    replacement: 'To illustrate this point',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Diversifies repetitive "For example" with varied Band 9 exemplification.',
  },
  {
    id: 'rule-in-conclusion',
    pattern: /\bin conclusion\b/gi,
    replacement: 'On balance, taking all factors into account',
    criterion: 'Coherence & Cohesion',
    whyHigher: 'Replaces formulaic concluding linker with evaluative synthesis.',
  },
];

function matchSentenceCase(source: string, replacement: string, isSentenceStart: boolean): string {
  if (!replacement) return replacement;
  const startsUpper = isSentenceStart || /^[A-Z]/.test(source.trimStart());
  if (startsUpper) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement.charAt(0).toLowerCase() + replacement.slice(1);
}

function splitIntoSentences(rawText: string): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const rawSentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).length >= 3);
  return rawSentences;
}

interface RuleMatchSpan {
  start: number;
  end: number;
  original: string;
  replacement: string;
  rule: LiveUpgradeRule;
}

export function detectLiveBandUpgrades(
  userText: string,
  category: UpgradeCategory,
  maxItems = 6
): BandUpgradePair[] {
  const sentences = splitIntoSentences(userText);
  if (sentences.length === 0) return [];

  const applicableRules = LIVE_UPGRADE_RULES.filter(
    (rule) => !rule.contexts || rule.contexts.includes(category)
  );

  const pairs: BandUpgradePair[] = [];
  const seenSentences = new Set<string>();

  for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
    if (pairs.length >= maxItems) break;
    const sentence = sentences[sIdx];
    const normalizedKey = sentence.toLowerCase();
    if (seenSentences.has(normalizedKey)) continue;

    const candidates: RuleMatchSpan[] = [];

    for (const rule of applicableRules) {
      const flags = rule.pattern.flags.includes('g')
        ? rule.pattern.flags
        : `${rule.pattern.flags}g`;
      const regex = new RegExp(rule.pattern.source, flags);
      let match: RegExpExecArray | null;
      while ((match = regex.exec(sentence)) !== null) {
        const matchedText = match[0];
        if (!matchedText) break;
        const start = match.index;
        const end = start + matchedText.length;
        candidates.push({
          start,
          end,
          original: matchedText,
          replacement: matchSentenceCase(matchedText, rule.replacement, start === 0),
          rule,
        });
        if (!flags.includes('g')) break;
      }
    }

    if (candidates.length === 0) continue;

    // Sort by start offset, prefer longest match if overlapping
    candidates.sort((a, b) => a.start - b.start || b.end - a.end);
    const nonOverlapping: RuleMatchSpan[] = [];
    let cursor = 0;
    for (const span of candidates) {
      if (span.start < cursor) continue;
      nonOverlapping.push(span);
      cursor = span.end;
    }

    if (nonOverlapping.length === 0) continue;

    seenSentences.add(normalizedKey);

    const band7Segments: DiffSegment[] = [];
    const band9Segments: DiffSegment[] = [];
    let pos = 0;

    for (const span of nonOverlapping) {
      if (span.start > pos) {
        const plain = sentence.slice(pos, span.start);
        band7Segments.push({ text: plain });
        band9Segments.push({ text: plain });
      }
      band7Segments.push({ text: span.original, highlight: 'weak' });
      band9Segments.push({ text: span.replacement, highlight: 'strong' });
      pos = span.end;
    }

    if (pos < sentence.length) {
      const tail = sentence.slice(pos);
      band7Segments.push({ text: tail });
      band9Segments.push({ text: tail });
    }

    const primaryRule = nonOverlapping[0].rule;
    const matchedPhrases = nonOverlapping.map((m) => m.original);

    pairs.push({
      id: `live-${category}-${sIdx}-${pairs.length}`,
      category,
      criterion: primaryRule.criterion,
      title:
        nonOverlapping.length > 1
          ? `Live Rewrite (${nonOverlapping.length} upgrades in sentence)`
          : `Live Rewrite · "${nonOverlapping[0].original}"`,
      band7Segments,
      band9Segments,
      band7Plain: sentence,
      band9Plain: segmentsToText(band9Segments),
      whyHigher: primaryRule.whyHigher,
      source: 'live',
      matchedPhrases,
    });
  }

  return pairs;
}

export function getCuratedUpgradesByCategory(
  category: UpgradeCategory | 'all'
): BandUpgradePair[] {
  if (category === 'all') return CURATED_BAND_UPGRADES;
  return CURATED_BAND_UPGRADES.filter((item) => item.category === category);
}
