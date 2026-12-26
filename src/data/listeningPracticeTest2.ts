import type { ListeningTest } from '../types/ielts';

export const LISTENING_PRACTICE_TEST_2: ListeningTest = {
  id: 'listening-practice-test-2',
  module: 'listening',
  variant: 'academic',
  title:
    'Listening Test 2 — Hunter Valley Holiday Park, Swimming, Tutor Meeting & Remote Working',
  sourceLabel:
    'IELTS Listening Practice Test 2 (Hunter Valley Holiday Park, Swimming, Tutor Meeting & Remote Working)',
  status: 'published',
  durationMinutes: 32,
  totalQuestions: 40,
  audioUrl: '/audio/Listening-Test-2.mp3',
  createdAt: '2026-12-26T00:00:00Z',
  updatedAt: '2026-12-26T00:00:00Z',
  sections: [
    {
      id: 'lp2-part-1',
      partNumber: 1,
      title: 'Hunter Valley Holiday Park',
      contextDescription:
        'A telephone conversation to book a family stay at Hunter Valley Holiday Park and ask about facilities and prices.',
      audioUrl: '/audio/Listening-Test-2.mp3',
      questionGroups: [
        {
          id: 'lp2-p1-g1',
          questionRange: { start: 1, end: 5 },
          type: 'note_completion',
          title: 'Questions 1–5: Form Completion',
          instructions:
            'Complete the form below. Write NO MORE THAN ONE WORD OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: true,
            instructionText: 'NO MORE THAN ONE WORD OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'Hunter Valley Holiday Park booking form',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Booking details',
                lines: [
                  'Example: Month of booking: August',
                  '1. Length of stay: {{q:1}} nights',
                  '2. Arrival date: August {{q:2}}',
                ],
              },
              {
                subheading: 'Group Details',
                lines: [
                  '3. Number of adults: {{q:3}}',
                  'Number of children: THREE',
                  '4. Booking name: Eric {{q:4}}',
                  'Credit card number: 5436 78000439 2428',
                  '5. Contact phone number: 034 {{q:5}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 1,
              prompt: 'Length of stay: _____ nights',
              acceptedAnswers: ['4', 'four'],
            },
            {
              number: 2,
              prompt: 'Arrival date: August _____',
              acceptedAnswers: ['5th', 'fifth', '5'],
            },
            {
              number: 3,
              prompt: 'Number of adults: _____',
              acceptedAnswers: ['8', 'eight'],
            },
            {
              number: 4,
              prompt: 'Booking name: Eric _____',
              acceptedAnswers: ['HUSE'],
            },
            {
              number: 5,
              prompt: 'Contact phone number: 034 _____',
              acceptedAnswers: ['535 7221', '5357221'],
            },
          ],
        },
        {
          id: 'lp2-p1-g2',
          questionRange: { start: 6, end: 10 },
          type: 'short_answer',
          title: 'Questions 6–10: Short Answer Questions',
          instructions:
            'Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          questions: [
            {
              number: 6,
              prompt: 'Who recommended the campsite to the customer?',
              acceptedAnswers: ['a friend', 'friend'],
            },
            {
              number: 7,
              prompt: "What's the most popular entertainment for children?",
              acceptedAnswers: [
                'the skatepark',
                'skatepark',
                'skate park',
                'the skate park',
              ],
            },
            {
              number: 8,
              prompt: 'What are 50p pieces needed for?',
              acceptedAnswers: ['hot showers', 'hot shower', 'a hot shower'],
            },
            {
              number: 9,
              prompt: 'What are available for free in reception?',
              acceptedAnswers: ['walking guides'],
            },
            {
              number: 10,
              prompt: 'How much does it cost per night for adults to stay?',
              acceptedAnswers: ['£12', '12', '12 pounds', 'twelve pounds'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp2-part-2',
      partNumber: 2,
      title: 'Swimming and Water-Based Exercise',
      contextDescription:
        'A talk about the benefits of swimming, water walking, lane swimming, and aqua aerobics for older adults.',
      audioUrl: '/audio/Listening-Test-2.mp3',
      questionGroups: [
        {
          id: 'lp2-p2-g1',
          questionRange: { start: 11, end: 15 },
          type: 'summary_completion',
          title: 'Questions 11–15: Summary Completion',
          instructions:
            'Complete the summary below. Write NO MORE THAN TWO WORDS for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Benefits of Swimming',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  "Swimming is better than activities like {{q:11}} for older people because it avoids strain on the knees and other joints. Swimming is a good form of exercise because the water can support a person's {{q:12}} while also offering resistance. Studies have shown that swimming can also reduce {{q:13}} and also prevent {{q:14}} which can cause pain in the muscles. A study showed that a high percentage of older people stopped exercising because of injuries resulting from {{q:15}} which happened during the exercise period.",
                ],
              },
            ],
          },
          questions: [
            {
              number: 11,
              prompt:
                'Swimming is better than activities like _____ for older people because it avoids strain on the knees and other joints.',
              acceptedAnswers: ['jogging'],
            },
            {
              number: 12,
              prompt:
                "Swimming is a good form of exercise because the water can support a person's _____ while also offering resistance.",
              acceptedAnswers: ['weight'],
            },
            {
              number: 13,
              prompt:
                'Studies have shown that swimming can also reduce _____',
              acceptedAnswers: ['blood pressure'],
            },
            {
              number: 14,
              prompt:
                'and also prevent _____ which can cause pain in the muscles.',
              acceptedAnswers: ['overheating', 'over heating'],
            },
            {
              number: 15,
              prompt:
                'A study showed that a high percentage of older people stopped exercising because of injuries resulting from _____ which happened during the exercise period.',
              acceptedAnswers: ['falls', 'falling'],
            },
          ],
        },
        {
          id: 'lp2-p2-g2',
          questionRange: { start: 16, end: 20 },
          type: 'sentence_completion',
          title: 'Questions 16–20: Sentence Completion',
          instructions:
            'Complete the sentences below. Write NO MORE THAN TWO WORDS for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Water-Based Activities',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  '16. Water walkers wear a special {{q:16}} to help them float.',
                  '17. Water walking allows you to have {{q:17}} with other people as you exercise.',
                  '18. When starting with lane swimming, it is recommended not to {{q:18}} the number of laps attempted each session.',
                  '19. Aqua aerobics involves {{q:19}} demonstrated by an instructor.',
                  '20. Aqua aerobics is typically held in {{q:20}} water, no more than 1.2 m deep.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 16,
              prompt: 'Water walkers wear a special _____ to help them float.',
              acceptedAnswers: ['belt'],
            },
            {
              number: 17,
              prompt:
                'Water walking allows you to have _____ with other people as you exercise.',
              acceptedAnswers: [
                'a conversation',
                'conversation',
                'conversations',
              ],
            },
            {
              number: 18,
              prompt:
                'When starting with lane swimming, it is recommended not to _____ the number of laps attempted each session.',
              acceptedAnswers: ['overdo', 'overdo it'],
            },
            {
              number: 19,
              prompt:
                'Aqua aerobics involves _____ demonstrated by an instructor.',
              acceptedAnswers: ['gentle movements'],
            },
            {
              number: 20,
              prompt:
                'Aqua aerobics is typically held in _____ water, no more than 1.2 m deep.',
              acceptedAnswers: ['shallow'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp2-part-3',
      partNumber: 3,
      title: 'Tutor Meeting',
      contextDescription:
        'A conversation between a university student and a tutor about academic progress, commuting, part-time work, and finances.',
      audioUrl: '/audio/Listening-Test-2.mp3',
      questionGroups: [
        {
          id: 'lp2-p3-g1',
          questionRange: { start: 21, end: 25 },
          type: 'multiple_choice_single',
          title: 'Questions 21–25: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, or C.',
          questions: [
            {
              number: 21,
              prompt: 'The meeting has been arranged because',
              options: [
                {
                  key: 'A',
                  text: "the tutor has some concerns about the student's academic progress.",
                },
                {
                  key: 'B',
                  text: 'it is an opportunity for the student to discuss his academic performance.',
                },
                {
                  key: 'C',
                  text: 'the tutor needs to write a report about the student.',
                },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 22,
              prompt: 'The student',
              options: [
                {
                  key: 'A',
                  text: 'is happy with his achievements in languages.',
                },
                {
                  key: 'B',
                  text: 'feels his classmates are performing better than him in some subjects.',
                },
                {
                  key: 'C',
                  text: 'feels that the tutor should be offering more support.',
                },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 23,
              prompt: 'The student has a part time job',
              options: [
                { key: 'A', text: 'arranged by the tutor.' },
                { key: 'B', text: 'to get work experience.' },
                { key: 'C', text: 'three days a week.' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 24,
              prompt: 'The student feels',
              options: [
                {
                  key: 'A',
                  text: 'he needs to focus a little more on his studies.',
                },
                { key: 'B', text: 'that a study plan would be helpful.' },
                {
                  key: 'C',
                  text: 'that his work is interfering with his studies.',
                },
              ],
              acceptedAnswers: ['A'],
            },
            {
              number: 25,
              prompt: 'According to the tutor, a study group',
              options: [
                {
                  key: 'A',
                  text: 'might help the students discuss issues they find difficult.',
                },
                {
                  key: 'B',
                  text: 'means that the students can approach the tutor together.',
                },
                { key: 'C', text: 'cannot be held near the library.' },
              ],
              acceptedAnswers: ['A'],
            },
          ],
        },
        {
          id: 'lp2-p3-g2',
          questionRange: { start: 26, end: 30 },
          type: 'short_answer',
          title: 'Questions 26–30: Short Answer Questions',
          instructions:
            'Answer the questions below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: true,
            instructionText: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          },
          questions: [
            {
              number: 26,
              prompt: 'On which campus are the French lectures held?',
              acceptedAnswers: ['south campus', 'the south campus', 'south'],
            },
            {
              number: 27,
              prompt: 'What did the student use as transport last semester?',
              acceptedAnswers: ['bicycle', 'a bicycle', 'bike'],
            },
            {
              number: 28,
              prompt: 'When does the first bus leave?',
              acceptedAnswers: ['12.00', '12', "12 o'clock", 'midday', 'noon'],
            },
            {
              number: 29,
              prompt: 'What has the student been offered by the restaurant?',
              acceptedAnswers: ['extra shifts', 'some extra shifts'],
            },
            {
              number: 30,
              prompt: 'What did the student not qualify for?',
              acceptedAnswers: [
                'hardship grant',
                'the hardship grant',
                'a hardship grant',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'lp2-part-4',
      partNumber: 4,
      title: 'Remote Working',
      contextDescription:
        'A lecture discussing the rise of remote working, millennial expectations, company incentives, and why some employers are reversing flexible work policies.',
      audioUrl: '/audio/Listening-Test-2.mp3',
      questionGroups: [
        {
          id: 'lp2-p4-g1',
          questionRange: { start: 31, end: 32 },
          type: 'multiple_choice_single',
          title: 'Questions 31–32: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, or C.',
          questions: [
            {
              number: 31,
              prompt:
                '10 years ago, remote working became more popular with larger companies due to',
              options: [
                {
                  key: 'A',
                  text: 'pressure from staff for more flexibility.',
                },
                {
                  key: 'B',
                  text: 'more efficient and widespread internet connections.',
                },
                {
                  key: 'C',
                  text: 'increased use of video conferencing.',
                },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 32,
              prompt: 'Millennials are:',
              options: [
                {
                  key: 'A',
                  text: 'the most adept at using remote technology.',
                },
                {
                  key: 'B',
                  text: 'defined as being born between 1980 and 2000.',
                },
                {
                  key: 'C',
                  text: 'often unwilling to accept traditional work conditions.',
                },
              ],
              acceptedAnswers: ['C'],
            },
          ],
        },
        {
          id: 'lp2-p4-g2',
          questionRange: { start: 33, end: 34 },
          type: 'multiple_choice_multi',
          maxSelections: 2,
          title: 'Questions 33–34: Multiple Choice (Choose TWO Letters)',
          instructions: 'Choose TWO letters, A–E.',
          questions: [
            {
              number: 33,
              prompt:
                'Choose TWO incentives for companies to offer more flexible work conditions that are mentioned in the recording. (Choice 1 of 2)',
              options: [
                { key: 'A', text: 'improved productivity' },
                { key: 'B', text: 'cheaper insurance' },
                { key: 'C', text: 'fewer bathrooms required' },
                { key: 'D', text: 'lower requirement for parking spaces' },
                { key: 'E', text: 'increased staff morale' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 34,
              prompt:
                'Choose TWO incentives for companies to offer more flexible work conditions that are mentioned in the recording. (Choice 2 of 2)',
              options: [
                { key: 'A', text: 'improved productivity' },
                { key: 'B', text: 'cheaper insurance' },
                { key: 'C', text: 'fewer bathrooms required' },
                { key: 'D', text: 'lower requirement for parking spaces' },
                { key: 'E', text: 'increased staff morale' },
              ],
              acceptedAnswers: ['D'],
            },
          ],
        },
        {
          id: 'lp2-p4-g3',
          questionRange: { start: 35, end: 40 },
          type: 'summary_completion',
          title: 'Questions 35–40: Summary Completion',
          instructions:
            'Complete the summary below. Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'Reversing Remote Working',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Some companies are now reversing the option of remote working. Official reasons include improved productivity, teamwork, morale, and easier {{q:35}}. However, there are {{q:36}} that the requirement for staff to return to the physical office may not be for the reasons stated by companies. {{q:37}} by staff unhappy with the changes do not require a staff payout, whereas redundancies often require a payout by the company. Public perception that a company making redundancies is in {{q:38}} may also be a factor. In theory, fewer people working in an office should mean {{q:39}} were required, but apparent downsizing made many shareholders and {{q:40}} suspicious that the company was in trouble and at risk of collapse.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 35,
              prompt:
                'Official reasons include improved productivity, teamwork, morale, and easier _____',
              acceptedAnswers: ['collaboration'],
            },
            {
              number: 36,
              prompt:
                'However, there are _____ that the requirement for staff to return to the physical office may not be for the reasons stated by companies.',
              acceptedAnswers: ['clear indications', 'indications'],
            },
            {
              number: 37,
              prompt:
                '_____ by staff unhappy with the changes do not require a staff payout, whereas redundancies often require a payout by the company.',
              acceptedAnswers: ['resignations', 'resignation'],
            },
            {
              number: 38,
              prompt:
                'Public perception that a company making redundancies is in _____ may also be a factor.',
              acceptedAnswers: ['financial trouble', 'trouble'],
            },
            {
              number: 39,
              prompt:
                'In theory, fewer people working in an office should mean _____ were required,',
              acceptedAnswers: ['smaller office spaces'],
            },
            {
              number: 40,
              prompt:
                'but apparent downsizing made many shareholders and _____ suspicious that the company was in trouble and at risk of collapse.',
              acceptedAnswers: ['potential customers', 'customers'],
            },
          ],
        },
      ],
    },
  ],
};
