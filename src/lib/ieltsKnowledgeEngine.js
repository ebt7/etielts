// Pure client-side local RAG knowledge engine for ET IELTS.
// Zero external dependencies, zero API keys, runs 100% in the browser.

export const CUSTOM_DOCS_STORAGE_KEY = 'et_ielts_local_rag_docs_v1';

export const STARTER_PROMPTS = [
  "What's on ET IELTS?",
  'Tips for True/False/Not Given',
  'How is Writing Task 2 graded?',
  'Speaking Part 2 strategy',
];

export const SUGGESTED_TOPICS = [
  'Matching Headings',
  'Writing Task 2 Structure',
  'Speaking Cue Card Timer',
  'Band Score Calculator',
  "What's on ET IELTS?",
  'Listening Map Labeling',
];

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall',
  'should', 'can', 'could', 'may', 'might', 'must', 'of', 'in', 'to',
  'for', 'with', 'on', 'at', 'from', 'by', 'about', 'as', 'into', 'like',
  'through', 'after', 'over', 'between', 'out', 'against', 'during',
  'without', 'before', 'under', 'around', 'among', 'and', 'or', 'if',
  'because', 'until', 'while', 'this', 'that', 'these', 'those', 'it',
  'its', 'me', 'my', 'mine', 'you', 'your', 'yours', 'we', 'our', 'they',
  'them', 'their', 'i', 'am', 'just', 'so', 'than', 'too', 'very', 'get',
  'give', 'tell', 'show', 'explain', 'know', 'need', 'want', 'please',
  'help', 'some', 'any', 'all', 'also', 'well', 'there', 'here', 'then',
  'what', 'whats', 'which', 'who', 'whom', 'how', 'when', 'where', 'why',
  'much', 'many', 'more', 'most', 'really', 'actually', 'usually',
]);

// Domain synonyms and IELTS shorthand expansion map
const SYNONYM_MAP = {
  tfng: ['true', 'false', 'not', 'given', 'tfng'],
  ynng: ['yes', 'no', 'not', 'given', 'ynng'],
  wt1: ['writing', 'task', '1', 'academic', 'graph', 'chart'],
  task1: ['writing', 'task', '1', 'academic', 'overview'],
  wt2: ['writing', 'task', '2', 'essay', 'opinion'],
  task2: ['writing', 'task', '2', 'essay'],
  t1: ['task', '1', 'writing'],
  t2: ['task', '2', 'writing'],
  cc: ['coherence', 'cohesion', 'linking'],
  lr: ['lexical', 'resource', 'vocabulary'],
  gra: ['grammatical', 'range', 'accuracy', 'grammar'],
  tr: ['task', 'response', 'writing'],
  ta: ['task', 'achievement', 'overview'],
  vocab: ['vocabulary', 'lexical', 'words'],
  cue: ['cue', 'card', 'part', '2', 'speaking'],
  cuecard: ['cue', 'card', 'part', '2', 'speaking'],
  headings: ['matching', 'headings', 'reading'],
  heading: ['matching', 'headings', 'reading'],
  maps: ['map', 'labeling', 'directions', 'listening'],
  map: ['map', 'labeling', 'directions', 'listening'],
  timer: ['timer', 'timing', 'minutes', 'prep', 'countdown'],
  time: ['timing', 'time', 'management', 'minutes'],
  score: ['band', 'score', 'calculator', 'conversion', 'rounding'],
  scores: ['band', 'score', 'calculator', 'conversion', 'rounding'],
  grade: ['graded', 'grading', 'criteria', 'marking', 'band'],
  graded: ['graded', 'grading', 'criteria', 'marking', 'band'],
  grading: ['graded', 'grading', 'criteria', 'marking', 'band'],
  mark: ['marking', 'criteria', 'graded', 'band'],
  marked: ['marking', 'criteria', 'graded', 'band'],
  marking: ['marking', 'criteria', 'graded', 'band'],
  calc: ['calculator', 'conversion', 'band', 'score'],
  calculate: ['calculator', 'conversion', 'band', 'score'],
  round: ['rounding', 'band', 'score', 'overall'],
  rounding: ['rounding', 'band', 'score', 'overall'],
  pdf: ['notes', 'pdf', 'study', 'library'],
  pdfs: ['notes', 'pdf', 'study', 'library'],
  note: ['notes', 'sticky', 'study'],
  dna: ['ielts', 'dna', 'banglish', 'mistake', 'bangla'],
  bangla: ['bangla', 'banglish', 'dna', 'mistake'],
  banglish: ['banglish', 'dna', 'bangla', 'mistake'],
  skim: ['skimming', 'scanning', 'reading'],
  scan: ['scanning', 'skimming', 'reading'],
  spell: ['spelling', 'plural', 'traps', 'listening'],
  plural: ['plural', 'singular', 'spelling', 'traps'],
  mock: ['mock', 'exam', 'full', 'simulation'],
  free: ['free', 'platform', 'et', 'ielts', 'api'],
  api: ['api', 'free', 'offline', 'local', 'browser'],
  record: ['recording', 'voice', 'speaking', 'microphone'],
  recording: ['recording', 'voice', 'speaking', 'microphone'],
  audio: ['audio', 'lock', 'listening', 'playback', 'strict'],
  tips: ['tips', 'strategy', 'advice', 'tricks'],
  tricks: ['tips', 'strategy', 'traps'],
  trick: ['tips', 'strategy', 'traps'],
  mistakes: ['mistakes', 'traps', 'errors', 'common'],
  mistake: ['mistake', 'traps', 'errors', 'common'],
  site: ['et', 'ielts', 'website', 'modules', 'features'],
  website: ['et', 'ielts', 'website', 'modules', 'features'],
  platform: ['et', 'ielts', 'website', 'modules', 'features'],
  features: ['et', 'ielts', 'website', 'modules', 'features'],
};

export const BUILT_IN_KNOWLEDGE = [
  // === 1. ET IELTS WEBSITE DETAILS ===
  {
    id: 'et-overview',
    title: "What's on ET IELTS?",
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'et ielts', 'whats on et ielts', 'website', 'platform', 'overview',
      'features', 'modules', 'free', 'api', 'offline', 'navigation', 'home',
      'how to use', 'what can i practice',
    ],
    content: [
      'ET IELTS is a free, computer-delivered IELTS preparation suite that runs directly in your browser with no API keys or subscriptions required:',
      '• **Reading:** 41+ authentic academic tests with resizable split-screen passages, Drag & Drop Matching Headings, universal highlight, and sticky notes.',
      '• **Listening:** 5 mock packs across all 4 parts with an IDP-style audio-lock player, strict 32:00 timing mode, interactive map labeling, and transcript evidence feedback.',
      '• **Writing:** 16 academic tests featuring a split-screen Task 1 & Task 2 editor, live word count, ET IELTS Smart Grader feedback, Band 9 model answers, and Band 7 vs Band 9 Upgrade Lab.',
      '• **Speaking:** Parts 1, 2 & 3 simulation with cue card prep (1 min) & speaking (2 min) timers, browser voice recording, and fluent Band 9 sample answers.',
      '• **Notes & Tools:** Built-in PDF study library (`Notes`), **IELTS DNA™** Bangla-influenced mistake analyzer, Full Mock Exam runner, Shareable Band Score Card, and Weakness Heatmap.',
    ].join('\n'),
  },
  {
    id: 'et-reading-module',
    title: 'ET IELTS Reading Module',
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'reading module', 'et ielts reading', '41', 'drag and drop', 'matching headings',
      'universal highlight', 'sticky notes', 'split screen', 'passage', 'palette',
      'reading workspace', 'highlight text',
    ],
    content: [
      'The **ET IELTS Reading Module** replicates computer-delivered Academic Reading ergonomics:',
      '• **41+ Authentic Academic Tests:** Practice full 3-passage, 40-question mock tests with a 60-minute countdown timer.',
      '• **Drag & Drop Matching Headings:** Drag headings directly from the question bank into drop zones above paragraphs (or click to assign).',
      '• **Universal Highlight & Sticky Notes:** Select any text in either the passage or questions pane to highlight in yellow or attach draggable sticky notes.',
      '• **Resizable Split-Screen:** Drag the vertical divider between passage and questions to adjust reading comfort, plus use the bottom numbered question palette with review flags.',
      '• **Post-Test Evidence:** Instant band conversion out of 40 with exact passage evidence and weakness diagnostics.',
    ].join('\n'),
  },
  {
    id: 'et-listening-module',
    title: 'ET IELTS Listening Module',
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'listening module', 'et ielts listening', 'mock packs', '5 mock packs',
      'audio lock', 'strict timing', 'strict mode', 'map labeling', 'transcript evidence',
      '32 minutes', 'playback', 'idp player',
    ],
    content: [
      'The **ET IELTS Listening Module** closely mirrors computer-delivered Listening rules:',
      '• **5 Mock Packs (4 Parts Each):** Full 40-question tests covering everyday conversations, monologues, academic discussions, and lectures.',
      '• **Authentic Audio-Lock Player:** In **Strict Exam Mode**, audio plays continuously from Part 1 to Part 4 with no pause or seek — just like the real test center. You can also toggle Practice Mode when reviewing.',
      '• **32:00 Exam Timer:** 30 minutes of listening plus 2 minutes of review time before auto-submission.',
      '• **Interactive Map Labeling & Transcript Evidence:** Answer plan/map questions directly and inspect exact verbatim transcript quotes after submission.',
    ].join('\n'),
  },
  {
    id: 'et-writing-module',
    title: 'ET IELTS Writing Module',
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'writing module', 'et ielts writing', '16 academic tests', 'smart grader',
      'split screen editor', 'live word count', 'band 9 model', 'spellcheck',
      'auto save', 'draft', 'upgrade lab',
    ],
    content: [
      'The **ET IELTS Writing Module** prepares you for real exam-room typing and grading:',
      '• **16 Academic Tests:** Each mock includes Task 1 (visual charts/maps/processes) and Task 2 (academic essays) under a 60:00 timer.',
      '• **Split-Screen Editor:** View your prompt and zoomable Task 1 visual on the left while writing on the right with a **live word count** and auto-saved local drafts.',
      '• **Real Exam Conditions:** Browser spellcheck and autocorrect are turned off during the test to build real proofreading habits.',
      '• **ET IELTS Smart Grader & Band 9 Models:** Receive instant browser-based 4-criteria feedback, weighted Overall Writing Band (1:2 ratio), Band 9 model answers, and the **Band 7 vs Band 9 Upgrade Lab** diff.',
    ].join('\n'),
  },
  {
    id: 'et-speaking-module',
    title: 'ET IELTS Speaking Module',
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'speaking module', 'et ielts speaking', 'cue card timer', '1 min prep',
      '2 min speaking', 'voice recording', 'browser recording', 'band 9 sample',
      'whatsapp teacher', 'part 1 2 3', 'microphone',
    ],
    content: [
      'The **ET IELTS Speaking Module** gives you a guided, stress-free practice studio:',
      '• **Parts 1, 2 & 3 Simulation:** Progress through introduction questions, a full cue card long turn, and abstract Part 3 follow-up discussions.',
      '• **Built-in Cue Card Timers:** Automatic **1-minute preparation timer** with scratchpad notes followed immediately by a **2-minute speaking countdown**.',
      '• **Browser Voice Recording:** Record and replay your responses directly inside your browser to spot pauses, grammar slips, and repeated words.',
      '• **Band 9 Fluent Samples:** Compare your answers with natural, clear Band 9-target models and optional WhatsApp teacher review.',
    ].join('\n'),
  },
  {
    id: 'et-navigation-tools',
    title: 'Navigation, Notes, IELTS DNA & Mock Exam',
    source: 'ET IELTS Guide',
    category: 'platform',
    accent: 'cyan',
    keywords: [
      'navigation', 'sidebar', 'notes', 'pdf library', 'ielts dna', 'banglish',
      'full mock exam', 'heatmap', 'weakness heatmap', 'band score card', 'share',
      'how to practice', 'study routine', 'contrast', 'language switcher',
    ],
    content: [
      'Here is how to navigate and study effectively across **ET IELTS**:',
      '• **Top Navigation Bar:** Jump straight between `Home`, `Reading`, `Listening`, `Writing`, `Speaking`, `Notes`, and `Mock Exam`. Use the compact language selector and contrast switcher (e.g., Black on White) on the right.',
      '• **Collapsible Left Sidebar (`☰`):** Expand to access quick tools including **IELTS DNA™** (discovers Bangla-influenced English mistake patterns), your saved progress, and module shortcuts.',
      '• **Notes Workspace:** Browse original PDF study documents in exact layout (with Open in New Tab & Download buttons) or save personal text study notes.',
      '• **Recommended Practice Routine:** Start with timed single-module drills, review evidence/weakness heatmap after submitting, upgrade essays with the Band 7 vs Band 9 Lab, then take a full 4-module **Mock Exam** to generate a Shareable Band Score Card.',
    ].join('\n'),
  },

  // === 2. READING STRATEGIES ===
  {
    id: 'reading-tfng-ynng',
    title: 'True/False/Not Given vs Yes/No/Not Given',
    source: 'Reading Tips',
    category: 'reading',
    accent: 'green',
    keywords: [
      'true false not given', 'yes no not given', 'tfng', 'ynng', 'difference',
      'reading tips', 'not given trap', 'false vs not given', 'statement',
      'claims', 'views', 'facts',
    ],
    content: [
      '**TFNG** checks **factual information** in the passage. **YNNG** checks the **writer’s views, opinions, or claims**.',
      '• **TRUE / YES:** The passage clearly agrees with the statement (usually using **paraphrased synonyms**, not identical words).',
      '• **FALSE / NO:** The passage **directly contradicts** the statement (e.g., opposite direction, different cause, or incompatible number).',
      '• **NOT GIVEN:** The passage does **not** confirm or contradict the exact claim — watch out for extra comparisons or extreme words like *only, all, always, never, most*.',
      '• **Golden Rule:** Never use outside knowledge. If you can imagine both true and false being possible from the text alone, the answer is **NOT GIVEN**.',
    ].join('\n'),
  },
  {
    id: 'reading-matching-headings',
    title: 'Matching Headings Strategy',
    source: 'Reading Tips',
    category: 'reading',
    accent: 'green',
    keywords: [
      'matching headings', 'heading', 'headings', 'paragraph', 'main idea',
      'topic sentence', 'reading strategy', 'distractor heading', 'drag drop',
    ],
    content: [
      'Use this reliable workflow to solve **Matching Headings** accurately without losing time:',
      '• **1. Read the paragraph before the heading list** (or skim key words once) so distractors do not plant false ideas.',
      '• **2. Focus on the main idea, not one repeated word:** Read the first 1–2 sentences, the final sentence, and any contrast linker (*however, yet, despite*).',
      '• **3. Beware keyword traps:** A heading repeating an exact noun from one detail sentence is often a distractor.',
      '• **4. Summarize in 4–6 words:** Mentally label the paragraph (*"cause of decline"*, *"early criticism"*), then match the closest heading.',
      '• **5. Cross off used headings** and save the trickiest paragraph for last using elimination. On ET IELTS, drag headings straight onto each paragraph slot.',
    ].join('\n'),
  },
  {
    id: 'reading-skimming-scanning',
    title: 'Reading Skimming, Scanning & Time Management',
    source: 'Reading Tips',
    category: 'reading',
    accent: 'green',
    keywords: [
      'skimming', 'scanning', 'time management', '20 minutes', 'reading timing',
      '60 minutes', 'running out of time', 'slow reader', 'transfer time',
      'passage 1 2 3', 'reading strategy',
    ],
    content: [
      'You have **60 minutes for 40 questions** across 3 passages — there is **NO extra transfer time** in Reading.',
      '• **Suggested Pacing:** Spend roughly **17 min on Passage 1**, **20 min on Passage 2**, and **23 min on Passage 3** (passages rise in difficulty).',
      '• **Skimming (Gist):** Spend 2 minutes reading the title, headings, and first sentences of paragraphs to build a mental map.',
      '• **Scanning (Location):** Hunt for *anchors* — dates, numbers, capitalized names, places, and unique terms — without reading every word.',
      '• **Skip & Flag:** Never stay stuck on one question for more than 90 seconds. Flag it on the bottom palette, guess strategically if time runs out (no negative marking), and keep moving.',
    ].join('\n'),
  },
  {
    id: 'reading-completion',
    title: 'Reading Summary & Sentence Completion Rules',
    source: 'Reading Tips',
    category: 'reading',
    accent: 'green',
    keywords: [
      'summary completion', 'sentence completion', 'fill in the blanks', 'gap fill',
      'word limit', 'reading grammar', 'copy word', 'no more than',
    ],
    content: [
      'Completion questions test both **location** and **exact copying**:',
      '• **Check the word limit first** (e.g., *ONE WORD ONLY*, *NO MORE THAN TWO WORDS*). Exceeding the limit marks the answer wrong even if the meaning is right.',
      '• **Predict the part of speech:** Decide whether the blank needs a noun (singular/plural), verb, adjective, or number before scanning.',
      '• **Keep exact passage forms:** If the task asks for words *from the passage*, copy the spelling and form verbatim — do not paraphrase.',
      '• **Watch hyphenated words:** In IELTS, a hyphenated word like *long-term* usually counts as one word.',
    ].join('\n'),
  },

  // === 3. LISTENING STRATEGIES ===
  {
    id: 'listening-map-labeling',
    title: 'Listening Map & Plan Labeling Directions',
    source: 'Listening Tips',
    category: 'listening',
    accent: 'green',
    keywords: [
      'map labeling', 'plan labeling', 'directions', 'compass', 'north south east west',
      'listening map', 'entrance', 'opposite', 'across from', 'turn left', 'turn right',
      'beside', 'adjacent',
    ],
    content: [
      'Master **Listening Map Labeling** before the audio even starts:',
      '• **1. Find your starting point & compass:** Locate the *Entrance / You are here* arrow and check if N/S/E/W compass labels appear.',
      '• **2. Trace known landmarks:** Quickly read the names already printed on the map so you hear them as anchors during the audio.',
      '• **3. Keep orientation phrases sharp:** *adjacent to, directly opposite, across the corridor from, in the far corner, just past, clockwise, bend in the path, on your immediate left/right*.',
      '• **4. Follow strictly in order:** Map questions almost always flow in question number order — move your finger/cursor along the route as the speaker walks you through.',
    ].join('\n'),
  },
  {
    id: 'listening-prediction-traps',
    title: 'Listening Prediction, Spelling & Plural Traps',
    source: 'Listening Tips',
    category: 'listening',
    accent: 'green',
    keywords: [
      'listening tips', 'prediction', 'spelling', 'plural', 'traps', 'distractor',
      'self correction', 'word limit', 'no more than two words', 'and/or a number',
      'listening mistakes', 'numbers', 'dates',
    ],
    content: [
      'Most lost Listening marks come from avoidable **traps**, not comprehension:',
      '• **Predict Before Audio Plays:** Use the 30–60s preview to circle keywords and note if each blank expects a *date, phone number, noun, adjective, or price*.',
      '• **Watch Distractors & Self-Corrections:** Speakers frequently change their mind (*"Let’s meet Tuesday — oh actually, Wednesday works better"*). Wait until the speaker finishes the point before locking in.',
      '• **Spelling & Plurals:** One wrong letter or missing plural `-s` scores **zero**. Check clues like *"are"*, *"several"*, or *"a/an"* right around the blank.',
      '• **Obey Word Limits Strictly:** *"NO MORE THAN TWO WORDS AND/OR A NUMBER"* allows 1 word, 2 words, 1 number, 1 word + 1 number, or 2 words + 1 number — never 3 words.',
      '• **Audio Never Replays:** On exam day (and in ET IELTS Strict Mode), keep moving if you miss an answer so you do not lose the next 2–3 questions.',
    ].join('\n'),
  },

  // === 4. WRITING TASK 1 ===
  {
    id: 'writing-task1-guide',
    title: 'Writing Task 1 Academic Structure & Overview',
    source: 'Writing Task 1',
    category: 'writing',
    accent: 'purple',
    keywords: [
      'writing task 1', 'task 1', 'overview', 'academic graph', 'bar chart',
      'line graph', 'pie chart', 'table', 'process diagram', 'map task 1',
      '150 words', '20 minutes', 'comparisons', 'trends', 'no opinion',
    ],
    content: [
      '**Writing Task 1 (Academic)** takes **20 minutes**, requires **150+ words** (aim 170–190), and counts for **one-third** of your Writing score.',
      '• **4-Paragraph Skeleton:**\n  1. **Introduction (1 sentence):** Paraphrase the question (*"The chart illustrates..."*), keep units and time period.\n  2. **Overview (2–3 sentences):** Summarize the **main overall trend, highest/lowest, or biggest contrast** — **NO detailed numbers!**\n  3. **Body 1 (3–4 sentences):** First logical group of data with key figures & comparisons.\n  4. **Body 2 (3–4 sentences):** Second group with contrasts (*whereas, while, by contrast*).',
      '• **Band 9 Trend Language:** *climbed, surged (big fast rise), edged up (small rise), peaked at, declined, plummeted (steep fall), dipped, fluctuated, remained stable, plateaued, roughly / just under / just over*.',
      '• **Avoid Band Killers:** Missing/inaccurate overview (caps Task Achievement at 5–6), data dumping every number, giving personal opinions/reasons, or wrong tense for the chart’s time period.',
    ].join('\n'),
  },

  // === 5. WRITING TASK 2 ===
  {
    id: 'writing-task2-structure',
    title: 'Writing Task 2 Structure & Essay Types',
    source: 'Writing Task 2',
    category: 'writing',
    accent: 'purple',
    keywords: [
      'writing task 2', 'task 2', 'essay structure', 'opinion essay',
      'discussion essay', 'problem solution', 'advantages disadvantages',
      'two part question', 'double question', 'peel', 'thesis', '250 words',
      '40 minutes', 'conclusion', 'body paragraph',
    ],
    content: [
      '**Writing Task 2** takes **40 minutes**, needs **250+ words** (aim 270–320), and carries **two-thirds** of your Writing band score.',
      '• **Time Plan:** 5 min plan (underline all parts, pick 1 clear position, brainstorm 2 ideas) → 30 min write → 5 min proofread (articles, plurals, subject-verb agreement, spelling).',
      '• **4-Paragraph Structure by Essay Type:**\n  - **Opinion (Agree/Disagree):** Intro + thesis → Body 1 (strongest reason) → Body 2 (second reason or concession + rebuttal) → Conclusion.\n  - **Discussion + Opinion:** Intro + position → Body 1 (View A fairly) → Body 2 (View B + your view) → Conclusion.\n  - **Problem / Solution:** Intro → Body 1 (causes/problems) → Body 2 (linked solutions) → Conclusion.\n  - **Advantages / Disadvantages:** Intro (say which outweighs) → Body 1 (advantages) → Body 2 (disadvantages) → Conclusion.\n  - **Two-Part Question:** Answer Q1 in Body 1, Q2 in Body 2, both previewed in the thesis.',
      '• **Body Paragraph Formula (PEEL):** **P**oint (topic sentence) → **E**xplain (why/how) → **E**xample (specific, plausible) → **L**ink back to the question. One deeply explained idea beats three listed ones!',
    ].join('\n'),
  },
  {
    id: 'writing-task2-criteria',
    title: 'How Writing Task 2 Is Graded (4 Criteria)',
    source: 'Writing Task 2',
    category: 'writing',
    accent: 'purple',
    keywords: [
      'how is writing task 2 graded', 'writing criteria', 'marking criteria',
      '4 criteria', 'task response', 'coherence cohesion', 'lexical resource',
      'grammatical range accuracy', 'band 7 vs band 9', '25 percent',
    ],
    content: [
      'IELTS Writing is graded equally across **4 criteria (25% each)**:',
      '• **1. Task Response (TR) / Task Achievement (TA):** Did you answer *every* part of the prompt with a clear, consistent position and fully extended ideas (or an accurate overview in Task 1)?',
      '• **2. Coherence & Cohesion (CC):** Logical paragraphing, clear topic sentences, natural referencing (*this, such, it*), and varied linkers — never mechanical *"Firstly… Secondly… Thirdly…"* in every sentence.',
      '• **3. Lexical Resource (LR):** Precise, natural collocations and paraphrasing rather than forced "big" words used wrongly. Match intensity (*plummeted* only for a huge drop).',
      '• **4. Grammatical Range & Accuracy (GRA):** A balanced mix of simple, compound, complex, relative, and conditional sentences with minimal slips in articles (`a/an/the`), plurals, prepositions, and tense consistency.',
    ].join('\n'),
  },
  {
    id: 'writing-common-mistakes',
    title: 'Common Writing Mistakes & Grammar Fixes',
    source: 'Grammar & Vocab',
    category: 'writing',
    accent: 'purple',
    keywords: [
      'common mistakes', 'grammar mistakes', 'articles', 'uncountable nouns',
      'subject verb agreement', 'although but', 'memorised template', 'informal',
      'contractions', 'errors', 'banglish', 'ielts dna',
    ],
    content: [
      'Fix these high-frequency mistakes to unlock **Band 7–9** accuracy:',
      '• **Uncountable Nouns:** Never write *informations, furnitures, advices, equipments, many works*. Write *information, a piece of advice, a lot of work*.',
      '• **Although + But Trap:** Never use both together. ❌ *Although it rained, but we went.* → ✅ *Although it rained, we went.*',
      '• **Subject-Verb Agreement:** Singular subjects take `-s/-es` (*He goes, The news is, Everyone has, The number of students is*).',
      '• **Preposition Slips:** Say *discuss the topic* (no `about`), *agree with you* (no `am agree`), *depend on*, *different from*, *good at*.',
      '• **Style Rules:** In Academic Writing, avoid contractions (*don’t → do not*), slang, invented statistics, and memorized opener clichés (*"In this modern era..."*). Run your draft through **IELTS DNA™** on ET IELTS to spot your personal patterns!',
    ].join('\n'),
  },

  // === 6. SPEAKING STRATEGIES ===
  {
    id: 'speaking-part1-tips',
    title: 'Speaking Part 1 Tips (Short & Natural)',
    source: 'Speaking Tips',
    category: 'speaking',
    accent: 'cyan',
    keywords: [
      'speaking part 1', 'part 1 tips', 'introduction questions', 'short answers',
      'hometown', 'work study', 'how long part 1',
    ],
    content: [
      '**Speaking Part 1** lasts **4–5 minutes** and covers familiar personal topics (home, studies, work, hobbies, routine).',
      '• **Formula:** Natural opener + direct answer + 1 short reason or example (**2–4 sentences total**).',
      '• **Don’t give 1-word answers** (forces the examiner to ask *"Why?"*) and **don’t give a 1-minute speech** either — keep it crisp and conversational.',
      '• **Natural Starters:** *"Well, actually..."*, *"To be honest..."*, *"For the most part..."*, *"It really depends, though..."*.',
      '• **Match the Tense:** Past habits (*used to / past simple*), current routine (*present simple*), future plans (*going to / hope to*).',
    ].join('\n'),
  },
  {
    id: 'speaking-part2-cuecard',
    title: 'Speaking Part 2 Strategy & Cue Card Timer',
    source: 'Speaking Tips',
    category: 'speaking',
    accent: 'cyan',
    keywords: [
      'speaking part 2', 'part 2 strategy', 'cue card', 'cue card timer',
      '1 minute prep', '2 minute talk', 'long turn', 'prep notes', '280 words',
      'describe a',
    ],
    content: [
      '**Speaking Part 2 (Cue Card)** gives you **1 minute to prepare** and **up to 2 minutes to speak** uninterrupted.',
      '• **Use Your 1-Minute Prep Wisely:** Write **bullet keywords only** (never full sentences). Jot 1–2 prompts for each bullet: *who/what, when/where, details/story, how you felt / why it mattered*.',
      '• **Structure Flow (~280+ spoken words):**\n  1. *"Today, I’m going to talk about..."*\n  2. *"To begin with..."* (background/first point)\n  3. *"Moreover..."* (main story or explanation)\n  4. *"In addition to this..."* (example or specific moment)\n  5. *"Last but not least..."* (reflection/overall feeling)\n  6. *"That is all I can share with you at the moment."*',
      '• **Keep Going Smoothly:** If you run out of details at 1:20, add a brief **future wish** or **lesson learned**. Practice right inside ET IELTS with the automated 1m → 2m countdown timer!',
    ].join('\n'),
  },
  {
    id: 'speaking-part3-fluency',
    title: 'Speaking Part 3 Discussion & Fluency Tips',
    source: 'Speaking Tips',
    category: 'speaking',
    accent: 'cyan',
    keywords: [
      'speaking part 3', 'part 3', 'abstract discussion', 'fluency', 'pronunciation',
      'intonation', 'coherence', 'accent', 'band 9 speaking', 'pauses',
      'filler words', 'speaking criteria',
    ],
    content: [
      '**Speaking Part 3** (4–5 minutes) explores broader, **abstract societal ideas** linked to your Part 2 topic.',
      '• **Part 3 Answer Structure:** **Opinion** (direct answer) → **Reason 1 + explanation** (*Firstly...*) → **Reason 2 + explanation** (*Furthermore...*) → **Real-world example** → **Short conclusion** (*Overall...*).',
      '• **Fluency & Coherence:** Speak at a steady, natural pace. Short thinking pauses are fine — avoid excessive *"um/uh"* and repeating the same word.',
      '• **Pronunciation Over Accent:** You do **not** need a British or American accent. Examiners reward **clarity**, finished word endings (`-ed`, `-s`), word stress, and natural sentence intonation.',
      '• **Self-Correction Trick:** Record yourself in the ET IELTS Speaking Studio, listen for tense errors and pauses, then re-record the answer once more smoothly.',
    ].join('\n'),
  },

  // === 7. BAND SCORES & CONVERSION ===
  {
    id: 'band-score-calculator',
    title: 'Band Score Calculation & Conversion Guide',
    source: 'Band Score Guide',
    category: 'scoring',
    accent: 'purple',
    keywords: [
      'band score calculator', 'band score', 'conversion', 'raw score', 'out of 40',
      'rounding', 'overall band', 'half band', '0.25', '0.75', 'reading band',
      'listening band', 'writing weighting', 'band 7', 'band 8', 'band 9',
    ],
    content: [
      'How IELTS Band Scores are calculated out of **40** (Academic Reading & Listening approximations):',
      '• **Listening (Raw / 40 → Band):** 39–40 = **9.0** · 37–38 = **8.5** · 35–36 = **8.0** · 32–34 = **7.5** · 30–31 = **7.0** · 26–29 = **6.5** · 23–25 = **6.0** · 18–22 = **5.5** · 16–17 = **5.0**.',
      '• **Academic Reading (Raw / 40 → Band):** 39–40 = **9.0** · 37–38 = **8.5** · 35–36 = **8.0** · 33–34 = **7.5** · 30–32 = **7.0** · 27–29 = **6.5** · 23–26 = **6.0** · 19–22 = **5.5** · 15–18 = **5.0**.',
      '• **Writing Weighting (1:2):** Task 2 counts **twice as much** as Task 1 → `(Task 1 + Task 2 × 2) ÷ 3`.',
      '• **Overall Band Rounding Rules:** Average all 4 modules, then round to the nearest half band:\n  - Ends in **.25** → rounds **up** to **.5** (e.g., 6.25 → **6.5**)\n  - Ends in **.75** → rounds **up** to next whole band (e.g., 6.75 → **7.0**)\n  - Ends in **.125 / .625** → rounds **down** (e.g., 6.125 → **6.0**, 6.625 → **6.5**).',
    ].join('\n'),
  },
];

// Normalize and tokenize input string into meaningful tokens
export function tokenize(text) {
  if (!text || typeof text !== 'string') return [];
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/[/-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));
}

// Expand query tokens with IELTS acronyms and synonyms
function expandTokens(tokens) {
  const expanded = new Set(tokens);
  for (const tok of tokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) {
      for (const s of syns) {
        if (!STOPWORDS.has(s)) expanded.add(s);
      }
    }
  }
  return Array.from(expanded);
}

// Bounded Levenshtein distance for lightweight typo tolerance
export function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 3;

  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > 2) return 3;
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function fuzzyMatch(queryTok, targetTok) {
  if (queryTok === targetTok) return 1.0;
  if (queryTok.length >= 4 && targetTok.startsWith(queryTok)) return 0.85;
  if (targetTok.length >= 4 && queryTok.startsWith(targetTok)) return 0.8;
  if (queryTok.length >= 4 && targetTok.length >= 4) {
    const maxDist = queryTok.length >= 6 || targetTok.length >= 6 ? 2 : 1;
    const dist = editDistance(queryTok, targetTok);
    if (dist <= maxDist) {
      return dist === 1 ? 0.72 : 0.52;
    }
  }
  return 0;
}

// Split user-added study notes into searchable paragraph chunks
export function chunkTextIntoParagraphs(text, maxChunkLength = 650) {
  if (!text || typeof text !== 'string') return [];
  const rawParagraphs = text
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  const chunks = [];
  for (const para of rawParagraphs) {
    if (para.length <= maxChunkLength) {
      chunks.push(para);
    } else {
      const sentences = para.split(/(?<=[.!?])\s+/);
      let current = '';
      for (const sentence of sentences) {
        if ((current + ' ' + sentence).trim().length <= maxChunkLength) {
          current = (current + ' ' + sentence).trim();
        } else {
          if (current) chunks.push(current);
          current = sentence.trim();
        }
      }
      if (current) chunks.push(current);
    }
  }
  return chunks.length > 0 ? chunks : [text.trim()].filter(Boolean);
}

// Safe localStorage helpers for custom user notes
export function loadCustomDocs() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CUSTOM_DOCS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (doc) =>
        doc &&
        typeof doc.id === 'string' &&
        typeof doc.title === 'string' &&
        typeof doc.content === 'string'
    );
  } catch {
    return [];
  }
}

export function saveCustomDocs(docs) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CUSTOM_DOCS_STORAGE_KEY, JSON.stringify(docs));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function createCustomDoc({ title, content, fileName }) {
  const cleanTitle = (title || fileName || 'Custom Study Note').trim();
  const cleanContent = (content || '').trim();
  const chunks = chunkTextIntoParagraphs(cleanContent);
  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: cleanTitle,
    fileName: fileName || null,
    content: cleanContent,
    chunks,
    createdAt: new Date().toISOString(),
  };
}

function buildSearchableEntries(customDocs = []) {
  const builtIn = BUILT_IN_KNOWLEDGE.map((entry) => ({
    ...entry,
    isCustom: false,
    docId: null,
  }));

  const customEntries = [];
  for (const doc of customDocs) {
    const chunks =
      Array.isArray(doc.chunks) && doc.chunks.length > 0
        ? doc.chunks
        : chunkTextIntoParagraphs(doc.content);
    chunks.forEach((chunk, index) => {
      customEntries.push({
        id: `${doc.id}-chunk-${index}`,
        docId: doc.id,
        title: doc.title,
        source: doc.fileName || doc.title,
        category: 'custom',
        accent: 'green',
        keywords: [doc.title.toLowerCase()],
        content: chunk,
        isCustom: true,
        chunkIndex: index,
      });
    });
  }

  return [...builtIn, ...customEntries];
}

function scoreEntry(entry, rawQueryLower, baseTokens, expandedTokens) {
  const titleLower = (entry.title || '').toLowerCase();
  const sourceLower = (entry.source || '').toLowerCase();
  const contentLower = (entry.content || '')
    .toLowerCase()
    .replace(/[/-]/g, ' ');
  const keywordPhrases = (entry.keywords || []).map((k) => k.toLowerCase());

  const titleTokens = tokenize(titleLower);
  const keywordTokens = tokenize(keywordPhrases.join(' '));
  const contentTokens = tokenize(contentLower);

  let score = 0;

  // 1. Direct phrase and adjacent bigram match bonuses
  if (rawQueryLower.length >= 3) {
    if (titleLower.includes(rawQueryLower)) score += 9;
    if (sourceLower.includes(rawQueryLower)) score += 4;
    if (contentLower.includes(rawQueryLower)) score += 5.5;
    for (const phrase of keywordPhrases) {
      if (phrase.length >= 3 && rawQueryLower.includes(phrase)) {
        score += 7.5;
      } else if (rawQueryLower.length >= 4 && phrase.includes(rawQueryLower)) {
        score += 5.5;
      }
    }
  }

  for (let i = 0; i < baseTokens.length - 1; i += 1) {
    const bigram = `${baseTokens[i]} ${baseTokens[i + 1]}`;
    if (titleLower.includes(bigram)) score += 4.2;
    if (contentLower.includes(bigram)) score += entry.isCustom ? 4.8 : 2.2;
  }

  // 2. Weighted token + fuzzy matching
  const matchedBase = new Set();

  for (const tok of expandedTokens) {
    const isOriginal = baseTokens.includes(tok);
    const baseWeight = isOriginal ? 1.0 : 0.35;

    let bestTitle = 0;
    for (const t of titleTokens) {
      const m = fuzzyMatch(tok, t);
      if (m > bestTitle) bestTitle = m;
    }
    if (bestTitle > 0) {
      score += bestTitle * 3.8 * baseWeight;
      if (isOriginal) matchedBase.add(tok);
    }

    let bestKeyword = 0;
    for (const k of keywordTokens) {
      const m = fuzzyMatch(tok, k);
      if (m > bestKeyword) bestKeyword = m;
    }
    if (bestKeyword > 0) {
      score += bestKeyword * 3.2 * baseWeight;
      if (isOriginal) matchedBase.add(tok);
    }

    let bestContent = 0;
    for (const c of contentTokens) {
      const m = fuzzyMatch(tok, c);
      if (m > bestContent) bestContent = m;
    }
    if (bestContent > 0) {
      // Custom docs lack curated keyword arrays, so weight content matches fairly
      const contentWeight = entry.isCustom ? 3.2 : 1.5;
      score += bestContent * contentWeight * baseWeight;
      if (isOriginal) matchedBase.add(tok);
    }
  }

  // 3. Multi-token coverage bonus (rewards entries answering the whole query)
  if (baseTokens.length > 1 && matchedBase.size > 0) {
    const coverage = matchedBase.size / baseTokens.length;
    score += coverage * 9.0;
    if (coverage === 1) {
      score += entry.isCustom ? 5.0 : 3.0;
    }
  }

  // 4. Boost exact custom note matches when multiple original tokens align
  if (
    entry.isCustom &&
    matchedBase.size >= Math.min(2, baseTokens.length) &&
    baseTokens.length > 0
  ) {
    score += 2.0;
  }

  return score;
}

export function queryIeltsKnowledge(query, customDocs = []) {
  const cleanQuery = (query || '').trim();
  const rawQueryLower = cleanQuery.toLowerCase();

  // Friendly greeting shortcut
  if (/^(hi|hello|hey|assalamu alaikum|salaam|good (morning|afternoon|evening))\b[!.?]*$/i.test(cleanQuery)) {
    return {
      matched: true,
      isGreeting: true,
      results: [
        {
          id: 'greeting',
          title: 'Welcome to ET AI',
          source: 'ET IELTS Guide',
          category: 'platform',
          accent: 'cyan',
          isCustom: false,
          docId: null,
          score: 10,
          content:
            'Hi! I am your **100% free, offline ET AI Study Assistant**. Ask me anything about **ET IELTS modules** (Reading, Listening, Writing, Speaking), **Band 7–9 strategies**, **Band Score conversion**, or upload your own `.txt` / `.md` notes in the **Docs** tab!',
        },
      ],
      suggestions: STARTER_PROMPTS,
    };
  }

  const baseTokens = tokenize(cleanQuery);
  const expandedTokens = expandTokens(baseTokens);

  if (baseTokens.length === 0) {
    return {
      matched: false,
      results: [],
      suggestions: SUGGESTED_TOPICS.slice(0, 4),
      fallbackText:
        "I didn't catch a specific IELTS keyword in that message. Try asking about one of these topics or paste your own study notes in the **Docs** tab:",
    };
  }

  const entries = buildSearchableEntries(customDocs);
  const scored = entries
    .map((entry) => ({
      entry,
      score: scoreEntry(entry, rawQueryLower, baseTokens, expandedTokens),
    }))
    .filter((item) => item.score >= 3.2)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      matched: false,
      results: [],
      suggestions: SUGGESTED_TOPICS.slice(0, 4),
      fallbackText:
        "I couldn't find an exact match for that in the ET IELTS guide or your saved notes. Try rephrasing, adding notes in the **Docs** tab, or picking one of these popular topics:",
    };
  }

  const topScore = scored[0].score;
  const picked = [];
  const seenIds = new Set();

  for (const item of scored) {
    if (picked.length >= 3) break;
    // Only include secondary matches that are genuinely strong relative to the top match
    if (picked.length > 0 && item.score < topScore * 0.58) continue;
    if (seenIds.has(item.entry.id)) continue;
    seenIds.add(item.entry.id);
    picked.push({
      id: item.entry.id,
      title: item.entry.title,
      source: item.entry.source,
      category: item.entry.category,
      accent: item.entry.accent,
      content: item.entry.content,
      isCustom: item.entry.isCustom,
      docId: item.entry.docId,
      score: Number(item.score.toFixed(2)),
    });
  }

  // Build smart related suggestions excluding current matches
  const matchedTitles = new Set(picked.map((p) => p.title.toLowerCase()));
  const suggestions = SUGGESTED_TOPICS.filter(
    (topic) => !matchedTitles.has(topic.toLowerCase())
  ).slice(0, 3);

  return {
    matched: true,
    results: picked,
    suggestions,
  };
}

export function getKnowledgeEntryByTitle(title) {
  const lower = (title || '').trim().toLowerCase();
  return (
    BUILT_IN_KNOWLEDGE.find((entry) => entry.title.toLowerCase() === lower) ||
    BUILT_IN_KNOWLEDGE.find((entry) => entry.source.toLowerCase() === lower) ||
    null
  );
}
