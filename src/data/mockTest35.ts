import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_35: ReadingTest = {
  id: 'ielts-reading-test-35',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 35',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 35',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 39,
  passages: [
    {
      id: 't35-p1',
      partNumber: 1,
      title: 'The History of Pencil',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't35-p1-p1',
          text: 'The beginning of the story of pencils started with a lightning. Graphite, the main material for producing pencil, was discovered in 1564 in Borrowdale in England when a lightning struck a local tree during a thunder. Local people found out that the black substance spotted at the root of the unlucky tree was different from burning ash of wood. It was soft, thus left marks everywhere. Chemistry was barely out of its infancy at the time, so people mistook it for lead, equally black but much heavier. It was soon put to use by locals in marking their sheep for ownership and calculation.',
        },
        {
          id: 't35-p1-p2',
          text: 'Britain turns out to be major country where mines of graphite can be detected and developed. Even so, the first pencil was invented elsewhere. As graphite is soft, it requires some form of encasement. In Italy, graphite sticks were initially wrapped in string or sheepskin for stability, becoming perhaps the very first pencil in the world. Then around 1560, an Italian couple made what are likely the first blueprints for the modern, wood-encased carpentry pencil. Their version was a flat, oval, more compact type of pencil. Their concept involved the hollowing out of a stick of juniper wood. Shortly thereafter in 1662, a superior technique was discovered by German people: two wooden halves were carved, a graphite stick inserted, and the halves then glued together - essentially the same method in use to this day. The news of the usefulness of these early pencils spread far and wide, attracting the attention of artists all over the known world.',
        },
        {
          id: 't35-p1-p3',
          text: 'Although graphite core in pencils is still referred to as lead, modern pencils do not contain lead as the "lead" of the pencil is actually a mix of finely ground graphite and clay powders. This mixture is important because the amount of clay content added to the graphite depends on the intended pencil hardness, and the amount of time spent on grinding the mixture determines the quality of the lead. The more clay you put in, the higher hardness the core has. Many pencils across the world, and almost all in Europe, are graded on the European system. This system of naming used B for black and H for hard; a pencil\'s grade was described by a sequence or successive Hs or Bs such as BB and BBB for successively softer leads, and HH and HHH for successively harder ones. Then the standard writing pencil is graded HB.',
        },
        {
          id: 't35-p1-p4',
          text: 'In England, pencils continue to be made from whole sawn graphite. But with the mass production of pencils, they are getting drastically more popular in many countries with each passing decade. As demands rise, appetite for graphite soars.',
        },
        {
          id: 't35-p1-p5',
          text: 'According to the United States Geological Survey (USGS), world production of natural graphite in 2012 was 1,100,000 tonnes, of which the following major exporters are: China, India, Brazil, North Korea and Canada. However, much in contrast with its intellectual application in producing pencils, graphite was also widely used in the military. During the reign of Elizabeth I, Borrowdale graphite was used as a refractory material to line moulds for cannonballs, resulting in rounder, smoother balls that could be fired farther, contributing to the strength of the English navy. This particular deposit of graphite was extremely pure and soft, and could easily be broken into sticks. Because of its military importance, this unique mine and its production were strictly controlled by the Crown.',
        },
        {
          id: 't35-p1-p6',
          text: "That the United States did not use pencils in the outer space till they spent $1000 to make a pencil to use in zero gravity conditions is in fact a fiction. It is widely known that astronauts in Russia used grease pencils, which don't have breakage problem. But it is also a fact that their counterparts in the United States used pencils in the outer space before real zero gravity pencil was invented. They preferred mechanical pencils, which produced fine line, much clearer than the smudgy lines left by the grease pencils that Russians favored. But the lead tips of these mechanical pencils broke often. That bit of graphite floating around the space capsule could get into someone's eye, or even find its way into machinery or electronics, causing an electrical short or other problems. But despite the fact that the Americans did invent zero gravity pencils later, they stuck to mechanical pencils for many years.",
        },
        {
          id: 't35-p1-p7',
          text: 'Against the backcloth of a digitalized world, the prospect of pencils seems bleak. In reality, it does not. The application of pencils has by now become so widespread that they can be seen everywhere, such as classrooms, meeting rooms and art rooms, etc. A spectrum of users are likely to continue to use it into the future: students to do math works, artists to draw on sketch pads, waiters or waitresses to mark on order boards, make-up professionals to apply to faces, and architects to produce blue prints. The possibilities seem limitless.',
        },
      ],
      questionGroups: [
        {
          id: 't35-p1-g1',
          questionRange: { start: 1, end: 7 },
          type: 'sentence_completion',
          title: 'Questions 1–7: Sentence Completion',
          instructions:
            'Complete the sentences below.\nChoose ONE WORD ONLY from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          questions: [
            {
              number: 1,
              prompt: 'Graphite was found under a __________ in Borrowdale.',
              acceptedAnswers: ['tree'],
            },
            {
              number: 2,
              prompt: 'It was dirty to use because it was __________.',
              acceptedAnswers: ['soft'],
            },
            {
              number: 3,
              prompt: 'Ancient people used graphite to sign __________.',
              acceptedAnswers: ['sheep'],
            },
            {
              number: 4,
              prompt: 'People found graphite __________ in Britain.',
              acceptedAnswers: ['mines'],
            },
            {
              number: 5,
              prompt: 'The first pencil was graphite wrapped in __________ or animal skin.',
              acceptedAnswers: ['string'],
            },
            {
              number: 6,
              prompt: 'Since graphite was too smooth, __________ was added to make it harder.',
              acceptedAnswers: ['clay'],
            },
            {
              number: 7,
              prompt: 'Russian astronauts preferred __________ pencils to write in the outer space.',
              acceptedAnswers: ['grease'],
            },
          ],
        },
        {
          id: 't35-p1-g2',
          questionRange: { start: 8, end: 13 },
          type: 'true_false_not_given',
          title: 'Questions 8–13: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 8–13 on your answer sheet, write:\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this',
          questions: [
            {
              number: 8,
              prompt: 'Italy is probably the first country of the whole world to make pencils.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 9,
              prompt: 'Germany used various kinds of wood to make pencils.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 10,
              prompt: 'Graphite makes a pencil harder and sharper.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 11,
              prompt: 'In Britain, pencils are not produced any more.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 12,
              prompt: 'American astronauts did not use pencil in outer space.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 13,
              prompt: 'Pencils are unlikely to be used in the future.',
              acceptedAnswers: ['FALSE'],
            },
          ],
        },
      ],
    },
    {
      id: 't35-p2',
      partNumber: 2,
      title: 'The Extinction of Cave Bear',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.',
      paragraphs: [
        {
          id: 't35-p2-A',
          label: 'A',
          text: 'Herve Bocherens, an evolutionary biologist at the University of Tubingen, Germany, says his colleagues find his research methods a little crude. He dissolves 30,000-year-old animal bones in hydrochloric acid, which is strong enough to burn through metal, soaks the bone solution, cooks it at about 200 degrees Fahrenheit and freeze-dries it, until what\'s left is a speck of powder weighing less than one one-hundredth of an ounce. The method may be harsh, but the yield is precious - the biography of a cave bear as told through its chemical components. Bocherens is at the forefront of research on the bear, a European species that died out 25,000 years ago. People have been excavating cave bear remains for hundreds of years - in the Middle Ages, the massive skulls were attributed to dragons - but the past decade has seen a burst of discoveries about how the bears lived and why they became extinct. An abundance of bones has been found from Spain to Romania in caves where the animals once hibernated. "Caves are good places to preserve bones, and cave bears had the good sense to die there," Bocherens says.',
        },
        {
          id: 't35-p2-B',
          label: 'B',
          text: "Along with mammoths, lions and woolly rhinos, cave bears (Ursus spelaeus) were once among Europe's most impressive creatures. Males weighed up to 1,500 pounds, 50 per cent more than the largest modern grizzly bears. Cave bears had wider heads than today's bears, and powerful shoulders and forelimbs. But the relationship between humans and cave bears has been mysterious. Were humans prey for the bears, or predators? Were bears the object of worship or fear?",
        },
        {
          id: 't35-p2-C',
          label: 'C',
          text: 'Initially cave bears shared the continent of Europe more than 100,000 years ago with Neanderthals, a primitive species of humans. Modern humans arrived in Europe about 40,000 years ago, and were soon aware of the bears. They painted images of the animals on cave walls, and carved their likeness in fragments of mammoth tusk. The walls of France\'s Chauvet cave are painted with lions, hyenas and bears; dating back 32,000 years these are perhaps the oldest paintings in the world. The painters weren\'t the cave\'s only occupants: the floor is covered with 150 cave bear skeletons, and its soft clay still holds paw prints. Most dramatically, a cave bear skull was perched on a stone slab in the center of one chamber, placed deliberately by some long gone cave inhabitant. "There\'s no way to tell if it was just curiosity that made someone put a skull on the rock, or if it had religious significance," says Bocherens.',
        },
        {
          id: 't35-p2-D',
          label: 'D',
          text: "Another discovery, hundreds of miles to the east of Chauvet, would shed light on the relationship between cave bears and humans. The Swabian Jura is a limestone plateau in southwestern Germany that is riddled with caves. A steel gate guards the Hohle Fels cave from vandals and curiosity-seekers. Floodlights in the cave's main chamber illuminate the ceiling, vaulted like a cathedral above 5,000 square feet of floor space. Long ago, as shown by the bones and tools that archaeologists have found, cave bears and human beings sought shelter here from winter weather.",
        },
        {
          id: 't35-p2-E',
          label: 'E',
          text: 'In 2000, University of Tubingen paleobiologist Susanne Munzel unearthed a bear vertebra with a tiny triangular piece of flint embedded in it. The flint was likely a broken spear point, hard evidence of a successful bear hunt 29,000 years ago. Munzel also found bear bones that had clearly been scraped by stone tools. Evidence for bears being a food source for early humans was shown by cut marks on skulls and leg bones where the flesh had been cut away. Many of the bones were from baby bears, perhaps caught while hibernating.',
        },
        {
          id: 't35-p2-F',
          label: 'F',
          text: "Cave bears disappeared not long after humans spread throughout Europe, and one theory is that hunting led to the bears' extinction. Herve Bocherens' test tubes may hold the clues. Running his white powder through a mass spectrometer, he identifies different isotopes, or chemical forms, of elements such as carbon and nitrogen that reflect what the bears were eating and how quickly they grew. After studying hundreds of bones from dozens of sites in Europe, Bocherens has found that cave bears ate mainly plants.",
        },
        {
          id: 't35-p2-G',
          label: 'G',
          text: 'This would have made bears particularly vulnerable to the last Ice Age, which began around 30,000 years ago. This Ice Age shortened or eliminated growing seasons, and altered the distributions of plant species across Europe. Cave bears began to move from their old territories, according to a DNA analysis of teeth found near the Danube River. The cave bear population there was relatively stable, with the same genetic patterns showing up generation after generation. But about 28,000 years ago, newcomers with different DNA patterns arrived - a possible sign of hungry bears suddenly on the move.',
        },
        {
          id: 't35-p2-H',
          label: 'H',
          text: "But changes in the climate can't be solely to blame for the bears' extinction. According to the latest study, by Erik Trinkaus and his colleagues at the Max Planck Institute, cave bear populations began a long, slow decline 50,000 years ago - well before the climate began to change. The new study supports a different explanation for the cave bears' demise. As Neanderthals, and then a growing population of modern humans moved into the caves of Europe, cave bears had fewer safe places to hibernate. An acute housing shortage may have been the final blow for these magnificent beasts.",
        },
      ],
      questionGroups: [
        {
          id: 't35-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'true_false_not_given',
          title: 'Questions 14–19: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 2?\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this',
          questions: [
            {
              number: 14,
              prompt:
                "Bocherens' findings on cave bears involve measuring the length of complete bones.",
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 15,
              prompt:
                'Bocherens was the first person to conduct analytical research on cave bears in a laboratory.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 16,
              prompt: 'Cave bears have been extinct for 25,000 years.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 17,
              prompt:
                'At one time people thought the excavated remains of bears were those of dragons.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 18,
              prompt: 'Modern grizzly bears are similar in size to cave bears.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 19,
              prompt:
                'Neanderthals understood cave bear behaviour better than modern humans did.',
              acceptedAnswers: ['NOT GIVEN'],
            },
          ],
        },
        {
          id: 't35-p2-g2',
          questionRange: { start: 20, end: 26 },
          type: 'note_completion',
          title: 'Questions 20–26: Note Completion',
          instructions:
            'Complete the notes below.\nWrite ONE WORD ONLY from the passage.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Research into the existence and disappearance of cave bears',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Evidence from the Chauvet cave in France',
                lines: [
                  'Paintings on the walls include bears.',
                  'Over a hundred {{q:20}} of cave bears together with paw prints were found on the floor of the cave.',
                  'The {{q:21}} of a cave bear was found in a prominent position in the cave.',
                ],
              },
              {
                subheading: 'Evidence from the Hohle Fels cave in the Swabian Jura in Germany',
                lines: [
                  'Bones and tools found in the cave indicate it provided {{q:22}} for both bears and humans.',
                ],
              },
              {
                subheading: "Susanne Munzel's findings",
                lines: [
                  'A spear point in the vertebra of a bear indicates that a hunt had taken place.',
                  'Marks on the bones of bears indicate the removal of flesh.',
                ],
              },
              {
                subheading: "Herve Bocherens' findings",
                lines: [
                  "Isotopes from the bones indicate that {{q:23}} were the cave bears' preferred food.",
                ],
              },
              {
                subheading: 'Factors leading to the disappearance of the cave bear — Climate change',
                lines: [
                  'The Ice Age changed vegetation growth in {{q:24}}.',
                  'Bears were forced to migrate.',
                  'Support for the above explanation comes from a study of changes in the DNA in the {{q:25}} of the population of cave bears near the Danube River at this time.',
                ],
              },
              {
                subheading: 'Human population expansion',
                lines: [
                  'Competition from Neanderthals and modern humans for caves may have reduced opportunities for cave bears to {{q:26}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 20,
              prompt: 'Over a hundred ___ of cave bears together with paw prints were found on the floor of the cave.',
              acceptedAnswers: ['skeletons'],
            },
            {
              number: 21,
              prompt: 'The ___ of a cave bear was found in a prominent position in the cave.',
              acceptedAnswers: ['skull'],
            },
            {
              number: 22,
              prompt: 'Bones and tools found in the cave indicate it provided ___ for both bears and humans.',
              acceptedAnswers: ['shelter'],
            },
            {
              number: 23,
              prompt: "Isotopes from the bones indicate that ___ were the cave bears' preferred food.",
              acceptedAnswers: ['plants'],
            },
            {
              number: 24,
              prompt: 'The Ice Age changed vegetation growth in ___.',
              acceptedAnswers: ['Europe'],
            },
            {
              number: 25,
              prompt:
                'Support for the above explanation comes from a study of changes in the DNA in the ___ of the population of cave bears near the Danube River at this time.',
              acceptedAnswers: ['population'],
            },
            {
              number: 26,
              prompt:
                'Competition from Neanderthals and modern humans for caves may have reduced opportunities for cave bears to ___.',
              acceptedAnswers: ['hibernate'],
            },
          ],
        },
      ],
    },
    {
      id: 't35-p3',
      partNumber: 3,
      title: 'The Mbuti of the Ituri Forest in Zaire',
      rubric:
        'You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't35-p3-A',
          label: 'A',
          text: 'For perhaps two millennia, the Ituri Forest of northern Zaire in Africa has been the home for both Mbuti hunter-gatherers and Bantu village-dwelling cultivators. The cultivators are settled in isolated villages using only small areas of the forest. The population density in the forest including both Mbuti and cultivators is low, averaging less than three persons per km2. More than 70% of the forest has probably never been cut and large areas remain uninhabited.\n\nAlthough never totally out of touch with villagers, Mbuti spend a great deal of time in the uncultivated parts of the forest. They are considered by all, including themselves, as the guardians of the forest, being the most familiar with the forest and the most efficient at extracting its resources. This alone, however, is not enough to assure Mbuti security. All Mbuti live as forest specialists in association with cultivators. Such interaction is key to their welfare and their future.',
        },
        {
          id: 't35-p3-B',
          label: 'B',
          text: "Economic aspects of the reciprocity between Mbuti and villagers have been described in some detail. Starch foods from villagers' gardens make up a significant part of Mbuti diet year-round. In turn, Mbuti provide villagers on an irregular basis with 'prestige foods', for example honey from the forest. They help clear and harvest the gardens and participate in seasonal fishing expeditions. Mbuti also provide diverse forest supplies, such as thatching and construction materials, firewood and medicinal plants.\n\nTrade relations between Mbuti and the villagers are not rigidly defined; there are no fixed terms. In most cases no cash is involved, and donations may even take the form of gifts. Mbuti, as nomads, are highly unpredictable in what they will provide and when they will provide it. Villagers, on the other hand, have a fairly predictable yearly cycle of activities centered on the preparation, planting and harvesting of their gardens.",
        },
        {
          id: 't35-p3-C',
          label: 'C',
          text: "Important elements in Mbuti-villager reciprocity extend beyond its economic base. For lack of a better term, these elements might be categorized as 'cultural reciprocity'. Under various circumstances, Mbuti use the more hierarchical and formalized social structure of villager societies. For example, in the southern and central Ituri Forest, villagers play a prominent role in Mbuti marriages and deaths, and in mediating outbreaks of conflict among Mbuti. Although Mbuti themselves will decide who will marry whom, and although they may not abide by the recommended terms in cases of arbitration, they nevertheless turn to villagers when wealth or formality is needed. Villagers often organize the resources needed for a wedding feast and delegate responsibilities at a funeral. Even if a death happens in a remote forest camp, the burial takes place in the village. Likewise, individuals involved in any crime occurring in the forest are brought by Mbuti to a village tribunal.",
        },
        {
          id: 't35-p3-D',
          label: 'D',
          text: "At other times, the villagers use Mbuti to act as intermediaries with the forest. Just as Mbuti use the more elaborate political structures of villagers to regulate certain aspects of their own social system, so villagers require the spiritual unity Mbuti have with the forest to assure their own relationship with the land. In the harvest festivals of cultivators of the southern Ituri, Mbuti even take precedence over village ritual authorities. At the start of the harvest, the first crop of bananas is for the ancestors and is left to rot on the plant. The second goes to Mbuti, and only the third is for the mwami (king).\n\nMbuti ease and independence in the forest is acknowledged to be a manifestation of their special relationship with the forest, a unity which the villagers cannot achieve in their more hierarchical, agriculturally-orientated lives. Mbuti participate at major ceremonies, including coronation ceremonies of the mwami, and the opening of new barazza (men's communal house).",
        },
        {
          id: 't35-p3-E',
          label: 'E',
          text: 'The exchange relationship between Mbuti and villagers has been flexible enough to survive a number of migrations and political upheavals in the past, and the Bantu are not the only villagers to benefit from this relationship. Immigrants from north Africa entered the forest more than a century ago, and their descendants, the Baungwana, remain there today. The Baungwana are a Swahili-speaking agricultural group, who have not only established themselves in the forest, but have had Mbuti associated with their villages for at least three or four generations. These relatively recent relationships resemble the established Mbuti-Bantu interactions in many ways. The Baungwana come from a different cultural background, but in the Ituri Forest they are also small-scale, subsistence cultivators. Not only do they need forest products, but also, even more so than the indigenous forest villagers, they see the forest as powerful and alien. Therefore, they too value Mbuti for their forest skills.',
        },
      ],
      questionGroups: [
        {
          id: 't35-p3-g1',
          questionRange: { start: 27, end: 31 },
          type: 'matching_headings',
          title: 'Questions 27–31: Matching Headings',
          instructions:
            'Reading Passage 3 has five paragraphs, A–E.\nChoose the correct heading for each paragraph from the list of headings below.\nWrite the correct number (i–vii) in boxes 27–31 on your answer sheet.',
          sharedOptions: [
            { key: 'i', text: 'the symbolic status of the Mbuti' },
            { key: 'ii', text: 'new methods of agriculture' },
            { key: 'iii', text: 'the forest and its inhabitants' },
            { key: 'iv', text: 'the exchange of produce' },
            { key: 'v', text: 'a potential conflict of interests' },
            { key: 'vi', text: 'traditions which survive despite changing circumstances' },
            {
              key: 'vii',
              text: 'assistance given to Mbuti by villagers on important occasions',
            },
          ],
          questions: [
            { number: 27, prompt: 'Paragraph A', acceptedAnswers: ['iii'] },
            { number: 28, prompt: 'Paragraph B', acceptedAnswers: ['iv'] },
            { number: 29, prompt: 'Paragraph C', acceptedAnswers: ['vii'] },
            { number: 30, prompt: 'Paragraph D', acceptedAnswers: ['i'] },
            { number: 31, prompt: 'Paragraph E', acceptedAnswers: ['vi'] },
          ],
        },
        {
          id: 't35-p3-g2',
          questionRange: { start: 32, end: 35 },
          type: 'matching_features',
          title: 'Questions 32–35: Classification',
          instructions:
            'Classify the statements as applying to:\nA Mbuti only\nB Villagers only\nC Both Mbuti and villagers\nWrite the correct letter (A, B or C) in boxes 32–35 on your answer sheet.',
          sharedOptions: [
            { key: 'A', text: 'Mbuti only' },
            { key: 'B', text: 'Villagers only' },
            { key: 'C', text: 'Both Mbuti and villagers' },
          ],
          questions: [
            {
              number: 32,
              prompt: 'They depend on another group to fulfill certain needs.',
              acceptedAnswers: ['C'],
            },
            {
              number: 33,
              prompt: 'Their lives generally follow a pattern.',
              acceptedAnswers: ['B'],
            },
            {
              number: 34,
              prompt: 'They have probably inhabited the forest for two thousand years.',
              acceptedAnswers: ['C'],
            },
            {
              number: 35,
              prompt: 'Their superior forest-management abilities are generally acknowledged.',
              acceptedAnswers: ['A'],
            },
          ],
        },
        {
          id: 't35-p3-g3',
          questionRange: { start: 36, end: 39 },
          type: 'sentence_completion',
          title: 'Questions 36–39: Sentence Completion',
          instructions:
            'Complete each sentence with ONE WORD ONLY from the passage.\nWrite your answers in boxes 36–39 on your answer sheet.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          questions: [
            {
              number: 36,
              prompt: 'For every square kilometre of forest there are under __________ inhabitants.',
              acceptedAnswers: ['three'],
            },
            {
              number: 37,
              prompt: 'Mbuti occasionally provide villagers with luxuries such as __________.',
              acceptedAnswers: ['honey'],
            },
            {
              number: 38,
              prompt: 'When trading goods, Mbuti and the villagers do not often use __________.',
              acceptedAnswers: ['cash'],
            },
            {
              number: 39,
              prompt:
                "Mbuti have priority over the villagers' king at celebrations taking place at the time of the __________.",
              acceptedAnswers: ['harvest'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T05:30:00.000Z',
  updatedAt: '2026-12-24T05:30:00.000Z',
};
