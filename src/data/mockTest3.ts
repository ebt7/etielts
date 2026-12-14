import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_3: ReadingTest = {
  id: 'ielts-reading-test-3',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 3',
  sourceLabel: 'Passage.pdf (Passages 7–9)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't3-passage-1',
      partNumber: 1,
      title: 'Mark Strizic: A Career of an Australian Photographer',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't3-p1-a',
          label: 'A',
          text: 'Mark Strizic was born in Berlin in 1931 and spent his early childhood in Germany and Zagreb, Croatia, before fleeing Europe with his family during World War II. Arriving in Melbourne, Australia, in 1950 as a refugee, Strizic initially studied physics at the Melbourne Technical College (now RMIT University). Although he lacked formal artistic training, his scientific background fostered a precise understanding of optics and light, which eventually led him to pursue photography full-time in 1957.',
        },
        {
          id: 't3-p1-b',
          label: 'B',
          text: 'During the late 1950s and 1960s, Melbourne was experiencing a period of intense post-war modernization and industrial growth. Strizic began documenting this dramatic urban transformation. Rather than focusing solely on traditional landscape views, he turned his lens toward the rapidly changing cityscape, capturing the demolition of Victorian-era structures and the rise of modernist glass and steel skyscrapers. His distinctive style featured high-contrast black-and-white images, strong geometric compositions, and a dramatic play of light and shade.',
        },
        {
          id: 't3-p1-c',
          label: 'C',
          text: "Strizic's work soon caught the attention of leading modernist architects, including Robin Boyd, Roy Grounds, and Frederick Romberg. Unlike traditional architectural photographers of the era who presented buildings as pristine, isolated, and static objects free of human presence, Strizic integrated people, traffic, and weather into his photographs. He viewed architecture as an active backdrop to daily human life, showcasing how inhabitants interacted with built environments.",
        },
        {
          id: 't3-p1-d',
          label: 'D',
          text: 'By the mid-1960s, Strizic expanded his repertoire into color photography and artistic portraiture. He developed close friendships with prominent Australian visual artists, including Arthur Boyd, Clifton Pugh, and Albert Tucker, creating intimate portraits that reflected their creative personalities. Furthermore, Strizic experimented with darkroom techniques, pushing the boundaries of photographic grain, solarization, and multiple exposures to create expressive, almost painterly abstractions.',
        },
        {
          id: 't3-p1-e',
          label: 'E',
          text: 'In 1968, Strizic achieved a major milestone when he became the first photographer to be honored with a solo exhibition at the National Gallery of Victoria (NGV). This exhibition signaled a crucial shift in Australian cultural history, elevating photography from a commercial craft to a recognized fine art medium. Throughout his five-decade career, Strizic published several influential books on Australian architecture and urban design.',
        },
        {
          id: 't3-p1-f',
          label: 'F',
          text: "Today, Mark Strizic is remembered as one of Australia’s most influential 20th-century photographers. His extensive archive of negatives and prints is preserved in major cultural institutions, including the State Library of Victoria and the National Gallery of Australia. His work provides an invaluable historical record of Melbourne's mid-century identity and remains a testament to his unique vision of light, space, and human activity.",
        },
      ],
      questionGroups: [
        {
          id: 't3-p1-g1',
          questionRange: { start: 1, end: 5 },
          type: 'matching_information',
          title: 'Questions 1–5: Matching Information',
          instructions:
            'Which paragraph contains the following information? Write the correct letter, A–F, in boxes 1–5 on your answer sheet.',
          sharedOptions: [
            { key: 'A', text: 'Paragraph A' },
            { key: 'B', text: 'Paragraph B' },
            { key: 'C', text: 'Paragraph C' },
            { key: 'D', text: 'Paragraph D' },
            { key: 'E', text: 'Paragraph E' },
            { key: 'F', text: 'Paragraph F' },
          ],
          questions: [
            {
              number: 1,
              prompt:
                'A reference to Strizic being the first photographer awarded a dedicated solo show at a national gallery.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "first photographer to be honored with a solo exhibition at the National Gallery of Victoria"',
            },
            {
              number: 2,
              prompt:
                'An explanation of how Strizic’s educational background influenced his understanding of photography.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "studied physics... scientific background fostered a precise understanding of optics and light"',
            },
            {
              number: 3,
              prompt:
                'Details of how Strizic’s architectural photos differed from conventional practices by including human presence.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "integrated people, traffic, and weather into his photographs... unlike traditional architectural photographers"',
            },
            {
              number: 4,
              prompt:
                'Mention of the public archives where Strizic’s historical work is currently preserved.',
              acceptedAnswers: ['F'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "preserved in major cultural institutions, including the State Library of Victoria..."',
            },
            {
              number: 5,
              prompt:
                'A description of the urban transformations occurring in Melbourne during the post-war era.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "Melbourne was experiencing a period of intense post-war modernization... dramatic urban transformation"',
            },
          ],
        },
        {
          id: 't3-p1-g2',
          questionRange: { start: 6, end: 9 },
          type: 'true_false_not_given',
          title: 'Questions 6–9: True / False / Not Given',
          instructions:
            'In boxes 6–9 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 6,
              prompt:
                'Mark Strizic completed a formal degree in fine arts before becoming a professional photographer.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "he lacked formal artistic training"',
            },
            {
              number: 7,
              prompt:
                'Architectural photographers prior to Strizic usually excluded people from their building shots.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "traditional architectural photographers... presented buildings as pristine, isolated... free of human presence"',
            },
            {
              number: 8,
              prompt:
                'Strizic refused to work with color photography throughout his career.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "expanded his repertoire into color photography"',
            },
            {
              number: 9,
              prompt:
                'Strizic created portraits of famous Australian painters.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "creating intimate portraits" of artists like Arthur Boyd, Clifton Pugh',
            },
          ],
        },
        {
          id: 't3-p1-g3',
          questionRange: { start: 10, end: 13 },
          type: 'summary_completion',
          title: 'Questions 10–13: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: "Strizic's Style and Contribution",
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Strizic arrived in Melbourne as a {{q:10}} in 1950. In his architectural photography, he became famous for capturing buildings as part of dynamic human environments, using strong geometric patterns and dramatic {{q:11}} and shade. In addition to architectural shots, he experimented in the darkroom with techniques like {{q:12}} and multiple exposures. His 1968 exhibition at the NGV helped establish photography as a recognized {{q:13}} medium in Australia.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 10,
              prompt: 'Strizic arrived in Melbourne as a ___ in 1950.',
              acceptedAnswers: ['refugee'],
              evidenceParagraph: 'A',
              explanation: 'Paragraph A: "arriving in Melbourne... as a refugee"',
            },
            {
              number: 11,
              prompt: 'dramatic ___ and shade.',
              acceptedAnswers: ['light'],
              evidenceParagraph: 'B',
              explanation: 'Paragraph B: "dramatic play of light and shade"',
            },
            {
              number: 12,
              prompt: 'with techniques like ___ and multiple exposures.',
              acceptedAnswers: ['solarization'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "techniques... solarization and multiple exposures"',
            },
            {
              number: 13,
              prompt: 'as a recognized ___ medium in Australia.',
              acceptedAnswers: ['fine art'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "elevating photography from a commercial craft to a recognized fine art medium"',
            },
          ],
        },
      ],
    },
    {
      id: 't3-passage-2',
      partNumber: 2,
      title: "Australia's Cane Toad Problem",
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't3-p2-a',
          label: 'A',
          text: 'In 1935, Australian sugar cane farmers were facing a devastating crisis. Grey-backed cane beetles and French’s cane beetles were destroying vast tracts of sugar cane crops in tropical North Queensland. Desperate for a solution, agricultural authorities turned to biological control. They imported 102 specimens of the cane toad (Bufo marinus, now classified as Rhinella marina) from Hawaii, where the species had been successfully introduced to control beetles. The toads were bred in captivity and released into Queensland’s cane fields with high expectations that they would eradicate the insect pests.',
        },
        {
          id: 't3-p2-b',
          label: 'B',
          text: 'However, the biological control experiment proved to be a catastrophic failure. The agricultural scientists had overlooked fundamental ecological behaviors. Cane beetles inhabit the upper leaves and stalks of mature sugar cane plants, whereas cane toads are ground-dwelling amphibians that cannot climb. Furthermore, the beetles were active during the day, while the toads were nocturnal feeders. Instead of consuming the targeted beetles, the cane toads preyed on native insects, frogs, and small invertebrates, doing virtually nothing to protect the sugar cane crops.',
        },
        {
          id: 't3-p2-c',
          label: 'C',
          text: 'Worse still, the environmental conditions of northern Australia proved ideal for the cane toad’s explosive population growth. A single female cane toad can lay up to 30,000 eggs twice a year in almost any body of water, including brackish ditches. The eggs hatch into toxic tadpoles within 48 hours, developing rapidly into toadlets. Lacking natural predators, diseases, or parasites in Australia to keep their numbers in check, the toad population rapidly surged from a few hundred into hundreds of millions.',
        },
        {
          id: 't3-p2-d',
          label: 'D',
          text: 'The most devastating impact of the cane toad invasion has been on Australia’s unique native fauna. Cane toads possess large parotoid glands behind their eyes that secrete a deadly cocktail of cardio-toxins known as bufotoxin. When native Australian predators—unaware of the lethal threat—attempt to bite or swallow a cane toad, the released poison causes rapid cardiac arrest and death within minutes. Apex predators such as the northern quoll, goannas, black snakes, and freshwater crocodiles have suffered dramatic population crashes exceeding 90 percent in newly invaded regions.',
        },
        {
          id: 't3-p2-e',
          label: 'E',
          text: 'Over the past eight decades, cane toads have expanded their territory far beyond Queensland, spreading westward across the Northern Territory and invading the Kimberley region of Western Australia. Researchers have discovered that the front-line "invader" toads are evolving longer, stronger legs, enabling them to travel up to 60 kilometers per year—significantly faster than their ancestors.',
        },
        {
          id: 't3-p2-f',
          label: 'F',
          text: 'Scientists and conservationists are employing innovative strategies to combat the menace. Researchers at the University of Sydney have developed traps using toad pheromones to attract and catch tadpoles before they mature. Additionally, scientists are training native predators through "conditioned taste aversion"—feeding juvenile quolls small, non-lethal doses of toad meat laced with nausea-inducing chemicals. When these quolls recover, they associate the smell and taste of cane toads with illness and avoid attacking adult toads in the wild. While total eradication remains impossible, these targeted interventions offer hope for preserving Australia\'s vulnerable wildlife.',
        },
      ],
      questionGroups: [
        {
          id: 't3-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'true_false_not_given',
          title: 'Questions 14–19: True / False / Not Given',
          instructions:
            'In boxes 14–19 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 14,
              prompt:
                'Cane toads were brought to Australia from South America in 1935.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A specifies they were imported from Hawaii, not South America.',
            },
            {
              number: 15,
              prompt:
                'Cane beetles live primarily on the ground beneath sugar cane plants.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: beetles live on upper leaves and stalks, whereas toads are ground-dwelling.',
            },
            {
              number: 16,
              prompt:
                'Female cane toads can produce tens of thousands of eggs in a single clutch.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: single female can lay up to 30,000 eggs.',
            },
            {
              number: 17,
              prompt:
                'The poison secreted by cane toads affects native Australian predators within a short time.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: poison causes cardiac arrest within minutes.',
            },
            {
              number: 18,
              prompt:
                'Invading cane toads on the front lines have developed shorter legs than earlier generations.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: invader toads are evolving longer legs, not shorter.',
            },
            {
              number: 19,
              prompt:
                'Conditioned taste aversion has successfully eliminated all cane toads in Western Australia.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: total eradication remains impossible.',
            },
          ],
        },
        {
          id: 't3-p2-g2',
          questionRange: { start: 20, end: 23 },
          type: 'summary_completion',
          title: 'Questions 20–23: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The Cane Toad Failure and Environmental Impact',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'The attempt to use cane toads as a {{q:20}} against sugar cane beetles failed because the toads could not climb and fed at night. Instead of eating beetles, toads fed on native species and reproduced rapidly. Cane toads protect themselves using glands that release {{q:21}}, a toxin that kills predators by causing {{q:22}}. To help protect native animals like quolls, scientists use non-lethal bait to create {{q:23}} so animals learn to avoid toads in the wild.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 20,
              prompt: 'The attempt to use cane toads as a ___',
              acceptedAnswers: ['biological control'],
              evidenceParagraph: 'A & B',
            },
            {
              number: 21,
              prompt: 'glands that release ___',
              acceptedAnswers: ['bufotoxin'],
              evidenceParagraph: 'D',
            },
            {
              number: 22,
              prompt: 'a toxin that kills predators by causing ___',
              acceptedAnswers: ['cardiac arrest'],
              evidenceParagraph: 'D',
            },
            {
              number: 23,
              prompt: 'scientists use non-lethal bait to create ___',
              acceptedAnswers: ['conditioned taste aversion'],
              evidenceParagraph: 'F',
            },
          ],
        },
        {
          id: 't3-p2-g3',
          questionRange: { start: 24, end: 26 },
          type: 'multiple_choice_single',
          title: 'Questions 24–26: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, C, or D:',
          questions: [
            {
              number: 24,
              prompt:
                'Why did cane toads fail to control the cane beetle population?',
              options: [
                {
                  key: 'A',
                  text: 'The toads were too small to eat the beetles.',
                },
                {
                  key: 'B',
                  text: 'The beetles inhabited high plant stalks while toads remained on the ground.',
                },
                {
                  key: 'C',
                  text: 'The sugar cane fields were too dry for the toads to survive.',
                },
                {
                  key: 'D',
                  text: 'The toads were eaten by native Australian birds.',
                },
              ],
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
            },
            {
              number: 25,
              prompt:
                'What adaptation has allowed cane toads to spread faster in recent years?',
              options: [
                { key: 'A', text: 'Thicker skin to withstand heat.' },
                {
                  key: 'B',
                  text: 'Stronger toxins in their parotoid glands.',
                },
                {
                  key: 'C',
                  text: 'Longer legs that increase movement speed.',
                },
                { key: 'D', text: 'The ability to fly short distances.' },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'E',
            },
            {
              number: 26,
              prompt:
                'What is the main purpose of tadpole traps mentioned in Paragraph F?',
              options: [
                {
                  key: 'A',
                  text: 'To collect toad meat for human consumption.',
                },
                {
                  key: 'B',
                  text: 'To use synthetic chemicals to kill fish.',
                },
                {
                  key: 'C',
                  text: 'To lure and capture tadpoles using pheromones.',
                },
                {
                  key: 'D',
                  text: 'To test new antibiotics on amphibians.',
                },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'F',
            },
          ],
        },
      ],
    },
    {
      id: 't3-passage-3',
      partNumber: 3,
      title: 'The Mystery of the Voynich Manuscript',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't3-p3-a',
          label: 'A',
          text: "The Voynich Manuscript is often described as the world's most mysterious book. It is an illustrated hand-written codex written in an unknown writing system, referred to by cryptographers as 'Voynichise'. The manuscript is named after Wilfrid Voynich, a Polish-Samogitian book dealer who purchased the ancient document in 1912 at the Villa Mondragone in Italy. Since its discovery, the manuscript has been intensively studied by numerous professional and amateur cryptographers, including American and British codebreakers from both World War I and World War II. Yet, despite centuries of effort, no one has succeeded in deciphering the text or identifying the origin of its strange script.",
        },
        {
          id: 't3-p3-b',
          label: 'B',
          text: 'In 2009, researchers at the University of Arizona conducted radiocarbon dating tests on small samples of the vellum (animal skin parchment) taken from the manuscript. The results conclusively dated the parchment to between 1404 and 1438, placing its creation firmly in the early 15th century during the Italian Renaissance. Further scientific testing of the ink used throughout the manuscript revealed that it was consistent with medieval recipes of that period, ruling out modern forgery of the physical materials. However, while the physical parchment and ink are proven to be medieval, scholars remain divided on whether the writing itself was inscribed at the time of manufacture or added at a later date.',
        },
        {
          id: 't3-p3-c',
          label: 'C',
          text: [
            'The manuscript consists of roughly 240 pages, though some pages are missing. Almost every page contains detailed illustrations, which scientists use to categorize the text into distinct sections based on topic:',
            '• Herbal: Drawings of unfamiliar plants and roots, most of which do not match known earthly species.',
            '• Astronomical: Circular diagrams containing suns, moons, and stars, along with zodiac symbols such as fish (Pisces), a bull (Taurus), and an archer (Sagittarius).',
            '• Biological: Illustrations showing tiny naked women bathing in interconnected tubes and pools filled with green or blue liquid.',
            '• Pharmaceutical: Drawings of plant parts alongside jars and vessels used by medieval apothecaries.',
            '• Recipes: Short paragraphs separated by star-like bullets, thought to be instructions or recipes.',
          ].join('\n'),
        },
        {
          id: 't3-p3-d',
          label: 'D',
          text: "Over the decades, multiple theories have been proposed regarding the nature of the manuscript. One early theory championed by William Newbold, a professor of philosophy, suggested that the manuscript was written by the 13th-century English philosopher and friar Roger Bacon. Newbold claimed to have discovered a microscopic code within the letters that revealed advanced scientific knowledge of microscopic cells and telescope optics. However, his theory was later completely discredited by cryptographer John Manly, who proved that Newbold's method relied on selective interpretation and imagination rather than consistent mathematical rules.",
        },
        {
          id: 't3-p3-e',
          label: 'E',
          text: 'Another prominent theory proposes that the manuscript is an elaborate hoax created to profit from wealthy collectors. In 2003, computer scientist Gordon Rugg demonstrated that text with characteristics identical to Voynichise could be generated using a 16th-century encoding tool called a Cardan grille combined with a matrix of prefix, root, and suffix syllables. Rugg argued that the manuscript could have been fabricated by the Elizabethan alchemist Edward Kelley to fool Emperor Rudolf II of Germany, who reportedly purchased the book for a massive sum of gold.',
        },
        {
          id: 't3-p3-f',
          label: 'F',
          text: "Conversely, modern linguists like Dr. Stephen Bax argued that the text is not a hoax or a complex code, but rather a script of a lost or extinct natural language—possibly an Asian or Near Eastern dialect that lacked a standard writing system. Dr. Bax identified several plant names (such as coriander and hellebore) next to their respective drawings by comparing the text with medieval Arabic manuscripts. While research continues using artificial intelligence and natural language processing models, the Voynich Manuscript remains one of history's greatest unsolved linguistic enigmas, residing securely in Yale University’s Beinecke Rare Book and Manuscript Library.",
        },
      ],
      questionGroups: [
        {
          id: 't3-p3-g1',
          questionRange: { start: 27, end: 30 },
          type: 'true_false_not_given',
          title: 'Questions 27–30: True / False / Not Given',
          instructions:
            'In boxes 27–30 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 27,
              prompt:
                'The Voynich Manuscript was named after the Italian town where it was bought in 1912.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "named after Wilfrid Voynich, a Polish-Samogitian book dealer", not the town.',
            },
            {
              number: 28,
              prompt:
                'Radiocarbon testing confirmed that the vellum was created in the early 15th century.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "dated the parchment to between 1404 and 1438, placing its creation firmly in the early 15th century"',
            },
            {
              number: 29,
              prompt:
                'Most of the plants depicted in the Herbal section can be easily identified in modern botanical books.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "most of which do not match known earthly species"',
            },
            {
              number: 30,
              prompt:
                'Chemical analysis of the ink showed that it was manufactured in the 20th century.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "consistent with medieval recipes... ruling out modern forgery"',
            },
          ],
        },
        {
          id: 't3-p3-g2',
          questionRange: { start: 31, end: 34 },
          type: 'matching_features',
          title: 'Questions 31–34: Matching List of People',
          instructions:
            'Match each statement with the correct person (A–E) below. Write the correct letter in boxes 31–34:',
          sharedOptions: [
            { key: 'A', text: 'Wilfrid Voynich' },
            { key: 'B', text: 'William Newbold' },
            { key: 'C', text: 'John Manly' },
            { key: 'D', text: 'Gordon Rugg' },
            { key: 'E', text: 'Stephen Bax' },
          ],
          questions: [
            {
              number: 31,
              prompt:
                'Proved that an earlier theory about Roger Bacon’s authorship was inaccurate and flawed.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'D',
              explanation:
                "John Manly proved Newbold's theory was completely discredited.",
            },
            {
              number: 32,
              prompt:
                'Claimed that the text could represent a natural language by matching plant names with Arabic texts.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'F',
              explanation:
                'Dr. Stephen Bax identified plant names by comparing with Arabic manuscripts.',
            },
            {
              number: 33,
              prompt:
                'Used computer models to show how the manuscript could have been forged as a hoax.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'E',
              explanation:
                'Gordon Rugg demonstrated text could be generated as a hoax using a Cardan grille.',
            },
            {
              number: 34,
              prompt:
                'Proposed that the manuscript contained hidden scientific findings by Roger Bacon.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'D',
              explanation:
                'William Newbold suggested Roger Bacon wrote it with hidden microscopic codes.',
            },
          ],
        },
        {
          id: 't3-p3-g3',
          questionRange: { start: 35, end: 40 },
          type: 'summary_completion',
          title: 'Questions 35–40: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The Structure and Origin of the Manuscript',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'The Voynich Manuscript contains approximately 240 pages featuring unusual text and detailed illustrations. Scientific tests on the {{q:35}} used for pages dated the material between 1404 and 1438. The illustrations allow researchers to divide the book into sections, such as astronomical diagrams containing {{q:36}} symbols, and a biological section depicting women in pools filled with colorful {{q:37}}. While some scholars once believed the book was created by {{q:38}}, others argue it was a hoax created by Edward Kelley for {{q:39}}. Today, the original manuscript is kept at Yale University’s {{q:40}} Library.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 35,
              prompt: 'Scientific tests on the ___ used for pages',
              acceptedAnswers: ['vellum', 'parchment'],
              evidenceParagraph: 'B',
            },
            {
              number: 36,
              prompt: 'astronomical diagrams containing ___ symbols',
              acceptedAnswers: ['zodiac'],
              evidenceParagraph: 'C',
            },
            {
              number: 37,
              prompt: 'women in pools filled with colorful ___',
              acceptedAnswers: ['liquid'],
              evidenceParagraph: 'C',
            },
            {
              number: 38,
              prompt: 'believed the book was created by ___',
              acceptedAnswers: ['Roger Bacon'],
              evidenceParagraph: 'D',
            },
            {
              number: 39,
              prompt: 'a hoax created by Edward Kelley for ___',
              acceptedAnswers: ['Emperor Rudolf II'],
              evidenceParagraph: 'E',
            },
            {
              number: 40,
              prompt: 'kept at Yale University’s ___ Library.',
              acceptedAnswers: ['Beinecke'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "Beinecke Rare Book and Manuscript Library"',
            },
          ],
        },
      ],
    },
  ],
};
