import type {
  GrammarCorrectionItem,
  WritingInlineCorrection,
} from '../../types/ielts';
import type { SentenceMetrics, TextAnalysisResult } from './textAnalyzer';

export interface GrammarAnalysisResult {
  errorCount: number;
  errorRatePer100Words: number;
  runOnCount: number;
  fragmentCount: number;
  complexStructureCount: number;
  compoundStructureCount: number;
  passiveCount: number;
  relativeClauseCount: number;
  conditionalCount: number;
  grammarVarietyScore: number;
  accuracyScore: number;
  corrections: GrammarCorrectionItem[];
  inlineCorrections: WritingInlineCorrection[];
  scoreEstimate: number;
}

interface GrammarPatternRule {
  pattern: RegExp;
  replace: (match: RegExpExecArray) => string;
  explanation: string;
  category: 'grammar' | 'style';
}

const GRAMMAR_RULES: GrammarPatternRule[] = [
  // Subject-verb agreement
  {
    pattern: /\b(people|children|students|governments|countries|workers|citizens|problems|factors|reasons)\s+(is|was|has)\b/i,
    replace: (m) => {
      const verbMap: Record<string, string> = { is: 'are', was: 'were', has: 'have' };
      return `${m[1]} ${verbMap[m[2].toLowerCase()] ?? m[2]}`;
    },
    explanation: 'Plural subjects require plural verbs ("are / were / have").',
    category: 'grammar',
  },
  {
    pattern: /\b(everyone|everybody|someone|somebody|anyone|nobody|each\s+person|each\s+student)\s+(are|were|have)\b/i,
    replace: (m) => {
      const verbMap: Record<string, string> = { are: 'is', were: 'was', have: 'has' };
      return `${m[1]} ${verbMap[m[2].toLowerCase()] ?? m[2]}`;
    },
    explanation: 'Indefinite singular pronouns like "everyone" or "each" take singular verbs ("is / was / has").',
    category: 'grammar',
  },
  {
    pattern: /\b(he|she|it|this|that)\s+don['’]?t\b/i,
    replace: (m) => `${m[1]} doesn't`,
    explanation: 'Third-person singular subjects require "doesn\'t" rather than "don\'t".',
    category: 'grammar',
  },
  {
    pattern: /\bthere\s+(is|was)\s+(many|several|numerous|a\s+lot\s+of|two|three|four|five|various)\b/i,
    replace: (m) => `there ${m[1].toLowerCase() === 'was' ? 'were' : 'are'} ${m[2]}`,
    explanation: 'Use "there are / there were" before plural nouns.',
    category: 'grammar',
  },
  {
    pattern: /\bthe\s+number\s+of\s+([a-z]+)\s+(are|were|have)\b/i,
    replace: (m) => {
      const v = m[2].toLowerCase();
      return `the number of ${m[1]} ${v === 'were' ? 'was' : v === 'have' ? 'has' : 'is'}`;
    },
    explanation: '"The number of + plural noun" takes a singular verb.',
    category: 'grammar',
  },
  {
    pattern: /\ba\s+number\s+of\s+([a-z]+)\s+(is|was|has)\b/i,
    replace: (m) => {
      const v = m[2].toLowerCase();
      return `a number of ${m[1]} ${v === 'was' ? 'were' : v === 'has' ? 'have' : 'are'}`;
    },
    explanation: '"A number of + plural noun" takes a plural verb.',
    category: 'grammar',
  },

  // Modals + to / double modals
  {
    pattern: /\b(can|could|may|might|must|should|would|will)\s+to\s+([a-z]+)\b/i,
    replace: (m) => `${m[1]} ${m[2]}`,
    explanation: 'Modal verbs are followed directly by the base infinitive without "to".',
    category: 'grammar',
  },
  {
    pattern: /\b(can|could)\s+able\s+to\b/i,
    replace: (m) => (m[1].toLowerCase() === 'could' ? 'could / was able to' : 'can / is able to'),
    explanation: 'Do not combine "can/could" with "able to"; use one or the other.',
    category: 'grammar',
  },
  {
    pattern: /\b(should|could|would|must|might)\s+of\b/i,
    replace: (m) => `${m[1]} have`,
    explanation: 'Use "have" after modal verbs ("should have", not "should of").',
    category: 'grammar',
  },

  // Articles
  {
    pattern: /\ba\s+(increase|import|impact|advantage|example|issue|important|essential|effective|urban|economic|alarming|overall|individual|online|interesting|easy)\b/i,
    replace: (m) => `an ${m[1]}`,
    explanation: 'Use "an" before words beginning with a vowel sound.',
    category: 'grammar',
  },
  {
    pattern: /\ban\s+(university|useful|unique|european|unit|user|uniform)\b/i,
    replace: (m) => `a ${m[1]}`,
    explanation: 'Words starting with a "yoo" consonant sound take "a", not "an".',
    category: 'grammar',
  },
  {
    pattern: /\bplay\s+(important|crucial|key|major|significant|vital|big)\s+role\b/i,
    replace: (m) => `play ${/^[aeiou]/i.test(m[1]) ? 'an' : 'a'} ${m[1]} role`,
    explanation: 'The singular countable noun "role" requires the article "a/an" ("play an important role").',
    category: 'grammar',
  },
  {
    pattern: /\bis\s+(big|major|serious|serious\s+and|growing|common|important)\s+(problem|issue|challenge|factor|advantage|disadvantage)\b/i,
    replace: (m) => `is ${/^[aeiou]/i.test(m[1]) ? 'an' : 'a'} ${m[1]} ${m[2]}`,
    explanation: 'Include the indefinite article "a/an" before singular countable nouns.',
    category: 'grammar',
  },

  // Uncountable & plural agreement
  {
    pattern: /\b(informations|advices|equipments|knowledges|homeworks|traffics|researches)\b/i,
    replace: (m) => m[1].replace(/es$|s$/i, ''),
    explanation: 'This noun is uncountable in English and does not take a plural "-s".',
    category: 'grammar',
  },
  {
    pattern: /\b(childs|peoples|mans|womans)\b/i,
    replace: (m) => {
      const map: Record<string, string> = {
        childs: 'children',
        peoples: 'people',
        mans: 'men',
        womans: 'women',
      };
      return map[m[1].toLowerCase()] ?? m[1];
    },
    explanation: 'Use the standard irregular plural form.',
    category: 'grammar',
  },
  {
    pattern: /\b(many|several|both|few|two|three|four|five|numerous)\s+(student|country|person|problem|factor|reason|city|year|month|day|chart|graph|way|example)\b/i,
    replace: (m) => {
      const irr: Record<string, string> = { person: 'people', country: 'countries', city: 'cities' };
      const noun = m[2].toLowerCase();
      return `${m[1]} ${irr[noun] ?? `${noun}s`}`;
    },
    explanation: 'Use a plural noun after plural quantifiers such as "many", "several", or numbers above one.',
    category: 'grammar',
  },
  {
    pattern: /\bone\s+of\s+the\s+(?:most\s+[a-z]+\s+|main\s+|major\s+|key\s+|biggest\s+)?(problem|reason|factor|issue|advantage|disadvantage|benefit|cause|challenge|country|city|way)\b/i,
    replace: (m) => {
      const irr: Record<string, string> = { country: 'countries', city: 'cities' };
      const base = m[1].toLowerCase();
      const plural = irr[base] ?? `${base}s`;
      return m[0].replace(new RegExp(`${m[1]}$`, 'i'), plural);
    },
    explanation: 'Use a plural noun in the structure "one of the + plural noun".',
    category: 'grammar',
  },

  // Prepositions
  {
    pattern: /\bdepend(?:s|ed|ing)?\s+of\b/i,
    replace: (m) => m[0].replace(/\bof$/i, 'on'),
    explanation: 'The verb "depend" pairs with "on", not "of".',
    category: 'grammar',
  },
  {
    pattern: /\binterested\s+on\b/i,
    replace: () => 'interested in',
    explanation: 'Use "interested in", not "interested on".',
    category: 'grammar',
  },
  {
    pattern: /\bsimilar\s+with\b/i,
    replace: () => 'similar to',
    explanation: 'Use "similar to", not "similar with".',
    category: 'grammar',
  },
  {
    pattern: /\breason\s+of\b/i,
    replace: () => 'reason for',
    explanation: 'The correct preposition after "reason" is "for" (or "reason why").',
    category: 'grammar',
  },
  {
    pattern: /\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i,
    replace: (m) => `on ${m[1]}`,
    explanation: 'Use "on" before days of the week.',
    category: 'grammar',
  },
  {
    pattern: /\bon\s+(19\d\d|20\d\d)\b/,
    replace: (m) => `in ${m[1]}`,
    explanation: 'Use "in" before calendar years.',
    category: 'grammar',
  },

  // Pronoun / auxiliary mismatches
  {
    pattern: /\bi\s+am\s+agree\b/i,
    replace: () => 'I agree',
    explanation: '"Agree" is a full verb; do not place "am/is/are" before it.',
    category: 'grammar',
  },
  {
    pattern: /\bi\b/g,
    replace: () => 'I',
    explanation: 'Always capitalize the personal pronoun "I".',
    category: 'grammar',
  },
];

const COMMA_SPLICE_RE = /,\s*(?:however|therefore|moreover|furthermore|consequently|nevertheless)\s*,/i;

function isFragmentSentence(sentence: SentenceMetrics): boolean {
  if (sentence.wordCount < 2 || sentence.wordCount > 11) return false;
  const trimmed = sentence.text.trim();
  if (
    /^(?:because|although|though|whereas|while|which|since|unless|if|for\s+example|such\s+as)\b/i.test(
      trimmed
    ) &&
    !/,/.test(trimmed)
  ) {
    return true;
  }
  return false;
}

function isRunOnSentence(sentence: SentenceMetrics): boolean {
  if (sentence.wordCount >= 38) {
    // Allow genuine well-punctuated complex academic sentences if they have clear commas/semicolons
    const punctCount = (sentence.text.match(/[,;:]/g) ?? []).length;
    if (punctCount === 0) return true;
    const andCount = (sentence.text.match(/\band\b/gi) ?? []).length;
    if (sentence.wordCount >= 44 && andCount >= 3) return true;
  }
  return COMMA_SPLICE_RE.test(sentence.text);
}

function countGrammaticalStructures(sentences: SentenceMetrics[]): {
  passiveCount: number;
  relativeClauseCount: number;
  conditionalCount: number;
  complexStructureCount: number;
  compoundStructureCount: number;
} {
  let passiveCount = 0;
  let relativeClauseCount = 0;
  let conditionalCount = 0;
  let complexStructureCount = 0;
  let compoundStructureCount = 0;

  for (const s of sentences) {
    if (isRunOnSentence(s) || isFragmentSentence(s)) {
      // Do NOT reward unpunctuated run-ons or fragments as complex grammar
      continue;
    }

    const txt = s.text;
    const hasPassive = /\b(?:is|are|was|were|be|been|being)\s+(?:[a-z]+ed|built|made|used|spent|generated|produced|seen|found|shown|given|taken|known|considered|required|encouraged|affected|replaced|converted|constructed)\b/i.test(
      txt
    );
    if (hasPassive) passiveCount++;

    const hasRelative =
      /,\s*(?:which|who|whose|where)\b|\b(?:people|students|countries|factors|changes|reasons|products|cities)\s+(?:that|who|which)\s+[a-z]+/i.test(
        txt
      );
    if (hasRelative) relativeClauseCount++;

    const hasConditional =
      /\b(?:if|unless|provided\s+that)\b[^.?!]{5,80}\b(?:will|would|could|may|might|can)\b/i.test(
        txt
      );
    if (hasConditional) conditionalCount++;

    const hasSubordination =
      /\b(?:although|though|even\s+though|whereas|while|because|since|despite|in\s+spite\s+of|once|after|before|until|whether)\b/i.test(
        txt
      ) || /^(?:having|compared\s+with|looking\s+at|turning\s+to)\b/i.test(txt.trim());

    if (hasSubordination || hasRelative || hasConditional || hasPassive) {
      complexStructureCount++;
    } else if (/\b(?:and|but|so|yet)\b/i.test(txt) && s.wordCount >= 10) {
      compoundStructureCount++;
    }
  }

  return {
    passiveCount,
    relativeClauseCount,
    conditionalCount,
    complexStructureCount,
    compoundStructureCount,
  };
}

export function analyzeGrammar(
  analysis: TextAnalysisResult,
  options: {
    mode: 'writing' | 'speaking';
    promptText?: string;
  }
): GrammarAnalysisResult {
  if (analysis.effectiveWordCount === 0) {
    return {
      errorCount: 0,
      errorRatePer100Words: 0,
      runOnCount: 0,
      fragmentCount: 0,
      complexStructureCount: 0,
      compoundStructureCount: 0,
      passiveCount: 0,
      relativeClauseCount: 0,
      conditionalCount: 0,
      grammarVarietyScore: 0,
      accuracyScore: 1,
      corrections: [],
      inlineCorrections: [],
      scoreEstimate: 1.0,
    };
  }

  const corrections: GrammarCorrectionItem[] = [];
  const inlineCorrections: WritingInlineCorrection[] = [];
  const seenSpans = new Set<string>();
  let ruleHitCount = 0;

  for (const sentence of analysis.sentences) {
    // Check comma splice specifically
    if (COMMA_SPLICE_RE.test(sentence.text)) {
      ruleHitCount++;
      const fixed = sentence.text.replace(
        /,\s*(however|therefore|moreover|furthermore|consequently|nevertheless)\s*,/i,
        (_, conj) => `; ${conj.toLowerCase()},`
      );
      if (corrections.length < 10) {
        corrections.push({
          originalSentence: sentence.text,
          correctedSentence: fixed,
          explanation:
            'Use a semicolon (or start a new sentence) before conjunctive adverbs such as "however" or "therefore" when joining two independent clauses.',
          category: 'grammar',
        });
      }
      const match = COMMA_SPLICE_RE.exec(sentence.text);
      if (match && inlineCorrections.length < 10) {
        inlineCorrections.push({
          original: match[0],
          suggestion: `; ${match[0].replace(/,/g, '').trim()},`,
          category: 'grammar',
          explanation: 'Avoid comma splices before conjunctive adverbs like "however".',
        });
      }
    }

    for (const rule of GRAMMAR_RULES) {
      // Skip lowercase "i" inside contractions or if already handled
      const flags = rule.pattern.flags.replace('g', '');
      const localRegex = new RegExp(rule.pattern.source, flags);
      const match = localRegex.exec(sentence.text);
      if (!match) continue;

      // Avoid false positive for lowercase "i" if it's part of "i.e."
      if (match[0] === 'i' && /\bi\.e\./i.test(sentence.text)) continue;

      const originalPhrase = match[0];
      const replacement = rule.replace(match);
      if (originalPhrase === replacement) continue;

      ruleHitCount++;
      const spanKey = `${sentence.index}:${originalPhrase.toLowerCase()}`;
      if (!seenSpans.has(spanKey)) {
        seenSpans.add(spanKey);
        if (inlineCorrections.length < 10) {
          inlineCorrections.push({
            original: originalPhrase,
            suggestion: replacement,
            category: rule.category,
            explanation: rule.explanation,
          });
        }
        if (corrections.length < 10) {
          const correctedSentence = sentence.text.replace(localRegex, replacement);
          corrections.push({
            originalSentence: sentence.text,
            correctedSentence,
            explanation: rule.explanation,
            category: rule.category,
          });
        }
      }
    }
  }

  // Historical past-tense check for Task 1 prompts with explicit past years
  const promptYears = (options.promptText ?? '').match(/\b(19\d\d|200\d|201\d|202[0-4])\b/g) ?? [];
  const hasFutureYear = /\b(203\d|204\d|205\d)\b/.test(options.promptText ?? '');
  if (
    options.mode === 'writing' &&
    promptYears.length >= 1 &&
    !hasFutureYear
  ) {
    const pastYearTenseBug = /\bin\s+(19\d\d|200\d|201\d|202[0-4])\s*,?\s+[a-z\s]{2,25}\b(is|are|increases|decreases|falls|rises|grows|accounts|remains)\b/i.exec(
      analysis.rawText
    );
    if (pastYearTenseBug) {
      ruleHitCount++;
      const verb = pastYearTenseBug[2].toLowerCase();
      const pastMap: Record<string, string> = {
        is: 'was',
        are: 'were',
        increases: 'increased',
        decreases: 'decreased',
        falls: 'fell',
        rises: 'rose',
        grows: 'grew',
        accounts: 'accounted',
        remains: 'remained',
      };
      const fixedPhrase = pastYearTenseBug[0].replace(
        new RegExp(`\\b${pastYearTenseBug[2]}\\b$`, 'i'),
        pastMap[verb] ?? verb
      );
      if (corrections.length < 10) {
        corrections.push({
          originalSentence: pastYearTenseBug[0],
          correctedSentence: fixedPhrase,
          explanation: `Use past simple tense ("${pastMap[verb] ?? 'was'}") when reporting completed data from ${pastYearTenseBug[1]}.`,
          category: 'grammar',
        });
      }
    }
  }

  // Sentence boundary fragments & run-ons
  let fragmentCount = 0;
  let runOnCount = 0;
  for (const s of analysis.sentences) {
    if (isFragmentSentence(s)) {
      fragmentCount++;
      if (corrections.length < 10) {
        corrections.push({
          originalSentence: s.text,
          correctedSentence: `Attach this clause to the preceding sentence (e.g., "... , ${s.text.charAt(0).toLowerCase() + s.text.slice(1)}")`,
          explanation: 'Avoid standalone subordinate fragments; join dependent clauses to a main independent clause.',
          category: 'grammar',
        });
      }
    } else if (isRunOnSentence(s)) {
      runOnCount++;
      if (corrections.length < 10 && !COMMA_SPLICE_RE.test(s.text)) {
        corrections.push({
          originalSentence: s.text,
          correctedSentence: 'Split this long run-on sentence into two focused sentences using a period or semicolon.',
          explanation: 'Overly long unpunctuated clauses reduce grammatical control; aim for clear clause boundaries.',
          category: 'grammar',
        });
      }
    }
  }

  // Sentence capitalization error check
  for (const s of analysis.sentences.slice(0, 12)) {
    const trimmed = s.text.trim();
    if (/^[a-z]/.test(trimmed) && trimmed.length >= 12) {
      ruleHitCount++;
      if (corrections.length < 10) {
        corrections.push({
          originalSentence: trimmed,
          correctedSentence: trimmed.charAt(0).toUpperCase() + trimmed.slice(1),
          explanation: 'Capitalize the first letter of every sentence.',
          category: 'grammar',
        });
      }
      break;
    }
  }

  const structures = countGrammaticalStructures(analysis.sentences);
  const totalErrors =
    ruleHitCount +
    fragmentCount +
    runOnCount +
    analysis.punctuationIssues.length;

  const wordBase = Math.max(25, analysis.rawWordCount);
  const errorRatePer100Words = Number(((totalErrors / wordBase) * 100).toFixed(2));

  // Separate variety score (0..1) and accuracy score (0..1)
  const sentBase = Math.max(1, analysis.sentenceCount);
  const complexRatio = structures.complexStructureCount / sentBase;
  const varietySignals =
    (structures.passiveCount > 0 ? 0.15 : 0) +
    (structures.relativeClauseCount > 0 ? 0.2 : 0) +
    (structures.conditionalCount > 0 ? 0.2 : 0) +
    Math.min(0.45, complexRatio * 0.75);
  const grammarVarietyScore = Number(Math.min(1, varietySignals).toFixed(3));

  const accuracyScore = Number(
    Math.max(0, Math.min(1, 1 - errorRatePer100Words / 9.5)).toFixed(3)
  );

  // Conservative Grammatical Range & Accuracy score (1.0 - 9.0)
  // Both range AND accuracy are required for Band 7+; run-ons cap complexity reward.
  let score = 4.0 + grammarVarietyScore * 2.5 + accuracyScore * 2.5;

  if (runOnCount >= 2 || fragmentCount >= 2) {
    score = Math.min(score, 5.5);
  }
  if (errorRatePer100Words >= 5.0) {
    score = Math.min(score, 5.0);
  } else if (errorRatePer100Words >= 3.0) {
    score = Math.min(score, 6.0);
  } else if (errorRatePer100Words >= 1.5) {
    score = Math.min(score, 7.0);
  }

  if (analysis.effectiveWordCount < 40) {
    score = Math.min(score, 4.0);
  }
  if (analysis.effectiveWordCount < 15) {
    score = Math.min(score, 2.5);
  }

  return {
    errorCount: totalErrors,
    errorRatePer100Words,
    runOnCount,
    fragmentCount,
    complexStructureCount: structures.complexStructureCount,
    compoundStructureCount: structures.compoundStructureCount,
    passiveCount: structures.passiveCount,
    relativeClauseCount: structures.relativeClauseCount,
    conditionalCount: structures.conditionalCount,
    grammarVarietyScore,
    accuracyScore,
    corrections: corrections.slice(0, 8),
    inlineCorrections: inlineCorrections.slice(0, 8),
    scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
  };
}
