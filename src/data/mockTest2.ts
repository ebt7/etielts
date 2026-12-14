import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_2: ReadingTest = {
  id: 'ielts-reading-test-2',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 2',
  sourceLabel: 'Passage.pdf (Passages 4–6)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't2-passage-1',
      partNumber: 1,
      title: "Australia's Airborne Dentists",
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't2-p1-1',
          text: "Australians living or traveling in rural and remote areas can face particular difficulties when they need medical care. Hundreds of kilometres from major cities and many hours by road from the closest hospital or clinic, some rural Australians do not have easy access to doctors, nurses and dentists. Organisations such as the Royal Flying Doctor Service (RFDS) have been established to bring health services to outback Australian communities. The RFDS provides free medical care to people who live, work or travel in remote and regional parts of Australia. This non-profit organisation is the oldest and largest airborne health service of its kind in the world, and since 1928 it has used small planes to reach Australia's most far-away communities. In recent years, the RFDS has also started to fly dentists to regional Australia. As well as offering mobile dental clinics, the RFDS offers a range of preventative and educational services.",
        },
        {
          id: 't2-p1-2',
          text: 'Looking after the teeth of people in remote areas presents special challenges. These include providing care to disparate communities with no established dental facilities, and dealing with higher incidences of other diseases which are linked to, or caused by poor dental health. People in remote areas have very infrequent visits by health staff. RFDS dentists might only visit a community once every few months, or sometimes once per year. Because of infrequent dentist visits, patients in these areas often need to put up with their dental problems before they can get treatment; consequently, people in remote areas are more likely to have tooth decay (the blackening and deterioration of teeth) and develop gum and other mouth diseases.',
        },
        {
          id: 't2-p1-3',
          text: "In some locations that the RFDS visits, there are no suitable dental facilities, so dentists have to bring everything with them. This includes drills, dentists' chairs, portable X-ray machines, and computers for keeping track of patients' treatments. Equipment can weigh up to 100 kilograms, and since the small planes that transport dentists have limited space, dentists cannot always bring everything that they need.",
        },
        {
          id: 't2-p1-4',
          text: "While dentists in town or city centres can specialise in certain types of treatment, RFDS dentists need to be 'all-rounders'. They need to be able to do all kinds of dental procedures, as they don't have the ability to refer patients to more specialised dentists. Even with their broad experience, there are some services that are particularly challenging for RFDS dentists. For example, dentures (artificial teeth) can be very difficult to provide, as they need to be the right shape and size for the patient, and this requires many visits over a long period of time. As a result, it is not practical to make dentures available.",
        },
        {
          id: 't2-p1-5',
          text: 'Some chronic illnesses are more common in remote communities than in the rest of Australia. These illnesses can in turn lead to a lowered resistance to infection, including gum and other oral infections. As a result, people in outback Australian communities are more likely to experience oral health problems than city folk, and this poses extra challenges for both the dentists and the doctors of the RFDS.',
        },
        {
          id: 't2-p1-6',
          text: "Because there aren't a lot of dental services in remote areas, people living in these areas also receive less education about good dental hygiene than their city counterparts do. Australians in very remote communities might not be aware of things that people in cities take for granted, such as the importance of daily tooth brushing. Also, basic dental hygiene items such as toothpaste and toothbrushes can be more expensive in outback areas. Many people are on low incomes, meaning they have extra difficulty affording these products. If this is the case, the RFDS supplies these. As well as treating patients, RFDS dentists try to focus on preventative oral health and educate their patients on good oral hygiene, such as tooth brushing and flossing. The RFDS also provides mouthguards for young sports players. Playing contact sports, such as rugby league or Australian rules football, can damage young people's teeth, so mouthguards provide protection which prevents accidental injuries.",
        },
        {
          id: 't2-p1-7',
          text: 'Adding fluoride to water supplies has been proven to reduce the incidence of tooth decay in many parts of the world. City dwellers in Australia use water supplies that have been fluoridated, and their rates of tooth decay are lower because of this. In remote areas, it is not practical to fluoridate drinking water supplies, and so people living in these areas are more subject to tooth decay. As a result, it is particularly important that people living in areas without fluoridated water pay special attention to regular brushing of their teeth with fluoridated toothpaste.',
        },
      ],
      questionGroups: [
        {
          id: 't2-p1-g1',
          questionRange: { start: 1, end: 7 },
          type: 'true_false_not_given',
          title: 'Questions 1–7: True / False / Not Given',
          instructions:
            'In boxes 1–7 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 1,
              prompt: 'Many of the RFDS doctors work as volunteers.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1 states the RFDS is a non-profit organisation providing free medical care, without stating whether doctors work as volunteers.',
            },
            {
              number: 2,
              prompt:
                'RFDS dentists make trips to outback communities each month.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2: "RFDS dentists might only visit a community once every few months, or sometimes once per year."',
            },
            {
              number: 3,
              prompt:
                'RFDS dentists are accompanied on their journeys to remote areas by a dental nurse.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'The passage does not mention whether a dental nurse accompanies RFDS dentists.',
            },
            {
              number: 4,
              prompt:
                'RFDS dentists must provide a wide range of dental services.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'Paragraph 4',
              explanation:
                'Paragraph 4: "RFDS dentists need to be \'all-rounders\'. They need to be able to do all kinds of dental procedures".',
            },
            {
              number: 5,
              prompt:
                'Rural dental patients are more informed about oral hygiene than urban patients.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 6',
              explanation:
                'Paragraph 6: "people living in these areas also receive less education about good dental hygiene than their city counterparts do."',
            },
            {
              number: 6,
              prompt:
                'RFDS dentists educate patients about good eating habits.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'Paragraph 6',
              explanation:
                'Paragraph 6 mentions education on tooth brushing and flossing, not eating habits.',
            },
            {
              number: 7,
              prompt:
                'Urban Australians generally have better teeth because their water is treated.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'Paragraph 7',
              explanation:
                'Paragraph 7: "City dwellers in Australia use water supplies that have been fluoridated, and their rates of tooth decay are lower because of this."',
            },
          ],
        },
        {
          id: 't2-p1-g2',
          questionRange: { start: 8, end: 13 },
          type: 'note_completion',
          title: 'Questions 8–13: Note Completion',
          instructions:
            'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer:',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'RFDS Dental Services',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Challenges faced by RFDS dentists',
                lines: [
                  'Need to bring equipment including {{q:8}} for records',
                  'Aircraft used to carry equipment have restricted {{q:9}}',
                  'Problems offering some services, e.g., fitting {{q:10}}',
                  'People in remote areas are more likely to have infection in their mouth',
                ],
              },
              {
                subheading: 'Products supplied by RFDS dentists if necessary',
                lines: [
                  'RFDS provides {{q:11}} and {{q:12}} for regular use',
                  '{{q:13}} to limit dental accidents on the sports field',
                ],
              },
            ],
          },
          questions: [
            {
              number: 8,
              prompt:
                'Need to bring equipment including ___ for records',
              acceptedAnswers: ['computers'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3: "computers for keeping track of patients\' treatments".',
            },
            {
              number: 9,
              prompt:
                'Aircraft used to carry equipment have restricted ___',
              acceptedAnswers: ['space'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3: "the small planes that transport dentists have limited space".',
            },
            {
              number: 10,
              prompt: 'Problems offering some services, e.g., fitting ___',
              acceptedAnswers: ['dentures'],
              evidenceParagraph: 'Paragraph 4',
              explanation:
                'Paragraph 4: "not practical to make dentures available."',
            },
            {
              number: 11,
              prompt: 'RFDS provides ___ for regular use',
              acceptedAnswers: ['toothpaste', 'toothbrushes'],
              evidenceParagraph: 'Paragraph 6',
              explanation:
                'Paragraph 6: "toothpaste and toothbrushes... the RFDS supplies these."',
            },
            {
              number: 12,
              prompt: 'and ___ for regular use',
              acceptedAnswers: ['toothbrushes', 'toothpaste'],
              evidenceParagraph: 'Paragraph 6',
              explanation:
                'Paragraph 6: "toothpaste and toothbrushes... the RFDS supplies these."',
            },
            {
              number: 13,
              prompt: '___ to limit dental accidents on the sports field',
              acceptedAnswers: ['mouthguards'],
              evidenceParagraph: 'Paragraph 6',
              explanation:
                'Paragraph 6: "The RFDS also provides mouthguards for young sports players."',
            },
          ],
        },
      ],
    },
    {
      id: 't2-passage-2',
      partNumber: 2,
      title: 'How Do Plants Talk to Each Other?',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't2-p2-a',
          label: 'A',
          text: 'For centuries, plants were viewed as passive organisms, incapable of perception, communication, or intent. However, recent breakthroughs in plant neurobiology and ecology have shattered this static image. Research shows that plants possess sophisticated communication systems, sending and receiving signals through both the air and subterranean networks. Far from being isolated individuals, plants engage in complex social interactions, warning neighbors of impending threats, sharing vital resources, and even recognizing their own kin.',
        },
        {
          id: 't2-p2-b',
          label: 'B',
          text: 'One of the most well-documented modes of plant communication involves airborne chemical signals known as Volatile Organic Compounds (VOCs). When a plant is attacked by insect herbivores—such as caterpillars or aphids—it releases distinct chemical cocktails into the air. These airborne signals travel to neighboring plants of the same or even different species. Upon receiving these chemical warnings, neighboring plants immediately begin mounting their own defenses. They may synthesize toxic chemicals, produce bitter-tasting compounds to deter feeding, or release volatile signals that attract natural predators of the invading insects, effectively summoning a biological defense force.',
        },
        {
          id: 't2-p2-c',
          label: 'C',
          text: 'A classic example of airborne communication occurs in acacia trees across the African savanna. When giraffes begin browsing on acacia leaves, the trees respond by pumping high concentrations of tannin into their foliage, rendering the leaves unpalatable and toxic. Simultaneously, the damaged tree releases ethylene gas into the wind. Nearby acacia trees detect the ethylene signal and proactively boost tannin production in their leaves before the giraffes can reach them. Consequently, giraffes have adapted to feed downwind or travel significant distances between trees to avoid pre-defended foliage.',
        },
        {
          id: 't2-p2-d',
          label: 'D',
          text: 'Communication is not confined to the atmosphere; an intricate subterranean communication system exists beneath the forest floor. Roots are intimately connected through an extensive web of fungal threads known as mycorrhizal networks, often dubbed the "Wood Wide Web." These mutually beneficial fungal structures link the root systems of multiple individual trees and plant species across vast areas. Through these underground conduits, plants exchange carbon, nitrogen, phosphorus, and water.',
        },
        {
          id: 't2-p2-e',
          label: 'E',
          text: 'When a plant is infected by a fungal disease or attacked by pests, it transmits chemical alarm signals through the mycorrhizal network to neighboring, healthy plants. Experiments conducted with tomato plants demonstrated that when a central plant was infected with early blight, neighboring plants connected solely by underground fungal hyphae began producing defensive enzymes prior to any direct physical exposure to the disease. This subterranean warning system allows plant communities to build collective immunity against emerging environmental threats.',
        },
        {
          id: 't2-p2-f',
          label: 'F',
          text: 'In addition to defense, plants utilize root networks for resource allocation and kin recognition. Dominant canopy trees, often called "mother trees," use the mycorrhizal network to feed shaded young seedlings, transferring sugars to help them survive under the dark canopy. Furthermore, research indicates that plants can distinguish between roots of their own species and those of unrelated competitors. When growing near kin, plants restrict root competition, allowing shared space and resources; conversely, when encountering unrelated strangers, plants aggressively expand their root systems to capture available nutrients.',
        },
        {
          id: 't2-p2-g',
          label: 'G',
          text: 'Despite these remarkable findings, scientists caution against overly anthropomorphic interpretations. Plants do not possess central nervous systems or conscious intentionality. Instead, plant communication relies on evolved physiological feedback mechanisms and biochemical cascades. Nevertheless, understanding these intricate signaling networks is transforming agriculture and forestry. By cultivating crop varieties that maintain strong mycorrhizal associations and robust chemical signaling, farmers can reduce reliance on synthetic pesticides and build resilient, self-protecting agricultural ecosystems.',
        },
      ],
      questionGroups: [
        {
          id: 't2-p2-g1',
          questionRange: { start: 14, end: 20 },
          type: 'matching_headings',
          title: 'Questions 14–20: Matching Headings',
          instructions:
            'Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            {
              key: 'i',
              text: 'Subterranean warning signals via fungal connections',
            },
            {
              key: 'ii',
              text: 'Airborne chemical defense and summoning natural predators',
            },
            {
              key: 'iii',
              text: 'Practical applications of plant signaling in farming',
            },
            {
              key: 'iv',
              text: 'Overturning the traditional view of plants as passive',
            },
            {
              key: 'v',
              text: 'Resource sharing and kin recognition among connected roots',
            },
            { key: 'vi', text: 'Chemical signaling in African acacia trees' },
            { key: 'vii', text: 'The underground web linking plant roots' },
          ],
          questions: [
            {
              number: 14,
              prompt: 'Paragraph A',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'A',
              explanation:
                'Overturning the traditional view of plants as passive',
            },
            {
              number: 15,
              prompt: 'Paragraph B',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'B',
              explanation:
                'Airborne chemical defense and summoning natural predators',
            },
            {
              number: 16,
              prompt: 'Paragraph C',
              acceptedAnswers: ['vi'],
              evidenceParagraph: 'C',
              explanation: 'Chemical signaling in African acacia trees',
            },
            {
              number: 17,
              prompt: 'Paragraph D',
              acceptedAnswers: ['vii'],
              evidenceParagraph: 'D',
              explanation: 'The underground web linking plant roots',
            },
            {
              number: 18,
              prompt: 'Paragraph E',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'E',
              explanation:
                'Subterranean warning signals via fungal connections',
            },
            {
              number: 19,
              prompt: 'Paragraph F',
              acceptedAnswers: ['v'],
              evidenceParagraph: 'F',
              explanation:
                'Resource sharing and kin recognition among connected roots',
            },
            {
              number: 20,
              prompt: 'Paragraph G',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'G',
              explanation: 'Practical applications of plant signaling in farming',
            },
          ],
        },
        {
          id: 't2-p2-g2',
          questionRange: { start: 21, end: 23 },
          type: 'sentence_completion',
          title: 'Questions 21–23: Sentence Completion',
          instructions:
            'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Sentence Completion',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  '21. When attacked by herbivores, plants emit airborne chemicals known as {{q:21}}.',
                  '22. Giraffes often travel downwind because damaged acacia trees release {{q:22}} gas.',
                  '23. The subterranean network of roots and fungal threads is frequently referred to as the {{q:23}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 21,
              prompt:
                'When attacked by herbivores, plants emit airborne chemicals known as ___.',
              acceptedAnswers: ['Volatile Organic Compounds', 'VOCs'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "airborne chemical signals known as Volatile Organic Compounds (VOCs)."',
            },
            {
              number: 22,
              prompt:
                'Giraffes often travel downwind because damaged acacia trees release ___ gas.',
              acceptedAnswers: ['ethylene'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "the damaged tree releases ethylene gas into the wind."',
            },
            {
              number: 23,
              prompt:
                'The subterranean network of roots and fungal threads is frequently referred to as the ___.',
              acceptedAnswers: ['Wood Wide Web'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: \'mycorrhizal networks, often dubbed the "Wood Wide Web."\'',
            },
          ],
        },
        {
          id: 't2-p2-g3',
          questionRange: { start: 24, end: 26 },
          type: 'true_false_not_given',
          title: 'Questions 24–26: True / False / Not Given',
          instructions:
            'In boxes 24–26 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 24,
              prompt:
                'Tomato plants connected by fungal networks can prepare defenses before disease reaches them.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: tomato plants produced defensive enzymes prior to direct physical exposure.',
            },
            {
              number: 25,
              prompt:
                'Mother trees transfer sugars only to seedlings that belong to their own species.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F does not specify whether mother trees feed only seedlings of their own species.',
            },
            {
              number: 26,
              prompt:
                'Scientists believe plants have a central nervous system similar to animals.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'G',
              explanation:
                'Paragraph G: "Plants do not possess central nervous systems or conscious intentionality."',
            },
          ],
        },
      ],
    },
    {
      id: 't2-passage-3',
      partNumber: 3,
      title: '200 Years of Australian Landscapes at the Royal Academy in London',
      subtitle:
        'This exhibition promises to chart the evolution of a nation through its art, but not everyone agrees with the reasons behind the choice of artwork.',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't2-p3-a',
          label: 'A',
          text: 'For the casual viewer, the exhibition of landscapes, Australia, selected by the Royal Academy of Art will be a spectacular guide through Australian art history. Included in the exhibition are a range of artists and styles, dating from the earliest days of colonial art and progressing through expressionism and modernism to the artists of the 20th century, culminating with the current generation of Australian artists. It is hardly surprising, then, that this results in a flexible, wide-ranging notion of landscape.',
        },
        {
          id: 't2-p3-b',
          label: 'B',
          text: "But this landmark exhibition gives rise to some questions, and perhaps problems, regarding Britain’s relationship with its former colony. By choosing a style of painting at which British artists excel, the Academy could be seen as inviting criticism that hints at a telling attitude towards art by comparison. But it is the very theme of landscape painting that makes this a controversial selection. To consider it condescending is perhaps too strong, but for Joanna Mendelssohn, Australian critic and Associate Professor at the University of NSW’s College of Fine Arts (COFA), there is a suggestion that British artistic values have directed this exhibition, rather than allowing Australia the freedom to demonstrate its maturity.",
        },
        {
          id: 't2-p3-c',
          label: 'C',
          text: 'What Mendelssohn found surprising about the exhibition was the underlying rules for the selection of works seemed to have been so conservative. Since the landscape is a very strong British artistic theme, it appeared to her that when the British looked to the art of a former colony, there was a tendency for them to think that those colonies would continue to be like the British themselves. In reviewing Australian art, the British insisted on looking at the genre of landscape painting.',
        },
        {
          id: 't2-p3-d',
          label: 'D',
          text: "Because of colonial ties, it was inevitable during Australian art’s formative years that it would reflect Britain’s devotion to the beloved landscape before its own character and idiosyncrasies took shape. And while Mendelssohn’s concern over the exhibition’s conventional selection is valid, the Academy is nevertheless embracing the peculiarities of Australian art from the mid-19th century onward, albeit within the boundaries of landscape.",
        },
        {
          id: 't2-p3-e',
          label: 'E',
          text: "Australia is curated by Kathleen Soriano, director of exhibitions at the Royal Academy. ‘Certainly the influence of English, French or German art is much more evident in the early periods, in the early 1800s to mid-1800s,’ she says. ‘What I wanted to show was how Australian art develops a real distinctiveness, associated with the landscape and the light.’",
        },
        {
          id: 't2-p3-f',
          label: 'F',
          text: "The fusion of ‘tradition’ of the European kind with something more specifically Australian, and often personal, is crucial to the exhibition and extends particularly to some of the more contemporary artists involved. Sydney-born video artist Shaun Gladwell is a good example of this. Gladwell’s most famous piece, which is featured in the exhibition, is Storm Sequence (2000), a video of Gladwell skateboarding on the Bondi seafront as one of Sydney’s signature brutal storms lingers offshore. It is his acknowledgment of landscape (or seascape) tradition, coloured by Gladwell’s own individualism. ‘To exhibit my work in this show might make some sense because I was interested in Turner and the idea of atmosphere affecting vision, something I was really interested in around the time of Storm Sequence. I was thinking about this tradition of Romantic landscape, but I wanted to make it personal,’ says Gladwell. But he didn’t want to just embark on borrowing imagery from elsewhere. He wanted to bring it to his experience and his world through skateboarding and beach culture.",
        },
        {
          id: 't2-p3-g',
          label: 'G',
          text: 'So while it may seem narrow for Britain to reduce Australian art to the genre of landscape, there can be little denying that British landscape painting is still relevant to a current generation of Australian practitioners, however indirectly.',
        },
        {
          id: 't2-p3-h',
          label: 'H',
          text: "Visitors to the exhibition encounter Australian Aboriginal art first, the idea being that these works warrant a prominent position because they were ‘first’. Over the last couple of decades, London has hosted many successful exhibitions of Aboriginal art in smaller spaces, but for Soriano, Australia represents an opportunity to place such art within the context of new relationships to the art of the settlers and white Australia. ‘One of the reasons landscape was seen as being the right theme was because Australian art started in and on the landscape,’ she says. ‘[The exhibition] is a beautiful meshing of the two different kinds of art that allowed me to bring them together comfortably and honestly with this theme. It was important for me to present Indigenous art to audiences, and I felt it was most accurate to be seen as part of Australian art history, rather than a separate exhibition of its own.’",
        },
        {
          id: 't2-p3-i',
          label: 'I',
          text: "Meanwhile, Australian critic Mendelssohn also points out that London is increasingly less important to today’s generation of artists, and this somewhat weakens the ceremony surrounding the exhibition in London. ‘China is the most important art market in the world,’ she says. ‘If you’ve made it in Shanghai, you’ve made it. The world has changed. My students in Australia, who come from all over the world, really want to see Venice Biennale and Art Basel, but they’re less interested in going to London. When I was growing up, London was the destination, and then when I was at university all the smart young things wanted to go to New York,’ she added. ‘Now they want to go everywhere. There’s no such thing as the centre and the periphery like there used to be. It’s much more complicated.’",
        },
      ],
      questionGroups: [
        {
          id: 't2-p3-g1',
          questionRange: { start: 27, end: 31 },
          type: 'yes_no_not_given',
          title: 'Questions 27–31: Yes / No / Not Given',
          instructions:
            'In boxes 27–31 on your answer sheet, write: YES if the statement agrees with the claims of the writer; NO if the statement contradicts the claims of the writer; NOT GIVEN if it is impossible to say what the writer thinks about this.',
          questions: [
            {
              number: 27,
              prompt:
                'As expected, the artworks chosen for the exhibition reflect a narrow interpretation of landscape.',
              acceptedAnswers: ['NO'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "It is hardly surprising, then, that this results in a flexible, wide-ranging notion of landscape."',
            },
            {
              number: 28,
              prompt:
                'The Academy rejected Australian suggestions for the subject of the exhibition.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'B',
              explanation:
                'The text does not mention any Australian suggestions being rejected by the Academy.',
            },
            {
              number: 29,
              prompt:
                'The colonial relationship meant that early Australian landscape painting followed the traditions of English landscape painting.',
              acceptedAnswers: ['YES'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "inevitable during Australian art’s formative years that it would reflect Britain’s devotion..."',
            },
            {
              number: 30,
              prompt:
                'The exhibition reflects the fact that Australian art developed its own particular qualities.',
              acceptedAnswers: ['YES'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "...embracing the peculiarities of Australian art from the mid-19th century onward".',
            },
            {
              number: 31,
              prompt:
                'Contemporary Australian artists have generally rejected British landscape traditions.',
              acceptedAnswers: ['NO'],
              evidenceParagraph: 'G',
              explanation:
                'Paragraph G: "...British landscape painting is still relevant to a current generation of Australian practitioners, however indirectly."',
            },
          ],
        },
        {
          id: 't2-p3-g2',
          questionRange: { start: 32, end: 36 },
          type: 'multiple_choice_single',
          title: 'Questions 32–36: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, C, or D:',
          questions: [
            {
              number: 32,
              prompt: "What is the writer's main point in the second paragraph?",
              options: [
                {
                  key: 'A',
                  text: 'Australian landscape painting derives from the British tradition.',
                },
                {
                  key: 'B',
                  text: 'Australian landscape painting is more highly regarded than British.',
                },
                {
                  key: 'C',
                  text: 'Britain is still imposing its principles on Australian art.',
                },
                {
                  key: 'D',
                  text: 'British art cannot be compared to Australian art.',
                },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: British artistic values have directed this exhibition.',
            },
            {
              number: 33,
              prompt: 'What does Joanna Mendelssohn find surprising?',
              options: [
                {
                  key: 'A',
                  text: 'Modern Australian landscape painting has great variety.',
                },
                {
                  key: 'B',
                  text: 'The guidelines for the choice of work were very traditional.',
                },
                {
                  key: 'C',
                  text: 'Landscape painting remains a popular subject for British artists.',
                },
                {
                  key: 'D',
                  text: 'The British find the Australian landscape unsuitable as a subject.',
                },
              ],
              acceptedAnswers: ['B'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: underlying rules for the selection of works seemed to have been so conservative.',
            },
            {
              number: 34,
              prompt:
                "Shaun Gladwell's work is included in the exhibition because it:",
              options: [
                {
                  key: 'A',
                  text: 'adopts a subjective approach to depicting the landscape.',
                },
                {
                  key: 'B',
                  text: 'skateboarding is an inspiration to many Australian artists.',
                },
                {
                  key: 'C',
                  text: 'storms are a significant feature in the Australian landscape.',
                },
                {
                  key: 'D',
                  text: 'Bondi is an iconic Australian location.',
                },
              ],
              acceptedAnswers: ['A'],
              evidenceParagraph: 'F',
              explanation:
                "Paragraph F: coloured by Gladwell's own individualism / subjective approach.",
            },
            {
              number: 35,
              prompt:
                'What was the reason for Soriano including Aboriginal art in the exhibition?',
              options: [
                {
                  key: 'A',
                  text: 'It is not well known in London art circles.',
                },
                {
                  key: 'B',
                  text: 'Aboriginal landscape painting influenced Australian settlers.',
                },
                {
                  key: 'C',
                  text: 'It is part of the Australian art tradition and not independent of it.',
                },
                {
                  key: 'D',
                  text: 'Modern Aboriginal painting deals with changes to the landscape.',
                },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'H',
              explanation:
                'Paragraph H: most accurate to be seen as part of Australian art history, rather than a separate exhibition.',
            },
            {
              number: 36,
              prompt:
                'By referring to China, Mendelssohn is making the point that:',
              options: [
                {
                  key: 'A',
                  text: 'having an exhibition in London is not as important as it used to be.',
                },
                {
                  key: 'B',
                  text: 'young artists in Britain are not interested in Australian art.',
                },
                {
                  key: 'C',
                  text: 'art from Shanghai is more important than Australian art.',
                },
                {
                  key: 'D',
                  text: 'New York is still a preferred destination for young artists.',
                },
              ],
              acceptedAnswers: ['A'],
              evidenceParagraph: 'I',
              explanation:
                'Paragraph I: London is increasingly less important to today’s generation of artists.',
            },
          ],
        },
        {
          id: 't2-p3-g3',
          questionRange: { start: 37, end: 40 },
          type: 'matching_sentence_endings',
          title: 'Questions 37–40: Matching Sentence Endings',
          instructions:
            'Complete each sentence with the correct ending, A–F, below:',
          sharedOptions: [
            {
              key: 'A',
              text: 'reflects the mood created by the natural environment.',
            },
            {
              key: 'B',
              text: 'demonstrates that the dominant art form in Australia is landscape painting.',
            },
            {
              key: 'C',
              text: 'demonstrates an understanding of the historical importance of the land.',
            },
            { key: 'D', text: 'showcases a very small number of artists.' },
            { key: 'E', text: 'demonstrates a strong European flavour.' },
            {
              key: 'F',
              text: 'shows an acceptance of the unique qualities of Australian art.',
            },
          ],
          questions: [
            {
              number: 37,
              prompt:
                'In spite of its conservatism, the Royal Academy exhibition ___',
              acceptedAnswers: ['F'],
              evidenceParagraph: 'D',
              explanation:
                'shows an acceptance of the unique qualities of Australian art',
            },
            {
              number: 38,
              prompt: 'Australian art of the early to mid-1800s ___',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'E',
              explanation: 'demonstrates a strong European flavour',
            },
            {
              number: 39,
              prompt:
                'The modern work by Gladwell chosen for the exhibition ___',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'F',
              explanation:
                'reflects the mood created by the natural environment',
            },
            {
              number: 40,
              prompt: 'Including Aboriginal art in the exhibition ___',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'H',
              explanation:
                'demonstrates an understanding of the historical importance of the land',
            },
          ],
        },
      ],
    },
  ],
};
