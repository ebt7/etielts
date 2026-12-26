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
    createdAt: '2025-06-15T00:00:00.000Z',
    updatedAt: '2025-06-15T00:00:00.000Z',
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

export const SPEAKING_MOCK_TEST_1: SpeakingTest = buildSpeakingTest({
  testNumber: 1,
  id: 'ielts-speaking-real-01',
  title: 'Speaking Test 1: Home Town, Community Rules & Trust',
  candidateHeader: 'Test 1 — MD. HAMID KAISAR (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp1'),
    },
    {
      topic: 'Topic: Home Town',
      questions: [
        {
          id: 'sp1-p1-ht-1',
          text: 'Where is your hometown located?',
          sampleAnswer:
            "I'm from a quiet coastal town in southern Bangladesh, right near the river delta. It's about four hours from the capital city, so it feels much slower and greener than the big urban centres.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p1-ht-2',
          text: 'What do you like most about your hometown?',
          sampleAnswer:
            "What I love most is how friendly the neighbours are and how close we are to nature. You can walk along the riverbank in the evening, grab fresh fruit from the local market, and everyone greets each other by name.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p1-ht-3',
          text: 'Is your hometown a good place for children to grow up?',
          sampleAnswer:
            "Yes, I think it really is. There are plenty of open playgrounds, far less traffic than in major cities, and a strong sense of community where families look out for one another's kids.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p1-ht-4',
          text: 'Has your hometown changed much in recent years?',
          sampleAnswer:
            "Definitely. Over the last five years, better paved roads, new cafes, and reliable high-speed internet have arrived. While it's kept its friendly small-town feel, young people now have way more opportunities locally.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Social Responsibility',
      questions: [
        {
          id: 'sp1-p1-sr-1',
          text: 'Do you think people today are more aware of social responsibility than in the past?',
          sampleAnswer:
            "I think so, yes. Thanks to news and social media, people see the impact of pollution, charity drives, and community issues much more clearly now, so more folks feel motivated to pitch in.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p1-sr-2',
          text: 'What kinds of social responsibilities do you think individuals should have?',
          sampleAnswer:
            "To me, it starts with simple everyday habits: keeping public spaces clean, respecting neighbours, helping elderly residents, and being honest about paying taxes or following shared rules.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p1-sr-3',
          text: 'Do you try to take part in activities that help your community?',
          sampleAnswer:
            "Whenever I have free weekends, I try to join local clean-up drives or help younger students with exam prep. Even a few hours a month feels worthwhile when you see the difference it makes nearby.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a community rule you disagree with.',
    prompts: [
      'what the rule is',
      'where this rule applies and who created it',
      'the reasons given for the rule',
      'and explain, with examples, why you disagree with it.',
    ],
    sampleResponse:
      "I'd like to talk about a rule in my apartment building that bans residents from keeping any kind of quiet pet, even small indoor cats.\n\nThis rule applies across our entire residential block and was put in place by the building management committee about four years ago. They originally introduced it to prevent barking noise, avoid hygiene issues in the hallways, and keep tenants who might have allergies comfortable.\n\nOn paper, I understand why they wanted a clean and quiet building. However, I disagree with a blanket ban because it treats every pet the same way. For instance, an indoor cat or a calm small dog that is properly trained makes virtually no noise and never bothers the neighbours. Meanwhile, the real noise problem in our building actually comes from late-night construction and loud music, which the committee rarely enforces.\n\nAlso, many elderly residents and remote workers live alone there, and having a companion animal makes a huge difference to their mental wellbeing. Instead of banning pets completely, a fair registration system with clear noise and cleaning rules would solve the issue without hurting responsible owners.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp1-p3-m-1',
          text: 'Do communities really need strict rules, or can trust replace them?',
          sampleAnswer:
            "In an ideal world, trust would be enough, especially among neighbours who know each other well. In larger communities, though, shared guidelines are still helpful because not everyone has the same habits. The best setup balances clear basic rules with mutual respect.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p3-m-2',
          text: 'What makes a rule feel fair to most people?',
          sampleAnswer:
            "A rule feels fair when the reason behind it makes everyday sense and it applies equally to everyone. People also accept rules much better when they are explained politely beforehand rather than handed down suddenly.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p3-m-3',
          text: 'How should local authorities involve residents when making new rules?',
          sampleAnswer:
            "They could hold open town-hall meetings, run simple online polls, and test changes for a short trial period first. When residents feel heard early on, they usually point out practical flaws that officials might miss.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p3-m-4',
          text: 'Is it ever acceptable to break a community rule? In what situations?',
          sampleAnswer:
            "Yes, in genuine emergencies—for example, parking briefly in a restricted zone to help an injured person get into a car. Aside from urgent safety situations, though, it's better to challenge an unfair rule through a vote or petition.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp1-p3-r-1',
          text: 'When traditions conflict with modern lifestyles, which should guide the rules?',
          sampleAnswer:
            "I think modern practical needs like safety, health, and fairness should come first, while still leaving room to honour cultural traditions where possible. Many traditions stay meaningful when they adapt gently to today's busy schedules.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p3-r-2',
          text: 'Do multicultural communities need more flexible rules than homogenous ones?',
          sampleAnswer:
            "In some day-to-day areas, yes. Different cultural backgrounds bring different holidays, dietary customs, and family routines, so flexible community spaces and scheduling help everyone feel included without lowering basic safety standards.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp1-p3-r-3',
          text: 'How do religious or moral beliefs shape public expectations of behaviour?',
          sampleAnswer:
            "They often set the tone for how people view honesty, charity, dress codes, and respect for elders. Even when laws are secular, shared moral habits from faith or family upbringing heavily influence what neighbours see as polite behaviour.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_2: SpeakingTest = buildSpeakingTest({
  testNumber: 2,
  id: 'ielts-speaking-real-02',
  title: 'Speaking Test 2: Productivity, Public Opinion & Media Framing',
  candidateHeader: 'Test 2 — KHUSBO AKTER (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp2'),
    },
    {
      topic: 'Topic: Productivity',
      questions: [
        {
          id: 'sp2-p1-pr-1',
          text: 'Do you consider yourself a productive person? Why or why not?',
          sampleAnswer:
            "Most of the time, yes. I keep a short daily to-do list and finish my hardest task first, though I definitely have slower days when I get distracted by my phone.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p1-pr-2',
          text: 'What time of day do you feel most productive?',
          sampleAnswer:
            "Early morning, usually between eight and noon, works best for me. The house is quiet, my mind feels fresh, and I can tackle reading or writing without constant messages coming in.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p1-pr-3',
          text: 'What helps you stay focused when you need to be productive?',
          sampleAnswer:
            "Putting my phone in another room helps more than anything else. I also like working in fifty-minute blocks with a glass of water nearby and turning off browser notifications.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p1-pr-4',
          text: 'Do you think technology makes people more productive nowadays?',
          sampleAnswer:
            "It cuts both ways. Tools like shared calendars and instant search save hours of work, yet nonstop alerts and social apps easily pull people off track if they aren't careful.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Friends',
      questions: [
        {
          id: 'sp2-p1-fr-1',
          text: 'Do you think people today are more aware of social responsibility than in the past?',
          sampleAnswer:
            "Yes, I believe awareness is much higher now. Friends my age regularly talk about mental health, fair pay, and environmental habits, partly because global stories reach us instantly online.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p1-fr-2',
          text: 'What kinds of social responsibilities do you think individuals should have?',
          sampleAnswer:
            "I think everyone should treat others kindly, reduce unnecessary waste, follow basic public rules, and speak up calmly when something in their neighbourhood needs fixing.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p1-pr-fr-3',
          text: 'Do you try to take part in activities that help your community?',
          sampleAnswer:
            "I do when my study schedule allows. Last winter, a group of friends and I collected warm clothes for families in need, and working together made it really rewarding.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a speech that shifted public opinion.',
    prompts: [
      'who delivered the speech and when/where it happened',
      'what the situation or public mood was before the speech',
      'what the speaker argued and how they made the case (examples, stories, data)',
      'how the media and audience reacted afterward',
      'and explain how the speech changed public opinion and why it was persuasive.',
    ],
    sampleResponse:
      "I'd like to talk about Greta Thunberg's speech at the United Nations Climate Action Summit in New York in September 2019.\n\nBefore that day, climate news felt very distant to many ordinary readers—often buried in dry reports or treated as a problem for future decades. The mood among young people, however, was growing frustrated because promises from leaders rarely turned into real action.\n\nDuring her short speech, she made her point with remarkable clarity. Instead of reading soft diplomatic lines, she quoted clear scientific targets on global emissions and carbon budgets, and paired them with sharp personal emotion, asking leaders how they could focus on economic numbers while ignoring the science.\n\nRight afterward, clips of the speech were broadcast across television channels, newspapers, and social feeds worldwide. Some commentators criticised her blunt tone, while millions of students and parents rallied behind her message.\n\nWhat made it so persuasive was that she spoke directly to the conscience of everyday people rather than hiding behind technical jargon. Within months, youth climate marches expanded dramatically, and politicians were forced to address climate targets in a much more urgent way.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp2-p3-m-1',
          text: 'How do differing newsroom incentives (ratings, clicks, subscriptions) shape coverage priorities?',
          sampleAnswer:
            "When an outlet relies on clicks and ad views, dramatic headlines and breaking arguments often push out slower, in-depth journalism. By contrast, subscription-funded publications tend to invest more time in careful investigations because readers pay for trust and accuracy.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p3-m-2',
          text: 'What role do editors vs. algorithms play in deciding which stories trend?',
          sampleAnswer:
            "Editors decide what deserves front-page space based on public importance, whereas social algorithms amplify whatever sparks quick comments or outrage. As a result, newsrooms increasingly chase topics the algorithm already rewards.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p3-m-3',
          text: 'How does the 24/7 news cycle change the depth and accuracy of reporting?',
          sampleAnswer:
            "Rushing to be first means reporters sometimes publish unverified claims or repeat short soundbites before the full facts come out. Constant updates also mean a major story can be forgotten two days later with very little follow-up.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p3-m-4',
          text: 'In what ways do audience echo chambers influence how outlets present the same event?',
          sampleAnswer:
            "Once audiences cluster around outlets that match their views, journalists feel pressure not to upset their core readers. Two news channels can cover the exact same speech and leave viewers with completely opposite impressions.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp2-p3-r-1',
          text: "How can a headline's word choice frame an issue as a crisis, conflict, or progress?",
          sampleAnswer:
            "Just swapping one verb changes the reader's mood—saying prices 'surge' creates panic, while saying they 'adjust upward' sounds calm. Words like 'clash' turn a routine policy debate into a bitter fight.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p3-r-2',
          text: "What's the impact of selecting certain visuals or statistics while omitting others?",
          sampleAnswer:
            "A tight photo of one heated moment can make a peaceful gathering look chaotic, and showing only a percentage change without the actual numbers can exaggerate a tiny trend. Readers rarely stop to check what was left out.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp2-p3-r-3',
          text: 'How does framing differ between straight news stories and opinion pieces on the same topic?',
          sampleAnswer:
            "Straight news tries to lay out who, what, where, and when in neutral language, giving readers multiple perspectives. Opinion pieces openly argue one side, using personal tone and selective examples to persuade.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_3: SpeakingTest = buildSpeakingTest({
  testNumber: 3,
  id: 'ielts-speaking-real-03',
  title: 'Speaking Test 3: Urbanisation, Music & Historical Legacies',
  candidateHeader: 'Test 3 — ADRIYAN RAHMAN (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp3'),
    },
    {
      topic: 'Topic: Urbanisation',
      questions: [
        {
          id: 'sp3-p1-ur-1',
          text: 'Is your area becoming more urbanised these days?',
          sampleAnswer:
            "Yes, very rapidly. Empty plots that used to be small gardens a few years ago now have multi-storey apartments, supermarkets, and busier main roads.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p1-ur-2',
          text: 'What changes have you noticed as a result of urbanisation?',
          sampleAnswer:
            "On the plus side, clinics, banks, and schools are much closer now. On the other hand, street noise has gone up and finding quiet shaded places to walk has become harder.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p1-ur-3',
          text: "Do you think urbanisation improves people's quality of life?",
          sampleAnswer:
            "It generally brings better jobs, healthcare, and education within easy reach. However, if housing and green parks don't keep pace with population growth, daily commutes can become quite stressful.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p1-ur-4',
          text: 'What problems can urbanisation cause in a city?',
          sampleAnswer:
            "The biggest headaches are usually traffic jams, air pollution, rising rent, and overcrowding in public transport. Over time, it can also make neighbourhoods feel less personal.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Music',
      questions: [
        {
          id: 'sp3-p1-mu-1',
          text: 'What kind of music do you enjoy listening to?',
          sampleAnswer:
            "I'm quite flexible when it comes to music. I enjoy soft melodies and meaningful songs, although my preferences sometimes depend on my mood. I generally prefer music that has a pleasant rhythm and thoughtful lyrics.",
          sampleAnswerSource: 'pdf_v3',
        },
        {
          id: 'sp3-p1-mu-2',
          text: 'How often do you listen to music during the day?',
          sampleAnswer:
            "Usually for about an hour or two in total. I like putting headphones on while commuting or taking an evening walk, though I turn it off when I need to read closely.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p1-mu-3',
          text: 'Do you prefer listening to music alone or with others?',
          sampleAnswer:
            "I mostly listen alone because it helps me unwind and reflect at my own pace. That said, sharing a favourite playlist with friends on a road trip is always great fun.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a historical figure whose legacy is misunderstood.',
    prompts: [
      'who the person is and when/where they lived',
      'what they are commonly remembered for',
      'why you think that reputation is inaccurate or incomplete',
      'what evidence or perspectives change the picture',
      'and explain how their real impact should be understood today.',
    ],
    sampleResponse:
      "I'd like to talk about Begum Rokeya, a pioneering writer and social reformer who lived in Bengal in the late nineteenth and early twentieth centuries.\n\nIn brief school summaries, people often remember her simply as the founder of a girls' school in Kolkata or as a polite Victorian-era educator. While that part is true, it overlooks how bold and radical her real work actually was.\n\nThat common image is incomplete because she wasn't just running classrooms—she was challenging deep social barriers in print at a time when women rarely spoke in public. Reading her actual essays and her science-fiction story 'Sultana's Dream', you see sharp humour, fearless arguments for equal education, and practical ideas about women's financial independence.\n\nToday, modern historians who study her original Bengali letters and speeches point out that she argued not only for literacy, but for full civic dignity and scientific thinking. Rather than viewing her merely as a gentle schoolteacher, we should recognise her as one of South Asia's sharpest early thinkers on human rights and social progress.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp3-p3-m-1',
          text: "Why do you think this person's reputation became so one-sided over time?",
          sampleAnswer:
            "Textbooks only have space for a couple of sentences, so complex leaders get reduced to a single easy slogan or famous event. Later generations often repeat that neat summary without reading the full story.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p3-m-2',
          text: 'Which primary sources or historians most convincingly challenge the common view?',
          sampleAnswer:
            "Personal diaries, private letters, and unedited speeches usually give the clearest picture because they weren't written for later propaganda. Careful biographers compare those original records with official reports to spot what changed.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p3-m-3',
          text: 'If you could add one paragraph to a school textbook about them, what would it say?',
          sampleAnswer:
            "I would add that she used satire, journalism, and practical community organising side by side, often facing harsh criticism from her own peers, so students see the courage and intellect behind her calm image.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p3-m-4',
          text: 'How would a fairer understanding of their legacy change how we judge leaders today?',
          sampleAnswer:
            "It reminds us not to label modern leaders as all good or all bad based on one viral clip. Fair judgement means looking at long-term results, context, and the constraints people faced at the time.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp3-p3-r-1',
          text: 'What events or decisions in their life are most misinterpreted, and why?',
          sampleAnswer:
            "People often misread cautious compromises as weakness when, in reality, those compromises were sometimes the only way to keep a project alive under strict laws or local opposition.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p3-r-2',
          text: 'How do cultural or national biases affect the way different people view this figure?',
          sampleAnswer:
            "One country or group may celebrate a leader as a hero while a neighbouring region remembers the exact same policies as harsh or unfair. Our school traditions and family stories naturally colour which parts we highlight.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp3-p3-r-3',
          text: 'What modern issue or debate could be informed by reassessing their legacy?',
          sampleAnswer:
            "Ongoing debates about closing the gender gap in science and leadership can learn a lot from early reformers. Seeing how long and patiently those battles were fought gives helpful perspective today.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_4: SpeakingTest = buildSpeakingTest({
  testNumber: 4,
  id: 'ielts-speaking-real-04',
  title: 'Speaking Test 4: Food, Sleep & Smart Urban Technology',
  candidateHeader: 'Test 4 — MAROFUL HASAN (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp4'),
    },
    {
      topic: 'Topic: Food',
      questions: [
        {
          id: 'sp4-p1-fd-1',
          text: 'What type of food do you enjoy eating the most?',
          sampleAnswer:
            "I really love simple home-cooked rice with grilled fish and fresh vegetables. It's light, full of flavour, and never leaves me feeling sluggish.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p1-fd-2',
          text: 'How often do you eat out at restaurants?',
          sampleAnswer:
            "Probably once or twice a week, usually on Friday evenings with friends. During busy weekdays, eating at home saves money and feels healthier.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p1-fd-3',
          text: 'Do you like trying new kinds of food? Why or why not?',
          sampleAnswer:
            "Yes, I enjoy exploring different cuisines whenever I travel or visit a new café. Tasting unfamiliar spices or cooking styles is a fun way to learn about another culture.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p1-fd-4',
          text: 'What is a popular dish in your country?',
          sampleAnswer:
            "Kacchi biryani is hugely popular across Bangladesh. It's slow-cooked rice layered with tender spiced meat and potatoes, and it's a staple at weddings and family celebrations.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Sleep',
      questions: [
        {
          id: 'sp4-p1-sl-1',
          text: 'How many hours do you usually sleep every night?',
          sampleAnswer:
            "I aim for around seven to seven and a half hours a night. Anything under six hours makes it noticeably harder for me to concentrate the next morning.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p1-sl-2',
          text: 'Do you find it easy to fall asleep? Why or why not?',
          sampleAnswer:
            "Usually yes, as long as I put my phone down half an hour before bed. On nights when I've had strong coffee late or worried about deadlines, though, it takes much longer.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p1-sl-3',
          text: "What do you do if you can't sleep well?",
          sampleAnswer:
            "Rather than staring at the ceiling, I sit up for ten minutes, drink a bit of water, and read a few pages of a calm book until my eyes get heavy.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a place where technology has changed daily life.',
    prompts: [
      'where this place is and who lives/works there',
      'what technologies were introduced',
      'how everyday routines changed because of them',
      'what challenges or downsides appeared',
      'and explain whether these changes have made life better overall.',
    ],
    sampleResponse:
      "I'd like to talk about our main city commuter train station, where digital systems have completely reshaped how commuters travel.\n\nThousands of office workers, university students, and elderly residents pass through this station every morning and evening. A few years ago, management introduced contactless smart cards, mobile QR ticketing, automated platform barriers, and live arrival screens.\n\nEveryday routines changed almost overnight. Instead of queueing for twenty minutes at tiny paper ticket counters with exact change, travellers simply tap their card and check which coach has spare seats on an app. Families can also track train arrival times before leaving home, which makes mornings far less stressful.\n\nOf course, a couple of downsides showed up too. Whenever the payment server slows down, barriers back up quickly, and some older passengers initially felt confused by touch-screen kiosks until staff stepped in to help.\n\nOverall, though, I definitely feel the changes have made daily life better. Commuters save precious time every single day, paper waste has dropped, and the whole station feels calmer and more predictable.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp4-p3-m-1',
          text: 'How should cities prioritize investments between expanding infrastructure and maintaining what already exists?',
          sampleAnswer:
            "Keeping existing roads, bridges, and water pipes safe should always come first because letting things decay costs far more to repair later. New expansion makes sense only after current networks run reliably.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p3-m-2',
          text: 'What urban design choices most effectively reduce congestion without building new roads?',
          sampleAnswer:
            "Dedicated bus lanes, reliable metro lines, safe cycle paths, and shaded sidewalks work wonders. When walking or taking a clean train is faster than driving, plenty of people happily leave their cars at home.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p3-m-3',
          text: 'How can public-private partnerships improve urban services without raising inequality?',
          sampleAnswer:
            "Cities can set clear price caps and service rules in the contract so private operators still make a fair return while basic fares and neighbourhood coverage remain affordable for lower-income residents.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p3-m-4',
          text: 'What metrics should city leaders use to judge whether development projects truly improve quality of life?',
          sampleAnswer:
            "Beyond construction budgets, leaders should measure average commute times, clean air days, access to green spaces, and resident satisfaction surveys across both rich and poor districts.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp4-p3-r-1',
          text: 'Which data should a smart city collect to optimize traffic and energy use, and who should control that data?',
          sampleAnswer:
            "Cities mainly need anonymous flow counts—such as how many vehicles cross a junction or when power demand peaks—not personal identities. Independent public agencies should hold that data under strict privacy laws.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp4-p3-r-2',
          text: 'How can cities ensure smart sensors and platforms remain interoperable and secure over time?',
          sampleAnswer:
            "They should insist on open technical standards instead of locking into one private vendor, run regular security audits, and require routine software updates throughout the hardware's lifespan.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TEST_5: SpeakingTest = buildSpeakingTest({
  testNumber: 5,
  id: 'ielts-speaking-real-05',
  title: 'Speaking Test 5: Globalisation, Pets & Changing Your Mind',
  candidateHeader: 'Test 5 — TABASSUM TANHA (June 2025, Academic IELTS)',
  part1Groups: [
    {
      topic: 'Before starting',
      questions: makeBeforeStartingQuestions('sp5'),
    },
    {
      topic: 'Topic: Food / Globalisation',
      questions: [
        {
          id: 'sp5-p1-fg-1',
          text: 'Do you think globalisation has influenced your daily life? How?',
          sampleAnswer:
            "Definitely. From watching international courses online to eating Thai noodles or Italian coffee around the corner, global brands and ideas show up in almost every part of my week.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p1-fg-2',
          text: 'What are some benefits of globalisation, in your opinion?',
          sampleAnswer:
            "It lets people share medical research, remote job opportunities, and affordable products much faster. It also helps young people study abroad and understand different viewpoints firsthand.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p1-fg-3',
          text: 'Do you think globalisation makes cultures more similar?',
          sampleAnswer:
            "Yes, to a certain extent. Globalisation has made it easier for people to access foreign entertainment, fashion, food and lifestyles. As a result, people in different countries sometimes develop similar preferences. For example, international fast-food chains and social media trends have influenced consumer habits worldwide. However, I don't think local cultures are disappearing completely. Many communities continue to celebrate their traditional festivals, languages and customs.",
          sampleAnswerSource: 'pdf_v3',
        },
        {
          id: 'sp5-p1-fg-4',
          text: 'How has globalisation changed the way people communicate?',
          sampleAnswer:
            "Distance barely matters anymore. Friends and colleagues across different time zones chat instantly on messaging apps, and English alongside translation tools bridges language gaps every day.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Topic: Pet',
      questions: [
        {
          id: 'sp5-p1-pt-1',
          text: 'Do you have a pet or would you like to have one?',
          sampleAnswer:
            "I don't own one at the moment because of my busy study schedule, but I'd really love to adopt a calm cat once my daily routine settles down.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p1-pt-2',
          text: 'What kinds of pets are popular in your country?',
          sampleAnswer:
            "Cats, small birds like budgies, and ornamental fish are very common in apartments, while families with larger yards sometimes keep dogs.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p1-pt-3',
          text: "Do you think having a pet can improve a person's life?",
          sampleAnswer:
            "Yes, a lot. Looking after an animal builds steady daily habits, lowers loneliness, and gives people a warm greeting after a stressful day at work.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
  part2: {
    cueCardTitle: 'Describe a time you changed your mind after seeing new evidence.',
    prompts: [
      'what your original opinion or decision was',
      'what new evidence or information you encountered',
      'how you found or received this evidence',
      'what you did after considering it',
      'and explain why the evidence persuaded you to change your mind.',
    ],
    sampleResponse:
      "I'd like to share a time when I completely changed my approach to studying for university exams.\n\nFor years, I genuinely believed that reading chapters over and over and highlighting neat notes was the smartest way to prepare. It felt productive and comfortable, so I stuck with it throughout college.\n\nThen, during my second year, a senior tutor shared a summary of cognitive psychology studies comparing passive rereading with active recall and spaced self-testing. She showed us real test-score charts comparing two student groups who studied the exact same hours.\n\nAt first I was sceptical, so I looked up the original paper and tried a small experiment during a tough biology module. Instead of rereading my notebook three times, I closed the book and forced myself to write down answers from memory, then checked what I missed.\n\nThat evidence persuaded me because the difference in my own mock quiz scores was undeniable—I remembered details weeks later without cramming. Changing my mind saved me dozens of wasted hours and made studying far less tiring.",
  },
  part3Groups: [
    {
      topic: 'Part 3 — Main Topic',
      questions: [
        {
          id: 'sp5-p3-m-1',
          text: 'What made the new evidence credible to you?',
          sampleAnswer:
            "It didn't rely on one person's lucky story; it came from controlled comparisons with clear numbers, and independent researchers found similar results across different groups of students.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p3-m-2',
          text: 'How did you verify that information before changing your view?',
          sampleAnswer:
            "I checked the original study summary, compared what experienced teachers said about it, and tested the method carefully on one real subject before overhauling my entire schedule.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p3-m-3',
          text: 'Did changing your mind affect any relationships or decisions? How?',
          sampleAnswer:
            "Yes, it helped my study group too. Once my friends saw my quiz scores go up with less late-night cramming, we redesigned our weekly revision sessions around practice quizzes instead of long lectures.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p3-m-4',
          text: 'What will you do next time to avoid confirmation bias?',
          sampleAnswer:
            "I try to ask myself early on, 'What proof would convince me I'm wrong?' Searching briefly for strong counterarguments before locking in a decision keeps me honest.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
    {
      topic: 'Part 3 — Related Topic',
      questions: [
        {
          id: 'sp5-p3-r-1',
          text: 'What specific detail in the new evidence made you doubt your original view first?',
          sampleAnswer:
            "It was the gap between how confident students felt and how they actually scored. Rereaders felt ready because the words looked familiar, yet they couldn't recall key ideas on a blank page.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p3-r-2',
          text: 'If the evidence had pointed the other way, would you have reversed course again? Why or why not?',
          sampleAnswer:
            "Yes, definitely. Results matter far more than pride, so if real data showed my old habit worked better, I would gladly go back to whatever helped me learn effectively.",
          sampleAnswerSource: 'ai_band9',
        },
        {
          id: 'sp5-p3-r-3',
          text: 'How did you explain your change of mind to others who still disagreed?',
          sampleAnswer:
            "Instead of lecturing them, I simply shared what surprised me in the data and invited them to try one short quiz session together so they could judge the results themselves.",
          sampleAnswerSource: 'ai_band9',
        },
      ],
    },
  ],
});

export const SPEAKING_MOCK_TESTS_1_TO_5: SpeakingTest[] = [
  SPEAKING_MOCK_TEST_1,
  SPEAKING_MOCK_TEST_2,
  SPEAKING_MOCK_TEST_3,
  SPEAKING_MOCK_TEST_4,
  SPEAKING_MOCK_TEST_5,
];
