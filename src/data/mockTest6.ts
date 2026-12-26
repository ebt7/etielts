import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_6: ReadingTest = {
  id: 'ielts-reading-test-6',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 6',
  sourceLabel: 'Passage.pdf (Passages 16–17) + Academic Part 3',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-25T04:50:00.000Z',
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
    {
      id: 't6-passage-3',
      partNumber: 3,
      title: 'The Architecture of Scientific Paradigms',
      subtitle:
        'How philosophers of science dismantled the myth of linear discovery and reframed objectivity as a disciplined, communal enterprise.',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't6-p3-a',
          label: 'A',
          text: 'For much of the modern era, scientific inquiry was popularly portrayed as a serene, cumulative ascent toward truth. Rooted in Enlightenment empiricism, this textbook narrative depicted researchers as disinterested observers collecting unproblematic facts, formulating inductive generalisations, and gradually replacing ignorance with certainty. Errors and discarded theories were dismissed as unfortunate detours along an otherwise linear corridor of discovery. Yet such retrospective tidiness conceals a far more turbulent reality. When historians began inspecting laboratory notebooks, heated correspondence, and contested experiments rather than sanitised summaries, they encountered a discipline propelled as much by conceptual ruptures, stubborn allegiances, and competing frameworks as by neutral measurement. Understanding science therefore demands grappling with the fragile human practices beneath its formal conclusions.',
        },
        {
          id: 't6-p3-b',
          label: 'B',
          text: 'An early and decisive rupture with classical inductivism came from the Austrian-British philosopher Karl Popper, who argued that no finite catalogue of confirming observations can logically prove a universal law. Observing ten thousand white swans cannot establish that every swan is white, yet a single black specimen overturns the claim immediately. Seeking a rigorous demarcation criterion to distinguish genuine science from pseudoscience, Popper proposed falsifiability: a theory earns scientific status only insofar as it exposes itself to conceivable empirical refutation. Under this austere ideal of conjecture and refutation, confirmation is cheap; lasting intellectual integrity lies in subjecting audacious hypotheses to the severest tests available, discarding them whenever nature refuses to comply. Theories insulated against possible failure, however comforting, forfeit their scientific credentials.',
        },
        {
          id: 't6-p3-c',
          label: 'C',
          text: 'Despite the elegance of Popper’s prescription, the physicist-turned-historian Thomas Kuhn maintained that working scientists seldom behave as perpetual sceptics eagerly dismantling their own theories. In his landmark monograph The Structure of Scientific Revolutions, Kuhn contended that mature disciplines spend prolonged intervals practising “normal science”—a disciplined, puzzle-solving routine conducted within an authoritative framework of shared assumptions, instruments, and exemplars he termed a paradigm. Rather than abandoning a theory upon encountering a single discrepancy, practitioners typically attribute anomalies to experimental noise, faulty calibration, or incomplete calculation. Only when persistent, consequential anomalies proliferate beyond repair does collective confidence erode into crisis, opening the way for a radical conceptual replacement known as a paradigm shift.',
        },
        {
          id: 't6-p3-d',
          label: 'D',
          text: 'The most provocative strand of Kuhn’s account was his doctrine of incommensurability. When one paradigm supersedes another—as Einsteinian relativity displaced Newtonian mechanics—the shift is not merely additive, nor does it simply refine existing measurements. Fundamental terms such as mass, space, and time acquire altered meanings, reshaping what researchers deem worthy of investigation and even which standards count as satisfactory explanation. Because no fully neutral, theory-independent tribunal exists to adjudicate between rival worlds, Kuhn suggested that paradigm choice bears an uncomfortable resemblance to a perceptual gestalt switch. Critics swiftly charged that this reasoning veered dangerously close to epistemic relativism, threatening to reduce rational progress to shifting consensus rather than genuine approximation to objective reality.',
        },
        {
          id: 't6-p3-e',
          label: 'E',
          text: 'Unwilling to concede science either to Popper’s inflexible austerity or to what he perceived as Kuhn’s psychological mob rule, the Hungarian philosopher Imre Lakatos formulated the methodology of scientific research programmes. Instead of evaluating isolated hypotheses, Lakatos analysed evolving families of theories organised around two concentric layers: a tenacious “hard core” of foundational axioms insulated by methodological decree, and a malleable “protective belt” of auxiliary hypotheses that researchers routinely adjust to absorb awkward evidence. Crucially, Lakatos argued that rational comparison remains attainable by tracking trajectories over time. A programme is deemed progressive when its modifications predict novel, previously unsuspected phenomena, whereas it is degenerating when adjustments become purely defensive ad hoc repairs crafted solely to rescue failing commitments.',
        },
        {
          id: 't6-p3-f',
          label: 'F',
          text: 'Even this flexible compromise proved too constricting for Paul Feyerabend, whose epistemological anarchism deliberately scandalised orthodox methodologists. Drawing extensively on Galileo’s advocacy of heliocentrism, Feyerabend observed that the empirical instruments and optical arguments available in the seventeenth century were initially insufficient—and often contradicted the prevailing observations of the age. Had Galileo faithfully obeyed any rigid rulebook derived from Popper or Lakatos, Feyerabend contended, his revolutionary cosmology would have been strangled at birth. Summarising his historical verdict with the notorious slogan “anything goes,” Feyerabend was not endorsing intellectual laziness, but insisting that methodological pluralism—the coexistence of rival, even incompatible perspectives—is indispensable to sustaining genuine conceptual innovation across unpredictable historical moments.',
        },
        {
          id: 't6-p3-g',
          label: 'G',
          text: 'More recently, scholars working in social epistemology have moved beyond both heroic individualism and methodological nihilism by reframing objectivity as a collective accomplishment. Philosopher Helen Longino argues that individual investigators invariably harbour unspoken background assumptions shaped by disciplinary training, funding priorities, and cultural location. Rather than pretending such presuppositions can be purged through solitary detachment, robust reliability emerges when scientific communities institutionalise rigorous criticism: recognised venues for dissent, shared evaluative standards, responsive revision of consensus, and equitable participation across diverse viewpoints. On this view, a hypothesis achieves epistemic warrant not because its author stands outside human interests, but because it has survived systematic scrutiny from peers who bring distinct vantage points to bear on contested claims.',
        },
        {
          id: 't6-p3-h',
          label: 'H',
          text: 'Taken together, these debates dismantle two equally seductive caricatures: the naive triumphalism that imagines science marching effortlessly from fact to fact, and the cynical relativism that reduces every claim to mere power or fashion. Scientific authority neither rests on an infallible algorithm nor collapses when historical contingency comes into view. Instead, its enduring power derives from a precarious institutional architecture—one that permits researchers to commit deeply enough to explore ambitious frameworks, yet embeds sufficient friction, dissent, and empirical accountability to force abandonment when reality pushes back. Progress, if we retain the term, is less a straight road than a fiercely negotiated map continuously redrawn by fallible communities.',
        },
      ],
      questionGroups: [
        {
          id: 't6-p3-g1',
          questionRange: { start: 27, end: 32 },
          type: 'matching_headings',
          title: 'Questions 27–32: Matching Headings',
          instructions:
            'Reading Passage 3 has eight paragraphs, A–H. Choose the correct heading for Paragraphs A–F from the list of headings below. Write the correct number, i–ix, in boxes 27–32.',
          sharedOptions: [
            {
              key: 'i',
              text: 'Why strict compliance with universal rules can impede breakthroughs',
            },
            {
              key: 'ii',
              text: 'Reconciling theoretical persistence with rational evaluation',
            },
            {
              key: 'iii',
              text: 'Testing claims through potential disproof rather than accumulation',
            },
            {
              key: 'iv',
              text: 'The social foundations of neutrality in modern funding bodies',
            },
            {
              key: 'v',
              text: 'How textbooks obscure the contested reality of scientific history',
            },
            {
              key: 'vi',
              text: 'Conceptual shifts that resist neutral adjudication between rivals',
            },
            {
              key: 'vii',
              text: 'Why routine problem-solving dominates periods between crises',
            },
            {
              key: 'viii',
              text: 'The mathematical superiority of Bayesian statistical inference',
            },
            {
              key: 'ix',
              text: 'Why empirical observation eventually eliminates all ambiguity',
            },
          ],
          questions: [
            {
              number: 27,
              prompt: 'Paragraph A',
              acceptedAnswers: ['v'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A states: "Yet such retrospective tidiness conceals a far more turbulent reality. When historians began inspecting laboratory notebooks, heated correspondence, and contested experiments rather than sanitised summaries..." Distractor ix contradicts Paragraph A, which rejects the idea of neutral, unproblematic accumulation; distractor iv belongs to Paragraph G.',
            },
            {
              number: 28,
              prompt: 'Paragraph B',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B states: "Popper proposed falsifiability: a theory earns scientific status only insofar as it exposes itself to conceivable empirical refutation." Distractor viii is never discussed in the passage, and distractor ix misrepresents Popper’s claim that finite confirmations cannot prove a universal law.',
            },
            {
              number: 29,
              prompt: 'Paragraph C',
              acceptedAnswers: ['vii'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C states: "mature disciplines spend prolonged intervals practising ‘normal science’—a disciplined, puzzle-solving routine conducted within an authoritative framework..." Distractor vi focuses on Kuhn’s next idea (incommensurability in Paragraph D), not the routine phase of normal science.',
            },
            {
              number: 30,
              prompt: 'Paragraph D',
              acceptedAnswers: ['vi'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D states: "Because no fully neutral, theory-independent tribunal exists to adjudicate between rival worlds, Kuhn suggested that paradigm choice bears an uncomfortable resemblance to a perceptual gestalt switch." Distractor vii describes normal science in Paragraph C, while distractor ii summarises Lakatos’s compromise in Paragraph E.',
            },
            {
              number: 31,
              prompt: 'Paragraph E',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E states: "Unwilling to concede science either to Popper’s inflexible austerity or to what he perceived as Kuhn’s psychological mob rule... Lakatos argued that rational comparison remains attainable by tracking trajectories over time." Distractor i refers to Feyerabend in Paragraph F, not Lakatos’s structured evaluation of research programmes.',
            },
            {
              number: 32,
              prompt: 'Paragraph F',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F states: "Had Galileo faithfully obeyed any rigid rulebook derived from Popper or Lakatos, Feyerabend contended, his revolutionary cosmology would have been strangled at birth." Distractor ii belongs to Lakatos in Paragraph E, and distractor viii is an unmentioned distractor.',
            },
          ],
        },
        {
          id: 't6-p3-g2',
          questionRange: { start: 33, end: 36 },
          type: 'matching_features',
          title: 'Questions 33–36: Matching Features',
          instructions:
            'Look at the following statements (Questions 33–36) and the list of philosophers of science below. Match each statement with the correct philosopher, A, B, C or D.',
          allowReuseOptions: false,
          sharedOptions: [
            { key: 'A', text: 'Thomas Kuhn' },
            { key: 'B', text: 'Karl Popper' },
            { key: 'C', text: 'Imre Lakatos' },
            { key: 'D', text: 'Paul Feyerabend' },
          ],
          questions: [
            {
              number: 33,
              prompt:
                'Scientists rationally maintain core assumptions while adapting secondary hypotheses to account for unexpected findings.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E states: "a tenacious ‘hard core’ of foundational axioms insulated by methodological decree, and a malleable ‘protective belt’ of auxiliary hypotheses that researchers routinely adjust to absorb awkward evidence." Distractor A (Kuhn) attributes anomaly retention to paradigm psychology rather than a concentric core/belt evaluation model; distractor B (Popper) calls for discarding refuted hypotheses.',
            },
            {
              number: 34,
              prompt:
                'Competing theoretical frameworks can alter the very meaning of basic concepts, making strictly neutral comparisons impossible.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D states: "Fundamental terms such as mass, space, and time acquire altered meanings... Because no fully neutral, theory-independent tribunal exists to adjudicate between rival worlds..." Distractor D (Feyerabend) stresses methodological pluralism and Galileo’s rule-breaking rather than semantic shifts between Newtonian and Einsteinian terms.',
            },
            {
              number: 35,
              prompt:
                'Historical innovation required tolerating incompatible approaches that defied prevailing evidentiary standards.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F states: "insisting that methodological pluralism—the coexistence of rival, even incompatible perspectives—is indispensable to sustaining genuine conceptual innovation." Distractor C (Lakatos) explicitly attempted to supply a rational appraisal standard rather than arguing for "anything goes" pluralism.',
            },
            {
              number: 36,
              prompt:
                'Scientific legitimacy depends on formulating claims vulnerable to decisive empirical disproof.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B states: "Popper proposed falsifiability: a theory earns scientific status only insofar as it exposes itself to conceivable empirical refutation." Distractor A (Kuhn) explicitly challenged this depiction, noting scientists rarely abandon frameworks upon encountering a single discrepancy.',
            },
          ],
        },
        {
          id: 't6-p3-g3',
          questionRange: { start: 37, end: 40 },
          type: 'matching_sentence_endings',
          title: 'Questions 37–40: Matching Sentence Endings',
          instructions:
            'Complete each sentence with the correct ending, A–G, below. Drag an ending into each box (or click an ending, then click a slot).',
          allowReuseOptions: false,
          sharedOptions: [
            {
              key: 'A',
              text: 'when they generate successful predictions of previously unobserved phenomena.',
            },
            {
              key: 'B',
              text: 'because individual scientists can purge personal assumptions through solitary reflection.',
            },
            {
              key: 'C',
              text: 'not through complete detachment, but through institutionalised scrutiny by diverse peers.',
            },
            {
              key: 'D',
              text: 'because consensus alone proves that a discipline has reached permanent truth.',
            },
            {
              key: 'E',
              text: 'which left critics warning that theory choice could resemble non-rational conversion.',
            },
            {
              key: 'F',
              text: 'by combining an unwavering commitment to frameworks with mechanisms that allow their rejection.',
            },
            {
              key: 'G',
              text: 'only after all prior experimental instruments have been universally discarded.',
            },
          ],
          questions: [
            {
              number: 37,
              prompt:
                'Kuhn compared transitions between rival paradigms to a gestalt switch,',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D states: "Kuhn suggested that paradigm choice bears an uncomfortable resemblance to a perceptual gestalt switch. Critics swiftly charged that this reasoning veered dangerously close to epistemic relativism..." Distractor D reverses the critics’ warning by treating consensus as permanent truth, and distractor G exaggerates instrument replacement.',
            },
            {
              number: 38,
              prompt:
                'According to Lakatos, evolving research programmes qualify as progressive',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E states: "A programme is deemed progressive when its modifications predict novel, previously unsuspected phenomena, whereas it is degenerating when adjustments become purely defensive ad hoc repairs." Distractor F describes the concluding synthesis in Paragraph H, not Lakatos’s specific criterion for progressive programmes.',
            },
            {
              number: 39,
              prompt:
                'In Helen Longino’s account, scientific hypotheses gain epistemic credibility',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'G',
              explanation:
                'Paragraph G states: "a hypothesis achieves epistemic warrant not because its author stands outside human interests, but because it has survived systematic scrutiny from peers who bring distinct vantage points." Distractor B directly contradicts Longino, who explicitly rejects pretending presuppositions "can be purged through solitary detachment."',
            },
            {
              number: 40,
              prompt:
                'The writer concludes that science maintains its enduring authority',
              acceptedAnswers: ['F'],
              evidenceParagraph: 'H',
              explanation:
                'Paragraph H states: "its enduring power derives from a precarious institutional architecture—one that permits researchers to commit deeply enough to explore ambitious frameworks, yet embeds sufficient friction, dissent, and empirical accountability to force abandonment when reality pushes back." Distractor D contradicts the writer’s rejection of naive triumphalism, and distractor B contradicts both Longino and Paragraph H.',
            },
          ],
        },
      ],
    },
  ],
};
