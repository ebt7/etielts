export type ThoughtBridgeCategory =
  | 'all'
  | 'writing_task_2'
  | 'speaking_fluency'
  | 'linking_words';

export type ThoughtBridgeItemCategory = Exclude<ThoughtBridgeCategory, 'all'>;

export interface ThoughtBridgeItem {
  id: string;
  category: ThoughtBridgeItemCategory;
  banglaThought: string;
  basicTranslation: string;
  basicBand: string;
  upgradedVersion: string;
  upgradedBand: string;
  banglaExplanation: string;
}

export interface DesiMistakeItem {
  id: string;
  wrong: string;
  correct: string;
  categoryLabel: string;
  banglaExplanation: string;
  exampleCorrect: string;
}

export const THOUGHT_BRIDGE_CATEGORY_LABELS: Record<
  ThoughtBridgeCategory,
  string
> = {
  all: 'All',
  writing_task_2: 'Writing Task 2',
  speaking_fluency: 'Speaking Fluency',
  linking_words: 'Linking Words',
};

export const THOUGHT_BRIDGE_ITEMS: ThoughtBridgeItem[] = [
  // Writing Task 2 (6 items)
  {
    id: 'tb-wt2-01',
    category: 'writing_task_2',
    banglaThought: 'আজকাল মানুষ অনেক ব্যস্ত থাকে।',
    basicTranslation: 'Nowadays people are very busy.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      "In today's fast-paced world, individuals are increasingly pressed for time.",
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Very busy"-এর বদলে "pressed for time" ও "fast-paced world" ব্যবহার করলে Lexical Resource অনেক সমৃদ্ধ ও একাডেমিক শোনায়।',
  },
  {
    id: 'tb-wt2-02',
    category: 'writing_task_2',
    banglaThought: 'সরকারের এই সমস্যার সমাধান করতে দ্রুত পদক্ষেপ নেওয়া উচিত।',
    basicTranslation:
      'The government should take quick steps to solve this problem.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'The authorities ought to adopt decisive measures to address this pressing issue.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Solve this problem" বারবার না লিখে "address this pressing issue" ও "adopt decisive measures" দিলে Band 8 মানের একাডেমিক টোন তৈরি হয়।',
  },
  {
    id: 'tb-wt2-03',
    category: 'writing_task_2',
    banglaThought: 'প্রযুক্তির ভালো ও খারাপ উভয় দিকই আছে।',
    basicTranslation: 'Technology has both good and bad sides.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Technological advancement is a double-edged sword, bringing both remarkable benefits and unintended drawbacks.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Good and bad sides" সাধারণ শব্দ; এর বদলে "double-edged sword" এবং "benefits and unintended drawbacks" অনেক স্পষ্ট ও উচ্চমানের।',
  },
  {
    id: 'tb-wt2-04',
    category: 'writing_task_2',
    banglaThought: 'শিক্ষা মানুষের জীবনকে পুরোপুরি বদলে দিতে পারে।',
    basicTranslation: 'Education can completely change human life.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Quality education has the transformative power to reshape an individual’s socioeconomic prospects.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Completely change" এর জায়গায় "transformative power to reshape" এবং "socioeconomic prospects" দিলে লেখায় একাডেমিক গভীরতা আসে।',
  },
  {
    id: 'tb-wt2-05',
    category: 'writing_task_2',
    banglaThought: 'অনেক মানুষ মনে করে যে শহরের জীবন গ্রামের জীবনের চেয়ে ভালো।',
    basicTranslation: 'Many people think that city life is better than village life.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'A substantial proportion of society contends that urban living offers greater opportunities than rural life.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Many people think" খুব সাধারণ শুরু; "A substantial proportion of society contends" ও "urban vs rural" প্যারাফ্রেজিং স্কোর বাড়ায়।',
  },
  {
    id: 'tb-wt2-06',
    category: 'writing_task_2',
    banglaThought: 'পরিবেশ দূষণ আমাদের স্বাস্থ্যের ওপর খারাপ প্রভাব ফেলে।',
    basicTranslation: 'Environmental pollution has a bad effect on our health.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Environmental degradation exerts a detrimental impact on public health and well-being.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Has a bad effect" এর বদলে "exerts a detrimental impact" একটি উচ্চ-মানের academic collocation যা পরীক্ষকদের কাছে দারুণ কার্যকর।',
  },

  // Speaking Fluency (6 items)
  {
    id: 'tb-spk-01',
    category: 'speaking_fluency',
    banglaThought: 'আমার মনে হয় এটা একটা দারুণ আইডিয়া।',
    basicTranslation: 'I think this is a very good idea.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Personally, I find that a really compelling and practical approach.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Very good" এর বদলে "compelling and practical" ব্যবহার করলে Speaking-এ স্বাভাবিকতা ও বৈচিত্র্যময় ভোকাবুলারি ফুটে ওঠে।',
  },
  {
    id: 'tb-spk-02',
    category: 'speaking_fluency',
    banglaThought: 'অবসর সময়ে আমি গান শুনতে পছন্দ করি।',
    basicTranslation: 'In my free time, I like to listen to music.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Whenever I get a chance to unwind, I love putting on my favourite acoustic playlist.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Free time" ও "like" এর পরিবর্তে "get a chance to unwind" এবং "putting on a playlist" বললে ন্যাটিভ স্পিকারের মতো স্বাভাবিক শোনায়।',
  },
  {
    id: 'tb-spk-03',
    category: 'speaking_fluency',
    banglaThought: 'আমি সত্যিই এই ব্যাপারটা নিয়ে আগে ভাবিনি।',
    basicTranslation: 'I really did not think about this before.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'To be completely honest, that has never really crossed my mind until now.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'কঠিন Part 3 প্রশ্নে ভাবার সময় নিতে "crossed my mind" দারুণ ন্যাচারাল ফ্রেজ, যা Fluency & Coherence ধরে রাখে।',
  },
  {
    id: 'tb-spk-04',
    category: 'speaking_fluency',
    banglaThought: 'সে আমাকে সব সময় খুব সাহায্য করে।',
    basicTranslation: 'He always helps me very much.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'He has always been a pillar of support for me whenever things get tough.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'Cue Card-এ কারও প্রশংসা করতে "a pillar of support" বললে উত্তরটি অনেক জীবন্ত ও অভিব্যক্তিপূর্ণ হয়।',
  },
  {
    id: 'tb-spk-05',
    category: 'speaking_fluency',
    banglaThought: 'একটা সময়ে আমার খুব ভয় লাগছিল।',
    basicTranslation: 'At that time I was feeling very scared.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'For a brief moment, I genuinely felt a wave of anxiety wash over me.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'গল্প বলার সময় অনুভূতিকে শুধু "very scared" না বলে "a wave of anxiety" বললে বিবরণী দক্ষতা অনেক উঁচুতে দেখায়।',
  },
  {
    id: 'tb-spk-06',
    category: 'speaking_fluency',
    banglaThought: 'ঢাকার ট্রাফিক জ্যাম খুব বিরক্তিকর।',
    basicTranslation: 'Dhaka traffic jam is very boring and bad.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Getting stuck in gridlock during rush hour in Dhaka can be utterly exhausting.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'ট্রাফিক জ্যামের জন্য "gridlock during rush hour" ও বিরক্তির বদলে "utterly exhausting" ব্যবহার করলে শব্দচয়ন নির্ভুল হয়।',
  },

  // Linking Words (6 items)
  {
    id: 'tb-lnk-01',
    category: 'linking_words',
    banglaThought: 'কিন্তু অন্যদিকে এর কিছু অসুবিধাও আছে।',
    basicTranslation: 'But on the other side, it also has some problems.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Conversely, this trend is not without its notable drawbacks.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'বাক্যের শুরুতে "But" না দিয়ে "Conversely" বা "On the other hand" ব্যবহার করলে Coherence & Cohesion-এ ভালো স্কোর আসে।',
  },
  {
    id: 'tb-lnk-02',
    category: 'linking_words',
    banglaThought: 'তাছাড়া আরেকটা গুরুত্বপূর্ণ কারণ হলো...',
    basicTranslation: 'Also another important reason is...',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Furthermore, another compelling factor worth considering is...',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'একই যুক্তিতে নতুন পয়েন্ট যোগ করতে "Also" এর বদলে "Furthermore" বা "Moreover" লেখা একাডেমিক রাইটিংয়ে জরুরি।',
  },
  {
    id: 'tb-lnk-03',
    category: 'linking_words',
    banglaThought: 'এর ফলে মানুষ আরও বেশি চাপের মধ্যে থাকে।',
    basicTranslation: 'As a result, people stay in more tension.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Consequently, individuals experience heightened levels of psychological stress.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      'ফলাফল বোঝাতে "Consequently" ব্যবহার এবং "tension" এর পরিবর্তে "psychological stress" বলা নির্ভুল ও প্রাতিষ্ঠানিক।',
  },
  {
    id: 'tb-lnk-04',
    category: 'linking_words',
    banglaThought: 'যদিও এটা ব্যয়বহুল, তবুও এটি খুবই উপকারী।',
    basicTranslation: 'Although it is costly, still it is very useful.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'Albeit costly, it remains remarkably beneficial in the long run.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"Although"-এর সাথে "still" বা "but" বসানো গ্রামাটিক্যাল ভুল; "Albeit" বা "Despite being..." দিলে বাক্য সংক্ষিপ্ত ও মার্জিত হয়।',
  },
  {
    id: 'tb-lnk-05',
    category: 'linking_words',
    banglaThought: 'উদাহরণস্বরূপ, অনেক তরুণ এখন ফ্রিল্যান্সিং করছে।',
    basicTranslation: 'For example, many young people are doing freelancing now.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'For instance, a growing number of young adults are turning to freelance careers.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"For instance" ও "a growing number of" ব্যবহার করলে উদাহরণ উপস্থাপন অনেক সাবলীল ও একাডেমিক শোনায়।',
  },
  {
    id: 'tb-lnk-06',
    category: 'linking_words',
    banglaThought: 'সবশেষে বলা যায় যে, ব্যালেন্স বজায় রাখাই সবচেয়ে জরুরি।',
    basicTranslation: 'In the end, we can say that keeping balance is most important.',
    basicBand: 'Band 5.5–6.0',
    upgradedVersion:
      'In conclusion, striking a sustainable balance is ultimately paramount.',
    upgradedBand: 'Band 8.0–9.0',
    banglaExplanation:
      '"In the end" গল্প বলার জন্য; উপসংহারে "In conclusion" ও "striking a sustainable balance" লিখলে ফিনিশিং খুব শক্তিশালী হয়।',
  },
];

export const DESI_MISTAKE_ITEMS: DesiMistakeItem[] = [
  {
    id: 'dm-01',
    wrong: 'Let us discuss about the problem.',
    correct: 'Let us discuss the problem.',
    categoryLabel: 'Redundant Preposition',
    banglaExplanation:
      '"Discuss" একটি transitive verb—এর পরে কখনোই "about" বসে না।',
    exampleCorrect: 'We need to discuss climate change policies.',
  },
  {
    id: 'dm-02',
    wrong: 'When will you return back from London?',
    correct: 'When will you return from London?',
    categoryLabel: 'Redundancy',
    banglaExplanation:
      '"Return" মানেই "ফিরে আসা"—তাই এর সাথে আলাদা করে "back" লেখা ভুল।',
    exampleCorrect: 'She returned to Dhaka after completing her degree.',
  },
  {
    id: 'dm-03',
    wrong: 'My sister is a doctor. He works at a clinic.',
    correct: 'My sister is a doctor. She works at a clinic.',
    categoryLabel: 'He / She Confusion',
    banglaExplanation:
      'বাংলায় "সে/তিনি" উভয় লিঙ্গে একই হওয়ায় Speaking-এ he/she উল্টে যায়—বলার আগে সাবজেক্ট খেয়াল করুন।',
    exampleCorrect: 'My mother inspired me because she never gave up.',
  },
  {
    id: 'dm-04',
    wrong: 'Government should build bridge in city area.',
    correct: 'The government should build a bridge in the city area.',
    categoryLabel: 'Missing Articles (a/an/the)',
    banglaExplanation:
      'বাংলায় article কম ব্যবহৃত হয়, কিন্তু ইংরেজিতে singular countable noun ও নির্দিষ্ট শব্দের আগে a/an/the বাধ্যতামূলক।',
    exampleCorrect: 'The education system plays a vital role in society.',
  },
  {
    id: 'dm-05',
    wrong: 'He is my cousin brother.',
    correct: 'He is my cousin.',
    categoryLabel: 'Indian / BD Literalism',
    banglaExplanation:
      'ইংরেজিতে "cousin" শব্দের সাথে brother বা sister যোগ করা হয় না।',
    exampleCorrect: 'I visited my cousin during Eid holidays.',
  },
  {
    id: 'dm-06',
    wrong: 'Online classes are more better than offline ones.',
    correct: 'Online classes are much better than offline ones.',
    categoryLabel: 'Double Comparative',
    banglaExplanation:
      '"Better" নিজেই comparative; তাই এর আগে "more" নয়, জোর দিতে "much" বা "far" ব্যবহার করুন।',
    exampleCorrect: 'Public transport is far better when properly funded.',
  },
  {
    id: 'dm-07',
    wrong: 'I am going to give the IELTS exam next month.',
    correct: 'I am going to take the IELTS exam next month.',
    categoryLabel: 'Collocation (Exam)',
    banglaExplanation:
      'পরীক্ষক "give" (দেন) করেন, আর ছাত্রছাত্রীরা পরীক্ষা "take" বা "sit" করেন।',
    exampleCorrect: 'Many students pass the exam on their first attempt.',
  },
  {
    id: 'dm-08',
    wrong: 'Students struggle to cope up with stress.',
    correct: 'Students struggle to cope with stress.',
    categoryLabel: 'Extra Preposition',
    banglaExplanation:
      'সঠিক phrasal verb হলো "cope with"—এর মাঝখানে "up" বসানো ভুল।',
    exampleCorrect: 'Time management helps candidates cope with exam pressure.',
  },
  {
    id: 'dm-09',
    wrong: 'Can you explain me this graph?',
    correct: 'Can you explain this graph to me?',
    categoryLabel: 'Verb Pattern',
    banglaExplanation:
      '"Explain" সরাসরি ব্যক্তিকে object নেয় না; "explain something to someone" কাঠামো ব্যবহার করুন।',
    exampleCorrect: 'The tutor explained the essay structure to us clearly.',
  },
  {
    id: 'dm-10',
    wrong: 'Yesterday I didn’t went to the library.',
    correct: 'Yesterday I didn’t go to the library.',
    categoryLabel: 'Past Tense Helper',
    banglaExplanation:
      '"Didn’t" থাকলে মূল verb-টি অবশ্যই base form (V1) হবে—তাই "went" নয়, "go" হবে।',
    exampleCorrect: 'They didn’t attend the morning seminar.',
  },
  {
    id: 'dm-11',
    wrong: 'One of my friend lives in Sylhet.',
    correct: 'One of my friends lives in Sylhet.',
    categoryLabel: 'Plural After "One of"',
    banglaExplanation:
      '"One of my..." বলার পর noun সবসময় plural (friends) হয়, কিন্তু verb থাকে singular (lives)।',
    exampleCorrect: 'One of the biggest challenges is traffic congestion.',
  },
  {
    id: 'dm-12',
    wrong: 'The website gave me many useful informations.',
    correct: 'The website gave me much useful information.',
    categoryLabel: 'Uncountable Noun',
    banglaExplanation:
      '"Information", "equipment", "advice" uncountable noun—এগুলোর শেষে কখনো "-s" যোগ হয় না।',
    exampleCorrect: 'The lab needs modern equipment and reliable data.',
  },
  {
    id: 'dm-13',
    wrong: 'My brother is married with a teacher.',
    correct: 'My brother is married to a teacher.',
    categoryLabel: 'Wrong Preposition',
    banglaExplanation:
      'ইংরেজিতে "married with" নয়, সঠিক ব্যবহার হলো "married to"।',
    exampleCorrect: 'She got married to her university classmate.',
  },
  {
    id: 'dm-14',
    wrong: 'I enjoy listening music while studying.',
    correct: 'I enjoy listening to music while studying.',
    categoryLabel: 'Missing Preposition',
    banglaExplanation:
      '"Listen" এর পর কোনো শব্দ বা গান থাকলে মাঝখানে "to" বসানো বাধ্যতামূলক।',
    exampleCorrect: 'Listening to English podcasts improves pronunciation.',
  },
];
