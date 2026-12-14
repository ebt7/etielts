import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_5: ReadingTest = {
  id: 'ielts-reading-test-5',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 5',
  sourceLabel: 'Passage.pdf (Passages 13–15)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't5-passage-1',
      partNumber: 1,
      title: 'Tomatoes',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't5-p1-a',
          label: 'A',
          text: 'The wild ancestor of the modern tomato originated in the Andes region of South America, spanning parts of present-day Peru, Ecuador, and Chile. These early wild tomatoes bore little resemblance to the large, juicy fruits consumed today; they were tiny, yellow or red berries growing on straggling vines. It was the indigenous peoples of ancient Mesoamerica, particularly the Aztecs in pre-Columbian Mexico, who first domesticated the plant around 500 BC. They named it tomatl, meaning "fat thing." By the time Spanish conquistadors arrived in the early 16th century, the Aztecs had successfully cultivated diverse varieties of varying sizes, colors, and flavors, integrating them as a staple ingredient in their daily cuisine.',
        },
        {
          id: 't5-p1-b',
          label: 'B',
          text: 'Spanish explorers brought tomato seeds back to Europe in the mid-16th century, where the plant met with immediate suspicion and fear. European botanists correctly identified the tomato as a member of the Solanaceae or nightshade family, which includes notorious toxic plants like belladonna and mandrake. This botanical association earned the tomato a sinister reputation as a poisonous fruit. The fear was further heightened among European aristocrats who ate from pewter plates; the high acid content of tomatoes leached lead from the metal plates, resulting in severe lead poisoning that was mistakenly blamed on the fruit itself. Consequently, for nearly two centuries, tomatoes were grown across Northern Europe primarily as ornamental garden novelties rather than food.',
        },
        {
          id: 't5-p1-c',
          label: 'C',
          text: 'Acceptance of the tomato developed much faster in Southern Europe, particularly in Italy and Spain. The Italian climate provided ideal growing conditions, and locals embraced the fruit, calling it pomodoro ("golden apple"). By the 18th century, tomato-based sauces had become an essential component of Italian regional cookery. Meanwhile, European immigrants brought tomato seeds to North America. However, widespread skepticism persisted in the American colonies until the mid-19th century. Popular legend holds that Colonel Robert Gibbon Johnson publicly ate a basket of tomatoes on the courthouse steps of Salem, New Jersey, in 1820 to prove to a terrified crowd that they were not deadly.',
        },
        {
          id: 't5-p1-d',
          label: 'D',
          text: 'The 19th and 20th centuries witnessed a massive industrial transformation in tomato production. The invention of commercial canning allowed processed tomatoes to be preserved and transported worldwide without spoiling. In the late 1800s, American entrepreneur Henry J. Heinz mass-produced tomato ketchup, turning a simple condiment into a global household staple. As demand soared, agricultural scientists began breeding tomatoes for high yield, uniform shape, disease resistance, and tough skins capable of surviving mechanical harvesting and long-distance transport.',
        },
        {
          id: 't5-p1-e',
          label: 'E',
          text: 'However, the industrialization of tomato farming came at a significant sensory cost. Consumers increasingly complained that mass-produced supermarket tomatoes had lost their rich, traditional flavor and aroma. Genetic research revealed that decades of selective breeding for uniform ripening had inadvertently deactivated a gene responsible for producing natural sugars and aromatic volatile compounds. In response, modern agricultural science has sought to strike a balance; researchers are using genetic mapping to reintroduce heritage flavor traits into commercially viable, disease-resistant tomato varieties.',
        },
        {
          id: 't5-p1-f',
          label: 'F',
          text: 'Today, the tomato is recognized globally not only as a versatile culinary ingredient but also as a nutritional powerhouse. Tomatoes are an exceptionally rich source of lycopene, a potent antioxidant compound responsible for the fruit’s bright red pigment. Clinical studies suggest that regular consumption of lycopene-rich foods is linked to a reduced risk of cardiovascular disease and certain forms of cancer. Whether eaten raw, roasted, or processed into paste, tomatoes have completed a remarkable historical journey from obscure Andean weed to global dietary essential.',
        },
      ],
      questionGroups: [
        {
          id: 't5-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'matching_headings',
          title: 'Questions 1–6: Matching Headings',
          instructions:
            'Reading Passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            {
              key: 'i',
              text: 'The health benefits and global recognition of tomatoes',
            },
            {
              key: 'ii',
              text: 'Early domestication of wild berries in South and Central America',
            },
            {
              key: 'iii',
              text: 'How industrial breeding led to the loss of natural taste',
            },
            {
              key: 'iv',
              text: 'European suspicion and the misconception of toxicity',
            },
            {
              key: 'v',
              text: 'The rapid spread of tomato production across Asia',
            },
            {
              key: 'vi',
              text: 'Industrial processing, canning, and mass production',
            },
            {
              key: 'vii',
              text: 'Gradual adoption in Southern Europe and North America',
            },
          ],
          questions: [
            {
              number: 1,
              prompt: 'Paragraph A',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: Early domestication of wild berries in South and Central America',
            },
            {
              number: 2,
              prompt: 'Paragraph B',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: European suspicion and the misconception of toxicity',
            },
            {
              number: 3,
              prompt: 'Paragraph C',
              acceptedAnswers: ['vii'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: Gradual adoption in Southern Europe and North America',
            },
            {
              number: 4,
              prompt: 'Paragraph D',
              acceptedAnswers: ['vi'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: Industrial processing, canning, and mass production',
            },
            {
              number: 5,
              prompt: 'Paragraph E',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: How industrial breeding led to the loss of natural taste',
            },
            {
              number: 6,
              prompt: 'Paragraph F',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: The health benefits and global recognition of tomatoes',
            },
          ],
        },
        {
          id: 't5-p1-g2',
          questionRange: { start: 7, end: 10 },
          type: 'true_false_not_given',
          title: 'Questions 7–10: True / False / Not Given',
          instructions:
            'In boxes 7–10 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 7,
              prompt:
                'The original wild tomato plants in the Andes produced large, red fruits similar to modern ones.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: wild ancestors were tiny, yellow or red berries, not large fruits.',
            },
            {
              number: 8,
              prompt:
                'Acid in tomatoes reacted with pewter plates, causing lead poisoning among European nobility.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: high acid content leached lead from pewter plates, causing lead poisoning.',
            },
            {
              number: 9,
              prompt:
                'Henry J. Heinz was the first person to grow tomatoes in North America.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D says Heinz mass-produced tomato ketchup, not that he was the first to grow tomatoes.',
            },
            {
              number: 10,
              prompt:
                'Modern commercial tomatoes lost flavor due to breeding choices focused on appearance and transport.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: selective breeding for uniform ripening inadvertently deactivated flavor genes.',
            },
          ],
        },
        {
          id: 't5-p1-g3',
          questionRange: { start: 11, end: 13 },
          type: 'summary_completion',
          title: 'Questions 11–13: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Nutritional and Commercial Aspects',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'During the 19th century, commercial {{q:11}} made it possible to preserve tomatoes for long-distance transport. Selective breeding made crops resistant to disease, but deactivated a gene that produces {{q:12}} compounds responsible for taste. Today, tomatoes are praised for containing {{q:13}}, an antioxidant that reduces risks of heart disease and cancer.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 11,
              prompt: 'commercial ___ made it possible to preserve tomatoes',
              acceptedAnswers: ['canning'],
              evidenceParagraph: 'D',
            },
            {
              number: 12,
              prompt: 'deactivated a gene that produces ___ compounds',
              acceptedAnswers: ['aromatic volatile', 'volatile'],
              evidenceParagraph: 'E',
            },
            {
              number: 13,
              prompt: 'praised for containing ___, an antioxidant',
              acceptedAnswers: ['lycopene'],
              evidenceParagraph: 'F',
            },
          ],
        },
      ],
    },
    {
      id: 't5-passage-2',
      partNumber: 2,
      title: 'Sunlight Soap and the Birth of Modern Branding',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't5-p2-a',
          label: 'A',
          text: 'In the late 19th century, household soap in Britain was sold in unbranded, large blocks by grocers who sliced off pieces for customers by weight. The product was generic, foul-smelling, and harsh on the skin, as it was primarily made from low-grade animal fats. This changed dramatically in 1884 when William Hesketh Lever and his brother James founded Lever Brothers. Lever recognized a gap in the market for a standardized, high-quality household soap. Instead of animal fat, Lever utilized vegetable oils—specifically palm oil and coconut oil—which produced a free-lathering soap that washed clothes much more effectively and possessed a pleasant scent.',
        },
        {
          id: 't5-p2-b',
          label: 'B',
          text: 'Lever did not merely invent a new formula; he revolutionized consumer marketing by creating one of the world’s first distinct consumer brands: Sunlight Soap. Rather than selling bulk slabs to grocers, Lever wrapped individual bars of soap in distinctive, brightly colored parchment paper bearing the brand name "Sunlight". This prevented grocers from substituting cheaper, inferior products and ensured that customers associated the soap\'s quality directly with the Lever name. By establishing brand recognition, Lever shifted purchasing power from the retailer directly to the consumer.',
        },
        {
          id: 't5-p2-c',
          label: 'C',
          text: 'To build brand loyalty, Lever launched aggressive and innovative advertising campaigns. Sunlight Soap advertisements filled newspapers, magazines, and billboards across Victorian Britain. The advertisements rarely focused solely on the technical properties of the soap; instead, they targeted societal emotions and domestic life. Slogans such as "Why does a woman look old sooner than a man?" highlighted the back-breaking drudgery of traditional washdays and presented Sunlight Soap as a liberating labor-saving solution. Lever also pioneered promotional schemes, offering picture calendars, books, and household items in exchange for soap wrappers.',
        },
        {
          id: 't5-p2-d',
          label: 'D',
          text: 'The explosive demand for Sunlight Soap required unprecedented manufacturing capacity. In 1888, Lever purchased a large tract of marshland near Birkenhead on the River Mersey and constructed a massive, state-of-the-art factory alongside a purpose-built model village named Port Sunlight. Designed to house his factory workers, Port Sunlight featured high-quality housing, parks, schools, libraries, and cottage hospitals. Lever believed that providing workers with healthy, dignified living conditions would foster loyalty, reduce labor turnover, and maximize industrial productivity—a philosophy known as enlightened paternalism.',
        },
        {
          id: 't5-p2-e',
          label: 'E',
          text: "As domestic sales soared, Lever Brothers expanded rapidly across the globe. By the late 1890s, Sunlight Soap was manufactured in factories across Europe, North America, Australia, and South Africa. To secure a steady supply of raw materials, Lever acquired vast coconut plantations in the Solomon Islands and palm oil concessions in the Belgian Congo. While this vertical integration secured the company's supply chain, colonial labor practices in these remote territories later drew significant ethical scrutiny and criticism from international observers.",
        },
        {
          id: 't5-p2-f',
          label: 'F',
          text: "Despite foreign challenges, the business foundation laid by Sunlight Soap transformed Lever Brothers into an industrial titan. In 1930, Lever Brothers merged with Dutch margarine producer Margarine Unie to form Unilever, which remains one of the world's largest fast-moving consumer goods companies today. The pioneering marketing strategies developed for Sunlight Soap—distinctive packaging, emotional advertising, brand equity, and vertical integration—became the universal blueprint for modern corporate branding.",
        },
      ],
      questionGroups: [
        {
          id: 't5-p2-g1',
          questionRange: { start: 14, end: 18 },
          type: 'matching_information',
          title: 'Questions 14–18: Matching Information',
          instructions:
            'Which paragraph contains the following information? Write the correct letter, A–F, in boxes 14–18 on your answer sheet.',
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
              number: 14,
              prompt:
                'Details of how Lever used individual wrapping to stop grocers selling substitute goods.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "wrapped individual bars... prevented grocers from substituting cheaper, inferior products"',
            },
            {
              number: 15,
              prompt:
                'An explanation of how vegetable oils improved the physical quality of soap.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "instead of animal fat, Lever utilized vegetable oils... produced a free-lathering soap"',
            },
            {
              number: 16,
              prompt:
                'Mention of the social housing and facilities created for factory employees.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "constructed... model village named Port Sunlight... housing, parks, schools"',
            },
            {
              number: 17,
              prompt:
                'Reference to the creation of Unilever through a corporate merger in 1930.',
              acceptedAnswers: ['F'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "In 1930, Lever Brothers merged... to form Unilever"',
            },
            {
              number: 18,
              prompt:
                'Description of how advertising targeted female domestic labor and emotional themes.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "highlighted the back-breaking drudgery of traditional washdays... presented Sunlight Soap as a liberating... solution"',
            },
          ],
        },
        {
          id: 't5-p2-g2',
          questionRange: { start: 19, end: 22 },
          type: 'true_false_not_given',
          title: 'Questions 19–22: True / False / Not Given',
          instructions:
            'In boxes 19–22 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 19,
              prompt:
                'Before Sunlight Soap was introduced, British grocers sold soap cut from large unbranded blocks.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "household soap in Britain was sold in unbranded, large blocks... sliced off... by weight"',
            },
            {
              number: 20,
              prompt:
                'William Lever’s business partner, James Lever, managed all international advertising campaigns.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'C',
              explanation:
                'The passage does not state who managed international advertising campaigns.',
            },
            {
              number: 21,
              prompt:
                'Port Sunlight was built to improve worker well-being and boost productivity.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "providing workers with healthy... living conditions would foster loyalty... and maximize industrial productivity"',
            },
            {
              number: 22,
              prompt:
                'Lever Brothers bought palm oil plantations exclusively in South America.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: plantations and concessions were in the Solomon Islands and Belgian Congo.',
            },
          ],
        },
        {
          id: 't5-p2-g3',
          questionRange: { start: 23, end: 26 },
          type: 'summary_completion',
          title: 'Questions 23–26: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The Success of Sunlight Soap',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Lever Brothers revolutionized the soap industry by switching from animal fats to {{q:23}} like coconut and palm oil. Rather than bulk sales, Sunlight Soap was wrapped in {{q:24}} paper to ensure brand identity. To expand production, Lever established the factory town of {{q:25}}, providing workers with modern homes and schools. The company grew rapidly, eventually merging in 1930 to create {{q:26}}, a global leader in consumer products.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 23,
              prompt: 'switching from animal fats to ___',
              acceptedAnswers: ['vegetable oils'],
              evidenceParagraph: 'A',
            },
            {
              number: 24,
              prompt: 'wrapped in ___ paper to ensure brand identity',
              acceptedAnswers: ['parchment'],
              evidenceParagraph: 'B',
            },
            {
              number: 25,
              prompt: 'established the factory town of ___',
              acceptedAnswers: ['Port Sunlight'],
              evidenceParagraph: 'D',
            },
            {
              number: 26,
              prompt: 'merging in 1930 to create ___',
              acceptedAnswers: ['Unilever'],
              evidenceParagraph: 'F',
            },
          ],
        },
      ],
    },
    {
      id: 't5-passage-3',
      partNumber: 3,
      title: 'Rights for Apes',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't5-p3-a',
          label: 'A',
          text: 'In 1993, moral philosophers Paola Cavalieri and Peter Singer launched the Great Ape Project (GAP), an international campaign advocating for the extension of fundamental moral and legal rights to non-human great apes: chimpanzees, bonobos, gorillas, and orangutans. The project calls for a international "Declaration on Great Apes," which would grant these primates three basic rights: the right to life, the protection of individual liberty, and the prohibition of torture. Advocates argue that the biological and genetic closeness of great apes to humans—sharing over 98 percent of our DNA—warrants a fundamental shift in how they are treated under human law.',
        },
        {
          id: 't5-p3-b',
          label: 'B',
          text: 'For decades, primatologists and cognitive scientists have uncovered extraordinary evidence of complex mental and emotional capacities in great apes. Groundbreaking field studies by Jane Goodall demonstrated that wild chimpanzees make and use tools, construct social alliances, and express grief. In laboratory settings, apes like the bonobo Kanzi have mastered symbolic language through lexigrams, while others have learned American Sign Language to communicate thoughts and feelings. Furthermore, mirror self-recognition tests confirm that great apes possess self-awareness, an internal sense of identity previously thought to be uniquely human.',
        },
        {
          id: 't5-p3-c',
          label: 'C',
          text: 'Despite these advanced cognitive abilities, modern legal systems worldwide classify all non-human animals strictly as "property" rather than "persons." Under current property law, animals have no legal standing to bring claims in court, and their owners retain broad authority over their lives and physical custody. Legal scholar Steven Wise, founder of the Nonhuman Rights Project, has spent years challenging this legal boundary. Wise utilizes writs of habeas corpus—traditionally used to challenge unlawful human imprisonment—to argue in court that cognitively complex primates are autonomous "legal persons" who cannot be lawfully detained in isolated cages or laboratory facilities.',
        },
        {
          id: 't5-p3-d',
          label: 'D',
          text: 'However, the movement to grant legal personhood to apes faces formidable opposition from biomedical researchers, agricultural industries, and constitutional legal scholars. Critics argue that extending legal rights to animals blurs the fundamental moral boundary between humans and other species. Biomedical research organizations maintain that primate testing remains essential for developing vaccines and treatments for devastating human diseases such as HIV, hepatitis, and neurological disorders. They warn that granting legal personhood to apes could set a legal precedent leading to the prohibition of all medical research involving animals.',
        },
        {
          id: 't5-p3-e',
          label: 'E',
          text: 'Despite resistance, gradual legislative and judicial shifts are occurring worldwide. In 1999, New Zealand became the first nation to pass legislation effectively banning invasive research and experimentation on great apes. Spain’s parliament followed by approving resolutions supporting the goals of the Great Ape Project. A historic judicial breakthrough occurred in Argentina in 2016, when a judge granted a writ of habeas corpus to a captive chimpanzee named Cecilia, declaring her a "non-human legal person" and ordering her release from a zoo to a specialized sanctuary.',
        },
        {
          id: 't5-p3-f',
          label: 'F',
          text: "The debate over ape rights touches upon fundamental questions of legal philosophy and ethics. As scientific discoveries continue to erase the sharp divisions between human and animal minds, society faces a growing ethical dilemma. Whether through legislative reform or judicial rulings, the ongoing effort to grant legal rights to great apes represents a profound re-evaluation of humanity's relationship with the rest of the natural world.",
        },
      ],
      questionGroups: [
        {
          id: 't5-p3-g1',
          questionRange: { start: 27, end: 31 },
          type: 'matching_headings',
          title: 'Questions 27–31: Matching Headings',
          instructions:
            'Reading Passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            { key: 'i', text: 'Opposition from biomedical research sectors' },
            {
              key: 'ii',
              text: 'Legal efforts to challenge the status of animals as property',
            },
            {
              key: 'iii',
              text: 'The foundation and aims of the Great Ape Project',
            },
            {
              key: 'iv',
              text: 'Philosophical and scientific evidence of ape intelligence',
            },
            {
              key: 'v',
              text: 'International legislative bans on commercial trading of apes',
            },
            {
              key: 'vi',
              text: 'Legislative and court rulings recognizing ape rights',
            },
            {
              key: 'vii',
              text: 'Summary of the moral dilemma facing future legal systems',
            },
          ],
          questions: [
            {
              number: 27,
              prompt: 'Paragraph A',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: The foundation and aims of the Great Ape Project',
            },
            {
              number: 28,
              prompt: 'Paragraph B',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: Philosophical and scientific evidence of ape intelligence',
            },
            {
              number: 29,
              prompt: 'Paragraph C',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: Legal efforts to challenge the status of animals as property',
            },
            {
              number: 30,
              prompt: 'Paragraph D',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: Opposition from biomedical research sectors',
            },
            {
              number: 31,
              prompt: 'Paragraph E',
              acceptedAnswers: ['vi'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: Legislative and court rulings recognizing ape rights',
            },
          ],
        },
        {
          id: 't5-p3-g2',
          questionRange: { start: 32, end: 36 },
          type: 'true_false_not_given',
          title: 'Questions 32–36: True / False / Not Given',
          instructions:
            'In boxes 32–36 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 32,
              prompt:
                'Great apes share more than 98 percent of their genetic material with human beings.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'A',
              explanation: 'Paragraph A: "sharing over 98 percent of our DNA"',
            },
            {
              number: 33,
              prompt:
                'Mirror tests proved that chimpanzees cannot recognize their own reflections.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "mirror self-recognition tests confirm that great apes possess self-awareness"',
            },
            {
              number: 34,
              prompt:
                'Steven Wise uses writs of habeas corpus to challenge the legal detention of captive apes.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "Wise utilizes writs of habeas corpus... to argue... apes cannot be lawfully detained"',
            },
            {
              number: 35,
              prompt:
                'The Spanish parliament voted against approving any goals of the Great Ape Project.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "Spain’s parliament followed by approving resolutions supporting the goals..."',
            },
            {
              number: 36,
              prompt:
                'The chimpanzee Cecilia was released to a sanctuary following a court decision in Argentina.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "ordering her release from a zoo to a specialized sanctuary"',
            },
          ],
        },
        {
          id: 't5-p3-g3',
          questionRange: { start: 37, end: 40 },
          type: 'summary_completion',
          title: 'Questions 37–40: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The Debate Over Legal Rights for Apes',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Advocates for ape rights argue that primates should be granted basic rights such as the right to life and freedom from {{q:37}}. While primatologists have shown that apes possess {{q:38}} and language skills, legal systems still treat them as {{q:39}}. Researchers oppose granting them rights because animal testing is vital for creating {{q:40}} for human illnesses.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 37,
              prompt: 'the right to life and freedom from ___',
              acceptedAnswers: ['torture'],
              evidenceParagraph: 'A',
              explanation: 'Paragraph A: "prohibition of torture"',
            },
            {
              number: 38,
              prompt: 'apes possess ___ and language skills',
              acceptedAnswers: ['self-awareness'],
              evidenceParagraph: 'B',
            },
            {
              number: 39,
              prompt: 'legal systems still treat them as ___',
              acceptedAnswers: ['property'],
              evidenceParagraph: 'C',
            },
            {
              number: 40,
              prompt: 'animal testing is vital for creating ___ for human illnesses.',
              acceptedAnswers: ['vaccines', 'treatments'],
              evidenceParagraph: 'D',
            },
          ],
        },
      ],
    },
  ],
};
