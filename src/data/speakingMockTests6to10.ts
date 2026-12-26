import type {
  SpeakingQuestionItem,
  SpeakingTest,
  SpeakingTopicGroup,
} from '../types/ielts';

function buildSpeakingTest(params: {
  testNumber: number;
  id: string;
  title: string;
  candidateHeader: string;
  part1Groups: SpeakingTopicGroup[];
  part2: {
    cueCardTitle: string;
    prompts: string[];
    sampleResponse: string;
  };
  part3Groups: SpeakingTopicGroup[];
}): SpeakingTest {
  const flatten = (groups: SpeakingTopicGroup[]): SpeakingQuestionItem[] =>
    groups.flatMap((group) =>
      group.questions.map((q) => ({
        ...q,
        topic: group.topic,
      }))
    );

  const part1Questions = flatten(params.part1Groups);
  const part3Questions = flatten(params.part3Groups);

  return {
    id: params.id,
    module: 'speaking',
    variant: 'academic',
    testNumber: params.testNumber,
    title: params.title,
    candidateHeader: params.candidateHeader,
    sourceLabel: 'Real Exam Speaking Collection (June–July 2025)',
    status: 'published',
    durationMinutes: 14,
    totalQuestions: part1Questions.length + 1 + part3Questions.length,
    part1: {
      topic: params.part1Groups.map((g) => g.topic).join(' · '),
      topicGroups: params.part1Groups,
      questions: part1Questions,
    },
    part2: {
      cueCardTitle: params.part2.cueCardTitle,
      prompts: params.part2.prompts,
      closingInstruction:
        'You will have 1 minute to prepare your notes and 1 to 2 minutes to speak on this topic.',
      prepSeconds: 60,
      speakSeconds: 120,
      sampleResponse: params.part2.sampleResponse,
      sampleAnswerSource: 'ai_band9',
    },
    part3: {
      topic: params.part3Groups.map((g) => g.topic).join(' · '),
      topicGroups: params.part3Groups,
      questions: part3Questions,
    },
    rubricNotes:
      'Band 9 Examiner Guide: Answer Part 1 directly in 2–3 natural sentences, structure Part 2 smoothly across 1–2 minutes without memorised templates, and develop Part 3 answers with clear reasons, examples, and balanced comparisons.',
    createdAt: '2025-07-15T00:00:00.000Z',
    updatedAt: '2025-07-15T00:00:00.000Z',
  };
}

function makeBeforeStartingQuestions(prefix: string): SpeakingQuestionItem[] {
  return [
    {
      id: `${prefix}-bs-1`,
      topic: 'Part 1 — Before starting',
      text: 'What is your name?',
      sampleAnswer:
        'My name is Estiak Bin Tanvir. You can just address me by my first name, Estiak.',
      sampleAnswerSource: 'pdf_v3',
    },
    {
      id: `${prefix}-bs-2`,
      topic: 'Part 1 — Before starting',
      text: 'What may I call you?',
      sampleAnswer: 'You can just address me by my first name, Estiak.',
      sampleAnswerSource: 'pdf_v3',
    },
  ];
}

export const SPEAKING_MOCK_TEST_6: SpeakingTest = buildSpeakingTest({
  testNumber: 6,
  id: 'ielts-speaking-real-06',
  title: 'Speaking Test 6: Relationships, Education & Skill Learning',
  candidateHeader: 'Test 6 — HAFSA MIM (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp6'),
    },
    {
      topic: 'Topic: Relationships and Society',
      questions: [
        {
          id: 'sp6-p1-rs-1',
          text: 'How has social media changed the way people form relationships?',
          sampleAnswer:
            "It has made meeting like-minded people far easier across cities and hobbies. At the same time, quick chats online can sometimes replace deeper face-to-face conversations if we aren't mindful.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p1-rs-2',
          text: 'Do you think friendships are different now compared to the past?',
          sampleAnswer:
            "Yes, slightly. People move more often for study or work today, so friendships rely more on messaging apps and voice notes, whereas earlier generations spent almost every evening together in person.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p1-rs-3',
          text: 'Is it easy for you to make new friends?',
          sampleAnswer:
            "It usually takes me a little time at first because I'm naturally observant, but once I share a class, hobby, or group project with someone, I warm up pretty quickly.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p1-rs-4',
          text: 'What qualities do you value most in a friend?',
          sampleAnswer:
            "Honesty and dependability mean the most to me. I really appreciate someone who keeps their word, listens without judging, and tells me kindly when I'm making a mistake.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Education',
      questions: [
        {
          id: 'sp6-p1-ed-1',
          text: 'Do you think schools should teach life skills as well as academic subjects?',
          sampleAnswer:
            "Absolutely. Basic budgeting, cooking, emotional resilience, and communication are skills every young adult needs right after graduation, just as much as maths or history.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p1-ed-2',
          text: 'What do you think makes a good teacher?',
          sampleAnswer:
            "I believe a good teacher needs more than just subject knowledge. They should be patient, approachable and capable of explaining complicated concepts in a simple way. More importantly, they should encourage students to think critically rather than simply memorise information. A great teacher doesn't just deliver lessons; they inspire students to become independent learners.",
          sampleAnswerSource: 'pdf_v3',
        },
        {
          id: 'sp6-p1-ed-3',
          text: 'How has technology changed the way students learn?',
          sampleAnswer:
            "Students can now watch interactive simulations, look up extra explanations within seconds, and collaborate on shared documents from home. Used well, it makes tricky topics much clearer.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a skill you learned that was difficult but useful.',
    prompts: [
      'what the skill is',
      'how you learned it',
      'why it was difficult',
      'and explain how it has helped you in your life.',
    ],
    sampleResponse:
      "I'd like to talk about learning how to touch-type smoothly without looking down at the keyboard.\n\nI decided to learn it during my first year at university because writing long essays with two fingers was slowing me down terribly. I used a free typing website for twenty minutes every evening, practising one row of keys at a time and covering my hands with a light cloth so I couldn't peek.\n\nThe first three weeks were honestly frustrating. My typing speed dropped to a crawl, my ring fingers felt clumsy on the top row, and I made endless typos whenever I got tired.\n\nOnce muscle memory finally kicked in, though, everything changed. It has helped me massively in university and daily work—I can capture notes during live lectures word for word, draft assignments twice as fast, and keep my eyes comfortably on the screen instead of bending my neck all evening.",
  },
  part3Groups: [
    {
      topic: 'Part 3',
      questions: [
        {
          id: 'sp6-p3-1',
          text: 'How has technology changed the way people learn skills?',
          sampleAnswer:
            "Today anyone with a smartphone can watch step-by-step demonstrations from experts worldwide, pause at tricky moments, and get instant feedback from learning apps instead of waiting for a local class.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p3-2',
          text: 'Do you think online learning is as effective as traditional learning?',
          sampleAnswer:
            "For motivated self-starters, online courses can match classroom learning on knowledge and convenience. For hands-on crafts or learners who need structure and live classmates, though, in-person classes are still hard to beat.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p3-3',
          text: 'What are the advantages and disadvantages of learning through videos or apps?',
          sampleAnswer:
            "The biggest plus is flexibility and visual clarity—you can replay a tough step ten times at midnight for free. The downside is there's no coach nearby to correct subtle bad habits before they stick.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p3-4',
          text: "How does learning a difficult skill improve a person's confidence?",
          sampleAnswer:
            "Struggling at the start and slowly seeing steady progress proves to you that effort actually pays off. The next time you face a tough job or exam, you panic less because you've survived the beginner stage before.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p3-5',
          text: 'What skills do you think everyone should learn from a young age?',
          sampleAnswer:
            "Swimming for safety, basic cooking, managing pocket money, and speaking calmly in front of small groups would set every child up well for independent adulthood.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp6-p3-6',
          text: 'Is it ever too late for someone to learn a new skill?',
          sampleAnswer:
            "Not at all. Adults may need a little more patience at the beginning, yet they bring much better focus and self-discipline than teenagers, so plenty of older learners thrive at languages, music, or coding.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_7: SpeakingTest = buildSpeakingTest({
  testNumber: 7,
  id: 'ielts-speaking-real-07',
  title: 'Speaking Test 7: Culture, Work Ambition & Creativity',
  candidateHeader: 'Test 7 — Tajkia Islam (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp7'),
    },
    {
      topic: 'Topic: Culture and Identity',
      questions: [
        {
          id: 'sp7-p1-ci-1',
          text: "How do traditions influence people's identities in your country?",
          sampleAnswer:
            "Traditions give us shared festivals, music, traditional clothes, and family hospitality that connect different generations. Even when people move abroad, celebrating those customs keeps a warm sense of belonging.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p1-ci-2',
          text: 'Do you think young people are losing touch with traditional culture?',
          sampleAnswer:
            "Partially, yes, especially with daily habits like folk storytelling or traditional crafts. Still, most young people proudly wear traditional outfits and join cultural festivals when big occasions arrive.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p1-ci-3',
          text: "How has modernization affected your country's culture?",
          sampleAnswer:
            "It has blended modern conveniences, international food, and digital lifestyles with local values. Cities look much faster and more global now, though respect for family bonds remains very strong.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p1-ci-4',
          text: 'What can be done to preserve cultural heritage?',
          sampleAnswer:
            "Schools can teach local history in engaging ways, communities can support traditional artisans and festivals, and museums or creators can record folk songs and stories online for younger generations.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Work and Ambition',
      questions: [
        {
          id: 'sp7-p1-wa-1',
          text: 'What motivates you to work or study hard?',
          sampleAnswer:
            "The feeling of becoming more capable and independent drives me most. Making my family proud and building skills that actually help people around me keep me going on tiring days.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p1-wa-2',
          text: 'Do you think people today are too focused on career success?',
          sampleAnswer:
            "Often yes. Social media makes everyone compare job titles and salaries constantly, which pushes some people to burn out while forgetting rest, friendships, and simple hobbies.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p1-wa-3',
          text: 'Is it better to have a stable job or to take risks in your career?',
          sampleAnswer:
            "It depends on your stage of life. Early on, taking measured risks teaches you huge lessons quickly, whereas a steady role makes a lot more sense once family bills depend on you.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a time when you solved a problem through creativity.',
    prompts: [
      'what the problem was',
      'how you came up with a creative solution',
      'what the result was',
      'and explain how you felt after solving it.',
    ],
    sampleResponse:
      "I'd like to talk about a problem we ran into during a college science fair two years ago.\n\nOur team built a working mini-windmill display, and right before the judges arrived, the printed poster board ripped down the middle while our main electric stand stopped holding the banner upright. We had almost zero budget left and only forty minutes before judging started.\n\nInstead of panicking or begging shops for spare boards, I grabbed clean cardboard from our packing boxes, flipped it to the plain white side, and suggested turning our poster into an interactive flip-card station tied with colourful yarn alongside small QR cards linking visitors to a live slow-motion video on my tablet.\n\nNot only did the cardboard base stand far sturdier than before, but the judges actually stopped longer at our table to flip the cards and watch the video demo. We ended up winning second place in our division.\n\nAfterward, I felt genuinely proud and relieved. It taught me that a sudden limitation often pushes you toward an idea that works even better than your original safe plan.",
  },
  part3Groups: [
    {
      topic: 'Part 3',
      questions: [
        {
          id: 'sp7-p3-1',
          text: 'How do employers benefit from hiring creative employees?',
          sampleAnswer:
            "Creative staff don't just follow old manuals—they spot faster workflows, invent fresh products, and find practical fixes when budgets or timelines get tight, giving companies a clear edge over rivals.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p3-2',
          text: 'Do you think creativity can be taught in professional settings?',
          sampleAnswer:
            "Yes, to a large degree. While personality plays a role, workshops on brainstorming without early criticism, trying cross-team rotations, and learning structured problem-solving exercises noticeably boost creative confidence.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p3-3',
          text: 'What should a manager do when their team faces a tough problem?',
          sampleAnswer:
            "First, keep the room calm so people don't freeze up, clearly define what actually needs fixing, and ask quiet team members for fresh angles before shooting any ideas down.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p3-4',
          text: "What's the difference between being creative and being logical?",
          sampleAnswer:
            "Creative thinking opens up new possibilities by connecting unusual ideas, while logical thinking tests those possibilities step by step to see which one holds water. In practice, great problem-solvers switch smoothly between both.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp7-p3-5',
          text: 'Do you think people make better decisions when they use creative thinking?',
          sampleAnswer:
            "Usually yes, because logical analysis alone often picks only between two obvious choices. Creative thinking helps people spot a smart third option that avoids unnecessary trade-offs.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_8: SpeakingTest = buildSpeakingTest({
  testNumber: 8,
  id: 'ielts-speaking-real-08',
  title: 'Speaking Test 8: Privacy, Work & Strategic Preparation',
  candidateHeader: 'Test 8 — TANISA HAQUE (July 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp8'),
    },
    {
      topic: 'Topic: Privacy and Data Security',
      questions: [
        {
          id: 'sp8-p1-pd-1',
          text: 'How concerned are you about your online privacy?',
          sampleAnswer:
            "Moderately concerned, yes. I don't lose sleep over it, yet I avoid sharing my home address, financial numbers, or live location publicly because leaked details are almost impossible to wipe away.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p1-pd-2',
          text: 'Do you usually read the privacy policies of apps or websites you use?',
          sampleAnswer:
            "Honestly, rarely word for word because they are written in endless legal text. Instead, I glance at permission pop-ups and only allow camera, contacts, or location access when the app genuinely needs it.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p1-pd-3',
          text: 'Have you ever changed your online habits to protect your personal data?',
          sampleAnswer:
            "Yes, quite a bit over the last two years. I started using a password manager, turned on two-factor authentication on important accounts, and switched off personalised ad tracking where I can.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p1-pd-4',
          text: 'How do you feel about sharing personal information on social media?',
          sampleAnswer:
            "I think keeping profiles private and sharing updates mainly with trusted friends is much healthier than broadcasting everything to strangers. Once something goes online, you stop controlling where it travels.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Work',
      questions: [
        {
          id: 'sp8-p1-wk-1',
          text: 'What kind of work do you do?',
          sampleAnswer:
            "I'm interested in the technology sector, particularly artificial intelligence and software development. I enjoy working on projects that involve solving real-world problems using technology. I find this field quite exciting because there's always something new to learn.",
          sampleAnswerSource: 'pdf_v3',
        },
        {
          id: 'sp8-p1-wk-2',
          text: 'What do you enjoy most about your job?',
          sampleAnswer:
            "I love the satisfaction of solving tricky puzzles with a supportive team. Seeing an idea move from a rough sketch on paper to something real people use every day is hard to beat.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p1-wk-3',
          text: 'Do you think your job is stressful? Why or why not?',
          sampleAnswer:
            "It has moments of pressure around tight project launches, yes. On most weeks, though, clear planning and good teammates keep the stress manageable rather than overwhelming.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: "Describe a future challenge you're already preparing for.",
    prompts: [
      'what the challenge is and when it might happen',
      'why it matters to you',
      "what steps you're taking to prepare",
      "what resources or support you're using",
      "and explain how you'll know your preparation has been successful.",
    ],
    sampleResponse:
      "I'd like to talk about applying for and adjusting to a postgraduate degree abroad, which I plan to start next autumn.\n\nMoving to a new country, studying at a demanding master's level, and managing my own living budget at the same time is a big step. It matters deeply to me because this qualification will open doors to specialised research roles I've wanted for years.\n\nTo prepare early, I broke the challenge into monthly steps. First, I'm building my academic English and practising mock exams steadily rather than cramming at the last minute. Second, I'm refreshing my technical portfolio and saving part of my income every month so upfront visa and housing costs don't catch me off guard.\n\nFor support, I regularly ask former students from my target universities about course workloads, use reliable online mock platforms, and review my personal statements with a trusted mentor.\n\nI'll know my preparation paid off not just when an acceptance letter arrives, but when I settle into my first semester smoothly, manage classes comfortably, and feel at home without overwhelming stress.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp8-p3-m-1',
          text: 'How do you translate a long-term vision into quarterly priorities?',
          sampleAnswer:
            "You start from the end goal a year or two away, ask what two or three bottlenecks stand in the way right now, and pick a small set of concrete deliverables for the next ninety days while parking everything else.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p3-m-2',
          text: 'What trade-offs do you consider when choosing between competing strategies?',
          sampleAnswer:
            "I usually weigh speed versus durability, upfront cost versus long-term maintenance, and how reversible the choice is. If a decision is easy to undo later, I prefer moving quickly and learning from real feedback.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p3-m-3',
          text: 'How do you test a strategy on a small scale before full rollout?',
          sampleAnswer:
            "Running a small pilot with one willing group or region works best. You watch real behaviour closely, spot awkward edge cases early, and fix flaws while mistakes are still cheap.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p3-m-4',
          text: 'Which indicators tell you to pivot versus persist?',
          sampleAnswer:
            "Slow execution noise—like needing extra practice—means persist. However, if steady effort keeps hitting the same core wall and users consistently ignore the main benefit, that signals it's time to pivot.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp8-p3-r-1',
          text: 'How do you make a goal measurable and time-bound without oversimplifying it?',
          sampleAnswer:
            "Pairing one hard number with a simple quality check keeps targets honest. For example, tracking hours studied alongside weekly mock-test accuracy ensures speed doesn't replace real understanding.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p3-r-2',
          text: 'What checkpoints will you use to track progress and prevent scope creep?',
          sampleAnswer:
            "Short fortnightly reviews work well: check what actually shipped against the original goal, write any tempting new ideas onto a 'later' list, and refuse mid-cycle additions unless something old is dropped.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp8-p3-r-3',
          text: 'How do you align personal goals with team or organizational objectives?',
          sampleAnswer:
            "Look for overlap where learning a skill you personally care about directly unblocks an upcoming team need. Discussing growth plans openly during regular check-ins keeps both sides moving in step.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_9: SpeakingTest = buildSpeakingTest({
  testNumber: 9,
  id: 'ielts-speaking-real-09',
  title: 'Speaking Test 9: Handwriting, Studies & Focus Habits',
  candidateHeader: 'Test 9 — EHTASAMUL HAQUES (July 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp9'),
    },
    {
      topic: 'Topic: Handwriting',
      questions: [
        {
          id: 'sp9-p1-hw-1',
          text: 'Do you think handwriting is still important today?',
          sampleAnswer:
            "Yes, I think it still matters, especially for young kids developing fine motor skills and for quick thinking on paper during meetings or exams.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p1-hw-2',
          text: 'How would you describe your own handwriting?',
          sampleAnswer:
            "To be honest, it's tidy when I take my time writing a card or neat notes, yet it turns slightly messy whenever I'm scribbling fast during a lecture.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p1-hw-3',
          text: 'Do you prefer writing by hand or typing?',
          sampleAnswer:
            "For long essays or work documents, I prefer typing because editing and backing files up is effortless. When brainstorming ideas, though, grabbing a pen and notebook feels clearer.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p1-hw-4',
          text: 'Why?',
          sampleAnswer:
            "Writing by hand slows my brain down just enough to process ideas better, and sketching quick arrows or boxes on blank paper is way easier than fighting a keyboard.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p1-hw-5',
          text: 'Have you ever tried to improve your handwriting?',
          sampleAnswer:
            "Yes, back in high school I bought a gridded notebook and slowed my writing down for a month so my letters stayed even, which helped quite a bit.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Studies',
      questions: [
        {
          id: 'sp9-p1-st-1',
          text: 'What are you studying at the moment?',
          sampleAnswer:
            "I'm studying Computer Science, focusing largely on software engineering, algorithms, and applied artificial intelligence projects.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p1-st-2',
          text: 'Why did you choose this field of study?',
          sampleAnswer:
            "I've always been fascinated by technology and the way it can solve real-world problems. Computer science gives me an opportunity to combine logical thinking with creativity, which is something I genuinely enjoy.",
          sampleAnswerSource: 'pdf_v3',
        },
        {
          id: 'sp9-p1-st-3',
          text: 'Do you find your studies challenging?',
          sampleAnswer:
            "Definitely at times, especially when several lab projects and exams overlap in the same week. Still, finding the answer to a bug after hours of trying makes the effort worth it.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a piece of music that helps you organize your thoughts.',
    prompts: [
      'what the piece of music is and where you heard it',
      'what it sounds like (tempo, instruments, vocals)',
      'when you usually listen to it and for what tasks',
      'how it affects your focus or mood',
      'and explain why this music helps you think more clearly.',
    ],
    sampleResponse:
      "I'd like to talk about a quiet instrumental piano track called 'Nuvole Bianche' by Ludovico Einaudi, which I first heard on a study playlist recommended by a friend.\n\nIt has a gentle, steady mid-tempo rhythm played almost entirely on acoustic piano, with no singing or sudden loud drops. The melody repeats calm, predictable patterns that slowly rise and fall like soft waves.\n\nI usually put it on low volume early in the evening whenever I'm planning out an essay structure, clearing study notes, or sorting through a messy to-do list. Because there are no spoken lyrics, my reading brain never gets confused trying to follow sung words at the same time.\n\nWithin a few minutes, it lowers that restless mental chatter I often feel after classes. It softens harsh background noises outside my window and puts me into a patient, orderly frame of mind.\n\nThe reason it helps me think so clearly is its steady structure—each phrase unfolds logically without jarring surprises, which nudges my own thoughts into calm, focused order too.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp9-p3-m-1',
          text: 'How do you turn a one-time action into a stable daily routine?',
          sampleAnswer:
            "Start tiny so it doesn't feel intimidating, tie the new action directly onto something you already do every day—like right after morning coffee—and prepare what you need the night before.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p3-m-2',
          text: 'What role do environment and context play in whether a habit sticks or slips?',
          sampleAnswer:
            "A massive role. Leaving a guitar or study book open on your desk invites you in effortlessly, whereas keeping junk food or games a click away pulls you straight back into old habits without conscious choice.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p3-m-3',
          text: 'How can you recover quickly after missing a day without losing momentum?',
          sampleAnswer:
            "Follow the simple rule of never missing twice in a row. Treat a missed day as normal life happening rather than failure, and scale the next session down to five minutes if you need an easy restart.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p3-m-4',
          text: 'Which metrics best indicate a habit is becoming automatic?',
          sampleAnswer:
            "Notice how little willpower it takes to start. When you automatically step into the routine on autopilot without negotiating with yourself for twenty minutes first, the habit has truly locked in.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp9-p3-r-1',
          text: "What pre-work rituals most reliably signal your brain it's time to focus?",
          sampleAnswer:
            "Simple repeatable steps—like clearing clutter off the desk, filling a water bottle, silencing phone notifications, and starting a focus timer—act like a mental starter pistol for concentration.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p3-r-2',
          text: 'How can you design sensory cues (sound, scent, lighting) to trigger deep work?',
          sampleAnswer:
            "Using one specific instrumental playlist only for focused study, switching on a dedicated desk lamp, or sitting in one quiet corner trains your senses to connect that setting purely with deep work.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp9-p3-r-3',
          text: 'When do ritual cues become crutches, and how can you keep them flexible?',
          sampleAnswer:
            "They become a crutch if missing your favourite mug or headphones leaves you unable to work anywhere. Practising short focus sprints occasionally in new cafes or busy rooms keeps your concentration adaptable.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_10: SpeakingTest = buildSpeakingTest({
  testNumber: 10,
  id: 'ielts-speaking-real-10',
  title: 'Speaking Test 10: Money, Accommodation & Creative Constraints',
  candidateHeader: 'Test 10 — TANIM TANHA (July 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp10'),
    },
    {
      topic: 'Topic: Money',
      questions: [
        {
          id: 'sp10-p1-mn-1',
          text: 'Do you usually save money or spend it quickly?',
          sampleAnswer:
            "I'm much more of a saver by nature. Whenever I receive an allowance or earn money, I set aside a fixed portion first before deciding what I can comfortably spend.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p1-mn-2',
          text: 'What do you like to spend your money on?',
          sampleAnswer:
            "Mostly on good books, practical tech accessories, coffee catch-ups with friends, and occasional weekend trips—experiences and tools I actually use rather than impulse clothes.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p1-mn-3',
          text: 'Did your parents teach you anything about managing money?',
          sampleAnswer:
            "Yes, from a young age. My parents gave me a small weekly allowance and encouraged me to save toward bigger wishes myself instead of buying everything on the spot.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p1-mn-4',
          text: "Do you think it's important for young people to learn about budgeting?",
          sampleAnswer:
            "Definitely. Understanding how small daily purchases add up and avoiding unnecessary debt saves young adults huge financial headaches when they move out or start their first job.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Accommodation',
      questions: [
        {
          id: 'sp10-p1-ac-1',
          text: 'Do you live in a house or an apartment?',
          sampleAnswer:
            "I live in a bright three-bedroom apartment on the fourth floor with my family, located in a fairly quiet residential lane.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p1-ac-2',
          text: 'What do you like most about your current home?',
          sampleAnswer:
            "My favourite spot is the small sunny balcony overlooking some neighbourhood trees. It gets lovely morning breeze and makes a great corner for reading with a cup of tea.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p1-ac-3',
          text: 'Is there anything you would like to change about your accommodation?',
          sampleAnswer:
            "If I could change one thing, I'd love better soundproofing on the street-facing windows so daytime delivery trucks don't echo while I'm studying or on video calls.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a project where constraints sparked creativity.',
    prompts: [
      'what the project was and your role',
      'what specific constraints you faced (time, budget, tools, rules)',
      'what creative solutions you tried',
      'what the final outcome was',
      'and explain how the limitations actually improved the result.',
    ],
    sampleResponse:
      "I'd like to talk about a short documentary video project I produced for a university sustainability club where tight limits pushed us to get inventive.\n\nI was the lead editor and scriptwriter on a three-person team. Our constraints were tough: we had almost zero budget for lights or studio microphones, only four days from planning to final cut, and a strict ninety-second runtime cap.\n\nBecause we couldn't afford fancy gear, we shot everything near large north-facing windows during morning light and clipped ordinary phone earbuds hidden under callers' collars to record clean voice audio. To fit a huge campus story into ninety seconds, we ditched long slow interviews and told the story through crisp before-and-after shots on split screens.\n\nThe finished clip looked sharp, paced cleanly, and ended up becoming our club's most shared video of the semester, helping double volunteer sign-ups that month.\n\nLooking back, the strict limits improved the video hugely—if we had unlimited time and money, we might have wasted days on flashy gear and dragged the story out instead of keeping every second focused.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp10-p3-m-1',
          text: 'How do constraints change the direction of problem-solving compared to abundant resources?',
          sampleAnswer:
            "With huge budgets, teams often throw extra tools or complex features at a problem instead of questioning what's really necessary. Tight limits force everyone to strip away clutter and focus sharply on the core need.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p3-m-2',
          text: 'What practices help teams spot unconventional uses for existing assets?',
          sampleAnswer:
            "Doing a simple inventory of tools, spaces, and team skills you already own helps—then asking, 'If we couldn't buy anything new for two weeks, what here could cover eighty percent of this job?'",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p3-m-3',
          text: 'How do you balance experimentation with reliability when resources are tight?',
          sampleAnswer:
            "Keep ninety percent of the core workflow on proven, dependable methods so users aren't let down, and dedicate ten percent in small reversible side trials to test bold shortcuts safely.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p3-m-4',
          text: 'Which metrics best capture innovative value beyond simple cost savings?',
          sampleAnswer:
            "Look at faster turnaround time, customer satisfaction, fewer manual steps required, or new people served who previously couldn't afford or access the solution.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp10-p3-r-1',
          text: 'In what ways can a strict budget or time limit force a breakthrough design choice?',
          sampleAnswer:
            "A tight ceiling removes slow 'safe' compromises, pushing designers toward simpler architecture—like modular parts, fewer screens, or reusing one clean mechanism across several tasks.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p3-r-2',
          text: 'How can scarcity reveal hidden assumptions and lead to reframing the problem?',
          sampleAnswer:
            "When you can't afford the traditional solution, you naturally ask what outcome the customer actually cares about. Often you discover they didn't want a fancy package at all—just a faster way to finish one step.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp10-p3-r-3',
          text: 'When does scarcity stop catalyzing creativity and start degrading outcomes?',
          sampleAnswer:
            "Once cuts eat into essential safety, rest, or core tools needed to work properly, teams shift from clever improvisation to constant firefighting and burnout, and quality drops sharply.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TESTS_6_TO_10: SpeakingTest[] = [
  SPEAKING_MOCK_TEST_6,
  SPEAKING_MOCK_TEST_7,
  SPEAKING_MOCK_TEST_8,
  SPEAKING_MOCK_TEST_9,
  SPEAKING_MOCK_TEST_10,
];
