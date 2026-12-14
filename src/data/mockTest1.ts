import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_1: ReadingTest = {
  id: 'ielts-reading-test-1',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 1',
  sourceLabel: 'Passage.pdf (Passages 1–3)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 39,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't1-passage-1',
      partNumber: 1,
      title: 'The Early History of Olive Oil',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't1-p1-a',
          label: 'A',
          text: 'Olive oil is produced from the fruit of the olive tree, which is a member of the Oleaceae plant family. The trees require some cold weather during the year, but also tolerate hot, dry conditions, and do not like moisture when they are flowering. They actually produce better when subjected to these stressful conditions, and as a result, olive trees have traditionally been grown on land where little else will survive.',
        },
        {
          id: 't1-p1-b',
          label: 'B',
          text: 'Archaeologists today are divided over exactly where the first domestication of the olive occurred: some say it was in the area which is now Iran, Syria, Jordan and Egypt, while others contend it was in mainland Greece or on the island of Crete. The one thing that can be said with certainty is that cultivation began at least 6,000 years ago and spread slowly westward across the lands bordering on the Mediterranean Sea. Olive oil was used for a variety of purposes during these early times, including as a pharmacological ointment and in rituals for anointing royalty.',
        },
        {
          id: 't1-p1-c',
          label: 'C',
          text: "The ancient Greeks believed the olive tree was a priceless gift from the goddess Athena and used its oil in sacred religious rituals. In fact, the Greek poet Homer called olive oil 'liquid gold', and during the 6th and 7th centuries BC Greek law forbade the cutting down of olive trees and made it punishable by death. The ancient Middle Eastern ruler King David valued his groves of olive trees and his olive oil warehouses so much that he posted guards around the clock to protect them.",
        },
        {
          id: 't1-p1-d',
          label: 'D',
          text: "Over the years, olive oil developed other uses. Its employment in cooking dates at least as far back as the 5th century BC, as described by the Greek philosopher Plato. Its use as an aid to beauty and health later became ingrained in many Mediterranean cultures. The Romans, for example, are said to have used generous amounts on their bodies to moisturise their skin after bathing. With the spread of the Roman Empire, olive oil became a major commodity and its trade promoted commerce throughout the ancient world. It is generally believed that in the 1st-2nd century BC, olive trees were taken to North Africa and then to Spain, which was later to become the world's largest producer of olive oil. Artefacts found at various Mediterranean archaeological sites include olive oil storage vessels with olive plant residue still in them. Historical evidence still in existence in the form of wall paintings and ancient manuscripts (including the works of the Roman naturalist and philosopher, Pliny the Elder) all record production techniques and the various uses of olive oil.",
        },
        {
          id: 't1-p1-e',
          label: 'E',
          text: 'Making olive oil in those early days was a laborious process accomplished without mechanisation. Processing or milling the fruit involved several distinct stages to extract the liquid. The olives were harvested from the trees by hand or by beating the fruit from the trees with long sticks. The olives were then rinsed and crushed to separate out the large seed found in the centre of each. The remaining seedless flesh was put in woven bags and pressed. Hot water was then poured over the bags to separate the oil from the solid bits of olive. The liquid produced in this process, consisting of oil and water, was drained into stone basins or tanks, where it was allowed to settle and separate. In cold weather a bit of salt was added to speed up the process. As much oil as possible was drawn off the water, but the result was still not pure oil. Therefore, this impure mixture was allowed once more to settle in vats and then separated in order to refine the product.',
        },
        {
          id: 't1-p1-f',
          label: 'F',
          text: 'The waste water from the milling process, which is called amurca, is a bitter-tasting and foul-smelling liquid. In many ancient civilisations it was often simply discarded, causing serious pollution because of its acidity and high salt content. However, in the Roman period it was regarded as a very useful substance. When spread on surfaces, amurca forms a hard finish and therefore it was often applied to the floors of grain storage buildings where it hardened, keeping out water, mud and pests. When boiled down amurca was applied to leather to soften it so that it was easier to shape into articles of clothing and shoes. It could also be eaten by farm animals and was, in fact, fed to livestock suffering from malnutrition. According to ancient texts, amurca was also utilised in moderate amounts by farmers as a fertiliser or as a pesticide helping them to protect their crops from insects and even small rodents.',
        },
      ],
      questionGroups: [
        {
          id: 't1-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'true_false_not_given',
          title: 'Questions 1–6: True / False / Not Given',
          instructions:
            'In boxes 1–6 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 1,
              prompt:
                'In the cultivation of olives, a period without rain is advantageous.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "hot, dry conditions... produce better when subjected to these stressful conditions".',
            },
            {
              number: 2,
              prompt:
                'The most fertile fields are usually chosen for growing olives.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "olive trees have traditionally been grown on land where little else will survive."',
            },
            {
              number: 3,
              prompt:
                'In ancient Greece, the olive tree was said to have divine origins.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "The ancient Greeks believed the olive tree was a priceless gift from the goddess Athena".',
            },
            {
              number: 4,
              prompt:
                'Olive oil was more costly to buy in Greece than gold.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'C',
              explanation:
                "Paragraph C mentions Homer called olive oil 'liquid gold', without comparing its price to gold.",
            },
            {
              number: 5,
              prompt:
                'Plato mentions the use of olive oil in the preparation of food.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "Its employment in cooking dates at least as far back as the 5th century BC, as described by the Greek philosopher Plato."',
            },
            {
              number: 6,
              prompt:
                'North African farmers initially resisted the introduction of olive trees.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D states olive trees were taken to North Africa in the 1st-2nd century BC, without mentioning farmer resistance.',
            },
          ],
        },
        {
          id: 't1-p1-g2',
          questionRange: { start: 7, end: 9 },
          type: 'flow_chart_completion',
          title: 'Questions 7–9: Flow-Chart Completion',
          instructions:
            'Complete the flow-chart below. Choose ONE WORD ONLY from the passage for each answer:',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Ancient olive oil processing',
            layout: 'flow_chart',
            blocks: [
              {
                lines: [
                  'Olives are harvested by picking them or {{q:7}} the trees',
                  '↓',
                  'Milling stage: Olives are washed and crushed and seeds removed',
                  '↓',
                  'Olive flesh is placed in {{q:8}} and pressed',
                  '↓',
                  'Water is poured over the mixture',
                  '↓',
                  'Resulting liquid is given time to settle and separate, and {{q:9}} is used to aid the process',
                  '↓',
                  'Oil is drawn off and separation repeated',
                ],
              },
            ],
          },
          questions: [
            {
              number: 7,
              prompt:
                'Olives are harvested by picking them or ___ the trees',
              acceptedAnswers: ['beating'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "harvested from the trees by hand or by beating the fruit from the trees".',
            },
            {
              number: 8,
              prompt: 'Olive flesh is placed in ___ and pressed',
              acceptedAnswers: ['bags'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "The remaining seedless flesh was put in woven bags and pressed."',
            },
            {
              number: 9,
              prompt:
                'Resulting liquid is given time to settle and separate, and ___ is used to aid the process',
              acceptedAnswers: ['salt'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "In cold weather a bit of salt was added to speed up the process."',
            },
          ],
        },
        {
          id: 't1-p1-g3',
          questionRange: { start: 10, end: 13 },
          type: 'note_completion',
          title: 'Questions 10–13: Note Completion',
          instructions:
            'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer:',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Amurca',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'In ancient times, this waste liquid was usually thrown away, which led to {{q:10}}.',
                  'However, Romans had practical applications for amurca:',
                  '• When dried, created hard surface, so used on {{q:11}} of certain buildings',
                  '• Used when making {{q:12}} into goods to wear',
                  '• Fed to livestock',
                  '• Used on farms as a {{q:13}} to stop insects or animals damaging crops',
                ],
              },
            ],
          },
          questions: [
            {
              number: 10,
              prompt:
                'In ancient times, this waste liquid was usually thrown away, which led to ___.',
              acceptedAnswers: ['pollution'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "often simply discarded, causing serious pollution".',
            },
            {
              number: 11,
              prompt:
                'When dried, created hard surface, so used on ___ of certain buildings',
              acceptedAnswers: ['floors'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "applied to the floors of grain storage buildings".',
            },
            {
              number: 12,
              prompt: 'Used when making ___ into goods to wear',
              acceptedAnswers: ['leather'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "applied to leather to soften it so that it was easier to shape into articles of clothing and shoes."',
            },
            {
              number: 13,
              prompt:
                'Used on farms as a ___ to stop insects or animals damaging crops',
              acceptedAnswers: ['pesticide'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "used in moderate amounts by farmers as a fertiliser or as a pesticide".',
            },
          ],
        },
      ],
    },
    {
      id: 't1-passage-2',
      partNumber: 2,
      title: 'Ahead of its time',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't1-p2-1',
          text: 'A chance discovery in New Zealand has challenged the country\'s recorded history. One October afternoon, a young New Zealander, Sam Tobin, called his dogs and went for a walk down to the nearby Ruamahanga River. Having been very high for days, the river had at last fallen, and Tobin was eager to see what changes the floods had brought. The family farm borders the river and a four-metre-high flood bank testifies to its natural tendency to flood. Tobin stepped out onto a broad shoulder of river sand, where he noticed what he initially took to be a whitish rock, lit by the sun. Then, getting closer, he realised it was a bone. Such a thing was not uncommon in these parts - he had often come across bone fragments, or even whole skeletons, of cows and sheep. But as he scraped aside the stones he realised it was a human bone, something quite new in his experience. As he picked it up, he saw it was a skull, discoloured with age.',
        },
        {
          id: 't1-p2-2',
          text: "Tobin replaced the skull and hurried home to tell his mother what the river had delivered to their doorstep. It would prove to be a spectacular find, setting in motion an investigation by some of the country's most respected specialists, and ultimately challenging our most firmly held assertions about the human settlement of New Zealand. The police were immediately called, but despite a thorough search could find nothing that might shed light on the identity of the Ruamahanga skull, or the circumstances of its sudden appearance. The skull was then taken north to be examined by forensic pathologist Dr Ferris, at Auckland Hospital. Despite being hampered by its damaged and incomplete condition - the jawbone and lower left portion of the cranium were missing - Dr Ferris determined that the skull was that of a female. He then consulted with a colleague, Dr Koelmeyer, who believed that the deterioration of the bone placed the time of death 'before living memory' and, most significantly as it would turn out, the skull appeared to be European in origin.",
        },
        {
          id: 't1-p2-3',
          text: "Wellington-based forensic anthropologist Dr Watt also examined the skull, and suggested it belonged to a 40-45 year-old. He believed that it could be the remains of an old farm burial, but was not certain, and proposed the use of radiocarbon dating to make sure it wasn't a recent death. As a result, the Institute of Geological and Nuclear Sciences (GNS) in Lower Hutt was contacted, and provided with a sample of bone that had originated in the top of the skull. In a little over three weeks the seemingly astonishing results from the GNS laboratory came back. Cutting through the bewildering complexity of the scientific analysis was a single line reading: conventional radiocarbon age approximately 296 years.",
        },
        {
          id: 't1-p2-4',
          text: "This was staggering, for the skull was about 200 years older than Dr Koelmeyer had believed. Of course, a skull of this age wasn't particularly unusual in New Zealand. The Maori people have been living in the country for at least 800 years and scientists frequently come across human remains of considerable age. The fascinating question, however, was how a skull of this race, let alone this gender, had reached these remote islands in the South Pacific at such a time, long before the arrival of the explorer Captain Cook in 1769, and perhaps even before the very first European landfall - the fleeting visit of the Dutch explorer Tasman in 1642 - neither of whom had women among their crews.",
        },
        {
          id: 't1-p2-5',
          text: "The first known European women in the Pacific came with a doomed colonising venture which sailed from Peru in 1595 under the command of Spanish captain Mendana. However, it is unlikely the Ruamahanga skull originated from this expedition because no evidence of Mendana's ships has ever been found in New Zealand, while a team of archaeologists working in the Solomon Islands in 1970 did discover the remains of European vessels dating from the 16th century. Two centuries were to pass before the first recorded European females arrived in New Zealand, both having escaped from prison in Australia. Kathleen Hagerty and Charlotte Edgar are known to have reached the country in 1806. How then do we account for the Ruamahanga skull, which appears to be about 100 years older than that?",
        },
        {
          id: 't1-p2-6',
          text: 'It is impossible to say with certainty, but the most likely explanation is that a Spanish or Portuguese trading-ship was washed onto these wild shores as a result of a shipwreck and a woman got ashore. Implausible, perhaps, but the Ruamahanga skull, today resting in the Wellington Museum, could be the kind of concrete evidence that demands such a drastic re-evaluation of history.',
        },
      ],
      questionGroups: [
        {
          id: 't1-p2-g1',
          questionRange: { start: 14, end: 17 },
          type: 'true_false_not_given',
          title: 'Questions 14–17: True / False / Not Given',
          instructions:
            'In boxes 14–17 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 14,
              prompt: 'The Ruamahanga River often floods.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "...testifies to its natural tendency to flood."',
            },
            {
              number: 15,
              prompt:
                'When Tobin first found the object in the river, he mistook it for something else.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "...he noticed what he initially took to be a whitish rock..."',
            },
            {
              number: 16,
              prompt:
                'Tobin could not decide what part of the body the bone came from.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "...he saw it was a skull, discoloured with age."',
            },
            {
              number: 17,
              prompt:
                "Tobin's mother was surprised that the skull caused debate among specialists.",
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'The passage does not state whether Tobin’s mother was surprised by the debate.',
            },
          ],
        },
        {
          id: 't1-p2-g2',
          questionRange: { start: 18, end: 22 },
          type: 'flow_chart_completion',
          title: 'Questions 18–22: Flow-chart Completion',
          instructions:
            'Complete the flow-chart below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: true,
            instructionText: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'The events after the river flooded:',
            layout: 'flow_chart',
            blocks: [
              {
                lines: [
                  'Stage 1: Tobin found a human skull',
                  'Stage 2: The {{q:18}} were initially involved in trying to explain the presence of the skull.',
                  'Stage 3: Dr Ferris believed the skull belonged to a female.',
                  'Stage 4: Dr Koelmeyer suggested it was a {{q:19}} skull.',
                  "Stage 5: Dr Watt recommended {{q:20}} to establish the skull's age.",
                  'Stage 6: A bone {{q:21}} was sent to the GNS.',
                  'Stage 7: The age of the skull was about {{q:22}} years.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 18,
              prompt:
                'Stage 2: The ___ were initially involved in trying to explain the presence of the skull.',
              acceptedAnswers: ['police'],
              evidenceParagraph: 'Paragraph 2',
              explanation: 'Paragraph 2: "The police were immediately called..."',
            },
            {
              number: 19,
              prompt: 'Stage 4: Dr Koelmeyer suggested it was a ___ skull.',
              acceptedAnswers: ['European'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2: "...the skull appeared to be European in origin."',
            },
            {
              number: 20,
              prompt:
                "Stage 5: Dr Watt recommended ___ to establish the skull's age.",
              acceptedAnswers: ['radiocarbon dating'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3: "...proposed the use of radiocarbon dating..."',
            },
            {
              number: 21,
              prompt: 'Stage 6: A bone ___ was sent to the GNS.',
              acceptedAnswers: ['sample'],
              evidenceParagraph: 'Paragraph 3',
              explanation: 'Paragraph 3: "...provided with a sample of bone..."',
            },
            {
              number: 22,
              prompt: 'Stage 7: The age of the skull was about ___ years.',
              acceptedAnswers: ['296'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3: "...conventional radiocarbon age approximately 296 years."',
            },
          ],
        },
        {
          id: 't1-p2-g3',
          questionRange: { start: 23, end: 26 },
          type: 'note_completion',
          title: 'Questions 23–26: Note Completion',
          instructions:
            'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer:',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Skull Origins Investigation Notes',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: "The problem of the skull's origins:",
                lines: [
                  'Old bones common in NZ — Maori living there for 800 years — Ruamahanga skull surprising because of its:',
                  '○ age',
                  '○ {{q:23}}',
                  '○ gender',
                ],
              },
              {
                subheading: 'Mendana expedition:',
                lines: [
                  'Possible source of skull',
                  'But probably did not visit NZ',
                  'Evidence of this expedition found elsewhere by {{q:24}}',
                ],
              },
              {
                subheading: 'New Zealand:',
                lines: [
                  'First European explorer arrived in 1642',
                  'Hagerty and Edgar arrived in 1806 from {{q:25}} where they had been imprisoned',
                ],
              },
              {
                subheading: 'Possible solution:',
                lines: [
                  'Ruamahanga skull may have reached NZ in 17th century after a {{q:26}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 23,
              prompt: 'Ruamahanga skull surprising because of its: age, ___, gender',
              acceptedAnswers: ['race'],
              evidenceParagraph: 'Paragraph 4',
              explanation:
                'Paragraph 4: "...how a skull of this race, let alone this gender..."',
            },
            {
              number: 24,
              prompt:
                'Evidence of this expedition found elsewhere by ___',
              acceptedAnswers: ['archaeologists'],
              evidenceParagraph: 'Paragraph 5',
              explanation:
                'Paragraph 5: "...a team of archaeologists working in the Solomon Islands..."',
            },
            {
              number: 25,
              prompt:
                'Hagerty and Edgar arrived in 1806 from ___ where they had been imprisoned',
              acceptedAnswers: ['Australia'],
              evidenceParagraph: 'Paragraph 5',
              explanation:
                'Paragraph 5: "...escaped from prison in Australia."',
            },
            {
              number: 26,
              prompt:
                'Ruamahanga skull may have reached NZ in 17th century after a ___.',
              acceptedAnswers: ['shipwreck'],
              evidenceParagraph: 'Paragraph 6',
              explanation: 'Paragraph 6: "...as a result of a shipwreck..."',
            },
          ],
        },
      ],
    },
    {
      id: 't1-passage-3',
      partNumber: 3,
      title: 'The History of Pencil',
      rubric:
        'You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't1-p3-1',
          text: 'The beginning of the story of pencils started with a lightning. Graphite, the main material for producing pencil, was discovered in 1564 in Borrowdale in England when a lightning struck a local tree during a thunder. Local people found out that the black substance spotted at the root of the unlucky tree was different from burning ash of wood. It was soft, thus left marks everywhere. Chemistry was barely out of its infancy at the time, so people mistook it for lead, equally black but much heavier. It was soon put to use by locals in marking their sheep for ownership and calculation.',
        },
        {
          id: 't1-p3-2',
          text: 'Britain turns out to be the major country where mines of graphite can be detected and developed. Even so, the first pencil was invented elsewhere. As graphite is soft, it requires some form of encasement. In Italy, graphite sticks were initially wrapped in string or sheepskin for stability, becoming perhaps the very first pencil in the world. Then around 1560, an Italian couple made what are likely the first blueprints for the modern, wood-encased carpentry pencil. Their version was a flat, oval, more compact type of pencil. Their concept involved the hollowing out of a stick of juniper wood. Shortly thereafter in 1662, a superior technique was discovered by German people: two wooden halves were carved, a graphite stick inserted, and the halves then glued together – essentially the same method in use to this day.',
        },
        {
          id: 't1-p3-3',
          text: 'The news of the usefulness of these early pencils spread far and wide, attracting the attention of artists all over the known world. Although graphite core in pencils is still referred to as lead, modern pencils do not contain lead as the "lead" of the pencil is actually a mix of finely ground graphite and clay powders. This mixture is important because the amount of clay content added to the graphite depends on the intended pencil hardness, and the amount of time spent on grinding the mixture determines the quality of the lead. The more clay you put in, the higher hardness the core has.',
        },
        {
          id: 't1-p3-4',
          text: "Many pencils across the world, and almost all in Europe, are graded on the European system. This system of naming used B for black and H for hard; a pencil's grade was described by a sequence of successive Hs or Bs such as BB and BBB for successively softer leads, and H and HHH for successively harder ones. Then the standard writing pencil is graded HB.",
        },
        {
          id: 't1-p3-5',
          text: 'In England, pencils continue to be made from whole sawn graphite. But with the mass production of pencils, they are getting drastically more popular in many countries with each passing decade. As demands rise, appetite for graphite soars. According to the United States Geological Survey (USGS), world production of natural graphite in 2012 was 1,100,000 tonnes, of which the following major exporters are: China, India, Brazil, North Korea and Canada.',
        },
        {
          id: 't1-p3-6',
          text: 'However, much in contrast with its intellectual application in producing pencils, graphite was also widely used in the military. During the reign of Elizabeth I, Borrowdale graphite was used as a refractory material to line moulds for cannonballs, resulting in rounder, smoother balls that could be fired farther, contributing to the strength of the English navy. This particular deposit of graphite was extremely pure and soft, and could easily be broken into sticks. Because of its military importance, this unique mine and its production were strictly controlled by the Crown.',
        },
        {
          id: 't1-p3-7',
          text: "That the United States did not use pencils in the outer space till they spent $1000 to make a pencil to use in zero gravity conditions is in fact a fiction. It is widely known that astronauts in Russia used grease pencils, which don't have breakage problems. But it is also a fact that their counterparts in the United States used pencils in the outer space before real zero gravity pencil was invented. They preferred mechanical pencils, which produced fine lines, much clearer than the smudgy lines left by the grease pencils that Russians favoured. But the lead tips of these mechanical pencils broke often. That bit of graphite floating around the space capsule could get into someone's eye, or even find its way into machinery or electronics, causing an electrical short or other problems. But despite the fact that the Americans did invent zero gravity pencils later, they stuck to mechanical pencils for many years.",
        },
        {
          id: 't1-p3-8',
          text: 'Against the backcloth of a digitalized world, the prospect of pencils seems bleak. In reality, it does not. The application of pencils has by now become so widespread that they can be seen everywhere, such as classrooms, meeting rooms and art rooms, etc. A spectrum of users are likely to continue to use it into the future: students to do math works, artists to draw on sketch pads, waiters or waitresses to mark on order boards, make-up professionals to apply to faces, and architects to produce blue prints. The possibilities seem limitless.',
        },
      ],
      questionGroups: [
        {
          id: 't1-p3-g1',
          questionRange: { start: 27, end: 33 },
          type: 'sentence_completion',
          title: 'Questions 27–33: Sentence Completion',
          instructions:
            'Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer:',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Sentence Completion',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  '27. Graphite was found under a {{q:27}} in Borrowdale.',
                  '28. It was dirty to use because it was {{q:28}}.',
                  '29. Ancient people used graphite to sign {{q:29}}.',
                  '30. People found graphite {{q:30}} in Britain.',
                  '31. The first pencil was graphite wrapped in {{q:31}} or animal skin.',
                  '32. Since graphite was too smooth, {{q:32}} was added to make it harder.',
                  '33. Russian astronauts preferred {{q:33}} pencils to write in the outer space.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 27,
              prompt: 'Graphite was found under a ___ in Borrowdale.',
              acceptedAnswers: ['tree'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "...struck a local tree... spotted at the root of the unlucky tree".',
            },
            {
              number: 28,
              prompt: 'It was dirty to use because it was ___.',
              acceptedAnswers: ['soft'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "It was soft, thus left marks everywhere."',
            },
            {
              number: 29,
              prompt: 'Ancient people used graphite to sign ___.',
              acceptedAnswers: ['sheep'],
              evidenceParagraph: 'Paragraph 1',
              explanation:
                'Paragraph 1: "...marking their sheep for ownership".',
            },
            {
              number: 30,
              prompt: 'People found graphite ___ in Britain.',
              acceptedAnswers: ['mines'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2: "Britain turns out to be the major country where mines of graphite..."',
            },
            {
              number: 31,
              prompt:
                'The first pencil was graphite wrapped in ___ or animal skin.',
              acceptedAnswers: ['string'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2: "...wrapped in string or sheepskin..."',
            },
            {
              number: 32,
              prompt:
                'Since graphite was too smooth, ___ was added to make it harder.',
              acceptedAnswers: ['clay'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3: "...amount of clay content added to the graphite depends on the intended pencil hardness".',
            },
            {
              number: 33,
              prompt:
                'Russian astronauts preferred ___ pencils to write in the outer space.',
              acceptedAnswers: ['grease'],
              evidenceParagraph: 'Paragraph 7',
              explanation:
                'Paragraph 7: "...astronauts in Russia used grease pencils..."',
            },
          ],
        },
        {
          id: 't1-p3-g2',
          questionRange: { start: 34, end: 39 },
          type: 'true_false_not_given',
          title: 'Questions 34–39: True / False / Not Given',
          instructions:
            'In boxes 34–39 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 34,
              prompt:
                'Italy is probably the first country of the whole world to make pencils.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2: "...becoming perhaps the very first pencil in the world."',
            },
            {
              number: 35,
              prompt:
                'Germany used various kinds of wood to make pencils.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'Paragraph 2',
              explanation:
                'Paragraph 2 states two wooden halves were carved in Germany, without specifying whether various kinds of wood were used.',
            },
            {
              number: 36,
              prompt: 'Graphite makes a pencil harder and sharper.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 3',
              explanation:
                'Paragraph 3 explains graphite is soft and adding clay increases hardness.',
            },
            {
              number: 37,
              prompt: 'In Britain, pencils are not produced any more.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 5',
              explanation:
                'Paragraph 5: "In England, pencils continue to be made from whole sawn graphite."',
            },
            {
              number: 38,
              prompt:
                'American astronauts did not use pencil in outer space.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 7',
              explanation:
                'Paragraph 7: "...used pencils in the outer space before real zero gravity pencil was invented."',
            },
            {
              number: 39,
              prompt: 'Pencils are unlikely to be used in the future.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'Paragraph 8',
              explanation:
                'Paragraph 8: "A spectrum of users are likely to continue to use it into the future".',
            },
          ],
        },
      ],
    },
  ],
};
