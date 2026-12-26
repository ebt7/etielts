import type { ListeningTest } from '../types/ielts';

export const LISTENING_PRACTICE_TEST_1: ListeningTest = {
  id: 'listening-practice-test-1',
  module: 'listening',
  variant: 'academic',
  title: 'Listening Test 1 — Eastville, Gorgona Island & Elections',
  sourceLabel: 'IELTS Listening Practice Test 1 (Eastville, Gorgona Island, NZ Families & Elections)',
  status: 'published',
  durationMinutes: 32,
  totalQuestions: 40,
  audioUrl: '/audio/Listening-Test-1.mp3',
  createdAt: '2026-12-26T00:00:00Z',
  updatedAt: '2026-12-26T00:00:00Z',
  sections: [
    {
      id: 'lp1-part-1',
      partNumber: 1,
      title: 'Eastville Community Classes',
      contextDescription:
        'A conversation about community classes, mentoring, a settlement support programme, and campus locations.',
      audioUrl: '/audio/Listening-Test-1.mp3',
      questionGroups: [
        {
          id: 'lp1-p1-g1',
          questionRange: { start: 1, end: 5 },
          type: 'note_completion',
          title: 'Questions 1–5: Note Completion',
          instructions:
            'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'Eastville Community Classes',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Classes offered: Language classes, a settlement support programme, and (Example: a mentoring programme)',
                  '1. The new programme will start {{q:1}}',
                  '2. The woman arrived in the country {{q:2}} ago.',
                  '3. The Settlement Support Programme lasts for {{q:3}} weeks.',
                  '4. Students need to attend the Settlement Support Programme {{q:4}} days a week.',
                  '5. The discounted price for the handbook is £{{q:5}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 1,
              prompt: 'The new programme will start _____',
              acceptedAnswers: ['next week'],
            },
            {
              number: 2,
              prompt: 'The woman arrived in the country _____ ago.',
              acceptedAnswers: ['two months', '2 months'],
            },
            {
              number: 3,
              prompt: 'The Settlement Support Programme lasts for _____ weeks.',
              acceptedAnswers: ['three', '3'],
            },
            {
              number: 4,
              prompt: 'Students need to attend the Settlement Support Programme _____ days a week.',
              acceptedAnswers: ['four', '4'],
            },
            {
              number: 5,
              prompt: 'The discounted price for the handbook is £_____',
              acceptedAnswers: [
                '7.95',
                'seven ninety five',
                'seven point nine five',
                'seven pounds ninety five',
              ],
            },
          ],
        },
        {
          id: 'lp1-p1-g2',
          questionRange: { start: 6, end: 8 },
          type: 'multiple_choice_single',
          title: 'Questions 6–8: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, or C.',
          questions: [
            {
              number: 6,
              prompt: 'How many mentors are currently on the team?',
              options: [
                { key: 'A', text: '4' },
                { key: 'B', text: '15' },
                { key: 'C', text: '20' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 7,
              prompt: 'How many clients does each mentor see per week?',
              options: [
                { key: 'A', text: '2' },
                { key: 'B', text: '4' },
                { key: 'C', text: '6' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 8,
              prompt: 'When is the next available Settlement Support Programme course?',
              options: [
                { key: 'A', text: '26th September' },
                { key: 'B', text: '3rd October' },
                { key: 'C', text: '10th October' },
              ],
              acceptedAnswers: ['B'],
            },
          ],
        },
        {
          id: 'lp1-p1-g3',
          questionRange: { start: 9, end: 10 },
          type: 'map_labeling',
          title: 'Questions 9–10: Map Labeling',
          instructions:
            'Look at the map diagrams below and select the correct letter, A–D, for Questions 9 and 10.',
          referenceImages: [
            {
              src: '/images/listening-test-1-map-q9.svg',
              alt: 'Map diagram for Question 9 showing the tall white building next to St James Plaza',
              label: 'Question 9 Map',
              caption: 'the tall white building next to St James Plaza',
            },
            {
              src: '/images/listening-test-1-map-q10.svg',
              alt: 'Map diagram for Question 10 showing the smaller building to the right of the tall white building',
              label: 'Question 10 Map',
              caption: 'the smaller building to the right of the tall white building',
            },
          ],
          sharedOptions: [
            { key: 'A', text: 'Technical college' },
            { key: 'B', text: 'Lakeside View building' },
            { key: 'C', text: 'Visitors car park' },
            { key: 'D', text: 'Staff car park' },
          ],
          questions: [
            {
              number: 9,
              prompt: 'Label 9 — the tall white building next to St James Plaza',
              acceptedAnswers: ['B'],
            },
            {
              number: 10,
              prompt: 'Label 10 — the smaller building to the right of the tall white building',
              acceptedAnswers: ['A'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp1-part-2',
      partNumber: 2,
      title: 'Gorgona Island',
      contextDescription:
        'A talk about the history, wildlife, visitor rules, and travel arrangements for Gorgona Island.',
      audioUrl: '/audio/Listening-Test-1.mp3',
      questionGroups: [
        {
          id: 'lp1-p2-g1',
          questionRange: { start: 11, end: 14 },
          type: 'sentence_completion',
          title: 'Questions 11–14: Sentence Completion',
          instructions: 'Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: true,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'Gorgona Island',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  '11. Gorgona Island housed a maximum security prison until {{q:11}}',
                  '12. The island is also known as Science Island because of the {{q:12}} the coral environment presents.',
                  '13. White-sand beaches are located on the {{q:13}} of Gorgona Island.',
                  '14. The vegetation around the prison buildings provides a {{q:14}} for wildlife observation.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 11,
              prompt: 'Gorgona Island housed a maximum security prison until _____',
              acceptedAnswers: ['1985'],
            },
            {
              number: 12,
              prompt:
                'The island is also known as Science Island because of the _____ the coral environment presents.',
              acceptedAnswers: [
                'research',
                'research possibilities',
                'research possibility',
              ],
            },
            {
              number: 13,
              prompt:
                'White-sand beaches are located on the _____ of Gorgona Island.',
              acceptedAnswers: ['eastern side', 'east side'],
            },
            {
              number: 14,
              prompt:
                'The vegetation around the prison buildings provides a _____ for wildlife observation.',
              acceptedAnswers: ['perfect environment', 'ideal environment'],
            },
          ],
        },
        {
          id: 'lp1-p2-g2',
          questionRange: { start: 15, end: 16 },
          type: 'multiple_choice_multi',
          maxSelections: 2,
          title: 'Questions 15–16: Multiple Choice (Choose TWO Letters)',
          instructions: 'Choose TWO letters, A–E.',
          questions: [
            {
              number: 15,
              prompt:
                'What TWO rules must visitors to Gorgona Island obey? Visitors must... (Choice 1 of 2)',
              options: [
                { key: 'A', text: 'stay on jungle trails' },
                { key: 'B', text: 'not take prohibited items to the island' },
                { key: 'C', text: 'take all rubbish away with them' },
                { key: 'D', text: 'meet medical requirements' },
                { key: 'E', text: 'carry a first aid kit' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 16,
              prompt:
                'What TWO rules must visitors to Gorgona Island obey? Visitors must... (Choice 2 of 2)',
              options: [
                { key: 'A', text: 'stay on jungle trails' },
                { key: 'B', text: 'not take prohibited items to the island' },
                { key: 'C', text: 'take all rubbish away with them' },
                { key: 'D', text: 'meet medical requirements' },
                { key: 'E', text: 'carry a first aid kit' },
              ],
              acceptedAnswers: ['D'],
            },
          ],
        },
        {
          id: 'lp1-p2-g3',
          questionRange: { start: 17, end: 20 },
          type: 'multiple_choice_single',
          title: 'Questions 17–20: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, or C.',
          questions: [
            {
              number: 17,
              prompt: 'On Gorgona Island there are...',
              options: [
                { key: 'A', text: 'more types of insects than birds' },
                { key: 'B', text: 'more types of birds than marine animals' },
                { key: 'C', text: 'more types of marine fauna than insects' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 18,
              prompt: 'Humpback whales...',
              options: [
                { key: 'A', text: 'travel from the Pacific Coast to give birth' },
                { key: 'B', text: 'can reliably be seen during mating season' },
                { key: 'C', text: 'migrate at the beginning of the year' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 19,
              prompt: 'The boat ride from Buenaventura to Gorgona Island takes...',
              options: [
                { key: 'A', text: '10 hours' },
                { key: 'B', text: '12 hours' },
                { key: 'C', text: '1 hour 40 minutes' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 20,
              prompt: 'The cost of trips to Gorgona Island increased when...',
              options: [
                { key: 'A', text: 'the Government took control of tourism there' },
                { key: 'B', text: 'prison guard quarters were refurbished for accommodation' },
                { key: 'C', text: 'one tourism operator was given control' },
              ],
              acceptedAnswers: ['C'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp1-part-3',
      partNumber: 3,
      title: 'Changes in New Zealand Family Structures',
      contextDescription:
        'A discussion examining demographic shifts, households, and technology in New Zealand family structures.',
      audioUrl: '/audio/Listening-Test-1.mp3',
      questionGroups: [
        {
          id: 'lp1-p3-g1',
          questionRange: { start: 21, end: 25 },
          type: 'short_answer',
          title: 'Questions 21–25: Short Answer Questions',
          instructions:
            'Changes in New Zealand Family Structures. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: true,
            instructionText: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          },
          questions: [
            {
              number: 21,
              prompt:
                'A divorce rate of slightly below what has been recorded for couples who married in 1970 in New Zealand?',
              acceptedAnswers: ['one third', 'one-third', 'third', '1/3'],
            },
            {
              number: 22,
              prompt: 'Types of family and what have been changing since the 1960s?',
              acceptedAnswers: ['household structures', 'household structure'],
            },
            {
              number: 23,
              prompt: 'What has dropped significantly since the 1960s?',
              acceptedAnswers: ['birth rates', 'birth'],
            },
            {
              number: 24,
              prompt:
                'What type of household was at 23% in 2006 and is expected to reach 26% in 2021?',
              acceptedAnswers: [
                'single person',
                'single-person',
                'single person household',
                'single person households',
                'single persons',
              ],
            },
            {
              number: 25,
              prompt: 'What percentage of households do not have children?',
              acceptedAnswers: [
                'around 20%',
                '20',
                'twenty',
                '20%',
                '20 percent',
                '20 per cent',
                'around twenty',
                'around 20 percent',
              ],
            },
          ],
        },
        {
          id: 'lp1-p3-g2',
          questionRange: { start: 26, end: 27 },
          type: 'multiple_choice_single',
          title: 'Questions 26–27: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, or C.',
          questions: [
            {
              number: 26,
              prompt: 'Some people are having families later...',
              options: [
                { key: 'A', text: 'so they can finish their university education' },
                { key: 'B', text: 'so they can gain other life experiences first' },
                { key: 'C', text: 'so that they are more mature when they have children' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 27,
              prompt:
                'Increasing numbers of older people are currently living in retirement homes because...',
              options: [
                { key: 'A', text: "their children don't want to look after them" },
                { key: 'B', text: 'they receive better health care' },
                { key: 'C', text: 'their families live in different places' },
              ],
              acceptedAnswers: ['C'],
            },
          ],
        },
        {
          id: 'lp1-p3-g3',
          questionRange: { start: 28, end: 30 },
          type: 'multiple_choice_single',
          title: 'Questions 28–30: Multiple Choice',
          instructions: 'Choose the correct letter, A–D.',
          questions: [
            {
              number: 28,
              prompt:
                'At the beginning of the programme, the decline of the traditional family structure was mainly because of',
              options: [
                { key: 'A', text: 'economic pressures on families' },
                { key: 'B', text: 'greater acceptance of alternative family forms' },
                { key: 'C', text: 'people working longer hours' },
                { key: 'D', text: 'the cost of raising children' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 29,
              prompt:
                'What effect of technology on families was mentioned towards the end of the programme?',
              options: [
                { key: 'A', text: 'It makes people more organised.' },
                { key: 'B', text: 'It increases communication between relatives.' },
                { key: 'C', text: 'It reduces sociability and the sense of community.' },
                { key: 'D', text: 'It encourages people to travel more.' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 30,
              prompt:
                'Why does Speaker 2 prefer to keep in touch by e-mail rather than telephone?',
              options: [
                { key: 'A', text: 'It allows longer conversations.' },
                { key: 'B', text: 'It is cheaper and faster.' },
                { key: 'C', text: 'It is more personal.' },
                { key: 'D', text: 'It avoids misunderstandings.' },
              ],
              acceptedAnswers: ['B'],
            },
          ],
        },
      ],
    },
    {
      id: 'lp1-part-4',
      partNumber: 4,
      title: 'Factors Affecting Elections',
      contextDescription:
        'A lecture exploring voter turnout, socioeconomic factors, and causes of voter apathy.',
      audioUrl: '/audio/Listening-Test-1.mp3',
      questionGroups: [
        {
          id: 'lp1-p4-g1',
          questionRange: { start: 31, end: 34 },
          type: 'sentence_completion',
          title: 'Questions 31–34: Sentence Completion',
          instructions:
            'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'Factors Affecting Elections',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  '31. General elections in the UK are not held on {{q:31}} but must be held within 5 years.',
                  '32. Voter turnout is the percentage of {{q:32}} voters who vote in an election.',
                  '33. Voter turnout is usually just over 80% in {{q:33}}',
                  '34. Voter turnout is getting lower in the United States, Western Europe, Japan and {{q:34}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 31,
              prompt:
                'General elections in the UK are not held on _____ but must be held within 5 years.',
              acceptedAnswers: ['fixed dates', 'fixed date', 'a fixed date'],
            },
            {
              number: 32,
              prompt:
                'Voter turnout is the percentage of _____ voters who vote in an election.',
              acceptedAnswers: ['eligible'],
            },
            {
              number: 33,
              prompt: 'Voter turnout is usually just over 80% in _____',
              acceptedAnswers: ['Australia'],
            },
            {
              number: 34,
              prompt:
                'Voter turnout is getting lower in the United States, Western Europe, Japan and _____',
              acceptedAnswers: ['Latin America'],
            },
          ],
        },
        {
          id: 'lp1-p4-g2',
          questionRange: { start: 35, end: 36 },
          type: 'multiple_choice_multi',
          maxSelections: 2,
          title: 'Questions 35–36: Multiple Choice (Choose TWO Letters)',
          instructions: 'Choose TWO letters, A–E.',
          questions: [
            {
              number: 35,
              prompt:
                'Which of the following socioeconomic factors affect voting habits? (Choice 1 of 2)',
              options: [
                { key: 'A', text: 'Ethnicity' },
                { key: 'B', text: 'Wealth' },
                { key: 'C', text: 'Occupation' },
                { key: 'D', text: 'Marital status' },
                { key: 'E', text: 'Religion' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 36,
              prompt:
                'Which of the following socioeconomic factors affect voting habits? (Choice 2 of 2)',
              options: [
                { key: 'A', text: 'Ethnicity' },
                { key: 'B', text: 'Wealth' },
                { key: 'C', text: 'Occupation' },
                { key: 'D', text: 'Marital status' },
                { key: 'E', text: 'Religion' },
              ],
              acceptedAnswers: ['D'],
            },
          ],
        },
        {
          id: 'lp1-p4-g3',
          questionRange: { start: 37, end: 40 },
          type: 'note_completion',
          title: 'Questions 37–40: Table Completion',
          instructions:
            'Complete the table below. Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: true,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          tableTemplate: {
            heading: 'Voter Apathy (lack of caring)',
            headers: ['Factor', 'Apathy increases if', 'Apathy decreases if'],
            rows: [
              [
                'Voter opinion on political parties and candidates',
                'If there is no trust or expectation that things will change.',
                'Candidates can inspire {{q:37}}',
              ],
              [
                'Voter concern about election campaign issues',
                'Outcome seems inevitable and/or election topics are not of {{q:38}} to voters.',
                "Topics that affect an individual's life provide motivation to vote.",
              ],
              [
                'Voter fatigue (tiredness)',
                'Elections are too close together. Example: Canada (2004, 2006, 2008)',
                'Elections spaced out',
              ],
              [
                'Other practical issues',
                '{{q:39}} and/or complicated voting processes reduces turnout',
                'Simple voting processes',
              ],
              [
                'Ballot fatigue',
                'Ballot papers are too complicated and require voters to have too much patience and/or {{q:40}}',
                'Ballot papers are more user-friendly',
              ],
            ],
          },
          questions: [
            {
              number: 37,
              prompt: 'Candidates can inspire _____',
              acceptedAnswers: ['confidence'],
            },
            {
              number: 38,
              prompt:
                'Outcome seems inevitable and/or election topics are not of _____ to voters.',
              acceptedAnswers: ['personal importance', 'importance'],
            },
            {
              number: 39,
              prompt: '_____ and/or complicated voting processes reduces turnout',
              acceptedAnswers: ['bad weather'],
            },
            {
              number: 40,
              prompt:
                'Ballot papers are too complicated and require voters to have too much patience and/or _____',
              acceptedAnswers: ['knowledge'],
            },
          ],
        },
      ],
    },
  ],
};
