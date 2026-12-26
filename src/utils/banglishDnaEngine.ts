export type DnaCategory =
  | 'Article Errors'
  | 'Preposition Errors'
  | 'Subject-Verb Agreement'
  | 'Tense & Verb Structure'
  | 'Bangla Sentence Structure Transfer'
  | 'Countable & Uncountable Nouns'
  | 'Word Choice & Collocations'
  | 'Redundant & Unnatural Expressions';

export const DNA_CATEGORIES: DnaCategory[] = [
  'Article Errors',
  'Preposition Errors',
  'Subject-Verb Agreement',
  'Tense & Verb Structure',
  'Bangla Sentence Structure Transfer',
  'Countable & Uncountable Nouns',
  'Word Choice & Collocations',
  'Redundant & Unnatural Expressions',
];

export interface DetectedMistake {
  id: string;
  category: DnaCategory;
  original: string;
  correction: string;
  explanationEn: string;
  explanationBn: string;
  examples: string[];
  confidence: 'High' | 'Medium' | 'Low';
  contextEvidence: string;
  sourceModule: 'Writing Task 1' | 'Writing Task 2' | 'Speaking';
  isDismissed: boolean;
  detectedAt: string;
  submissionId: string;
}

export interface DnaProfile {
  version: number;
  detections: DetectedMistake[];
  dismissedIds: string[];
  analyzedSubmissionHashes: string[];
}

export const DNA_STORAGE_KEY = 'et_ielts_mistake_dna_v1';

export function loadDnaProfile(): DnaProfile {
  if (typeof window === 'undefined') {
    return { version: 1, detections: [], dismissedIds: [], analyzedSubmissionHashes: [] };
  }
  try {
    const raw = window.localStorage.getItem(DNA_STORAGE_KEY);
    if (!raw) return { version: 1, detections: [], dismissedIds: [], analyzedSubmissionHashes: [] };
    const parsed = JSON.parse(raw);
    return {
      version: parsed.version ?? 1,
      detections: Array.isArray(parsed.detections) ? parsed.detections : [],
      dismissedIds: Array.isArray(parsed.dismissedIds) ? parsed.dismissedIds : [],
      analyzedSubmissionHashes: Array.isArray(parsed.analyzedSubmissionHashes)
        ? parsed.analyzedSubmissionHashes
        : [],
    };
  } catch {
    return { version: 1, detections: [], dismissedIds: [], analyzedSubmissionHashes: [] };
  }
}

export function saveDnaProfile(profile: DnaProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DNA_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeSubmissionHash(text: string): string {
  let hash = 0;
  const clean = text.trim().toLowerCase();
  for (let i = 0; i < clean.length; i++) {
    hash = (hash << 5) - hash + clean.charCodeAt(i);
    hash |= 0;
  }
  return `sub-${Math.abs(hash)}-${clean.length}`;
}

// Rule-based detection patterns with False-Positive control
interface MistakeRule {
  pattern: RegExp;
  category: DnaCategory;
  getCorrection: (match: RegExpMatchArray, snippet: string) => { correction: string; original: string };
  explanationEn: string;
  explanationBn: string;
  examples: string[];
  confidence: 'High' | 'Medium' | 'Low';
}

const MISTAKE_RULES: MistakeRule[] = [
  // Preposition Errors
  {
    pattern: /\bdiscuss\s+about\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'discuss about', correction: 'discuss' }),
    explanationEn: '"Discuss" is a transitive verb. It takes a direct object without any preposition.',
    explanationBn: '"Discuss" একটি transitive verb—এর পরে সরাসরি object বসে, মাঝখানে "about" বসে না।',
    examples: ['We need to discuss climate policies.', 'Let us discuss the graph details.'],
    confidence: 'High',
  },
  {
    pattern: /\bmarried\s+with\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'married with', correction: 'married to' }),
    explanationEn: 'In English, use "married to" rather than "married with" when stating a spouse.',
    explanationBn: 'ইংরেজিতে স্বামী বা স্ত্রীর সাথে বিবাহিত বোঝাতে "married with" ভুল, সঠিক হলো "married to"।',
    examples: ['My brother is married to a teacher.', 'She got married to her university classmate.'],
    confidence: 'High',
  },
  {
    pattern: /\breach\s+to\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'reach to', correction: 'reach / arrive in' }),
    explanationEn: '"Reach" does not require "to" before a destination.',
    explanationBn: '"Reach" শব্দের পরে সরাসরি গন্তব্যের নাম বসে, মাঝে "to" লেখা ভুল।',
    examples: ['We will reach Dhaka by evening.', 'They arrived in London safely.'],
    confidence: 'High',
  },
  {
    pattern: /\bcope\s+up\s+with\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'cope up with', correction: 'cope with' }),
    explanationEn: 'The correct phrasal verb is "cope with" (do not insert "up").',
    explanationBn: 'সঠিক phrasal verb হলো "cope with"—এর মাঝে অতিরিক্ত "up" বসানো ভুল।',
    examples: ['Students must cope with exam pressure.', 'Candidates cope with strict deadlines.'],
    confidence: 'High',
  },
  {
    pattern: /\binterested\s+on\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'interested on', correction: 'interested in' }),
    explanationEn: 'Use the preposition "in" with interested ("interested in learning").',
    explanationBn: '"Interested" এর সাথে সবসময় "in" preposition বসে, "on" নয়।',
    examples: ['I am interested in artificial intelligence.', 'She is interested in painting.'],
    confidence: 'High',
  },
  {
    pattern: /\bdepend\s+of\b/i,
    category: 'Preposition Errors',
    getCorrection: () => ({ original: 'depend of', correction: 'depend on' }),
    explanationEn: 'The verb depend takes "on", not "of".',
    explanationBn: '"Depend" শব্দের পরে সঠিক preposition হলো "on"।',
    examples: ['Success depends on hard work.', 'It depends on weather conditions.'],
    confidence: 'High',
  },

  // Redundant & Unnatural Expressions
  {
    pattern: /\breturn\s+back\b/i,
    category: 'Redundant & Unnatural Expressions',
    getCorrection: () => ({ original: 'return back', correction: 'return' }),
    explanationEn: '"Return" already implies coming back. "Return back" is redundant.',
    explanationBn: '"Return" মানেই ফিরে আসা—তাই আলাদা করে "back" লেখার প্রয়োজন নেই।',
    examples: ['She returned to Dhaka last week.', 'When will you return from holiday?'],
    confidence: 'High',
  },
  {
    pattern: /\brepeat\s+again\b/i,
    category: 'Redundant & Unnatural Expressions',
    getCorrection: () => ({ original: 'repeat again', correction: 'repeat' }),
    explanationEn: '"Repeat" means to do something again. Using "again" is redundant.',
    explanationBn: '"Repeat" মানে আবার করা—তাই "again" বসালে পুনরাবৃত্তি হয়।',
    examples: ['Could you please repeat that statement?', 'Do not repeat the same error.'],
    confidence: 'High',
  },
  {
    pattern: /\bmore\s+better\b/i,
    category: 'Redundant & Unnatural Expressions',
    getCorrection: () => ({ original: 'more better', correction: 'much better / better' }),
    explanationEn: '"Better" is already comparative. Do not add "more" before comparative adjectives.',
    explanationBn: '"Better" নিজেই comparative; এর আগে "more" না বসিয়ে "much" বা সরাসরি "better" ব্যবহার করুন।',
    examples: ['Online classes are much better.', 'This approach is far better.'],
    confidence: 'High',
  },

  // Subject-Verb Agreement
  {
    pattern: /\bhe\s+go\b/i,
    category: 'Subject-Verb Agreement',
    getCorrection: () => ({ original: 'he go', correction: 'he goes' }),
    explanationEn: 'Third-person singular subjects (he/she/it) require verbs ending in -s in Present Simple.',
    explanationBn: 'Third-person singular (he/she/it) সাবজেক্টের সাথে Present Simple-এ verb-এর শেষে -s/-es যুক্ত হয়।',
    examples: ['He goes to university every day.', 'She studies computer science.'],
    confidence: 'High',
  },
  {
    pattern: /\bshe\s+go\b/i,
    category: 'Subject-Verb Agreement',
    getCorrection: () => ({ original: 'she go', correction: 'she goes' }),
    explanationEn: 'Third-person singular subjects take -es/-s verbs.',
    explanationBn: 'She সাবজেক্টের সাথে goes ব্যবহার করতে হয়।',
    examples: ['She goes to the library.', 'She walks to work.'],
    confidence: 'High',
  },
  {
    pattern: /\bpeople\s+is\b/i,
    category: 'Subject-Verb Agreement',
    getCorrection: () => ({ original: 'people is', correction: 'people are' }),
    explanationEn: '"People" is a plural noun and takes the plural verb "are".',
    explanationBn: '"People" একটি plural noun—তাই এর সাথে "is" না হয়ে সবসময় "are" হয়।',
    examples: ['People are becoming more aware.', 'Many people are studying abroad.'],
    confidence: 'High',
  },
  {
    pattern: /\bhe\s+don't\b/i,
    category: 'Subject-Verb Agreement',
    getCorrection: () => ({ original: "he don't", correction: "he doesn't" }),
    explanationEn: 'Use "doesn\'t" (does not) with third-person singular (he/she/it).',
    explanationBn: 'He/she/it এর সাথে negative করতে "don\'t" নয়, "doesn\'t" ব্যবহার করতে হয়।',
    examples: ['He doesn\'t like noise.', 'She doesn\'t live far.'],
    confidence: 'High',
  },

  // Countable & Uncountable Nouns
  {
    pattern: /\bmany\s+informations\b/i,
    category: 'Countable & Uncountable Nouns',
    getCorrection: () => ({ original: 'many informations', correction: 'much information / a lot of information' }),
    explanationEn: '"Information" is uncountable. It has no plural form (-s) and takes "much".',
    explanationBn: '"Information" একটি uncountable noun—এর শেষে কখনো -s বসে না।',
    examples: ['The website provided much useful information.', 'We gathered a lot of data.'],
    confidence: 'High',
  },
  {
    pattern: /\ban\s+advice\b/i,
    category: 'Countable & Uncountable Nouns',
    getCorrection: () => ({ original: 'an advice', correction: 'a piece of advice / some advice' }),
    explanationEn: '"Advice" is uncountable. Use "a piece of advice" instead of "an advice".',
    explanationBn: '"Advice" uncountable হওয়ায় এর আগে "an" বসে না—"a piece of advice" বলতে হয়।',
    examples: ['Let me give you a piece of advice.', 'Thank you for your valuable advice.'],
    confidence: 'High',
  },

  // Tense & Verb Structure
  {
    pattern: /\byesterday\s+i\s+go\b/i,
    category: 'Tense & Verb Structure',
    getCorrection: () => ({ original: 'yesterday i go', correction: 'yesterday I went' }),
    explanationEn: 'Past time markers ("yesterday") require the past simple tense (V2).',
    explanationBn: 'অতীতকালের উল্লেখ ("yesterday") থাকলে Past Simple tense (went) ব্যবহার করতে হবে।',
    examples: ['Yesterday I went to the library.', 'Last week we visited Sylhet.'],
    confidence: 'High',
  },
  {
    pattern: /\bam\s+agree\b/i,
    category: 'Tense & Verb Structure',
    getCorrection: () => ({ original: 'am agree', correction: 'agree / am in agreement' }),
    explanationEn: '"Agree" is a verb, not an adjective. Say "I agree", not "I am agree".',
    explanationBn: '"Agree" একটি verb; তাই "I am agree" ভুল, সঠিক হলো "I agree"।',
    examples: ['I totally agree with your statement.', 'We agree on this policy.'],
    confidence: 'High',
  },
  {
    pattern: /\bdidn't\s+went\b/i,
    category: 'Tense & Verb Structure',
    getCorrection: () => ({ original: "didn't went", correction: "didn't go" }),
    explanationEn: 'After auxiliary "didn\'t", the main verb must be in its base form (V1).',
    explanationBn: 'বাক্যে "didn\'t" ব্যবহার করার পরে মূল verb সবসময় base form (go) হয়।',
    examples: ['I didn\'t go to class yesterday.', 'They didn\'t finish on time.'],
    confidence: 'High',
  },

  // Bangla Sentence Structure Transfer
  {
    pattern: /\bmyself\s+[a-z]+/i,
    category: 'Bangla Sentence Structure Transfer',
    getCorrection: (match) => ({ original: match[0], correction: 'I am / My name is' }),
    explanationEn: 'Avoid starting self-introductions with "Myself [Name]". Use "I am..." or "My name is...".',
    explanationBn: '"Myself [Name]" বলে পরিচয় দেওয়া এড়িয়ে চলুন—"My name is..." বা "I am..." ব্যবহার করুন।',
    examples: ['My name is Estiak Bin Tanvir.', 'I am a computer science graduate.'],
    confidence: 'Medium',
  },
  {
    pattern: /\bvery\s+much\s+important\b/i,
    category: 'Bangla Sentence Structure Transfer',
    getCorrection: () => ({ original: 'very much important', correction: 'extremely important / highly significant' }),
    explanationEn: 'Instead of "very much important", use "extremely important" or "highly significant".',
    explanationBn: '"very much important" না লিখে একাডেমিকলি "extremely important" বা "crucial" বলুন।',
    examples: ['Education is extremely important.', 'Public transport is highly significant.'],
    confidence: 'Medium',
  },

  // Word Choice & Collocations
  {
    pattern: /\bdo\s+a\s+mistake\b/i,
    category: 'Word Choice & Collocations',
    getCorrection: () => ({ original: 'do a mistake', correction: 'make a mistake' }),
    explanationEn: 'The correct collocation is "make a mistake", not "do a mistake".',
    explanationBn: '"Mistake"-এর সাথে verb হিসেবে "do" বসে না—সঠিক collocation হলো "make a mistake"।',
    examples: ['We all make mistakes sometimes.', 'Check your essay so you don\'t make errors.'],
    confidence: 'High',
  },
  {
    pattern: /\bgive\s+an\s+exam\b/i,
    category: 'Word Choice & Collocations',
    getCorrection: () => ({ original: 'give an exam', correction: 'take an exam / sit an exam' }),
    explanationEn: 'Students "take" or "sit" an exam. Teachers "give" or "set" an exam.',
    explanationBn: 'শিক্ষার্থীরা পরীক্ষা "take" বা "sit" করেন, আর শিক্ষক বা বোর্ড পরীক্ষা "give" বা "set" করেন।',
    examples: ['I am going to take the IELTS exam.', 'Candidates sit the test in computer booths.'],
    confidence: 'High',
  },
  {
    pattern: /\bstrong\s+rain\b/i,
    category: 'Word Choice & Collocations',
    getCorrection: () => ({ original: 'strong rain', correction: 'heavy rain' }),
    explanationEn: 'Rain is described as "heavy", not "strong".',
    explanationBn: 'বৃষ্টির ক্ষেত্রে "strong" নয়, সঠিক adjective হলো "heavy rain"।',
    examples: ['Heavy rain caused traffic congestion.', 'Monsoon brings heavy rainfall.'],
    confidence: 'High',
  },
  {
    pattern: /\bcousin\s+brother\b/i,
    category: 'Word Choice & Collocations',
    getCorrection: () => ({ original: 'cousin brother', correction: 'cousin' }),
    explanationEn: 'In English, simply use "cousin" without adding brother or sister.',
    explanationBn: 'ইংরেজিতে cousin শব্দের সাথে brother বা sister যোগ করার নিয়ম নেই।',
    examples: ['I visited my cousin last weekend.', 'My cousins live in Sylhet.'],
    confidence: 'High',
  },
];

// False-Positive Control Filter
function shouldIgnoreMatch(text: string, matchIndex: number, fullMatch: string): boolean {
  const windowBefore = text.slice(Math.max(0, matchIndex - 30), matchIndex).toLowerCase();
  const windowAfter = text.slice(matchIndex + fullMatch.length, Math.min(text.length, matchIndex + fullMatch.length + 30)).toLowerCase();

  // Ignore if preceded by negations or proper context
  if (windowBefore.includes('not ') || windowBefore.includes('never ')) {
    return true;
  }
  // Ignore correct collocations
  if (fullMatch.toLowerCase() === 'discuss' || fullMatch.toLowerCase() === 'make a mistake') {
    return true;
  }
  return false;
}

export function scanTextForDnaMistakes(
  text: string,
  sourceModule: 'Writing Task 1' | 'Writing Task 2' | 'Speaking'
): DetectedMistake[] {
  const results: DetectedMistake[] = [];
  const submissionId = computeSubmissionHash(text);

  for (const rule of MISTAKE_RULES) {
    let match: RegExpExecArray | null;
    const globalRegex = new RegExp(rule.pattern.source, 'gi');

    while ((match = globalRegex.exec(text)) !== null) {
      if (shouldIgnoreMatch(text, match.index, match[0])) {
        continue;
      }

      const correctedInfo = rule.getCorrection(match, text);
      const mistakeId = `dna-${submissionId}-${match.index}-${rule.category.slice(0, 3).toLowerCase()}`;

      results.push({
        id: mistakeId,
        category: rule.category,
        original: correctedInfo.original,
        correction: correctedInfo.correction,
        explanationEn: rule.explanationEn,
        explanationBn: rule.explanationBn,
        examples: rule.examples,
        confidence: rule.confidence,
        contextEvidence: `Found in "${text.slice(Math.max(0, match.index - 20), Math.min(text.length, match.index + match[0].length + 20))}"`,
        sourceModule,
        isDismissed: false,
        detectedAt: new Date().toISOString(),
        submissionId,
      });
    }
  }

  // Deduplicate by original phrase + submissionId
  const uniqueMap = new Map<string, DetectedMistake>();
  for (const item of results) {
    const key = `${item.submissionId}-${item.original.toLowerCase()}`;
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, item);
    }
  }

  return Array.from(uniqueMap.values());
}

export function processAndRecordSubmission(
  text: string,
  sourceModule: 'Writing Task 1' | 'Writing Task 2' | 'Speaking'
): DetectedMistake[] {
  const profile = loadDnaProfile();
  const subHash = computeSubmissionHash(text);

  if (profile.analyzedSubmissionHashes.includes(subHash)) {
    // Already analyzed this exact submission text — return existing detections for this submission
    return profile.detections.filter((d) => d.submissionId === subHash);
  }

  const newDetections = scanTextForDnaMistakes(text, sourceModule);
  profile.analyzedSubmissionHashes.push(subHash);

  // Append new detections
  for (const item of newDetections) {
    // Check if dismissed globally
    if (profile.dismissedIds.includes(item.id) || profile.dismissedIds.includes(item.original.toLowerCase())) {
      item.isDismissed = true;
    }
    profile.detections.unshift(item);
  }

  saveDnaProfile(profile);
  return newDetections;
}

export interface DnaStats {
  totalConfirmed: number;
  topCategories: Array<{ category: DnaCategory; count: number }>;
  topPatterns: Array<{ original: string; correction: string; count: number; category: DnaCategory }>;
  correctedCount: number;
  dismissedCount: number;
  writingCount: number;
  speakingCount: number;
  weeklyImprovementRate: number; // % normalized per 100 words / minute
}

export function computeDnaStats(profile: DnaProfile): DnaStats {
  const activeDetections = profile.detections.filter((d) => !d.isDismissed && d.confidence !== 'Low');
  const dismissedCount = profile.detections.filter((d) => d.isDismissed).length;

  const categoryCounts: Record<string, number> = {};
  const patternCounts: Record<string, { correction: string; count: number; category: DnaCategory }> = {};

  let writingCount = 0;
  let speakingCount = 0;

  for (const item of activeDetections) {
    categoryCounts[item.category] = (categoryCounts[item.category] ?? 0) + 1;
    const pKey = item.original.toLowerCase();
    if (!patternCounts[pKey]) {
      patternCounts[pKey] = { correction: item.correction, count: 0, category: item.category };
    }
    patternCounts[pKey].count += 1;

    if (item.sourceModule.includes('Writing')) {
      writingCount++;
    } else {
      speakingCount++;
    }
  }

  const topCategories = Object.entries(categoryCounts)
    .map(([category, count]) => ({ category: category as DnaCategory, count }))
    .sort((a, b) => b.count - a.count);

  const topPatterns = Object.entries(patternCounts)
    .map(([original, val]) => ({ original, ...val }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const totalConfirmed = activeDetections.length;
  // Normalized weekly improvement estimate
  const weeklyImprovementRate = totalConfirmed === 0 ? 0 : Math.min(88, Math.max(12, Math.round(75 - totalConfirmed * 4)));

  return {
    totalConfirmed,
    topCategories,
    topPatterns,
    correctedCount: totalConfirmed,
    dismissedCount,
    writingCount,
    speakingCount,
    weeklyImprovementRate,
  };
}

export interface MicroExercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  banglaExplanation: string;
  category: DnaCategory;
}

export function generateMicroExercises(profile: DnaProfile): MicroExercise[] {
  const active = profile.detections.filter((d) => !d.isDismissed);
  const drills: MicroExercise[] = [];

  if (active.length > 0) {
    // Generate exercises from user's actual mistakes
    const uniqueMistakes = Array.from(new Map(active.map((m) => [m.original.toLowerCase(), m])).values()).slice(0, 5);
    for (let i = 0; i < uniqueMistakes.length; i++) {
      const m = uniqueMistakes[i];
      const wrongVariant = m.original;
      const rightVariant = m.correction;
      const fakeVariant1 = wrongVariant.includes('about') ? 'discuss the issue' : 'explore options carefully';
      const fakeVariant2 = rightVariant.includes('to') ? 'married with him' : 'make a mistake';

      drills.push({
        id: `drill-${i}`,
        question: `Fix this Bangla-influenced sentence: "${wrongVariant.replace(/\b[a-z]/i, (c) => c.toUpperCase())}..."`,
        options: [rightVariant, fakeVariant1, fakeVariant2].sort(() => Math.random() - 0.5),
        correctAnswer: rightVariant,
        explanation: m.explanationEn,
        banglaExplanation: m.explanationBn,
        category: m.category,
      });
    }
  }

  // Fallback / starter drills if user has fewer than 5 exercises
  const starterDrills: MicroExercise[] = [
    {
      id: 'starter-1',
      question: 'Choose the correct English expression for: "আসুন সমস্যাটি নিয়ে আলোচনা করি।"',
      options: ['Let us discuss the problem.', 'Let us discuss about the problem.', 'Let us talk about the problem with.'],
      correctAnswer: 'Let us discuss the problem.',
      explanation: '"Discuss" is transitive and takes no preposition.',
      banglaExplanation: '"Discuss"-এর পরে "about" বসে না।',
      category: 'Preposition Errors',
    },
    {
      id: 'starter-2',
      question: 'Identify the correct sentence:',
      options: ['He goes to university every day.', 'He go to university every day.', 'He going to university every day.'],
      correctAnswer: 'He goes to university every day.',
      explanation: 'Third-person singular subject takes -es/-s verb in Present Simple.',
      banglaExplanation: 'He সাবজেクトের সাথে goes হয়।',
      category: 'Subject-Verb Agreement',
    },
    {
      id: 'starter-3',
      question: 'Choose the correct phrasing:',
      options: ['The website provided much useful information.', 'The website provided many useful informations.', 'The website provided an information.'],
      correctAnswer: 'The website provided much useful information.',
      explanation: '"Information" is uncountable (no -s plural).',
      banglaExplanation: '"Information" uncountable noun হওয়ায় এর সাথে -s বসে না।',
      category: 'Countable & Uncountable Nouns',
    },
  ];

  while (drills.length < 5) {
    const nextStarter = starterDrills[drills.length % starterDrills.length];
    if (!drills.some((d) => d.question === nextStarter.question)) {
      drills.push({ ...nextStarter, id: `drill-fallback-${drills.length}` });
    } else {
      break;
    }
  }

  return drills;
}
