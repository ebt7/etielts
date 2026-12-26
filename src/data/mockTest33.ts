import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_33: ReadingTest = {
  id: 'ielts-reading-test-33',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 33',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 33',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 39,
  passages: [
    {
      id: 't33-p1',
      partNumber: 1,
      title: 'The Life of Louis Braille',
      subtitle:
        'Teacher and advocate for the blind, Louis Braille designed the coding system, based on raised dots, by which the blind can read through touch.',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't33-p1-p1',
          text: "Louis Braille was born in Coupvray, France on January 4, 1809, the only child of Louis and Constance Braille. His father made leather saddles and harnesses for farmers in the area. At the age of three, while playing in his father's shop, young Louis was struck in the eye by a tool. Within weeks of the accident, the infection that had developed in his eyes took away his sight completely. Although there were few options for blind people at that time, Braille's parents wanted their son to be educated. He attended school in their village with sighted children and followed the lessons through listening alone. He was an excellent student, mostly because of his exceptional memory.",
        },
        {
          id: 't33-p1-p2',
          text: 'In 1819, Braille received a scholarship that enabled him to attend the Institut National des Jeunes Aveugles (National Institute for Blind Youth) in Paris, one of the first schools of its kind in the world. At that time, the school had only a handful of books for the blind, and these were massive volumes with raised letters of the standard alphabet pressed into the paper. Reading them was slow and laborious, and writing was nearly impossible. Moreover, the books were extremely expensive to produce, and the library contained no more than fourteen such volumes.',
        },
        {
          id: 't33-p1-p3',
          text: "While at the institute, Braille learned of a communication system developed by Charles Barbier, a French army captain. Barbier had invented 'night writing' – a code of raised dots and dashes that soldiers could use to read and send messages in complete darkness without speaking. The system was based on grids of twelve dots, but it proved too complex for military use. Braille immediately saw the potential for the blind. He spent the next several years simplifying Barbier's system, reducing it to a six-dot cell (two columns of three dots each). This six-dot cell could produce sixty-four different combinations, enough to represent the letters of the alphabet, punctuation marks, numbers, and even musical notation.",
        },
        {
          id: 't33-p1-p4',
          text: "By 1824, when Braille was just fifteen years old, he had completed the basic framework of his system. He later published a book explaining his method, titled Method of Writing Words, Music, and Plain Songs by Means of Dots, for the Use of the Blind and Arranged for Them. Despite its brilliance, the system was not immediately accepted. Many sighted teachers at the institute feared that Braille's code would isolate blind students from the sighted world. Instead, they continued to teach raised print letters. In 1839, Braille published further refinements, including symbols for mathematics and music, but the institute's directors remained resistant.",
        },
        {
          id: 't33-p1-p5',
          text: "Tragically, Braille's own health began to decline. He had suffered from tuberculosis since his early twenties, and the disease gradually weakened him. In 1844, during a public exhibition, Braille demonstrated his system successfully, and the audience applauded enthusiastically. However, official recognition remained elusive. In 1852, at the age of 43, Louis Braille died from his illness. He never witnessed the widespread adoption of his invention.",
        },
        {
          id: 't33-p1-p6',
          text: "After his death, Braille's system gradually gained acceptance. In 1854, one year after his passing, the Institut National officially adopted the Braille code. By the 1860s, schools for the blind across Europe and North America were teaching it. Over the ensuing decades, Braille has been adapted into nearly every major language on earth. Today, millions of blind and visually impaired people around the world read and write using the six-dot system that one determined teenager invented over two centuries ago. Louis Braille's legacy is not merely a code – it is the gift of literacy, independence, and dignity.",
        },
      ],
      questionGroups: [
        {
          id: 't33-p1-g1',
          questionRange: { start: 1, end: 5 },
          type: 'true_false_not_given',
          title: 'Questions 1–5: True / False / Not Given',
          instructions:
            'Do the following statements agree with the passage?\nChoose\nTRUE if the statement agrees with the information given in the text,\nFALSE if the statement contradicts the information, or\nNOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 1,
              prompt: 'Louis Braille was the oldest child in his family.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 2,
              prompt: "He lost his sight immediately after the accident in his father's workshop.",
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 3,
              prompt: 'Braille attended a school for blind children before going to Paris.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 4,
              prompt: 'Charles Barbier originally designed his code for military purposes.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 5,
              prompt: 'The Institut National officially adopted the Braille system before Braille died.',
              acceptedAnswers: ['FALSE'],
            },
          ],
        },
        {
          id: 't33-p1-g2',
          questionRange: { start: 6, end: 9 },
          type: 'sentence_completion',
          title: 'Questions 6–9: Sentence Completion',
          instructions:
            'Complete the sentences.\nUse NO MORE THAN TWO WORDS from the passage.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          questions: [
            {
              number: 6,
              prompt: "Braille's father produced leather __________ for local farmers.",
              acceptedAnswers: ['saddles'],
            },
            {
              number: 7,
              prompt: "Before Braille's system, books for the blind used raised letters of the __________.",
              acceptedAnswers: ['standard alphabet'],
            },
            {
              number: 8,
              prompt: "Barbier's 'night writing' was based on grids of __________ dots.",
              acceptedAnswers: ['twelve'],
            },
            {
              number: 9,
              prompt: 'Braille published his first complete system when he was only __________ years old.',
              acceptedAnswers: ['fifteen'],
            },
          ],
        },
        {
          id: 't33-p1-g3',
          questionRange: { start: 10, end: 13 },
          type: 'multiple_choice_single',
          title: 'Questions 10–13: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, C, or D.',
          questions: [
            {
              number: 10,
              prompt: 'Why did Braille succeed as a student in his village school?',
              options: [
                { key: 'A', text: 'He had excellent teachers.' },
                { key: 'B', text: 'He possessed an extraordinary memory.' },
                { key: 'C', text: 'He used special books for the blind.' },
                { key: 'D', text: 'His parents helped him at home.' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 11,
              prompt: 'What was a major disadvantage of raised-print books?',
              options: [
                { key: 'A', text: 'They were too small to read.' },
                { key: 'B', text: 'They could only be used during the day.' },
                { key: 'C', text: 'They were slow to read and very expensive.' },
                { key: 'D', text: 'They did not include musical notation.' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 12,
              prompt: "Why did some teachers initially reject Braille's system?",
              options: [
                { key: 'A', text: 'They thought it was too difficult to learn.' },
                {
                  key: 'B',
                  text: 'They feared it would separate blind people from the sighted world.',
                },
                { key: 'C', text: 'They had invented their own system for reading.' },
                { key: 'D', text: 'They believed blind people should not learn to read.' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 13,
              prompt: "What is the author's main purpose in writing this passage?",
              options: [
                { key: 'A', text: 'To describe the history of blind education in France.' },
                { key: 'B', text: 'To compare different reading systems for the blind.' },
                { key: 'C', text: 'To explain the life and achievements of Louis Braille.' },
                {
                  key: 'D',
                  text: 'To argue that Braille was not recognised during his lifetime.',
                },
              ],
              acceptedAnswers: ['C'],
            },
          ],
        },
      ],
    },
    {
      id: 't33-p2',
      partNumber: 2,
      title: 'The Origin of Paper',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.',
      paragraphs: [
        {
          id: 't33-p2-p1',
          text: 'The word paper derives from the Greek term for the ancient Egyptian writing material called papyrus. In about 2400 BC, the Egyptians discovered how to make a writing surface out of papyrus, a type of reed that grows along waterways in southern Europe and North Africa. The Egyptians cut the plant into strips which they softened in water. Papyrus was cross-woven into a mat and then pounded into a hard thin sheet.',
        },
        {
          id: 't33-p2-p2',
          text: 'As the papyrus plant requires subtropical conditions to grow, papyrus was not much used in Europe at that time; instead, the main material used for writing was parchment. This was made from animal skin and was extremely expensive. In fact, it has been estimated that a single book written on parchment required the skins of 300 sheep. The skins had to be specifically prepared by drying them and they were then stretched on a special frame. It is not known when parchment was first introduced, but it was the main writing material in Europe for hundreds of years.',
        },
        {
          id: 't33-p2-p3',
          text: "Paper, which is made from pulp, rags, and fibers of plants, seems to have been invented in China and is considered to be one of the Four Great Inventions of Ancient China. In 105 AD, under the Han Dynasty emperor Ho-Ti, a government official in China named Ts'ai Lun was the first to start a papermaking industry. Ts'ai Lun seems to have made his paper by mixing finely chopped mulberry bark and hemp rags with water, mashing the mixture flat with a stone mortar, and then pressing out the water and letting it dry in the sun. He may have based his idea on bark cloth, which was very common in China and also made from mulberry.",
        },
        {
          id: 't33-p2-p4',
          text: 'Previously, during the Shang (1600–1050 BC) and Zhou (1050–256 BC) dynasties of Ancient China, documents were ordinarily written on bone or bamboo (on tablets or on bamboo strips sewn and rolled together into scrolls), making them very heavy and awkward to transport. The light material of silk was sometimes used, but was normally too expensive to consider. When it was first invented, paper was used for purposes of wrapping or padding protection for delicate bronze mirrors. Although paper used for writing became popular by the 3rd century AD, it continued to be used for wrapping and other purposes.',
        },
        {
          id: 't33-p2-p5',
          text: "During the Tang Dynasty (618–907 AD) paper was folded and sewn into square bags to preserve the flavor of tea. During the same period, according to a written account, tea was served from baskets with multi-colored paper cups and paper napkins of different sizes and shapes. During the Chinese Song Dynasty (960–1279 AD) not only did the government produce the world's first known printed paper money, or banknote, but paper money bestowed as gifts was wrapped in special paper envelopes.",
        },
        {
          id: 't33-p2-p6',
          text: 'Paper spread slowly outside of China; other Asian cultures, even after seeing paper, could not make it themselves. Instruction in the manufacturing process was required, and the Chinese were reluctant to share their secrets. It made its true push westward in 751 AD when the Tang Dynasty was at war with the Islamic world. During a battle on the banks of the Tarus river, a Chinese caravan was captured which happened to include several papermakers. They were taken away to Samarkand, which was a good place to make paper because it had an abundant supply of hemp and flax.',
        },
        {
          id: 't33-p2-p7',
          text: 'Samarkanders changed the technology of manufacturing paper. They began to prepare it in stone mills and Samarkand became an important papermaking center.',
        },
        {
          id: 't33-p2-p8',
          text: 'The rudimentary and laborious process of papermaking was refined and bulk manufacturing of paper began in Iran, where they invented a method to make a thicker sheet of paper, which helped transform papermaking from an art into an important business.',
        },
        {
          id: 't33-p2-p9',
          text: 'Gradually papermakers made their way further west through the Arab world – to Baghdad, Damascus and Cairo. Finally, when the Moors from North Africa invaded Spain and Portugal they brought the technology with them and so it was that papermaking entered Europe in the 12th century.',
        },
        {
          id: 't33-p2-p10',
          text: 'In Europe, the preferred medium for the artists and literati of the time was still the smooth and lustrous parchment. The notion of paper being used as a practical everyday item did not occur until the 15th century when Johannes Gutenberg perfected movable type printing, which included the use of metal molds and alloys, a special press, and oil-based inks, allowing the mass production of printed books. The birth of the modern paper and printing industry is commonly marked from this date.',
        },
        {
          id: 't33-p2-p11',
          text: 'Printing technology rapidly developed and created an ever-increasing demand for paper. The early European papers were made from recycled cotton and linen – and a huge trade quickly developed around the trading of old rags. It is said that the disease known as Black Death entered England from Europe on these old rags. Yet soon this source became insufficient and some curious attempts were made to find new materials. Experiments with fibers such as straw, cabbage, wasp nests and finally wood, resulted in inexpensive – and replaceable – materials for papermaking. Today, the long soft fibers of softwoods such as spruce have become the most suitable source of pulp for the mass production of paper.',
        },
      ],
      questionGroups: [
        {
          id: 't33-p2-g1',
          questionRange: { start: 14, end: 20 },
          type: 'true_false_not_given',
          title: 'Questions 14–20: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 2?\nIn boxes 14–20 on your answer sheet, write:\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this',
          questions: [
            {
              number: 14,
              prompt: 'In Ancient China, writing was occasionally done on silk.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 15,
              prompt: 'Coloured paper was invented during the Tang Dynasty.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 16,
              prompt: 'Papermakers from Samarkand were captured by the Chinese.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 17,
              prompt: 'Papermaking as a large-scale industry originated in Iran.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 18,
              prompt: 'Papermaking skills were brought to Europe via North Africa.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 19,
              prompt: 'When Gutenberg invented movable type, paper materials were very expensive.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 20,
              prompt:
                'The end of the trade in rags was brought about by the difficulty of transporting them.',
              acceptedAnswers: ['FALSE'],
            },
          ],
        },
        {
          id: 't33-p2-g2',
          questionRange: { start: 21, end: 26 },
          type: 'note_completion',
          title: 'Questions 21–26: Table Completion',
          instructions:
            'Complete the table below.\nChoose ONE WORD ONLY from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading:
              'The Origin of Paper (Place | Date of Introduction | Materials used | Method of Production)',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Egypt',
                lines: [
                  'Date of Introduction: about 2400 BC',
                  'Materials used: a plant called papyrus',
                  'Method of Production: {{q:21}} of the plant were softened in water, woven and pounded',
                ],
              },
              {
                subheading: 'Europe',
                lines: [
                  'Date of Introduction: unknown',
                  'Materials used: parchment made from the skin of animals such as {{q:22}}',
                  'Method of Production: skin was dried and {{q:23}}',
                ],
              },
              {
                subheading: 'China',
                lines: [
                  'Date of Introduction: 105 AD',
                  'Materials used: {{q:24}} of a mulberry tree and hemp rags',
                  'Method of Production: ingredients were mixed with water, pressed and put outside in the sun',
                ],
              },
              {
                subheading: '751 AD',
                lines: [
                  'Place: {{q:25}}',
                  'Date of Introduction: 751 AD',
                  'Materials used: flax and hemp',
                  'Method of Production: mills made of {{q:26}} used were',
                ],
              },
            ],
          },
          questions: [
            {
              number: 21,
              prompt: 'Egypt — Method of Production: ___ of the plant were softened in water, woven and pounded',
              acceptedAnswers: ['strips'],
            },
            {
              number: 22,
              prompt: 'Europe — Materials used: parchment made from the skin of animals such as ___',
              acceptedAnswers: ['sheep'],
            },
            {
              number: 23,
              prompt: 'Europe — Method of Production: skin was dried and ___',
              acceptedAnswers: ['stretched'],
            },
            {
              number: 24,
              prompt: 'China — Materials used: ___ of a mulberry tree and hemp rags',
              acceptedAnswers: ['bark'],
            },
            {
              number: 25,
              prompt: 'Place introduced in 751 AD (flax and hemp): ___',
              acceptedAnswers: ['Samarkand'],
            },
            {
              number: 26,
              prompt: '751 AD — Method of Production: mills made of ___ used were',
              acceptedAnswers: ['stone'],
            },
          ],
        },
      ],
    },
    {
      id: 't33-p3',
      partNumber: 3,
      title: 'The Power of Smell',
      rubric:
        'You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3.',
      paragraphs: [
        {
          id: 't33-p3-A',
          label: 'A',
          text: "Dog noses are renowned for sensitivity to smells, while human noses are thought to be poor by comparison, yet that might be a misconception. According to recent studies, our noses are in fact acutely sensitive instruments that guide our everyday life to a surprising extent. Subtle smells can change your mood, behaviour and the choices you make, often without you realising it. Our own odours meanwhile, indicate emotional states such as fear or sadness to those around us. The big mystery is why we aren't more aware of our nasal activity. Noses have certainly never been at the forefront of sensory research, and were pushed aside until recently in favour of the seemingly more vital senses of vision and hearing. 'There has been a lot of prejudice that people are not that influenced by olfactory stimuli, especially compared to other mammals,' says Lilianne Mujica-Parodi, who studies the neurobiology of human stress at Stony Brook University in New York, in the United States.",
        },
        {
          id: 't33-p3-B',
          label: 'B',
          text: "One of the first people to assert the relative unimportance of human smelling was Pierre Paul Broca, an influential 19th-century anatomist. After comparing the proportion of the brain devoted to smell in different animals, he suggested that mammals can be classed into two broad groups: microsomatic mammals, such as dogs, have a finely tuned sense of smell which they rely on to perceive the world, while we, along with other primates and the marine mammals, are microsomatic — we have small olfactory organs that we only rely on to a small extent. That idea seemed to fit with more recent studies which found that the majority of mammals have genes coding for about 1000 different types of smell receptor. Most of these genes aren't expressed in humans, giving our noses just 400 different types of receptor.",
        },
        {
          id: 't33-p3-C',
          label: 'C',
          text: 'Yet these findings may have been misleading. Brain scans now show that more of the brain is devoted to smell processing than Broca\'s anatomical studies suggested. And although we may have fewer types of receptor than other mammals, Charles Greer at Yale University in the United States has shown that the human nose and brain are unusually well connected, with each group of receptors linking to many more neural regions than is the case in other animals. That should give us a good ability to process incoming scents. Once researchers began looking, they found the nose to be far more sensitive than its reputation suggested. One study, for example, found that we can detect certain chemicals diluted in water to less than one part per billion. That means that a person can detect just a few drops of a strong smell like ethyl mercaptan in an Olympic-sized pool.',
        },
        {
          id: 't33-p3-D',
          label: 'D',
          text: "'We are also exceptionally gifted at telling smells apart, even in the case of two molecules whose only difference is that their structures are mirror images of one another. That is fantastic sensitivity', says George Dodd, a perfumer and researcher at the olfaction group of the University of Warwick, in the United Kingdom. What's more, it's becoming clear that the brain's olfactory centres are intimately linked to its limbic system, which is involved in emotion, fear and memory. That suggests a link between smell and the way we think.",
        },
        {
          id: 't33-p3-E',
          label: 'E',
          text: 'The power of smell will be no news to estate agents, who often advocate the smell of baking bread or brewing coffee to promote the sale of a house. But there are more subtle and surprising effects too. When Hendrick Schifferstein and colleagues, from Delft University of Technology in the Netherlands, pumped the smell of orange, seawater or peppermint into a nightclub, the revellers danced more, rated their night as more enjoyable, and even thought the music was better than when there was no added scent. Meanwhile, Rob Holland, of the University of Utrecht in the Netherlands, found that the hint of aroma wafting out of a hidden bucket of citrus-scented cleaner was enough to persuade students in a hostel to clean up after themselves.',
        },
        {
          id: 't33-p3-F',
          label: 'F',
          text: 'Other work has found that scent can influence our cognitive skills. A study by William Overman and colleagues at the University of North Carolina in the United States found that when men were subjected to a novel smell — either good or bad — during a task used to test decision-making skills, they performed significantly worse than normal. The researchers conclude the scent stimulated brain areas connected with emotion, making their decisions emotional rather than rational.',
        },
        {
          id: 't33-p3-G',
          label: 'G',
          text: "Smells are especially good memory evokes, but it is actually a myth that odours trigger more detailed memories than other stimuli. 'The memory is not more accurate and you don't remember more details,' says Yaara Yeshurun at the Weizmann Institute of Science in Rehovot, Israel, 'but it is unique in that it is more emotional.' This isn't surprising when you consider that there are certain brain areas dedicated to both emotion and olfaction, such as the amygdala, and there is a strong link between emotion and memory. In 2009, Yeshurun found that the link between a memory and a smell is stronger if the smell is unpleasant rather than pleasant. She also discovered that the very first time we attach a smell to an object, it evokes a much greater response in our brains than for any subsequent encounter with the smell or object, laying down stronger foundations for the memory. That doesn't happen with any other sense. Since those first encounters with a smell would have happened at a young age, this explains why smells often transport us back to our childhood.",
        },
      ],
      questionGroups: [
        {
          id: 't33-p3-g1',
          questionRange: { start: 27, end: 32 },
          type: 'matching_information',
          title: 'Questions 27–32: Matching Information',
          instructions:
            'Reading Passage 3 has seven paragraphs, A–G.\nWhich paragraph contains the following information?\nChoose the correct letter, A–G, in boxes 27–32 on your answer sheet.',
          allowReuseOptions: true,
          sharedOptions: [
            { key: 'A', text: 'Paragraph A' },
            { key: 'B', text: 'Paragraph B' },
            { key: 'C', text: 'Paragraph C' },
            { key: 'D', text: 'Paragraph D' },
            { key: 'E', text: 'Paragraph E' },
            { key: 'F', text: 'Paragraph F' },
            { key: 'G', text: 'Paragraph G' },
          ],
          questions: [
            {
              number: 27,
              prompt:
                'A finding that humans can distinguish between two extremely similar substances.',
              acceptedAnswers: ['D'],
            },
            {
              number: 28,
              prompt: 'A categorisation of species according to their sensitivity to smell.',
              acceptedAnswers: ['B'],
            },
            {
              number: 29,
              prompt:
                "An instance where smell negatively affected people's ability to make choices.",
              acceptedAnswers: ['F'],
            },
            {
              number: 30,
              prompt: 'A study that proved humans could perceive a tiny quantity of a substance.',
              acceptedAnswers: ['C'],
            },
            {
              number: 31,
              prompt: 'An observation that studies of the sense of smell have been undervalued.',
              acceptedAnswers: ['A'],
            },
            {
              number: 32,
              prompt: 'An example of using smell to prompt people to buy something.',
              acceptedAnswers: ['E'],
            },
          ],
        },
        {
          id: 't33-p3-g2',
          questionRange: { start: 33, end: 36 },
          type: 'matching_features',
          title: 'Questions 33–36: Matching People',
          instructions:
            'Look at the following statements (Questions 33–36) and the list of people below.\nMatch each statement with the correct person, A–F.\nChoose the correct letter, A–F, in boxes 33–36 on your answer sheet.',
          sharedOptions: [
            { key: 'A', text: 'Liliane Mujica-Parodi' },
            { key: 'B', text: 'Pierre Paul Broca' },
            { key: 'C', text: 'Charles Greer' },
            { key: 'D', text: 'Hendrick Schifferstein and colleagues' },
            { key: 'E', text: 'Rob Holland' },
            { key: 'F', text: 'William Overman and colleagues' },
          ],
          questions: [
            {
              number: 33,
              prompt: 'A faint smell could motivate people to do household chores.',
              acceptedAnswers: ['E'],
            },
            {
              number: 34,
              prompt: 'Humans are better equipped to interpret smell than other species are.',
              acceptedAnswers: ['C'],
            },
            {
              number: 35,
              prompt: 'Smell is associated with feelings, rather than the logical part of the brain.',
              acceptedAnswers: ['F'],
            },
            {
              number: 36,
              prompt: 'Humans do not require a sophisticated ability to smell.',
              acceptedAnswers: ['B'],
            },
          ],
        },
        {
          id: 't33-p3-g3',
          questionRange: { start: 37, end: 39 },
          type: 'sentence_completion',
          title: 'Questions 37–39: Sentence Completion',
          instructions:
            'Complete the sentences below.\nWrite ONE WORD ONLY from the passage for each answer.\nWrite your answers in boxes 37–39 on your answer sheet.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          questions: [
            {
              number: 37,
              prompt: 'The ______ is a part of the brain that deals with feeling and smell.',
              acceptedAnswers: ['amygdala'],
            },
            {
              number: 38,
              prompt: '______ smells create especially powerful associations with memories.',
              acceptedAnswers: ['unpleasant'],
            },
            {
              number: 39,
              prompt: 'Of all the senses, smell has the capacity to prompt memories of ______.',
              acceptedAnswers: ['childhood'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T05:30:00.000Z',
  updatedAt: '2026-12-24T05:30:00.000Z',
};
