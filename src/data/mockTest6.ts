import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_6: ReadingTest = {
  id: 'ielts-reading-test-6',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 6',
  sourceLabel: 'Passage.pdf (Passages 16–17)',
  status: 'published',
  durationMinutes: 40,
  totalQuestions: 26,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't6-passage-1',
      partNumber: 1,
      title: 'Mystery of Drawing',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't6-p1-a',
          label: 'A',
          text: 'Drawing is one of the oldest and most fundamental forms of human expression, predating written language by tens of thousands of years. From the ancient cave paintings of Lascaux and Altamira to modern digital sketches, the human impulse to mark a surface and represent visual reality remains universal. Yet, despite its ubiquity, cognitive scientists and art historians have long struggled to explain the underlying psychological mechanisms of drawing. How does the human brain translate a complex, three-dimensional physical world onto a flat, two-dimensional plane?',
        },
        {
          id: 't6-p1-b',
          label: 'B',
          text: 'For centuries, classical art theory held that drawing was primarily a technique of precise imitation—a mechanical skill of copying what the eye observes. However, 20th-century perceptual psychologists, notably Rudolf Arnheim and Ernst Gombrich, challenged this simplistic view. Gombrich argued in his landmark work Art and Illusion that drawing is not a passive recording of visual stimuli, but an active process of schema construction. Artists do not simply copy nature; rather, they construct mental formulas or "schemas" based on cultural conventions and visual memory, which they progressively modify through trial and error—a process Gombrich termed "schema and correction."',
        },
        {
          id: 't6-p1-c',
          label: 'C',
          text: "Neuroscientific research has revealed that drawing involves a complex interplay between multiple brain regions. When an individual draws an object, the visual cortex processes spatial properties, shape, and contrast, while the parietal lobe translates these visual perceptions into motor commands for the hand. Interestingly, studies show that untrained individuals struggle with drawing not because of poor hand-eye coordination, but because of perceptual interference from the brain's executive centers. The brain frequently overrides raw visual input with conceptual knowledge—for example, drawing a plate as a perfect circle even when viewed from an angle where it appears as an ellipse.",
        },
        {
          id: 't6-p1-d',
          label: 'D',
          text: 'The developmental trajectory of drawing in children offers further insight into this cognitive mystery. Around the age of two, children begin with random scribbling, driven by motor pleasure. By age three or four, they enter the "schematic stage," drawing stylized stick figures and geometric shapes that represent their conceptual knowledge of objects rather than actual visual appearances. Children typically draw what they know to be true about an object (e.g., drawing two eyes on a profile face) rather than what they actually see. It is only during early adolescence that some individuals develop the capacity for visual realism, learning to suppress conceptual bias in favor of optical truth.',
        },
        {
          id: 't6-p1-e',
          label: 'E',
          text: 'The mystery deepens when examining savant syndrome—individuals with severe cognitive impairments who nevertheless possess extraordinary artistic talents. A famous case is Nadia, an autistic child who, at the age of three, could create breathtakingly accurate drawings of horses in motion, complete with sophisticated perspective and foreshortening, without any formal instruction. Neurobiologists suggest that Nadia’s exceptional talent stemmed from a lack of high-level conceptual inhibition; because her brain did not filter visual input through language and concepts, she was able to record raw visual details directly onto paper.',
        },
        {
          id: 't6-p1-f',
          label: 'F',
          text: 'In the contemporary digital era, the nature of drawing continues to evolve. Digital tablets, artificial intelligence, and virtual reality tools have expanded the boundaries of graphic mark-making. Yet, despite technological shifts, the core mystery of drawing endures: it remains a unique bridge between human perception, cognition, and physical action. Whether executed with charcoal on a cave wall or a stylus on a glass screen, drawing continues to serve as an indispensable mirror of the human mind.',
        },
      ],
      questionGroups: [
        {
          id: 't6-p1-g1',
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
                'An explanation of how brain regions coordinate visual perception with hand movements during drawing.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "visual cortex processes spatial properties... while parietal lobe translates... into motor commands"',
            },
            {
              number: 2,
              prompt:
                'Reference to a famous case study of a child with savant syndrome who possessed gifted artistic skills.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "famous case is Nadia, an autistic child... savant syndrome"',
            },
            {
              number: 3,
              prompt:
                'Details of Ernst Gombrich\'s theory regarding "schema and correction."',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                "Paragraph B: \"Gombrich argued... process Gombrich termed 'schema and correction'\"",
            },
            {
              number: 4,
              prompt:
                'A description of how drawing predated written language in human history.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "predating written language by tens of thousands of years"',
            },
            {
              number: 5,
              prompt:
                "Mention of the shift in children's drawing from conceptual symbols to visual realism.",
              acceptedAnswers: ['D'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "schematic stage... adolescence that some individuals develop the capacity for visual realism"',
            },
          ],
        },
        {
          id: 't6-p1-g2',
          questionRange: { start: 6, end: 9 },
          type: 'true_false_not_given',
          title: 'Questions 6–9: True / False / Not Given',
          instructions:
            'In boxes 6–9 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 6,
              prompt:
                'Classical art theory viewed drawing as a mechanical process of copying nature.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "classical art theory held that drawing was primarily a technique of precise imitation—a mechanical skill"',
            },
            {
              number: 7,
              prompt:
                'Untrained drawers fail primarily because their hands lack physical strength.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "not because of poor hand-eye coordination, but because of perceptual interference"',
            },
            {
              number: 8,
              prompt:
                'Children under the age of four usually draw objects with realistic optical perspective.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "draw stylized stick figures... represent conceptual knowledge... rather than actual visual appearances"',
            },
            {
              number: 9,
              prompt:
                'Nadia received years of formal training from professional artists before developing her drawing skills.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation: 'Paragraph E: "without any formal instruction"',
            },
          ],
        },
        {
          id: 't6-p1-g3',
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
            heading: 'The Cognitive and Developmental Aspects of Drawing',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Psychologists have shown that drawing is not just simple copying, but involves constructing mental {{q:10}}. When adults draw, their brains often let {{q:11}} interfere with what their eyes actually see. Young children go through a {{q:12}} stage where they draw based on knowledge rather than appearance. Research into individuals with {{q:13}} shows that a lack of conceptual filtering can allow extraordinary visual detail to be captured effortlessly.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 10,
              prompt: 'involves constructing mental ___',
              acceptedAnswers: ['schemas', 'formulas'],
              evidenceParagraph: 'B',
            },
            {
              number: 11,
              prompt: 'their brains often let ___ interfere',
              acceptedAnswers: ['conceptual knowledge', 'conceptual bias'],
              evidenceParagraph: 'C & D',
            },
            {
              number: 12,
              prompt: 'Young children go through a ___ stage',
              acceptedAnswers: ['schematic'],
              evidenceParagraph: 'D',
            },
            {
              number: 13,
              prompt: 'Research into individuals with ___',
              acceptedAnswers: ['savant syndrome'],
              evidenceParagraph: 'E',
            },
          ],
        },
      ],
    },
    {
      id: 't6-passage-2',
      partNumber: 2,
      title: 'Walking and Shoes in 18th-Century London',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't6-p2-a',
          label: 'A',
          text: 'In eighteenth-century London, walking was not merely a means of transportation; it was a defining social activity and a public performance. As the metropolis expanded rapidly in size and population, the streets became crowded thoroughfares where people of all social classes brushed shoulders. However, walking through the capital was far from a pleasant leisure activity. London’s thoroughfares were notoriously filthy, littered with horse manure, garbage, and industrial mud. Without modern underground drainage or paved pedestrian sidewalks, navigating the city required resilience, skill, and appropriate footwear.',
        },
        {
          id: 't6-p2-b',
          label: 'B',
          text: 'For the wealthy elites, footwear was designed primarily to signal status and luxury rather than to withstand the harsh realities of urban streets. Men of high social standing wore shoes crafted from fine, soft leathers with polished buckles, while women wore delicate slippers made of silk, satin, or embroidered velvet. These shoes featured elevated wooden or stacked leather heels, which forced the wearer to adopt a measured, upright gait. However, these luxury materials were extremely vulnerable to moisture and grime. A single rainstorm or misstep into a muddy puddle could instantly ruin a pair of expensive silk shoes.',
        },
        {
          id: 't6-p2-c',
          label: 'C',
          text: "To protect delicate footwear from the filthy streets, eighteenth-century Londoners relied on overshoes known as pattens. A patten was a protective wooden overshoe raised on a heavy iron ring or wooden blocks, secured to the wearer's foot with leather straps. By elevating the shoe several inches above the ground, pattens kept expensive footwear and dress hems clean from mud and water. However, walking on pattens required considerable balance and practice. The iron rings clattered loudly against cobbles, creating a distinctive metallic ringing noise across London’s streets that contemporary writers often noted in their journals.",
        },
        {
          id: 't6-p2-d',
          label: 'D',
          text: 'For the working classes, footwear was entirely functional and utilitarian. Laborers, street vendors, and servants wore sturdy shoes made of heavy, unpolished cowhide with thick leather soles reinforced with iron hobnails. Hobnails provided extra durability and traction on slippery cobblestones, though they added substantial weight to the shoes. Unlike today’s footwear, shoes in the eighteenth century were made on straight lasts, meaning there was no distinction between a left and a right shoe. Wearing shoes on straight lasts meant that shoes had to be "broken in" slowly over time, gradually conforming to the shape of the wearer\'s foot through painful wear.',
        },
        {
          id: 't6-p2-e',
          label: 'E',
          text: 'The shoemaking trade in eighteenth-century London was a massive craft industry centered in districts like Cordwainer and Southwark. Shoemakers, known as cordwainers, worked in small workshops using traditional hand tools such as awls, knives, and lasts. The process of making a shoe by hand was labor-intensive, requiring precise measuring, cutting, stitching, and lasting. As the century progressed, the demand for affordable ready-made shoes grew rapidly. Master shoemakers began establishing larger workshops where specialized workers produced standard-sized shoes for warehouse sale—marking the early origins of wholesale footwear manufacturing.',
        },
        {
          id: 't6-p2-f',
          label: 'F',
          text: 'By the late eighteenth century, urban developments began to alter the walking experience in London. The Paving Acts of the 1760s led to widespread improvements, including the installation of granite cobblestones, raised stone footways reserved exclusively for pedestrians, and subterranean drainage gutters. These municipal upgrades made walking cleaner, safer, and more accessible. As street conditions improved, the extreme need for heavy pattens declined, paving the way for lighter, more flexible leather boots and shoes that shaped modern footwear design.',
        },
      ],
      questionGroups: [
        {
          id: 't6-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'matching_headings',
          title: 'Questions 14–19: Matching Headings',
          instructions:
            'Reading Passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            {
              key: 'i',
              text: 'The protective gear used to keep footwear clean from street filth',
            },
            {
              key: 'ii',
              text: 'The social significance and physical challenges of walking in London',
            },
            {
              key: 'iii',
              text: 'How municipal street improvements changed walking habits',
            },
            {
              key: 'iv',
              text: 'Functional footwear designed for the working class',
            },
            {
              key: 'v',
              text: 'High-status luxury shoes and their vulnerability to weather',
            },
            {
              key: 'vi',
              text: 'The growth and methods of London’s shoemaking industry',
            },
            {
              key: 'vii',
              text: 'The introduction of rubber-soled athletic shoes',
            },
          ],
          questions: [
            {
              number: 14,
              prompt: 'Paragraph A',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: The social significance and physical challenges of walking in London',
            },
            {
              number: 15,
              prompt: 'Paragraph B',
              acceptedAnswers: ['v'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: High-status luxury shoes and their vulnerability to weather',
            },
            {
              number: 16,
              prompt: 'Paragraph C',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: The protective gear used to keep footwear clean from street filth',
            },
            {
              number: 17,
              prompt: 'Paragraph D',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: Functional footwear designed for the working class',
            },
            {
              number: 18,
              prompt: 'Paragraph E',
              acceptedAnswers: ['vi'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: The growth and methods of London’s shoemaking industry',
            },
            {
              number: 19,
              prompt: 'Paragraph F',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: How municipal street improvements changed walking habits',
            },
          ],
        },
        {
          id: 't6-p2-g2',
          questionRange: { start: 20, end: 23 },
          type: 'true_false_not_given',
          title: 'Questions 20–23: True / False / Not Given',
          instructions:
            'In boxes 20–23 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 20,
              prompt:
                'Silk and satin shoes worn by wealthy women were water-resistant.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "delicate slippers made of silk... extremely vulnerable to moisture and grime"',
            },
            {
              number: 21,
              prompt:
                'Pattens made a loud noise when worn on cobblestone streets.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "iron rings clattered loudly against cobbles, creating a distinctive metallic ringing noise"',
            },
            {
              number: 22,
              prompt:
                'In the eighteenth century, shoes were specifically manufactured for left and right feet.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "shoes... were made on straight lasts, meaning there was no distinction between a left and a right shoe"',
            },
            {
              number: 23,
              prompt:
                'The Paving Acts of the 1760s resulted in separate stone pathways for pedestrians.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "raised stone footways reserved exclusively for pedestrians"',
            },
          ],
        },
        {
          id: 't6-p2-g3',
          questionRange: { start: 24, end: 26 },
          type: 'summary_completion',
          title: 'Questions 24–26: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Eighteenth-Century Footwear Features',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Wealthy Londoners wore shoes made of fine leather or silk, but used elevated wooden overshoes called {{q:24}} to protect them from mud. Workers wore heavy shoes fitted with {{q:25}} for durability and grip. Shoes were made on straight lasts, so they lacked left-right distinctions. Shoemakers, known as {{q:26}}, gradually developed larger workshops to supply ready-made shoes as urban demand increased.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 24,
              prompt: 'elevated wooden overshoes called ___',
              acceptedAnswers: ['pattens'],
              evidenceParagraph: 'C',
            },
            {
              number: 25,
              prompt: 'heavy shoes fitted with ___ for durability and grip',
              acceptedAnswers: ['hobnails', 'iron hobnails'],
              evidenceParagraph: 'D',
            },
            {
              number: 26,
              prompt: 'Shoemakers, known as ___',
              acceptedAnswers: ['cordwainers'],
              evidenceParagraph: 'E',
            },
          ],
        },
      ],
    },
  ],
};
