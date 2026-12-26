export interface TokenSpan {
  word: string;
  lower: string;
  start: number;
  end: number;
}

export interface SentenceMetrics {
  index: number;
  text: string;
  wordCount: number;
  start: number;
  end: number;
  tokens: string[];
}

export interface ParagraphMetrics {
  index: number;
  text: string;
  wordCount: number;
  sentenceCount: number;
  sentences: SentenceMetrics[];
}

export interface SpellingMistakeMatch {
  misspelled: string;
  correction: string;
  sentence: string;
}

export interface PunctuationIssue {
  original: string;
  suggestion: string;
  explanation: string;
}

export interface TextAnalysisResult {
  rawText: string;
  rawWordCount: number;
  effectiveWordCount: number;
  copiedWordCount: number;
  copiedRatio: number;
  copiedPhrases: string[];
  sentenceCount: number;
  paragraphCount: number;
  uniqueWordCount: number;
  uniqueStemCount: number;
  lexicalDiversity: number; // Length-aware MATTR / Guiraud score in [0, 1]
  avgSentenceLength: number;
  minSentenceLength: number;
  maxSentenceLength: number;
  sentenceLengthStdDev: number;
  tokens: string[];
  tokenSpans: TokenSpan[];
  sentences: SentenceMetrics[];
  paragraphs: ParagraphMetrics[];
  spellingMistakes: SpellingMistakeMatch[];
  punctuationIssues: PunctuationIssue[];
}

export const STOP_WORDS = new Set<string>([
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'while', 'although', 'though',
  'because', 'since', 'as', 'until', 'unless', 'when', 'where', 'why', 'how',
  'who', 'whom', 'whose', 'which', 'that', 'this', 'these', 'those',
  'i', 'me', 'my', 'myself', 'we', 'us', 'our', 'ours', 'you', 'your', 'yours',
  'he', 'him', 'his', 'she', 'her', 'hers', 'it', 'its', 'they', 'them', 'their', 'theirs',
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing',
  'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must',
  'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'about', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'between', 'under',
  'over', 'out', 'up', 'down', 'off', 'than', 'so', 'such', 'no', 'not', 'only',
  'very', 'too', 'also', 'just', 'more', 'most', 'some', 'any', 'all', 'each',
  'every', 'both', 'few', 'other', 'another', 'there', 'here', 'then', 'now',
]);

export const COMMON_SPELLING_DICTIONARY: Record<string, string> = {
  accomodate: 'accommodate',
  accomodation: 'accommodation',
  acheive: 'achieve',
  achievment: 'achievement',
  adress: 'address',
  adviced: 'advised',
  aggresive: 'aggressive',
  alot: 'a lot',
  alltogether: 'altogether',
  amature: 'amateur',
  analisis: 'analysis',
  aparent: 'apparent',
  apparant: 'apparent',
  apreciate: 'appreciate',
  arguement: 'argument',
  assistence: 'assistance',
  atention: 'attention',
  availabe: 'available',
  availible: 'available',
  basicaly: 'basically',
  beautifull: 'beautiful',
  becouse: 'because',
  becuase: 'because',
  becomming: 'becoming',
  begining: 'beginning',
  beleive: 'believe',
  belive: 'believe',
  benificial: 'beneficial',
  benifit: 'benefit',
  bussiness: 'business',
  calender: 'calendar',
  carefull: 'careful',
  catagory: 'category',
  changable: 'changeable',
  childrens: 'children',
  choise: 'choice',
  colledge: 'college',
  comittee: 'committee',
  commited: 'committed',
  compair: 'compare',
  compitition: 'competition',
  completly: 'completely',
  concieve: 'conceive',
  consciencious: 'conscientious',
  concious: 'conscious',
  consistant: 'consistent',
  convinient: 'convenient',
  coutry: 'country',
  critisize: 'criticize',
  curiousity: 'curiosity',
  decieve: 'deceive',
  decison: 'decision',
  definately: 'definitely',
  definitly: 'definitely',
  desparate: 'desperate',
  develope: 'develop',
  developement: 'development',
  diferent: 'different',
  diffrent: 'different',
  disapoint: 'disappoint',
  disatisfied: 'dissatisfied',
  dissapear: 'disappear',
  dosen: 'does',
  easilly: 'easily',
  educaton: 'education',
  efficent: 'efficient',
  embarass: 'embarrass',
  encorage: 'encourage',
  enviroment: 'environment',
  enviromental: 'environmental',
  equiptment: 'equipment',
  especialy: 'especially',
  exagerate: 'exaggerate',
  excelent: 'excellent',
  existance: 'existence',
  experiance: 'experience',
  expirience: 'experience',
  explination: 'explanation',
  expecially: 'especially',
  familar: 'familiar',
  fascinateing: 'fascinating',
  finaly: 'finally',
  fluctuateing: 'fluctuating',
  foriegn: 'foreign',
  fourty: 'forty',
  freind: 'friend',
  futher: 'further',
  futhermore: 'furthermore',
  generaly: 'generally',
  goverment: 'government',
  governement: 'government',
  grammer: 'grammar',
  gratefull: 'grateful',
  greatful: 'grateful',
  guarentee: 'guarantee',
  happenned: 'happened',
  harrass: 'harass',
  healthly: 'healthy',
  hight: 'height',
  humourous: 'humorous',
  imediately: 'immediately',
  immediatly: 'immediately',
  importent: 'important',
  independance: 'independence',
  independant: 'independent',
  infomation: 'information',
  intelligance: 'intelligence',
  intresting: 'interesting',
  irresistable: 'irresistible',
  knowlege: 'knowledge',
  langauge: 'language',
  leasure: 'leisure',
  liason: 'liaison',
  libary: 'library',
  litle: 'little',
  maintainance: 'maintenance',
  maintanance: 'maintenance',
  managment: 'management',
  millenium: 'millennium',
  miniture: 'miniature',
  mispell: 'misspell',
  neccessary: 'necessary',
  necesary: 'necessary',
  nieghbor: 'neighbor',
  noticable: 'noticeable',
  nowdays: 'nowadays',
  occassion: 'occasion',
  occured: 'occurred',
  occurence: 'occurrence',
  occurrance: 'occurrence',
  oportunity: 'opportunity',
  oppertunity: 'opportunity',
  orignal: 'original',
  parliment: 'parliament',
  particulary: 'particularly',
  passtime: 'pastime',
  peopel: 'people',
  percentege: 'percentage',
  performence: 'performance',
  perminent: 'permanent',
  perseverence: 'perseverance',
  personaly: 'personally',
  persue: 'pursue',
  posession: 'possession',
  possiblity: 'possibility',
  potencial: 'potential',
  practise_noun: 'practice',
  prefered: 'preferred',
  preperation: 'preparation',
  presure: 'pressure',
  priviledge: 'privilege',
  probaly: 'probably',
  proffesional: 'professional',
  promiss: 'promise',
  pronounciation: 'pronunciation',
  proove: 'prove',
  publicly: 'publicly',
  quarentine: 'quarantine',
  questionaire: 'questionnaire',
  realy: 'really',
  recieve: 'receive',
  reccomend: 'recommend',
  recomend: 'recommend',
  refered: 'referred',
  religous: 'religious',
  remmember: 'remember',
  repitition: 'repetition',
  reseach: 'research',
  responsability: 'responsibility',
  restaraunt: 'restaurant',
  rythm: 'rhythm',
  scedule: 'schedule',
  seperate: 'separate',
  serius: 'serious',
  signficant: 'significant',
  similiar: 'similar',
  sincerly: 'sincerely',
  sociaty: 'society',
  studing: 'studying',
  succesful: 'successful',
  successfull: 'successful',
  suprise: 'surprise',
  tecnology: 'technology',
  technolgy: 'technology',
  temprature: 'temperature',
  tendancy: 'tendency',
  thier: 'their',
  therefor: 'therefore',
  treshold: 'threshold',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  tounge: 'tongue',
  trough: 'through',
  truely: 'truly',
  unfortunatly: 'unfortunately',
  untill: 'until',
  usefull: 'useful',
  usualy: 'usually',
  vaccuum: 'vacuum',
  vehical: 'vehicle',
  visious: 'vicious',
  weather_vs: 'whether',
  wether: 'whether',
  wich: 'which',
  woudl: 'would',
  writting: 'writing',
};

// Remove placeholder keys that are not pure misspellings
delete COMMON_SPELLING_DICTIONARY.practise_noun;
delete COMMON_SPELLING_DICTIONARY.weather_vs;

const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'st', 'vs', 'etc', 'eg', 'ie',
  'approx', 'est', 'fig', 'no', 'vol', 'dept', 'inc', 'ltd', 'co',
]);

export function countIeltsWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed
    .split(/\s+/)
    .filter((token) => /[A-Za-z0-9]/.test(token)).length;
}

export function extractTokenSpans(text: string): TokenSpan[] {
  const spans: TokenSpan[] = [];
  const regex = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const word = match[0];
    spans.push({
      word,
      lower: word.toLowerCase().replace(/’/g, "'"),
      start: match.index,
      end: match.index + word.length,
    });
  }
  return spans;
}

export function simpleStem(word: string): string {
  const lower = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (lower.length <= 4) return lower;
  if (lower.endsWith('ies') && lower.length > 5) return `${lower.slice(0, -3)}y`;
  if (lower.endsWith('ied') && lower.length > 5) return `${lower.slice(0, -3)}y`;
  if (lower.endsWith('ing') && lower.length > 6) return lower.slice(0, -3);
  if (lower.endsWith('ment') && lower.length > 7) return lower.slice(0, -4);
  if (lower.endsWith('tion') && lower.length > 7) return lower.slice(0, -4);
  if (lower.endsWith('ness') && lower.length > 7) return lower.slice(0, -4);
  if (lower.endsWith('able') && lower.length > 7) return lower.slice(0, -4);
  if (lower.endsWith('ly') && lower.length > 5) return lower.slice(0, -2);
  if (lower.endsWith('es') && lower.length > 5) return lower.slice(0, -2);
  if (lower.endsWith('ed') && lower.length > 5) return lower.slice(0, -2);
  if (lower.endsWith('s') && !lower.endsWith('ss') && lower.length > 4) {
    return lower.slice(0, -1);
  }
  return lower;
}

export function splitIntoSentences(text: string): SentenceMetrics[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const boundaries: Array<{ start: number; end: number }> = [];
  let start = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== '.' && ch !== '!' && ch !== '?') continue;

    // Do not split decimal numbers like 24.5 or 3.14
    if (
      ch === '.' &&
      i > 0 &&
      i + 1 < text.length &&
      /\d/.test(text[i - 1]) &&
      /\d/.test(text[i + 1])
    ) {
      continue;
    }

    // Do not split common abbreviations or initials like e.g. / i.e. / U.S. / Dr.
    if (ch === '.') {
      const before = text.slice(Math.max(0, i - 10), i);
      const wordMatch = /([A-Za-z]+)$/.exec(before);
      const prevWord = wordMatch ? wordMatch[1].toLowerCase() : '';
      if (ABBREVIATIONS.has(prevWord) || (prevWord.length === 1 && text[i + 1] === '.')) {
        continue;
      }
      if (prevWord === 'e' && text[i + 1] === 'g') continue;
      if (prevWord === 'i' && text[i + 1] === 'e') continue;
    }

    // Advance past consecutive punctuation (.!?) or closing quotes/parens
    let end = i + 1;
    while (end < text.length && /[.!?"'”’)\]]/.test(text[end])) {
      end++;
    }

    // Only split if followed by end-of-string or whitespace/newline
    if (end >= text.length || /\s/.test(text[end])) {
      const slice = text.slice(start, end).trim();
      if (slice.length > 0 && /[A-Za-z0-9]/.test(slice)) {
        const leadingWs = text.slice(start, end).search(/\S/);
        boundaries.push({
          start: start + Math.max(0, leadingWs),
          end,
        });
      }
      start = end;
      i = end - 1;
    }
  }

  if (start < text.length) {
    const tail = text.slice(start).trim();
    if (tail.length > 0 && /[A-Za-z0-9]/.test(tail)) {
      const leadingWs = text.slice(start).search(/\S/);
      boundaries.push({
        start: start + Math.max(0, leadingWs),
        end: text.length,
      });
    }
  }

  return boundaries.map((b, index) => {
    const sentenceText = text.slice(b.start, b.end).trim();
    const tokens = extractTokenSpans(sentenceText).map((t) => t.lower);
    return {
      index,
      text: sentenceText,
      wordCount: countIeltsWords(sentenceText),
      start: b.start,
      end: b.end,
      tokens,
    };
  });
}

/**
 * Length-aware lexical diversity combining MATTR (Moving-Average Type-Token Ratio)
 * and Guiraud's Root-TTR so long essays are never penalized compared to short texts.
 */
export function computeLexicalDiversity(tokens: string[]): number {
  const lexicalTokens = tokens.filter((t) => /[a-z]/.test(t));
  const n = lexicalTokens.length;
  if (n === 0) return 0;

  const uniqueStems = new Set(lexicalTokens.map(simpleStem));
  const guiraud = uniqueStems.size / Math.sqrt(n); // ~3.5 weak, ~5.5-7.5 strong
  const normalizedGuiraud = Math.min(1, guiraud / 7.8);

  if (n < 35) {
    // Blend raw stem TTR cautiously when very short
    const rawTtr = uniqueStems.size / n;
    return Number((0.45 * rawTtr + 0.55 * normalizedGuiraud).toFixed(3));
  }

  const windowSize = Math.min(40, n);
  let sumWindowTtr = 0;
  let windows = 0;
  for (let i = 0; i <= n - windowSize; i++) {
    const windowSlice = lexicalTokens.slice(i, i + windowSize);
    const uniqueInWindow = new Set(windowSlice.map(simpleStem)).size;
    sumWindowTtr += uniqueInWindow / windowSize;
    windows++;
  }
  const mattr = windows > 0 ? sumWindowTtr / windows : 0;
  // Normal MATTR for English essays sits between ~0.55 (repetitive) and ~0.86 (rich)
  const scaledMattr = Math.max(0, Math.min(1, (mattr - 0.35) / 0.55));
  return Number((0.6 * scaledMattr + 0.4 * normalizedGuiraud).toFixed(3));
}

function detectCopiedPromptSpans(
  candidateTokens: string[],
  promptText?: string
): { copiedWordCount: number; copiedPhrases: string[] } {
  if (!promptText || candidateTokens.length < 6) {
    return { copiedWordCount: 0, copiedPhrases: [] };
  }

  const promptTokens = extractTokenSpans(promptText).map((t) => t.lower);
  if (promptTokens.length < 6) {
    return { copiedWordCount: 0, copiedPhrases: [] };
  }

  const ngramSize = 6;
  const promptNgrams = new Set<string>();
  for (let i = 0; i <= promptTokens.length - ngramSize; i++) {
    promptNgrams.add(promptTokens.slice(i, i + ngramSize).join(' '));
  }

  const copiedIndices = new Set<number>();
  const phraseSet = new Set<string>();

  for (let i = 0; i <= candidateTokens.length - ngramSize; i++) {
    const gram = candidateTokens.slice(i, i + ngramSize).join(' ');
    if (promptNgrams.has(gram)) {
      for (let k = i; k < i + ngramSize; k++) {
        copiedIndices.add(k);
      }
      if (phraseSet.size < 4) {
        phraseSet.add(gram);
      }
    }
  }

  return {
    copiedWordCount: copiedIndices.size,
    copiedPhrases: [...phraseSet],
  };
}

function detectSpellingAndPunctuation(
  text: string,
  sentences: SentenceMetrics[],
  tokenSpans: TokenSpan[]
): {
  spellingMistakes: SpellingMistakeMatch[];
  punctuationIssues: PunctuationIssue[];
} {
  const spellingMistakes: SpellingMistakeMatch[] = [];
  const seenSpelling = new Set<string>();

  for (const span of tokenSpans) {
    const lower = span.lower;
    const correction = COMMON_SPELLING_DICTIONARY[lower];
    if (correction && !seenSpelling.has(lower)) {
      seenSpelling.add(lower);
      const ownerSentence =
        sentences.find((s) => span.start >= s.start && span.end <= s.end)?.text ??
        span.word;
      spellingMistakes.push({
        misspelled: span.word,
        correction,
        sentence: ownerSentence,
      });
    }
  }

  const punctuationIssues: PunctuationIssue[] = [];
  const spaceBeforePunct = /\b([A-Za-z]+)\s+([,;:.!?])/.exec(text);
  if (spaceBeforePunct) {
    punctuationIssues.push({
      original: spaceBeforePunct[0],
      suggestion: `${spaceBeforePunct[1]}${spaceBeforePunct[2]}`,
      explanation: 'Avoid placing a space before punctuation marks.',
    });
  }

  const missingSpaceAfterPunct = /([a-z]{2,})([,.;:!?])([A-Za-z]{2,})/.exec(text);
  if (missingSpaceAfterPunct) {
    punctuationIssues.push({
      original: missingSpaceAfterPunct[0],
      suggestion: `${missingSpaceAfterPunct[1]}${missingSpaceAfterPunct[2]} ${missingSpaceAfterPunct[3]}`,
      explanation: 'Insert a space immediately after punctuation marks.',
    });
  }

  const paragraphs = text
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  for (const para of paragraphs) {
    if (countIeltsWords(para) >= 8 && !/[.!?]["'”’)\]]*$/.test(para)) {
      const tailWords = para.split(/\s+/).slice(-4).join(' ');
      punctuationIssues.push({
        original: tailWords,
        suggestion: `${tailWords}.`,
        explanation: 'End every complete paragraph sentence with terminal punctuation.',
      });
      break;
    }
  }

  return { spellingMistakes, punctuationIssues };
}

export function analyzeText(text: string, promptText?: string): TextAnalysisResult {
  const rawText = typeof text === 'string' ? text : '';
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      rawText,
      rawWordCount: 0,
      effectiveWordCount: 0,
      copiedWordCount: 0,
      copiedRatio: 0,
      copiedPhrases: [],
      sentenceCount: 0,
      paragraphCount: 0,
      uniqueWordCount: 0,
      uniqueStemCount: 0,
      lexicalDiversity: 0,
      avgSentenceLength: 0,
      minSentenceLength: 0,
      maxSentenceLength: 0,
      sentenceLengthStdDev: 0,
      tokens: [],
      tokenSpans: [],
      sentences: [],
      paragraphs: [],
      spellingMistakes: [],
      punctuationIssues: [],
    };
  }

  const rawWordCount = countIeltsWords(trimmed);
  const tokenSpans = extractTokenSpans(trimmed);
  const tokens = tokenSpans.map((t) => t.lower);
  const sentences = splitIntoSentences(trimmed);

  const rawParagraphs = trimmed
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const paragraphs: ParagraphMetrics[] = rawParagraphs.map((paraText, index) => {
    const paraSentences = splitIntoSentences(paraText);
    return {
      index: index + 1,
      text: paraText,
      wordCount: countIeltsWords(paraText),
      sentenceCount: paraSentences.length,
      sentences: paraSentences,
    };
  });

  const { copiedWordCount, copiedPhrases } = detectCopiedPromptSpans(
    tokens,
    promptText
  );
  const effectiveWordCount = Math.max(0, rawWordCount - copiedWordCount);
  const copiedRatio =
    rawWordCount > 0 ? Number((copiedWordCount / rawWordCount).toFixed(3)) : 0;

  const lexicalTokens = tokens.filter((t) => /[a-z]/.test(t));
  const uniqueWordCount = new Set(lexicalTokens).size;
  const uniqueStemCount = new Set(lexicalTokens.map(simpleStem)).size;
  const lexicalDiversity = computeLexicalDiversity(tokens);

  const lengths = sentences.map((s) => s.wordCount).filter((len) => len > 0);
  const avgSentenceLength =
    lengths.length > 0
      ? Number(
          (lengths.reduce((acc, n) => acc + n, 0) / lengths.length).toFixed(1)
        )
      : 0;
  const minSentenceLength = lengths.length > 0 ? Math.min(...lengths) : 0;
  const maxSentenceLength = lengths.length > 0 ? Math.max(...lengths) : 0;
  const variance =
    lengths.length > 1
      ? lengths.reduce((acc, n) => acc + (n - avgSentenceLength) ** 2, 0) /
        lengths.length
      : 0;
  const sentenceLengthStdDev = Number(Math.sqrt(variance).toFixed(2));

  const { spellingMistakes, punctuationIssues } = detectSpellingAndPunctuation(
    trimmed,
    sentences,
    tokenSpans
  );

  return {
    rawText: trimmed,
    rawWordCount,
    effectiveWordCount,
    copiedWordCount,
    copiedRatio,
    copiedPhrases,
    sentenceCount: sentences.length,
    paragraphCount: paragraphs.length,
    uniqueWordCount,
    uniqueStemCount,
    lexicalDiversity,
    avgSentenceLength,
    minSentenceLength,
    maxSentenceLength,
    sentenceLengthStdDev,
    tokens,
    tokenSpans,
    sentences,
    paragraphs,
    spellingMistakes,
    punctuationIssues,
  };
}
