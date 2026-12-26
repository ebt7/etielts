import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_38: ReadingTest = {
  id: 'ielts-reading-test-38',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 38',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 38',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  passages: [
    {
      id: 't38-p1',
      partNumber: 1,
      title: 'The Tuatara of New Zealand',
      rubric:
        'Do the following statements agree with the information given in the reading passage? Read carefully and answer Questions 1–13.',
      paragraphs: [
        {
          id: 't38-p1-p1',
          text: 'Tuatara are lizard-like reptiles found only in New Zealand. They are representative of ancient life forms. Tuatara are the only living representatives of an ancient lineage of reptiles called Sphenodontia, which is over 250 million years old. Because tuatara still resemble fossils of reptiles that lived during the age of dinosaurs, they are often called living fossils. Now, just two species of tuatara survive, and only in New Zealand. One is the Brothers Island tuatara which, until recent re-introductions to sanctuaries (safe places for wildlife), only survived on North Brother Island. The other species is the common tuatara, which survives on many other offshore islands. Although the tuatara species appear similar, they have genetic differences.',
        },
        {
          id: 't38-p1-p2',
          text: 'Tuatara bones have been found in many parts of New Zealand. Where dated, they are usually a few hundred to 5,000 years old. It is not known whether these bones are from the two living species or from other species that are now extinct. Many anatomical features distinguish tuatara from other living reptiles; for example, they have a defining pattern of openings in the skull, a unique type of hemoglobin in the blood, and males have no external reproductive organ. Adults are between 30 and 75 centimeters long and weigh between 250 and 1,200 grams. Males are larger than females and have more developed spines in the crest along the neck, back, and tail.',
        },
        {
          id: 't38-p1-p3',
          text: 'The male tuatara courts the female by approaching her with a proud walk. Tuatara mate in late summer, and the female usually lays 6 – 10 eggs the following spring in a shallow nest at ground level. She may guard the nest for a few nights, then return to her burrow underground. The eggs incubate for about a year, so hatchlings emerge around the time that eggs are being laid the following season. Evidence indicates that the gender of tuatara hatchlings is determined by both genetic and environmental factors. It is said that warmer eggs are more likely to produce male tuatara, and cooler eggs to produce females. The hatchlings receive no parental care and need to find their own food.',
        },
        {
          id: 't38-p1-p4',
          text: 'Tuatara live for a relatively long time, reaching reproductive maturity at about 15 years, and may breed for many decades. Their maximum lifespan is not known for certain, but many tuatara have reached 80 years, still looking vigorous and healthy. Tuatara live in underground burrows and are more active at night, but will come out during the day to bask in the sun. Both sexes are territorial, and males aggressively defend their territory by posing and fighting if necessary. Teeth are their main weapons, and a bite can cause serious injury. Tuatara are carnivorous, eating invertebrates, lizards, and the baby seabirds with which they often share burrows.',
        },
        {
          id: 't38-p1-p5',
          text: 'Tuatara were once widespread and abundant on the New Zealand mainland, but when Polynesian settlers arrived in New Zealand around 1250 – 1300 AD, they brought with them Pacific rats, which killed tuatara. By the time of European settlement in the 1840s, tuatara were almost extinct on the New Zealand mainland. Some islands provided temporary havens, but soon these too began to be invaded by rats and other mammalian predators. Gradually, tuatara became restricted to 32 nearshore islands. Many of these islands were tiny, some as small as only one hectare. A few, such as the Poor Knights Islands off the Northland coast or Stephens Island in Cook Strait, were never invaded by rats and had few of the other mammals that threaten native animals.',
        },
        {
          id: 't38-p1-p6',
          text: 'The Brothers Island tuatara survived only on the tiny, 4-hectare North Brother Island in Cook Strait. The common tuatara lives on islands off the north-eastern coast of New Zealand and on some islands in Cook Strait. However, two new populations of the Brothers Island tuatara have been created on Titi Island in the Marlborough Sounds and on Somes Island in Wellington Harbour.',
        },
        {
          id: 't38-p1-p7',
          text: 'Tuatara can live in remarkably dense populations. Most tuatara islands have 50 – 100 tuatara per hectare, so an island of only 10 hectares may have a population of hundreds. Larger islands with many seabirds and invertebrates, which tuatara eat, may have greater densities. The largest population is on Stephens Island, where there are estimated to be as many as 2,500 per hectare in some places and a total of at least 30,000. The total number of tuatara on all the islands is estimated to be between 50,000 and 100,000.',
        },
        {
          id: 't38-p1-p8',
          text: 'Legal protection was granted to tuatara and the islands they occupied in 1895, but the reptiles continued to decline. Since then, active conservation management has reversed the decline, and new populations have become established on predator-free islands. In the mid-1980s, the New Zealand Wildlife Service and its successor, the Department of Conservation, developed ways to eradicate rats from islands. Rats have now gone from almost all of the tuatara islands, making them safe for many threatened native species. In addition, the collection by conservationists of eggs for incubation in captivity, breeding in captivity, and moving tuatara to rat-free islands have increased the number of islands that are inhabited by tuatara to 37. Many new tuatara populations are planned for islands and mainland reserves that have been freed of predators.',
        },
      ],
      questionGroups: [
        {
          id: 't38-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'true_false_not_given',
          title: 'Questions 1–6: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in the reading passage?\nIn boxes 1–6 on your answer sheet, select:\nTRUE — if the statement agrees with the information\nFALSE — if the statement contradicts the information\nNOT GIVEN — if there is no information on this',
          questions: [
            {
              number: 1,
              prompt: 'The two living species of tuatara look alike.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 2,
              prompt: 'Many of the tuatara bones that have been found are millions of years old.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 3,
              prompt:
                'The tails of male tuatara are a different colour from the tails of female tuatara.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 4,
              prompt: 'The female tuatara lays eggs in a burrow.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 5,
              prompt: 'There are higher numbers of female hatchlings than males.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 6,
              prompt: 'Once they have hatched, young tuatara have to look after themselves.',
              acceptedAnswers: ['TRUE'],
            },
          ],
        },
        {
          id: 't38-p1-g2',
          questionRange: { start: 7, end: 13 },
          type: 'note_completion',
          title: 'Questions 7–13: Note Completion',
          instructions:
            'Complete the notes below.\nChoose ONE WORD AND/OR A NUMBER from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: true,
            instructionText: 'ONE WORD AND/OR A NUMBER',
          },
          structuredTemplate: {
            heading: 'The Tuatara',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Lifespan',
                lines: [
                  '• maximum lifespan unknown',
                  '• many live to at least {{q:7}} years old',
                ],
              },
              {
                subheading: 'Behaviour',
                lines: [
                  '• attack other creatures with their {{q:8}}',
                  '• eat young {{q:9}} that live in the same burrows, invertebrates, and reptiles',
                ],
              },
              {
                subheading: 'Population',
                lines: [
                  '• abundant until rats were introduced by {{q:10}} people',
                  '• by the 1840s, hardly any tuatara found on the {{q:11}}',
                  '• islands off the north-eastern coast and in Cook Strait now home to the {{q:12}} tuatara',
                  '• Brothers Island tuatara found on North Brother Island',
                  '• density of tuatara on Stephens Island is up to {{q:13}} tuatara for every hectare',
                ],
              },
              {
                subheading: 'Protection of the Species',
                lines: [
                  '• Tuatara population dropped until rats were eradicated from islands',
                  '• Eggs were gathered by the Department of Conservation',
                ],
              },
            ],
          },
          questions: [
            {
              number: 7,
              prompt: 'many live to at least ___ years old',
              acceptedAnswers: ['80'],
            },
            {
              number: 8,
              prompt: 'attack other creatures with their ___',
              acceptedAnswers: ['teeth'],
            },
            {
              number: 9,
              prompt: 'eat young ___ that live in the same burrows, invertebrates, and reptiles',
              acceptedAnswers: ['seabirds'],
            },
            {
              number: 10,
              prompt: 'abundant until rats were introduced by ___ people',
              acceptedAnswers: ['Polynesian'],
            },
            {
              number: 11,
              prompt: 'by the 1840s, hardly any tuatara found on the ___',
              acceptedAnswers: ['mainland'],
            },
            {
              number: 12,
              prompt:
                'islands off the north-eastern coast and in Cook Strait now home to the ___ tuatara',
              acceptedAnswers: ['common'],
            },
            {
              number: 13,
              prompt: 'density of tuatara on Stephens Island is up to ___ tuatara for every hectare',
              acceptedAnswers: ['2500', '2,500'],
            },
          ],
        },
      ],
    },
    {
      id: 't38-p2',
      partNumber: 2,
      title: 'Violins and Very Cold Weather',
      subtitle:
        'Lloyd Burckle and Henri D Grissino-Mayer suggest a link between the great Italian violin-makers and a mini ice-age 300 years ago',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't38-p2-A',
          label: 'A',
          text: 'There is considerable controversy surrounding reasons why instruments made by the artisans of Cremona in Italy in the late 17th and early 18th centuries sound superior compared to modern instruments. The famous violin-making families of Amati, Stradivari, and Guarneri certainly included many highly accomplished craftsmen, and the popular belief is that the skills of these Cremonese artisans, combined with either a secret ingredient or undocumented process, gave their instruments the rich sound so highly admired by professional musicians. The nature of that secret ingredient has been the subject of conjecture for many years and is still fuelling discussion. Theories have included the development and use of a specially formulated varnish applied to the wood to protect it, drying the wood in ovens, the re-use of old wood taken from castles, and soaking the wood in water to get rid of supposedly harmful chemicals before seasoning.',
        },
        {
          id: 't38-p2-B',
          label: 'B',
          text: 'However, no basis has been found for these possible explanations. There is no documented evidence of wood being artificially dried by violin-makers, and this process was most likely unknown to these artisans. Nor can seasoning — the practice of leaving wood for the moisture to evaporate naturally — be invoked as a possible explanation, as considerable variability exists in the lengths of seasoning periods, even among individual makers. Instruments made by the most renowned of all violin-makers, Antonio Stradivari (1644–1737), have seasoning periods as short as seven years and as long as 31 years, for example. A secret varnish has yet to be demonstrated, despite considerable scientific analyses that include ultraviolet photography, electron microscopy, ion backscattering and X-ray investigations. Finally, some have suggested that Stradivari used wood taken from castles. This theory has been discounted because analyses on numerous instruments attributed to Stradivari demonstrated ages for the wood that were contemporary with his lifetime.',
        },
        {
          id: 't38-p2-C',
          label: 'C',
          text: 'Violin-makers have always known that the secret of a quality instrument lies in the selection of the wood. Maple wood (Acer spp.) is preferred for the back, ribs, and neck of the instrument while spruce (Picea spp.) is often used for the top. These woods have superior acoustical and mechanical properties, having the least loss of energy through internal friction compared to other woods. For example, spruce cells are light, physiologically simple, hollow, and rigid — ideal properties for enhanced acoustic quality. Only trees that have grown in thin, poor soils at higher elevations on north-facing slopes have the dense wood grain that helps instill a superior tone in violins. Long winters and cool summers produce wood that has the slow, even growth ideal for producing quality sounding boards.',
        },
        {
          id: 't38-p2-D',
          label: 'D',
          text: 'Stradivari and other eminent Italian violin-makers of the 17th and early 18th centuries had neighbouring workshops in Cremona and would most probably have used the nearby high forest slopes of the southern Italian Alps for their supplies of spruce wood. A probable location is the famous "Forest of the Violins" in the Parco Naturale Paneveggio in the eastern part of Trentino, long familiar to violin-makers for its \'fir trees of resonance\'.',
        },
        {
          id: 't38-p2-E',
          label: 'E',
          text: "Wood with high density can, however, be found in trees growing in a variety of habitats and environmental settings in numerous higher-elevation locations throughout the world. Hence, an account of the Cremonese craftsmen's superior sound quality based solely on wood properties is insufficient. Instead, could the superior sound quality be explained by a combination of wood properties, environmental characteristics, and macroclimatic conditions? Could the wood used by the Cremonese makers have had particular physical characteristics that were perhaps time-specific? These were questions that required more thorough research.",
        },
        {
          id: 't38-p2-F',
          label: 'F',
          text: 'The well-documented Maunder Minimum (1645–1715) was a period characterized by a scarcity of sunspots and a reduction in overall solar activity. It coincided with a sharp dip in temperatures and a period of extremely cold weather in western Europe. Analyses of high-elevation forest areas of the European Alps reveal a long period of reduced growth rates between approximately 1625 and 1720, identified by the narrow rings visible in the cross-sections of tree samples from that era.',
        },
        {
          id: 't38-p2-G',
          label: 'G',
          text: "It seems likely that the narrow tree rings that identify the Maunder Minimum in Europe played a significant role in the enhanced sound quality of instruments produced by the Cremonese craftsmen. Narrow rings would not only strengthen the violin, but lend the wood a high degree of density — the property so important for acoustic resonance. It is surely significant that Stradivari's working lifetime coincides exactly with this climatic period, and that to fashion the most prized and valued instruments of his 'Golden Period' (1700–1720), he would have used the only wood available to him, i.e. from trees that grew during the Maunder Minimum. The onset of the Maunder Minimum at a time when the skills of the Cremonese violin-makers reached their peak perhaps made that crucial difference in the violin's tone and brilliance. Furthermore, the conjunction of elevation, topography, soil properties and a deterioration in climate was temporally unique — climate conditions with temperatures such as those that occurred during the Maunder Minimum simply cannot and do not occur today in areas where the Cremonese makers obtained their wood.",
        },
      ],
      questionGroups: [
        {
          id: 't38-p2-g1',
          questionRange: { start: 14, end: 20 },
          type: 'matching_headings',
          title: 'Questions 14–20: Matching Headings',
          instructions:
            'Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            { key: 'i', text: 'Propositions that needed further investigation' },
            { key: 'ii', text: 'The most valuable instrument ever made' },
            {
              key: 'iii',
              text: 'An unrepeated mix of professional and environmental circumstances',
            },
            { key: 'iv', text: 'A remarkable woodworking technique' },
            { key: 'v', text: 'An ongoing debate' },
            { key: 'vi', text: 'Choosing the materials for different parts of a violin' },
            { key: 'vii', text: 'Disproving some hypotheses' },
            { key: 'viii', text: 'A well-known source of suitable wood' },
            { key: 'ix', text: 'Evidence of some exceptional environmental conditions' },
          ],
          questions: [
            { number: 14, prompt: 'Paragraph A', acceptedAnswers: ['v'] },
            { number: 15, prompt: 'Paragraph B', acceptedAnswers: ['vii'] },
            { number: 16, prompt: 'Paragraph C', acceptedAnswers: ['vi'] },
            { number: 17, prompt: 'Paragraph D', acceptedAnswers: ['viii'] },
            { number: 18, prompt: 'Paragraph E', acceptedAnswers: ['i'] },
            { number: 19, prompt: 'Paragraph F', acceptedAnswers: ['ix'] },
            { number: 20, prompt: 'Paragraph G', acceptedAnswers: ['iii'] },
          ],
        },
        {
          id: 't38-p2-g2',
          questionRange: { start: 21, end: 24 },
          type: 'summary_completion',
          title: 'Questions 21–24: Summary Completion',
          instructions:
            'Complete the summary below.\nChoose ONE WORD ONLY from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'The Cremonese violins: fine artistry — but what else?',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  "There is no doubt that the superior quality of the late 17th- and early 18th-century Cremonese violins is due in large part to the {{q:21}} of the people who crafted them. But it has long been felt that other factors were involved. There has been extensive research into whether the composition of the varnish that was put on the wood could account for the unique sound of the Cremonese violins. Some people have also put forward the idea that Stradivari made his instruments from wood which had already been used in old buildings such as {{q:22}}. Scientific analysis has proved this not to be the case. Other theories have focused on the violin-makers' method of using {{q:23}} to dry their wood before use, or using water to remove dangerous {{q:24}} from the wood. A further suggestion concerns the amount of time taken for the process known as seasoning. However, craftsmen differed in the time they allowed for this.",
                ],
              },
            ],
          },
          questions: [
            {
              number: 21,
              prompt: 'due in large part to the ___ of the people who crafted them.',
              acceptedAnswers: ['skills'],
            },
            {
              number: 22,
              prompt:
                'wood which had already been used in old buildings such as ___.',
              acceptedAnswers: ['castles'],
            },
            {
              number: 23,
              prompt: "violin-makers' method of using ___ to dry their wood before use",
              acceptedAnswers: ['ovens'],
            },
            {
              number: 24,
              prompt: 'using water to remove dangerous ___ from the wood.',
              acceptedAnswers: ['chemicals'],
            },
          ],
        },
        {
          id: 't38-p2-g3',
          questionRange: { start: 25, end: 26 },
          type: 'multiple_choice_multi',
          title: 'Questions 25–26: Choose TWO Letters',
          instructions:
            'Choose TWO letters, A–E.\nWhich TWO of these factors are mentioned in the passage as possibly having a significant effect on the eventual quality of a violin?',
          maxSelections: 2,
          questions: [
            {
              number: 25,
              prompt:
                'Which TWO factors may significantly affect the quality of a violin? (Choice 1 of 2)',
              options: [
                { key: 'A', text: 'the altitude at which a tree is grown' },
                { key: 'B', text: "the stage of a tree's growth at which it is cut down" },
                { key: 'C', text: 'the steepness of the mountains where a tree is grown' },
                { key: 'D', text: "the lack of rain during a tree's growing period" },
                {
                  key: 'E',
                  text: 'the nutritional composition of the earth in which a tree is grown',
                },
              ],
              acceptedAnswers: ['A'],
            },
            {
              number: 26,
              prompt:
                'Which TWO factors may significantly affect the quality of a violin? (Choice 2 of 2)',
              options: [
                { key: 'A', text: 'the altitude at which a tree is grown' },
                { key: 'B', text: "the stage of a tree's growth at which it is cut down" },
                { key: 'C', text: 'the steepness of the mountains where a tree is grown' },
                { key: 'D', text: "the lack of rain during a tree's growing period" },
                {
                  key: 'E',
                  text: 'the nutritional composition of the earth in which a tree is grown',
                },
              ],
              acceptedAnswers: ['E'],
            },
          ],
        },
      ],
    },
    {
      id: 't38-p3',
      partNumber: 3,
      title: 'A closer examination of a study on verbal and non-verbal messages',
      rubric:
        'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't38-p3-A',
          label: 'A',
          text: "Description of the Study\n\nThe findings of a study on verbal and non-verbal messages in communication by Albert Mehrabian and his colleagues at UCLA in 1967 have been quoted so frequently that they are now often regarded as a self-evident truth.\n\nIn the first experiment, subjects were asked to listen to a recording of a female saying the word 'maybe' in three tones of voice to convey liking, neutrality, and disliking. The subjects were then shown photos of female faces expressing the same three emotions and were asked to guess the emotions in the recorded voice and the photos. It was found that the photos got more accurate responses than the voices.\n\nIn the second experiment, subjects listened to nine recorded words spoken in different tones of voice. Three words had positive meanings (e.g., honey), three were neutral (e.g., oh), and three were negative (e.g., terrible). Again, the subjects had to guess the speaker's emotions. It was found that tone of voice carried more meaning than the individual words.\n\nFrom these experiments, the researchers concluded that 7% of our feeling towards a speaker is based on the actual words they use, 38% on their tone of voice, and 55% on their body language (e.g., facial expression).",
        },
        {
          id: 't38-p3-B',
          label: 'B',
          text: 'Methodological Issues\n\nHowever, a closer look at the study reveals several limitations. The first is that the entire study involved only 62 subjects. Of these, 25 were used to select the word for the first experiment, while the key issue—comparing verbal and non-verbal communication—was determined by only the 37 remaining subjects. All were female undergraduates who participated as part of their introductory psychology course, and their ages and academic qualifications seem remarkably uniform. Thus, the findings may simply be a product of the nature of the sample.\n\nCritics have also pointed out that the 7-38-55 formula is flawed since it was pieced together from two different experiments, neither of which involved all three channels (verbal, vocal, and facial). In addition, in the first experiment, the single word maybe was used throughout, so it was impossible for the effects of changes in verbal input to be assessed. The researchers intentionally used a "neutral" word so naturally, the subjects found little meaning there. Clearly, such a methodology lacks validity. In the real world, people communicate in a particular context and speak in phrases and full-blown sentences, making extensive use of the multi-faceted vehicle of language.\n\nMy concern is that interpretations of this study have gained such prominence in our pedagogical literature. This 7-38-55 formula appears in many basic texts used for training in public speaking, interpersonal communication, and organizational communication.',
        },
        {
          id: 't38-p3-C',
          label: 'C',
          text: 'Lessons to Consider\n\nClearly, one appealing aspect of the Mehrabian study is its numerical precision. Communication is a complex phenomenon, but it seems less so when we can rely on these three magical numbers. In contrast to the ambiguities of language, numbers seem to possess exactness. And the popular appeal of the study has given the 7-38-55 formula enormous credibility. There is a certain mystique about non-verbal communication, and the continued references to this research sustain it, encouraging people to believe in the overwhelming importance of the non-verbal message compared with the verbal one.\n\nYet we know that even one well-chosen word to a colleague or friend can make or break a communicative effort. Words do matter. Bradley (1991), one of the few textbook writers to criticize the Mehrabian study, makes the same point when he observes, "If we could communicate 93% of information and attitudes with vocal and facial cues, it would be wasteful to spend time learning a language."\n\nMehrabian himself believes his research should not be interpreted to devalue the role of language in communication, saying:\n"Please remember that all my findings dealt with communications of feelings and attitudes. It is absurd to imply or suggest that the verbal portion of all communication constitutes only 7% of the message... anytime we communicate abstract relationships (e.g., x = y²) clearly 100% of the entire communication is verbal" (Mehrabian, 1996).\n\nTo be fair, many textbook writers attempt to be faithful to the context of Mehrabian\'s research. For example, Stewart and D\'Angele (1988) write: "Mehrabian argues that when we\'re uncertain about what someone\'s feeling, or about how much we like him or her, we rely... only 7% on the words that are spoken." Others try to play down the specific percentages, saying that an understanding of the general importance of non-verbal cues is more important. Nonetheless, other textbook authors simply use the numbers without placing any limits on their meaning.',
        },
        {
          id: 't38-p3-D',
          label: 'D',
          text: 'Conclusion\n\nSince this relatively small study was first published, it has achieved an influence far beyond its intended scope. We need to put it into its proper perspective and learn some important lessons from it regarding social science research, communication pedagogy, and the forces which have created widespread misunderstanding about communication.',
        },
      ],
      questionGroups: [
        {
          id: 't38-p3-g1',
          questionRange: { start: 27, end: 30 },
          type: 'summary_completion',
          title: 'Questions 27–30: Summary Completion (Word List)',
          instructions:
            'Complete the summary using the list of words and phrases, A–H, below.\nWrite the correct letter, A–H, in boxes 27–30 on your answer sheet.',
          sharedOptions: [
            { key: 'A', text: 'facial expressions' },
            { key: 'B', text: 'purposes' },
            { key: 'C', text: 'printed words' },
            { key: 'D', text: 'effects' },
            { key: 'E', text: 'word meanings' },
            { key: 'F', text: 'gender differences' },
            { key: 'G', text: 'feelings' },
            { key: 'H', text: 'characteristics' },
          ],
          structuredTemplate: {
            heading: "Mehrabian's 1967 study",
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Albert Mehrabian and his colleagues carried out an influential study comparing the {{q:27}} of verbal and non-verbal communication.',
                  'This involved two experiments. In both experiments, subjects had to identify the {{q:28}} being communicated by other people.',
                  'The two main areas focused on in the first experiment were voice tones and {{q:29}} while the second focused mainly on voice tones and {{q:30}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 27,
              prompt: 'comparing the ___ of verbal and non-verbal communication.',
              acceptedAnswers: ['D'],
            },
            {
              number: 28,
              prompt: 'subjects had to identify the ___ being communicated by other people.',
              acceptedAnswers: ['G'],
            },
            {
              number: 29,
              prompt: 'first experiment were voice tones and ___',
              acceptedAnswers: ['A'],
            },
            {
              number: 30,
              prompt: 'the second focused mainly on voice tones and ___.',
              acceptedAnswers: ['E'],
            },
          ],
        },
        {
          id: 't38-p3-g2',
          questionRange: { start: 31, end: 35 },
          type: 'yes_no_not_given',
          title: 'Questions 31–35: Yes / No / Not Given',
          instructions:
            'Do the following statements agree with the views of the writer in Reading Passage 3?\nYES — if the statement agrees with the views of the writer\nNO — if the statement contradicts the views of the writer\nNOT GIVEN — if it is impossible to say what the writer thinks about this',
          questions: [
            {
              number: 31,
              prompt: 'One limitation of the study was that there were too few subjects involved.',
              acceptedAnswers: ['YES'],
            },
            {
              number: 32,
              prompt:
                'The fact that the subjects in the study came from a similar background was an advantage.',
              acceptedAnswers: ['NO'],
            },
            {
              number: 33,
              prompt:
                'The two experiments should have been carried out in a different order.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 34,
              prompt:
                "The researchers' choice of a neutral word was helpful in the context of the study.",
              acceptedAnswers: ['NO'],
            },
            {
              number: 35,
              prompt:
                'The study would have been more valid if it had included a range of languages.',
              acceptedAnswers: ['NOT GIVEN'],
            },
          ],
        },
        {
          id: 't38-p3-g3',
          questionRange: { start: 36, end: 40 },
          type: 'multiple_choice_single',
          title: 'Questions 36–40: Multiple Choice',
          instructions:
            'Choose the correct letter, A, B, C, or D.\nWrite the correct letter in boxes 36–40 on your answer sheet.',
          questions: [
            {
              number: 36,
              prompt:
                "What does the writer say about the numerical precision of Mehrabian's study?",
              options: [
                { key: 'A', text: 'It makes the claims more attractive.' },
                { key: 'B', text: 'It is the strongest point of the study.' },
                { key: 'C', text: 'It will appeal to superstitious people.' },
                { key: 'D', text: 'It allows comparison between languages.' },
              ],
              acceptedAnswers: ['A'],
            },
            {
              number: 37,
              prompt:
                'What does the writer say about the popularity of the 7-38-55 formula?',
              options: [
                { key: 'A', text: 'It is unlikely to maintain its present status.' },
                { key: 'B', text: 'It is leading to an undervaluing of language.' },
                { key: 'C', text: 'It should be applied in a more practical way.' },
                { key: 'D', text: 'It may help understanding of non-verbal messages.' },
              ],
              acceptedAnswers: ['B'],
            },
            {
              number: 38,
              prompt: 'What point is Bradley making about language learning?',
              options: [
                { key: 'A', text: 'Language could be learned more efficiently than it is.' },
                {
                  key: 'B',
                  text: 'More research is needed into attitudes to communication.',
                },
                {
                  key: 'C',
                  text: 'More should be spent looking at tone and body language.',
                },
                {
                  key: 'D',
                  text: 'Language must be important since we make an effort to acquire it.',
                },
              ],
              acceptedAnswers: ['D'],
            },
            {
              number: 39,
              prompt: 'What does Mehrabian himself say about his findings?',
              options: [
                {
                  key: 'A',
                  text: 'They are relevant to only one area of communication.',
                },
                {
                  key: 'B',
                  text: 'It is only in maths that 100% of communication is verbal.',
                },
                {
                  key: 'C',
                  text: 'Feelings are more difficult to communicate than numerical facts.',
                },
                {
                  key: 'D',
                  text: 'Non-verbal communication is the main part of the message.',
                },
              ],
              acceptedAnswers: ['A'],
            },
            {
              number: 40,
              prompt:
                'What is the writer\'s purpose in the paragraph beginning "To be fair…" ?',
              options: [
                { key: 'A', text: "To justify the strong points of Mehrabian's study." },
                { key: 'B', text: 'To outline other research on non-verbal behaviour.' },
                {
                  key: 'C',
                  text: "To present varying interpretations of Mehrabian's study.",
                },
                {
                  key: 'D',
                  text: 'To show that textbooks tend to ignore non-verbal behaviour.',
                },
              ],
              acceptedAnswers: ['C'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T08:30:00.000Z',
  updatedAt: '2026-12-24T08:30:00.000Z',
};
