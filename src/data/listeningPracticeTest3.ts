import type { ListeningTest } from '../types/ielts';

const TEST_3_AUDIO_URL = '/assets/aistudio/Listening-Test-3_ed97b836.mp3';

export const LISTENING_PRACTICE_TEST_3: ListeningTest = {
  id: 'listening-practice-test-3',
  module: 'listening',
  variant: 'academic',
  title: 'Listening Test 3 — Driving School, Las Vegas, Education & RSI',
  sourceLabel:
    'IELTS Listening Practice Test 3 (Driving School, Las Vegas, Education & RSI)',
  status: 'published',
  durationMinutes: 32,
  totalQuestions: 40,
  audioUrl: TEST_3_AUDIO_URL,
  createdAt: '2026-12-26T00:00:00Z',
  updatedAt: '2026-12-26T00:00:00Z',
  sections: [
    {
      id: 'lp3-part-1',
      partNumber: 1,
      title: 'Pacific Harbour Driving School',
      contextDescription:
        'A conversation about driving courses, schedules, fees, and instructor availability at Pacific Harbour Driving School.',
      audioUrl: TEST_3_AUDIO_URL,
      questionGroups: [
        {
          id: 'lp3-p1-g1',
          questionRange: { start: 1, end: 4 },
          type: 'short_answer',
          title: 'Questions 1–4: Short Answer Questions',
          instructions:
            'Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          questions: [
            {
              number: 1,
              prompt:
                'Where did the man do his introduction to driving course?',
              acceptedAnswers: ['high school', 'at high school'],
            },
            {
              number: 2,
              prompt: 'How long ago did the man do the driving course?',
              acceptedAnswers: ['two years', '2 years', 'two years ago'],
            },
            {
              number: 3,
              prompt: 'How many hours per day is the full-time course?',
              acceptedAnswers: ['three', '3', 'three hours', '3 hours'],
            },
            {
              number: 4,
              prompt:
                'Students are taught about regulations and what on one of the days?',
              acceptedAnswers: ['road rules', 'the road rules', 'rules'],
            },
          ],
        },
        {
          id: 'lp3-p1-g2',
          questionRange: { start: 5, end: 10 },
          type: 'note_completion',
          title: 'Questions 5–10: Form Completion',
          instructions:
            'Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'Pacific Harbour Driving School - Course Information',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  '5. Weekend course duration: {{q:5}} Saturdays',
                  '6. Weekend course hours per day: {{q:6}} hours',
                  '7. Weekend course start time: {{q:7}} a.m.',
                  '8. Weekend course cost: £ {{q:8}}',
                  '9. Weekday course cost: £ {{q:9}}',
                  '10. Available instructor name: {{q:10}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 5,
              prompt: 'Weekend course duration: _____ Saturdays',
              acceptedAnswers: ['three', '3'],
            },
            {
              number: 6,
              prompt: 'Weekend course hours per day: _____ hours',
              acceptedAnswers: ['five', '5'],
            },
            {
              number: 7,
              prompt: 'Weekend course start time: _____ a.m.',
              acceptedAnswers: ['nine', '9'],
            },
            {
              number: 8,
              prompt: 'Weekend course cost: £ _____',
              acceptedAnswers: ['295', 'two hundred and ninety five'],
            },
            {
              number: 9,
              prompt: 'Weekday course cost: £ _____',
              acceptedAnswers: ['275', 'two hundred and seventy five'],
            },
            {
              number: 10,
              prompt: 'Available instructor name: _____',
              acceptedAnswers: ['John Thompson', 'Thompson'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp3-part-2',
      partNumber: 2,
      title: 'Las Vegas Attractions and the Hoover Dam',
      contextDescription:
        'A talk about popular things to do in Las Vegas and the history and construction of the Hoover Dam.',
      audioUrl: TEST_3_AUDIO_URL,
      questionGroups: [
        {
          id: 'lp3-p2-g1',
          questionRange: { start: 11, end: 15 },
          type: 'summary_completion',
          title: 'Questions 11–15: Summary Completion',
          instructions:
            'Complete the summary below. Write NO MORE THAN ONE WORD OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: true,
            instructionText: 'NO MORE THAN ONE WORD OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'Things to do in Las Vegas',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Gambling: there are over {{q:11}} casinos in Las Vegas',
                  "The 'Mob Museum': a self-guided tour; visitors can listen to recorded {{q:12}} between criminals",
                  'The Pinball Hall of Fame: opened in 2006; over 200 machines; profits go to {{q:13}} in the local region',
                  'The High Roller: 170 m high; was the largest of its kind; each cabin on the wheel can fit up to {{q:14}} people',
                  'The Big Apple Roller Coaster: 70 miles per hour; riders get on and off the roller coaster while in a {{q:15}}; is built around 2 buildings',
                ],
              },
            ],
          },
          questions: [
            {
              number: 11,
              prompt: 'Gambling: there are over _____ casinos in Las Vegas',
              acceptedAnswers: ['100', 'one hundred', 'a hundred', '1 hundred'],
            },
            {
              number: 12,
              prompt:
                "The 'Mob Museum': a self-guided tour; visitors can listen to recorded _____ between criminals",
              acceptedAnswers: ['conversations'],
            },
            {
              number: 13,
              prompt:
                'The Pinball Hall of Fame: opened in 2006; over 200 machines; profits go to _____ in the local region',
              acceptedAnswers: ['charities'],
            },
            {
              number: 14,
              prompt:
                'The High Roller: 170 m high; was the largest of its kind; each cabin on the wheel can fit up to _____ people',
              acceptedAnswers: ['40', 'forty'],
            },
            {
              number: 15,
              prompt:
                'The Big Apple Roller Coaster: 70 miles per hour; riders get on and off the roller coaster while in a _____; is built around 2 buildings',
              acceptedAnswers: ['hotel'],
            },
          ],
        },
        {
          id: 'lp3-p2-g2',
          questionRange: { start: 16, end: 20 },
          type: 'summary_completion',
          title: 'Questions 16–20: Summary Completion',
          instructions:
            'Complete the summary below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'The Hoover Dam',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'The dam was first discussed as an idea in {{q:16}} but construction did not begin until 1931. The project was completed in {{q:17}}. Before construction of the dam could begin, {{q:18}} of tunnels needed to be drilled to divert the river. The work was often dangerous, because of {{q:19}} and broken ropes, but this did lead to better safety standards on construction sites. Further dangers existed for workers, with deaths from heat and a lack of fresh air. The dam now provides power for around {{q:20}} people.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 16,
              prompt:
                'The dam was first discussed as an idea in _____ but construction did not begin until 1931.',
              acceptedAnswers: ['1900'],
            },
            {
              number: 17,
              prompt: 'The project was completed in _____.',
              acceptedAnswers: ['1936'],
            },
            {
              number: 18,
              prompt:
                'Before construction of the dam could begin, _____ of tunnels needed to be drilled to divert the river.',
              acceptedAnswers: [
                '5 kilometres',
                '5 kilometers',
                'five kilometres',
                'five kilometers',
                '5 km',
                '5 kms',
                '5km',
                '5kms',
                'five km',
                'five kms',
              ],
            },
            {
              number: 19,
              prompt:
                'The work was often dangerous, because of _____ and broken ropes, but this did lead to better safety standards on construction sites.',
              acceptedAnswers: ['falling rocks', 'rocks'],
            },
            {
              number: 20,
              prompt: 'The dam now provides power for around _____ people.',
              acceptedAnswers: ['1.3 million'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp3-part-3',
      partNumber: 3,
      title: 'Education Systems and Boarding School Dress Code',
      contextDescription:
        'A discussion comparing school education in South Africa, Australia, and New Zealand, followed by details about a boarding school dress code.',
      audioUrl: TEST_3_AUDIO_URL,
      questionGroups: [
        {
          id: 'lp3-p3-g1',
          questionRange: { start: 21, end: 26 },
          type: 'matching_features',
          title: 'Questions 21–26: Matching',
          instructions:
            'Which country does each statement describe? Select the correct letter, A, B, or C. You may use any letter more than once.',
          allowReuseOptions: true,
          sharedOptions: [
            { key: 'A', text: 'South Africa' },
            { key: 'B', text: 'Australia' },
            { key: 'C', text: 'New Zealand' },
          ],
          questions: [
            {
              number: 21,
              prompt: 'Children start school later',
              acceptedAnswers: ['A'],
            },
            {
              number: 22,
              prompt: 'Has intermediate school',
              acceptedAnswers: ['C'],
            },
            {
              number: 23,
              prompt: 'Few religious private schools',
              acceptedAnswers: ['A'],
            },
            {
              number: 24,
              prompt: "Doesn't have correspondence education",
              acceptedAnswers: ['A'],
            },
            {
              number: 25,
              prompt: 'Home schooling',
              acceptedAnswers: ['C'],
            },
            {
              number: 26,
              prompt: 'Compulsory extracurricular activities',
              acceptedAnswers: ['B'],
            },
          ],
        },
        {
          id: 'lp3-p3-g2',
          questionRange: { start: 27, end: 30 },
          type: 'note_completion',
          title: 'Questions 27–30: Note Completion',
          instructions:
            'Complete the notes below. Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'New Zealand Boarding School, Dress Code',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Dress had to be one inch below the knee when {{q:27}}',
                  'Hat had to be worn at all times when {{q:28}}',
                  'Socks had to be {{q:29}}',
                  'School {{q:30}} had to be worn at all times',
                ],
              },
            ],
          },
          questions: [
            {
              number: 27,
              prompt: 'Dress had to be one inch below the knee when _____',
              acceptedAnswers: ['kneeling', 'kneeling down'],
            },
            {
              number: 28,
              prompt: 'Hat had to be worn at all times when _____',
              acceptedAnswers: ['outside the school', 'outside school'],
            },
            {
              number: 29,
              prompt: 'Socks had to be _____',
              acceptedAnswers: ['pulled up', 'pulled-up'],
            },
            {
              number: 30,
              prompt: 'School _____ had to be worn at all times',
              acceptedAnswers: ['badge'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp3-part-4',
      partNumber: 4,
      title: 'Repetitive Strain Injury (RSI) and Ergonomic Setup',
      contextDescription:
        'A lecture explaining the causes of Repetitive Strain Injury (RSI) in computer users and practical ergonomic setup guidelines.',
      audioUrl: TEST_3_AUDIO_URL,
      questionGroups: [
        {
          id: 'lp3-p4-g1',
          questionRange: { start: 31, end: 35 },
          type: 'short_answer',
          title: 'Questions 31–35: Short Answer Questions',
          instructions:
            'Answer the questions below. Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          questions: [
            {
              number: 31,
              prompt: 'What causes RSI?',
              acceptedAnswers: [
                'repeated physical movements',
                'repeated movements',
              ],
            },
            {
              number: 32,
              prompt:
                'The use of what has caused an increase in RSI in the workplace?',
              acceptedAnswers: ['computers', 'computer'],
            },
            {
              number: 33,
              prompt:
                'RSI is made worse without break periods or if there is no thought given to what?',
              acceptedAnswers: ['body position', 'their body position'],
            },
            {
              number: 34,
              prompt:
                'What should people who use a computer regularly be able to identify to avoid serious cases?',
              acceptedAnswers: ['warning signs', 'the warning signs'],
            },
            {
              number: 35,
              prompt: 'Problems can also occur if the computer monitor is what?',
              acceptedAnswers: ['too close'],
            },
          ],
        },
        {
          id: 'lp3-p4-g2',
          questionRange: { start: 36, end: 40 },
          type: 'note_completion',
          title: 'Questions 36–40: Note Completion',
          instructions:
            'Complete the notes below. Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'Ergonomic Setup Guidelines',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Chair:',
                lines: [
                  'Height should allow arms to be at 90 degrees to the keyboard',
                  'Feet should be on the floor or a {{q:36}}',
                  'Space should be allowed between the chair and back of the knees to maintain {{q:37}}',
                ],
              },
              {
                subheading: 'Monitor:',
                lines: [
                  'Screen should be just below eye level',
                  'Avoid light reflections by positioning at a {{q:38}}',
                  '{{q:39}} backgrounds are more comfortable to look at',
                ],
              },
              {
                subheading: 'Keyboard:',
                lines: [
                  'Wrists should remain straight',
                  'Elbows close to the body',
                ],
              },
              {
                subheading: 'Posture:',
                lines: ['Sit up straight or {{q:40}} a little'],
              },
            ],
          },
          questions: [
            {
              number: 36,
              prompt: 'Feet should be on the floor or a _____',
              acceptedAnswers: ['foot stool', 'stool'],
            },
            {
              number: 37,
              prompt:
                'Space should be allowed between the chair and back of the knees to maintain _____',
              acceptedAnswers: [
                'proper circulation',
                'circulation',
                'proper blood circulation',
              ],
            },
            {
              number: 38,
              prompt: 'Avoid light reflections by positioning at a _____',
              acceptedAnswers: ['right angle', 'right-angle'],
            },
            {
              number: 39,
              prompt: '_____ backgrounds are more comfortable to look at',
              acceptedAnswers: ['light grey', 'light gray'],
            },
            {
              number: 40,
              prompt: 'Sit up straight or _____ a little',
              acceptedAnswers: ['lean back'],
            },
          ],
        },
      ],
    },
  ],
};
