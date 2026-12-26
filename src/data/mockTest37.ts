import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_37: ReadingTest = {
  id: 'ielts-reading-test-37',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 37',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 37',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  passages: [
    {
      id: 't37-p1',
      partNumber: 1,
      title: 'Rubber',
      subtitle: 'T and W Musgrove discuss the origins and early uses of rubber',
      rubric: 'Read the passage and answer the following questions in 20 Minutes.',
      paragraphs: [
        {
          id: 't37-p1-p1',
          text: 'The plants that produce rubber are spread right across the globe, and grow in many different habitats. One might think it likely, therefore, that humankind has known about rubber for thousands of years. Yet, unlike other crops of economic importance, rubber led a relatively anonymous life until the last 150 years or so. The Indians of South America appear to be the first people to have understood the properties of rubber, and the Aztecs of what is now Mexico were the first to be recorded using the substance; a wall painting dating back to the sixth century depicts a scene of a tributary offering of crude rubber.',
        },
        {
          id: 't37-p1-p2',
          text: 'With the arrival of Columbus in the Americas and the resulting Spanish influx, further evidence starts to appear concerning the Native American use of rubber. Antonio de Herrera y Tordesillas describes a ritual game played with a rubber ball at the court of the Aztec Emperor Montezuma II, and the Mayan and Toltec people are known to have taken part in similar activities. Rubber was also used to make raincoats, shoes, jars, torches and musical instruments, all of which must have been made from the indigenous Castilla elastica, as the Para plant now favoured for rubber cultivation does not grow in the Mexican region.',
        },
        {
          id: 't37-p1-p3',
          text: 'The first description of latex (liquid rubber) extraction is made by Juan de Torquemada, who noted that if a receptacle was not at hand the Native Americans would place the latex on their bodies to allow it to solidify. However, no real interest in rubber was shown by any European until Charles de la Condamine, a French mathematician, published an account of his journey to South America in 1735. The journey was undertaken on behalf of the Paris Academy of Sciences to measure an arc of the meridian line on the equator, but the journey home was to turn out to be more significant than the true purpose of the trip. Condamine explored Brazil and Peru and discovered how the local people used one single piece of coagulated latex to make boots. The boots were impervious to water and, when smoked, looked like real leather. In 1747 the first description of the rubber tree and latex tapping was made by a military engineer and amateur botanist, Francois Fresneau, who was posted to French Guiana. The publications of Condamine and Fresneau created considerable excitement among French scientists, and an attempt was made to discover a solvent that could turn the crude rubber into a substance for commercial exploitation.',
        },
        {
          id: 't37-p1-p4',
          text: "In 1818 a British medical student named James Syme first used rubber to make waterproof cloth. Another early use of the substance was as an eraser of pencil marks, hence the name 'rubber'. This was complemented by balloons, rubber bands, braces, boots for the army and other ideas that met with varying degrees of success. In 1820 Thomas Hancock, an English manufacturer of rubber goods such as driving belts, industrial rollers and rubber hoses, invented a machine he called the 'pickle', which chewed up waste strips for re-use. It was discovered that the masticated rubber was more malleable, while maintaining much of its elasticity. In Scotland at the same time Charles Mackintosh had discovered a way of using rubber as waterproofing material, by a process he patented in 1823. Hancock and Mackintosh joined forces in 1834, and three years later Hancock invented a machine for spreading rubber onto material.",
        },
        {
          id: 't37-p1-p5',
          text: 'Despite their beneficial qualities, such as waterproofing, rubber goods were still not particularly popular as they had some major flaws, including the fact that they dissolved malodorously. They also became pliant when warm and rigid when cold. Then in 1839 the American Charles Goodyear discovered that it was possible to stabilise rubber by mixing it with sulphur while exposing it to heat - a process he called vulcanisation - and the full versatility of this extraordinary substance became apparent.',
        },
        {
          id: 't37-p1-p6',
          text: 'Rubber goods could now be manufactured which had all the beneficial qualities of the material, such as durability, elasticity and variability, but which were not sticky, soluble or governed by the vagaries of the weather. The economic potential of rubber was now clearly evident. It played an important role in the Industrial Revolution, being employed in the steam engines found in factories, mills, mines and railways. It made a triumphant entrance as a new and innovative material at the Great Exhibition of 1851, where shoes, airbeds, furniture and clothing made out of newly improved rubber were proudly displayed.',
        },
        {
          id: 't37-p1-p7',
          text: "One of the most important rubber inventions was made in 1888, when an Irishman called John Boyd Dunlop produced the first pneumatic tyre. Solid rubber tyres had been used for the previous 18 years, but Dunlop's new design, which he updated in 1890, immediately became popular. In 1895 Dunlop's tyres were first used in motor cars, and with the mass production of cars just over the horizon the rubber industry had never looked healthier. The import levels of rubber over the nineteenth century bear witness to its irrepressible rise. In 1830 Britain had imported just 211 kg of crude rubber. This had risen to 10,000kg in 1857, and by 1874 levels were just under six times as much again.",
        },
      ],
      questionGroups: [
        {
          id: 't37-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'true_false_not_given',
          title: 'Questions 1–6: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 1–6 on your answer sheet, write\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this',
          questions: [
            {
              number: 1,
              prompt: 'Rubber plants grow only in certain regions of the world.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 2,
              prompt: 'Rubber was extracted in Mexico as early as the sixth century.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 3,
              prompt:
                'Rubber from the Castilla elastica plant is of poorer quality than that from the Para plant.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 4,
              prompt:
                'A French mathematician inspired real interest in rubber amongst Europeans.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 5,
              prompt: 'The process of vulcanisation was discovered by accident.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 6,
              prompt:
                'Imports of crude rubber into Britain fell during the nineteenth century.',
              acceptedAnswers: ['FALSE'],
            },
          ],
        },
        {
          id: 't37-p1-g2',
          questionRange: { start: 7, end: 13 },
          type: 'summary_completion',
          title: 'Questions 7–13: Summary Completion',
          instructions:
            'Complete the summary below.\nChoose NO MORE THAN THREE WORDS from the passage for each answer.\nWrite your answers in boxes 7–13 on your answer sheet.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'The Commercial Development of Rubber',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Early European travellers gave accounts of various rubber objects in use in Central and South America, and these accounts created interest in the commercial exploitation of rubber. In 1818, {{q:7}} was produced using rubber, and in 1820 a machine was invented for recycling {{q:8}} of rubber. Over the next few years, other attempts were made to improve rubber, but some problems remained. For example, rubber products smelt bad when they were dissolved, and could turn either soft or {{q:9}} depending on the temperature. However, in 1839, a new process to {{q:10}} the substance greatly increased its potential. For example, rubber was used in the creation of the {{q:11}} industry during the industrial revolution. Then in 1888, the {{q:12}} was developed, and a few years later, the {{q:13}} of the motor car began.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 7,
              prompt: 'In 1818, ___ was produced using rubber',
              acceptedAnswers: ['waterproof cloth'],
            },
            {
              number: 8,
              prompt: 'in 1820 a machine was invented for recycling ___ of rubber.',
              acceptedAnswers: ['waste strips'],
            },
            {
              number: 9,
              prompt: 'could turn either soft or ___ depending on the temperature.',
              acceptedAnswers: ['rigid'],
            },
            {
              number: 10,
              prompt: 'a new process to ___ the substance greatly increased its potential.',
              acceptedAnswers: ['stabilise', 'stabilize'],
            },
            {
              number: 11,
              prompt:
                'rubber was used in the creation of the ___ industry during the industrial revolution.',
              acceptedAnswers: ['steam engines', 'steam engine'],
            },
            {
              number: 12,
              prompt: 'Then in 1888, the ___ was developed',
              acceptedAnswers: ['pneumatic tyre', 'pneumatic tire'],
            },
            {
              number: 13,
              prompt: 'a few years later, the ___ of the motor car began.',
              acceptedAnswers: ['mass production'],
            },
          ],
        },
      ],
    },
    {
      id: 't37-p2',
      partNumber: 2,
      title: 'The Return of Monkey Life',
      subtitle:
        'Rainforest trees growing anew on Central American farmland are helping scientists find ways for monkeys and agriculture to benefit one another.',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't37-p2-A',
          label: 'A',
          text: 'Hacienda La Pacifica, a remote working cattle ranch in Guanacaste Province in northern Costa Rica, has for decades been home to a community of mantled howler monkeys. Other native primates — white-faced capuchin monkeys and spider monkeys — were once common in this area, too, but vanished after the Pan-American Highway was built nearby in the 1950s and most of the surrounding land was cleared for cattle-raising. At Hacienda La Pacifica, however, an enlightened ranch owner chose to leave some strips of native trees growing. He used these as windbreaks to protect both cattle and their food crops from dry-season winds. In the process, the farmer unwittingly founded a unique laboratory for the study of monkeys.',
        },
        {
          id: 't37-p2-B',
          label: 'B',
          text: "Ken Glander, a primatologist from Duke University in the USA, is studying La Pacifica's monkeys in an effort to understand the relationship between howlers and regenerating forests at the edges of grazing lands. Studying such disturbed woodlands is increasingly important because throughout much of the New World Tropics, these are the only forests left. In the 18th century, tropical dry forests once covered most of Central America, but by the 1980s less than two percent remained undisturbed, and less than one percent was protected.",
        },
        {
          id: 't37-p2-C',
          label: 'C',
          text: "Howlers persist at La Pacifica, Glander explains, because they are leaf-eaters. They eat fruit when it is available but, unlike capuchin and spider monkeys, do not depend on large areas of fruiting trees. Glander is particularly interested in howlers' ability to thrive on leaves loaded with toxins — poisonous substances designed to protect the plants.\n\nFor leaf-eaters, long-term exposure to a specific plant toxin can increase their ability to neutralize the poisonous substances and absorb the leaf nutrients. Watching generations of howlers at La Pacifica has shown Glander that the monkeys keep their systems primed by sampling a variety of plants and then focusing on a small number of the most nutritious food items.\n\nThe leaves that grow in regenerating forests, like those at La Pacifica, are actually more howler-friendly than those produced by the centuries-old trees that survive farther south. In younger forests, trees put most of their limited energy into growing wood, leaves, and fruit, so they produce much lower levels of toxins than do well-established, old-growth trees.",
        },
        {
          id: 't37-p2-D',
          label: 'D',
          text: "The value of maturing forests to primates is also a subject of study at Santa Rosa National Park, about 35 miles northwest of La Pacifica. Large areas of Santa Rosa's forests had at one time been burnt to make space for cattle ranching and coffee farming, thereby devastating local monkey habitat. But in 1971, the government protected the area by designating it a National Park, and native tree species which had been absent for decades began to invade the abandoned pastures.\n\nCapuchins were the first to begin using the reborn forests, followed by howlers. Eventually, even spider monkeys, fruit-eaters that need large areas of continuous forest, returned. In the first 28 years following protection of the area, the capuchin population doubled, while the number of howlers increased sevenfold.",
        },
        {
          id: 't37-p2-E',
          label: 'E',
          text: 'Some of the same traits that allow howlers to survive at La Pacifica also explain their population boom in Santa Rosa. Howler reproduction is faster than that of other native monkey species. They give birth for the first time at about 3.5 years of age, compared with seven years for capuchins, and eight or more for spider monkeys. Also, while a female spider monkey will have a baby about once every four years, well-fed howlers can produce an infant every two years. Another factor is diet. Howlers are very adaptable feeders and only need a comparatively small home range. Spider monkeys, on the other hand, need to occupy a huge home range. Also crucial is the fact that the leaves howlers eat hold plenty of water, so the monkeys can survive away from open streams and water holes. This ability gives them a real advantage over capuchin and spider monkeys, which have suffered during the long, ongoing drought in the area.',
        },
        {
          id: 't37-p2-F',
          label: 'F',
          text: 'Alejandro Estrada, an ecologist at Estacion de Biologia Los Tuxtlas in Veracruz, Mexico, has been studying the ecology of a group of howler monkeys that thrive in a habitat totally altered by humans: a cacao plantation in Tabasco State, Mexico.\n\nCacao plants need shade to grow, so 40 years ago the owners of Cholula Cacao Farm planted figs, monkeypod, and other tall trees to form a protective canopy over their crop. The howlers moved in about 25 years ago after nearby forests were cut.\n\nThis strange habitat seems to support about as many monkeys as would a same-sized patch of wild forest. The howlers eat the leaves and fruit of the shade trees, leaving the valuable cacao pods alone.',
        },
        {
          id: 't37-p2-G',
          label: 'G',
          text: 'Estrada believes the monkeys bring underappreciated benefits to such plantations, dispersing the seeds of fruits such as fig and other shade trees, and fertilizing the soil. Spider monkeys also forage for fruit here, though they need nearby areas of forest to survive in the long term.\n\nHe hopes that farmers will begin to see the advantages of associating with wild monkeys, which could include potential ecotourism projects.\n\n"Conservation is usually viewed as a conflict between farming practices and the need to preserve nature," Estrada says. "We\'re moving away from that vision and beginning to consider ways in which commercial activities may become a tool for the conservation of primates in human-modified landscapes."',
        },
      ],
      questionGroups: [
        {
          id: 't37-p2-g1',
          questionRange: { start: 14, end: 17 },
          type: 'matching_information',
          title: 'Questions 14–17: Matching Information',
          instructions:
            'Reading Passage 2 has seven paragraphs, A–G.\nWhich paragraph contains the following information?\nWrite the correct letter, A–G, in boxes 14–17 on your answer sheet.\nNB: You may use any letter more than once.',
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
              number: 14,
              prompt:
                'A reason why newer forests provide howlers with better feeding opportunities than older forests.',
              acceptedAnswers: ['C'],
            },
            {
              number: 15,
              prompt: "A reference to a change in farmers' attitudes towards wildlife.",
              acceptedAnswers: ['G'],
            },
            {
              number: 16,
              prompt:
                'A description of the means by which howlers select the best available diet for themselves.',
              acceptedAnswers: ['C'],
            },
            {
              number: 17,
              prompt:
                'Figures relating to the reduction of natural wildlife habitat over a period of time.',
              acceptedAnswers: ['B'],
            },
          ],
        },
        {
          id: 't37-p2-g2',
          questionRange: { start: 18, end: 21 },
          type: 'summary_completion',
          title: 'Questions 18–21: Summary Completion',
          instructions:
            'Complete the summary below.\nChoose ONE WORD ONLY from the passage for each answer.\nWrite your answers in boxes 18–21 on your answer sheet.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Why do howlers have an advantage over other Central American monkeys?',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Howler monkeys have a more rapid rate of {{q:18}} than either capuchin or spider monkeys.',
                  'Unlike the other local monkey species, howlers can survive without eating {{q:19}}, and so can live inside a relatively small habitat area.',
                  'Their diet is more flexible, and they are able to tolerate leaves with high levels of {{q:20}}.',
                  'Howlers can also survive periods of {{q:21}} better than the other monkey species can.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 18,
              prompt:
                'Howler monkeys have a more rapid rate of ___ than either capuchin or spider monkeys.',
              acceptedAnswers: ['reproduction'],
            },
            {
              number: 19,
              prompt: 'howlers can survive without eating ___',
              acceptedAnswers: ['fruit'],
            },
            {
              number: 20,
              prompt: 'able to tolerate leaves with high levels of ___.',
              acceptedAnswers: ['toxins'],
            },
            {
              number: 21,
              prompt: 'survive periods of ___ better than the other monkey species can.',
              acceptedAnswers: ['drought'],
            },
          ],
        },
        {
          id: 't37-p2-g3',
          questionRange: { start: 22, end: 26 },
          type: 'matching_features',
          title: 'Questions 22–26: Matching Locations',
          instructions:
            'Look at the following features (Questions 22–26) and the list of locations below.\nMatch each feature with the correct location, A, B, or C.\nWrite the correct letter, A, B, or C, in boxes 22–26 on your answer sheet.\nNB: You may use any letter more than once.',
          allowReuseOptions: true,
          sharedOptions: [
            { key: 'A', text: 'Hacienda La Pacifica' },
            { key: 'B', text: 'Santa Rosa National Park' },
            { key: 'C', text: 'Cholula Cacao Farm' },
          ],
          questions: [
            {
              number: 22,
              prompt: 'It has seen the return of native tree species.',
              acceptedAnswers: ['B'],
            },
            {
              number: 23,
              prompt: 'It supports only one species of native monkey.',
              acceptedAnswers: ['A'],
            },
            {
              number: 24,
              prompt: 'Its monkey population helps the agriculture of the area.',
              acceptedAnswers: ['C'],
            },
            {
              number: 25,
              prompt: 'It is home to populations of all three local monkey species.',
              acceptedAnswers: ['B'],
            },
            {
              number: 26,
              prompt: 'Its landscape was altered by the construction of a transport link.',
              acceptedAnswers: ['A'],
            },
          ],
        },
      ],
    },
    {
      id: 't37-p3',
      partNumber: 3,
      title: 'The tuatara — past and future',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't37-p3-p1',
          text: 'The New Zealand species of lizard, the tuatara, is firmly embedded in the national psyche: an icon for today which dates from the age of dinosaurs; an ancient reptile commemorated on the back of the five cent coin. New Zealanders feel an affinity with the tuatara, and accept that active conservation management is required to ensure it will be among the legacies left to future generations.',
        },
        {
          id: 't37-p3-p2',
          text: "When European explorers reached New Zealand in 1769, they found two large islands, which together they called the 'mainland', and many tiny offshore islands around the coast. The naturalists who came with the explorers disregarded the tuatara, though it is improbable that none were seen. Only several decades later did a tuatara specimen reach the British Museum, where it was eventually classified as just another type of lizard. One of the first scientists who realized that aspects of tuatara anatomy were odd — unchanged for tens of thousands of years — was Albert Gunther in 1876. Gunther believed the tuatara was one of the most valuable objects in zoological anatomical collections, and also noted, in passing, the reptile was likely to become extinct.",
        },
        {
          id: 't37-p3-p3',
          text: "From today's perspective, it is striking that Gunther expressed no concern about the probable demise of the tuatara. He and his contemporaries were products of their age, strongly influenced by Charles Darwin's theory, which had only recently been published. Their views were something like this: Extinction is a natural process. It is sad that species disappear, but that is part of nature.",
        },
        {
          id: 't37-p3-p4',
          text: "There is a second important aspect of Gunther's work. He recorded, correctly, that some of the mammals introduced by Europeans were predators of the tuatara — particularly rats. But what he did not realise was that New Zealand has two species of rat, both introduced, both with an appetite for tuatara: the ship's rat came with European explorers and settlers, but the kiore rat had already been in the country for hundreds of years, brought by Polynesians from the Pacific Islands. Gunther failed to recognise the distinction, believing all rats to be a relatively recent introduction.",
        },
        {
          id: 't37-p3-p5',
          text: "Little further research was conducted until Ian Crook of the NZ Wildlife Service published his findings in 1973, which can be summarised as follows. Tuatara thrive on offshore islands with no rats. Tuatara never survived on islands with ship's rats. On a few islands, small and declining populations of tuatara occur with the kiore. This should not be seen, however, as evidence that tuatara and kiore can coexist. Rather, Crook proposed, kiore probably only arrived recently on such islands, and thus the small populations represent extinctions in progress.",
        },
        {
          id: 't37-p3-p6',
          text: 'Throughout the 1990s, Richard Holdaway and his colleagues at Victoria University in Wellington documented the surprising discovery that kiore probably arrived about 1800 years ago, although the human population of New Zealand is thought to be no older than 800 years. How is this possible? Presumably, Holdaway argued, the kiore were brought by Polynesian explorers who visited the country but did not settle. Thereafter, the rats were agents of ecological warfare, exterminating perhaps 1000-3000 species. Thus, tuatara and many other species were already rare or extinct when permanent human inhabitants — the Maori — arrived around 1300. This hypothesis is still being debated, but the evidence continues to accumulate in its favour.',
        },
        {
          id: 't37-p3-p7',
          text: "Conservation practice has changed dramatically since Crook's findings were published in 1973. Eradication of rats from any given environment was believed to be virtually impossible until about 1980, but since then has become routine. Enormous conservation benefits are accruing as newly rat-free offshore islands are providing sanctuaries for the country's rarest species. In 1995, for example, Nicola Nelson of the Department of Conservation established 68 tuatara on Titi Island. Since then, four more populations of tuatara have been established elsewhere under similar conditions. Today, numbers of tuatara are still a fraction of what they once were, but for the first time in 1800 years the decline has been reversed.",
        },
        {
          id: 't37-p3-p8',
          text: 'While the recovery of rare species is itself a good thing, the truly significant outcome of this research is that it liberates the imagination. If we can remove predatory introduced mammals from islands, why not from the mainland too? Perhaps the questions we ask should demonstrate even more visionary ambition. Can non-mammalian pests also be removed from the mainland? Our rivers, for example, are full of surrogate rats, in the form of introduced species of fish called trout. Some day more people will understand that trout have replaced a whole native fauna in our waterways, just as rats replaced tuatara on the mainland.',
        },
        {
          id: 't37-p3-p9',
          text: 'Will such knowledge lead to the creation of mainland aquatic islands where we can once again establish those species of indigenous fish that used to live in our rivers? Similarly, can bellbirds and tuis replace birds like starlings and mynahs? The answers to such questions are uncertain, and opposing sides will doubtless be fiercely debated. But the role of scientific knowledge in illuminating the past will be crucial. Just as we now no longer tolerate extinction, in the future we may no longer accept a mainland devoid of the biological wonders of our past such as tuatara. Conservation is thus not primarily about the past but about imagining and then creating the future we wish for our children and ourselves. For 80 million years until humans arrived, tuatara occurred throughout New Zealand — might they do so again?',
        },
      ],
      questionGroups: [
        {
          id: 't37-p3-g1',
          questionRange: { start: 27, end: 31 },
          type: 'multiple_choice_single',
          title: 'Questions 27–31: Multiple Choice',
          instructions: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              number: 27,
              prompt: 'What are we told about the Europeans who arrived in 1769?',
              options: [
                { key: 'A', text: 'They thought there was only one large island.' },
                { key: 'B', text: 'They had not come to study natural history.' },
                { key: 'C', text: 'They had no interest in the tuatara.' },
                { key: 'D', text: 'They sent a tuatara to the British Museum.' },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 28,
              prompt: 'What does the writer say about Albert Gunther in paragraph 3?',
              options: [
                { key: 'A', text: 'He believed the tuatara could fetch a high price.' },
                { key: 'B', text: 'He was typical of his generation of scientists.' },
                { key: 'C', text: "He disagreed with Charles Darwin's theory." },
                { key: 'D', text: 'He wanted to stop the tuatara becoming extinct.' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 29,
              prompt: 'What did Albert Gunther think about the rats in New Zealand?',
              options: [
                { key: 'A', text: 'They did not eat the tuatara.' },
                { key: 'B', text: 'There was one species of rat.' },
                { key: 'C', text: 'There had always been rats in New Zealand.' },
                { key: 'D', text: 'They were killed by Polynesians.' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 30,
              prompt: 'What did Ian Crook conclude from his research?',
              options: [
                { key: 'A', text: 'Tuatara are safe on small islands.' },
                { key: 'B', text: "Ship's rats kill more tuatara than kiore." },
                { key: 'C', text: 'Kiore cannot swim to offshore islands.' },
                { key: 'D', text: 'Rats and tuatara cannot live together.' },
              ],
              acceptedAnswers: ['D'],
            },
            {
              number: 31,
              prompt: "What were the findings of Richard Holdaway's research?",
              options: [
                { key: 'A', text: 'Maori settled more recently than previously thought.' },
                {
                  key: 'B',
                  text: 'The first Polynesian explorers formed permanent settlements.',
                },
                { key: 'C', text: "Ship's rats are the oldest rat species in the country." },
                { key: 'D', text: 'Rats caused extinctions before any humans settled.' },
              ],
              acceptedAnswers: ['D'],
            },
          ],
        },
        {
          id: 't37-p3-g2',
          questionRange: { start: 32, end: 35 },
          type: 'yes_no_not_given',
          title: 'Questions 32–35: Yes / No / Not Given',
          instructions:
            'Do the following statements agree with the claims of the writer in the Reading Passage?\nChoose:\nYES — if the statement agrees with the claims of the writer.\nNO — if the statement contradicts the claims of the writer.\nNOT GIVEN — if it is impossible to say what the writer thinks about this.',
          questions: [
            {
              number: 32,
              prompt:
                "The available research supports Holdaway's theory, but it has not been proved.",
              acceptedAnswers: ['YES'],
            },
            {
              number: 33,
              prompt:
                'Nowadays, it is possible to totally destroy a population of rats on a small island.',
              acceptedAnswers: ['YES'],
            },
            {
              number: 34,
              prompt:
                'Crook was the first person to recognize the potential of offshore islands as sanctuaries.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 35,
              prompt: 'Tuatara numbers are continuing to fall.',
              acceptedAnswers: ['NO'],
            },
          ],
        },
        {
          id: 't37-p3-g3',
          questionRange: { start: 36, end: 40 },
          type: 'summary_completion',
          title: 'Questions 36–40: Summary Completion (Word List)',
          instructions:
            'Complete the summary using the list of words, A–H, below.\nWrite the correct letter, A–H, in boxes 36–40.',
          sharedOptions: [
            { key: 'A', text: 'natural evolution' },
            { key: 'B', text: 'imagination' },
            { key: 'C', text: 'indigenous plants' },
            { key: 'D', text: 'trout' },
            { key: 'E', text: 'pollution' },
            { key: 'F', text: 'possibility' },
            { key: 'G', text: 'native fish' },
            { key: 'H', text: 'extinction' },
          ],
          structuredTemplate: {
            heading: 'What conclusions can we draw?',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'The most important result of the tuatara research is that it frees our {{q:36}}. Should we now go further and consider reintroducing {{q:37}} to our mainland rivers? For example, there are many similarities between rats and {{q:38}}. Perhaps our children will come to believe in the {{q:39}} of species, in the same way that our generation refuses to accept {{q:40}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 36,
              prompt: 'The most important result of the tuatara research is that it frees our ___.',
              acceptedAnswers: ['B'],
            },
            {
              number: 37,
              prompt:
                'Should we now go further and consider reintroducing ___ to our mainland rivers?',
              acceptedAnswers: ['G'],
            },
            {
              number: 38,
              prompt: 'For example, there are many similarities between rats and ___.',
              acceptedAnswers: ['D'],
            },
            {
              number: 39,
              prompt: 'Perhaps our children will come to believe in the ___ of species,',
              acceptedAnswers: ['F'],
            },
            {
              number: 40,
              prompt: 'in the same way that our generation refuses to accept ___.',
              acceptedAnswers: ['H'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T08:30:00.000Z',
  updatedAt: '2026-12-24T08:30:00.000Z',
};
