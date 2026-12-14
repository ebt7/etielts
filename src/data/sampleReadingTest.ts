import type { ReadingTest } from '../types/ielts';

export const SAMPLE_READING_TEST: ReadingTest = {
  id: 'ielts-academic-reading-mock-01',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Academic Reading Practice Test',
  sourceLabel: 'Official CD-IELTS Simulation',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 'passage-1',
      partNumber: 1,
      title: 'How Do Plants Talk to Each Other?',
      rubric: 'You should spend about 20 minutes on Questions 1–8, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 'p1-a',
          label: 'A',
          text: 'For centuries, plants were viewed as passive organisms, incapable of perception, communication, or intent. However, recent breakthroughs in plant neurobiology and ecology have shattered this static image. Research shows that plants possess sophisticated communication systems, sending and receiving signals through both the air and subterranean networks. Far from being isolated individuals, plants engage in complex social interactions, warning neighbors of impending threats, sharing vital resources, and even recognizing their own kin.',
        },
        {
          id: 'p1-b',
          label: 'B',
          text: 'One of the most well-documented modes of plant communication involves airborne chemical signals known as Volatile Organic Compounds (VOCs). When a plant is attacked by insect herbivores—such as caterpillars or aphids—it releases distinct chemical cocktails into the air. These airborne signals travel to neighboring plants of the same or even different species. Upon receiving these chemical warnings, neighboring plants immediately begin mounting their own defenses. They may synthesize toxic chemicals, produce bitter-tasting compounds to deter feeding, or release volatile signals that attract natural predators of the invading insects, effectively summoning a biological defense force.',
        },
        {
          id: 'p1-c',
          label: 'C',
          text: 'A classic example of airborne communication occurs in acacia trees across the African savanna. When giraffes begin browsing on acacia leaves, the trees respond by pumping high concentrations of tannin into their foliage, rendering the leaves unpalatable and toxic. Simultaneously, the damaged tree releases ethylene gas into the wind. Nearby acacia trees detect the ethylene signal and proactively boost tannin production in their leaves before the giraffes can reach them. Consequently, giraffes have adapted to feed downwind or travel significant distances between trees to avoid pre-defended foliage.',
        },
        {
          id: 'p1-d',
          label: 'D',
          text: 'Communication is not confined to the atmosphere; an intricate subterranean communication system exists beneath the forest floor. Roots are intimately connected through an extensive web of fungal threads known as mycorrhizal networks, often dubbed the "Wood Wide Web." These mutually beneficial fungal structures link the root systems of multiple individual trees and plant species across vast areas. Through these underground conduits, plants exchange carbon, nitrogen, phosphorus, and water.',
        },
        {
          id: 'p1-e',
          label: 'E',
          text: 'When a plant is infected by a fungal disease or attacked by pests, it transmits chemical alarm signals through the mycorrhizal network to neighboring, healthy plants. Experiments conducted with tomato plants demonstrated that when a central plant was infected with early blight, neighboring plants connected solely by underground fungal hyphae began producing defensive enzymes prior to any direct physical exposure to the disease. This subterranean warning system allows plant communities to build collective immunity against emerging environmental threats.',
        },
        {
          id: 'p1-f',
          label: 'F',
          text: 'In addition to defense, plants utilize root networks for resource allocation and kin recognition. Dominant canopy trees, often called "mother trees," use the mycorrhizal network to feed shaded young seedlings, transferring sugars to help them survive under the dark canopy. Furthermore, research indicates that plants can distinguish between roots of their own species and those of unrelated competitors. When growing near kin, plants restrict root competition, allowing shared space and resources; conversely, when encountering unrelated strangers, plants aggressively expand their root systems to capture available nutrients.',
        },
        {
          id: 'p1-g',
          label: 'G',
          text: 'Despite these remarkable findings, scientists caution against overly anthropomorphic interpretations. Plants do not possess central nervous systems or conscious intentionality. Instead, plant communication relies on evolved physiological feedback mechanisms and biochemical cascades. Nevertheless, understanding these intricate signaling networks is transforming agriculture and forestry. By cultivating crop varieties that maintain strong mycorrhizal associations and robust chemical signaling, farmers can reduce reliance on synthetic pesticides and build resilient, self-protecting agricultural ecosystems.',
        },
      ],
      questionGroups: [
        {
          id: 'p1-g1',
          questionRange: { start: 1, end: 2 },
          type: 'matching_headings',
          title: 'Questions 1–2',
          instructions:
            'Reading Passage 1 has seven paragraphs, A–G. Choose the correct heading for Paragraphs A and B from the list of headings below.',
          sharedOptions: [
            { key: 'i', text: 'Subterranean warning signals via fungal connections' },
            { key: 'ii', text: 'Airborne chemical defense and summoning natural predators' },
            { key: 'iii', text: 'Practical applications of plant signaling in farming' },
            { key: 'iv', text: 'Overturning the traditional view of plants as passive' },
            { key: 'v', text: 'Resource sharing and kin recognition among connected roots' },
          ],
          questions: [
            {
              number: 1,
              prompt: 'Paragraph A',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A explains how recent breakthroughs shattered the historical view of plants as passive organisms.',
            },
            {
              number: 2,
              prompt: 'Paragraph B',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B describes Volatile Organic Compounds (VOCs) released into the air and signals that attract natural predators.',
            },
          ],
        },
        {
          id: 'p1-g2',
          questionRange: { start: 3, end: 4 },
          type: 'true_false_not_given',
          title: 'Questions 3–4',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            {
              number: 3,
              prompt:
                'Tomato plants connected by fungal networks can prepare defenses before disease reaches them.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E states that neighboring tomato plants began producing defensive enzymes prior to any direct physical exposure to the disease.',
            },
            {
              number: 4,
              prompt:
                'Mother trees transfer sugars only to seedlings that belong to their own species.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F mentions mother trees feeding shaded young seedlings, but does not state whether they feed only their own species.',
            },
          ],
        },
        {
          id: 'p1-g3',
          questionRange: { start: 5, end: 6 },
          type: 'multiple_choice_single',
          title: 'Questions 5–6',
          instructions: 'Choose the correct letter, A, B, C, or D.',
          questions: [
            {
              number: 5,
              prompt:
                'How have giraffes adapted to the airborne ethylene warnings released by acacia trees?',
              options: [
                { key: 'A', text: 'They eat only the lower branches that lack tannin.' },
                { key: 'B', text: 'They graze primarily at night when ethylene dissipates.' },
                { key: 'C', text: 'They feed downwind or travel long distances between trees.' },
                { key: 'D', text: 'They consume acacia bark instead of foliage.' },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C states that giraffes feed downwind or travel significant distances between trees to avoid pre-defended foliage.',
            },
            {
              number: 6,
              prompt:
                'Why do scientists caution against overly anthropomorphic interpretations of plant communication?',
              options: [
                { key: 'A', text: 'Chemical signals rarely travel beyond a single tree.' },
                { key: 'B', text: 'Plants do not have central nervous systems or conscious intent.' },
                { key: 'C', text: 'Fungal networks only operate in tropical rainforests.' },
                { key: 'D', text: 'Most agricultural crops have lost their signaling genes.' },
              ],
              acceptedAnswers: ['B'],
              evidenceParagraph: 'G',
              explanation:
                'Paragraph G notes that plants lack central nervous systems or conscious intentionality, relying instead on biochemical cascades.',
            },
          ],
        },
        {
          id: 'p1-g4',
          questionRange: { start: 7, end: 8 },
          type: 'sentence_completion',
          title: 'Questions 7–8',
          instructions:
            'Complete the sentences below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'Plant Signaling Mechanisms',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Giraffes often travel downwind because damaged acacia trees release {{q:7}} gas.',
                  'The subterranean network of roots and fungal threads is frequently referred to as the {{q:8}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 7,
              prompt: 'Giraffes often travel downwind because damaged acacia trees release ___ gas.',
              acceptedAnswers: ['ethylene'],
              evidenceParagraph: 'C',
              explanation: 'Paragraph C: "the damaged tree releases ethylene gas into the wind."',
            },
            {
              number: 8,
              prompt:
                'The subterranean network of roots and fungal threads is frequently referred to as the ___.',
              acceptedAnswers: ['Wood Wide Web'],
              evidenceParagraph: 'D',
              explanation: 'Paragraph D: \'mycorrhizal networks, often dubbed the "Wood Wide Web."\'',
            },
          ],
        },
      ],
    },
    {
      id: 'passage-2',
      partNumber: 2,
      title: "Australia's Cane Toad Problem",
      rubric: 'You should spend about 20 minutes on Questions 9–24, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 'p2-a',
          label: 'A',
          text: 'In 1935, Australian sugar cane farmers were facing a devastating crisis. Grey-backed cane beetles and French’s cane beetles were destroying vast tracts of sugar cane crops in tropical North Queensland. Desperate for a solution, agricultural authorities turned to biological control. They imported 102 specimens of the cane toad (Bufo marinus, now classified as Rhinella marina) from Hawaii, where the species had been successfully introduced to control beetles. The toads were bred in captivity and released into Queensland’s cane fields with high expectations that they would eradicate the insect pests.',
        },
        {
          id: 'p2-b',
          label: 'B',
          text: 'However, the biological control experiment proved to be a catastrophic failure. The agricultural scientists had overlooked fundamental ecological behaviors. Cane beetles inhabit the upper leaves and stalks of mature sugar cane plants, whereas cane toads are ground-dwelling amphibians that cannot climb. Furthermore, the beetles were active during the day, while the toads were nocturnal feeders. Instead of consuming the targeted beetles, the cane toads preyed on native insects, frogs, and small invertebrates, doing virtually nothing to protect the sugar cane crops.',
        },
        {
          id: 'p2-c',
          label: 'C',
          text: 'Worse still, the environmental conditions of northern Australia proved ideal for the cane toad’s explosive population growth. A single female cane toad can lay up to 30,000 eggs twice a year in almost any body of water, including brackish ditches. The eggs hatch into toxic tadpoles within 48 hours, developing rapidly into toadlets. Lacking natural predators, diseases, or parasites in Australia to keep their numbers in check, the toad population rapidly surged from a few hundred into hundreds of millions.',
        },
        {
          id: 'p2-d',
          label: 'D',
          text: 'The most devastating impact of the cane toad invasion has been on Australia’s unique native fauna. Cane toads possess large parotoid glands behind their eyes that secrete a deadly cocktail of cardio-toxins known as bufotoxin. When native Australian predators—unaware of the lethal threat—attempt to bite or swallow a cane toad, the released poison causes rapid cardiac arrest and death within minutes. Apex predators such as the northern quoll, goannas, black snakes, and freshwater crocodiles have suffered dramatic population crashes exceeding 90 percent in newly invaded regions.',
        },
        {
          id: 'p2-e',
          label: 'E',
          text: 'Over the past eight decades, cane toads have expanded their territory far beyond Queensland, spreading westward across the Northern Territory and invading the Kimberley region of Western Australia. Researchers have discovered that the front-line "invader" toads are evolving longer, stronger legs, enabling them to travel up to 60 kilometers per year—significantly faster than their ancestors.',
        },
        {
          id: 'p2-f',
          label: 'F',
          text: 'Scientists and conservationists are employing innovative strategies to combat the menace. Researchers at the University of Sydney have developed traps using toad pheromones to attract and catch tadpoles before they mature. Additionally, scientists are training native predators through "conditioned taste aversion"—feeding juvenile quolls small, non-lethal doses of toad meat laced with nausea-inducing chemicals. When these quolls recover, they associate the smell and taste of cane toads with illness and avoid attacking adult toads in the wild. While total eradication remains impossible, these targeted interventions offer hope for preserving Australia\'s vulnerable wildlife.',
        },
      ],
      questionGroups: [
        {
          id: 'p2-g1',
          questionRange: { start: 9, end: 14 },
          type: 'true_false_not_given',
          title: 'Questions 9–14',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 2? Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            {
              number: 9,
              prompt: 'Cane toads were brought to Australia directly from South America in 1935.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'A',
              explanation: 'Paragraph A specifies that the 102 specimens were imported from Hawaii.',
            },
            {
              number: 10,
              prompt: 'Cane beetles live primarily on the ground beneath sugar cane plants.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation: 'Paragraph B states cane beetles inhabit the upper leaves and stalks.',
            },
            {
              number: 11,
              prompt: 'Female cane toads can produce tens of thousands of eggs in a single clutch.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation: 'Paragraph C notes a single female can lay up to 30,000 eggs twice a year.',
            },
            {
              number: 12,
              prompt: 'The poison secreted by cane toads affects native Australian predators within minutes.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'D',
              explanation: 'Paragraph D: "causes rapid cardiac arrest and death within minutes."',
            },
            {
              number: 13,
              prompt: 'Invading cane toads on the front lines have developed shorter legs than earlier generations.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation: 'Paragraph E says front-line invader toads are evolving longer, stronger legs.',
            },
            {
              number: 14,
              prompt: 'Conditioned taste aversion has completely eliminated cane toads in Western Australia.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'F',
              explanation: 'Paragraph F concludes that "total eradication remains impossible."',
            },
          ],
        },
        {
          id: 'p2-g2',
          questionRange: { start: 15, end: 19 },
          type: 'summary_completion',
          title: 'Questions 15–19',
          instructions:
            'Complete the summary below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
          wordLimit: {
            maxWords: 3,
            allowNumbers: false,
            instructionText: 'NO MORE THAN THREE WORDS',
          },
          structuredTemplate: {
            heading: 'The Cane Toad Failure and Environmental Impact',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'The attempt to use cane toads as a {{q:15}} against sugar cane beetles failed because the toads could not climb and fed at night. Instead of eating beetles, toads preyed on native species and reproduced rapidly in almost any water, including {{q:16}}. Cane toads protect themselves using glands that release {{q:17}}, a toxin that kills predators by causing {{q:18}}. To help protect native animals like quolls, scientists use non-lethal bait to create {{q:19}} so animals learn to avoid toads in the wild.',
                ],
              },
            ],
          },
          questions: [
            { number: 15, prompt: 'Blank 15', acceptedAnswers: ['biological control'], evidenceParagraph: 'A' },
            { number: 16, prompt: 'Blank 16', acceptedAnswers: ['brackish ditches'], evidenceParagraph: 'C' },
            { number: 17, prompt: 'Blank 17', acceptedAnswers: ['bufotoxin'], evidenceParagraph: 'D' },
            { number: 18, prompt: 'Blank 18', acceptedAnswers: ['cardiac arrest'], evidenceParagraph: 'D' },
            { number: 19, prompt: 'Blank 19', acceptedAnswers: ['conditioned taste aversion'], evidenceParagraph: 'F' },
          ],
        },
        {
          id: 'p2-g3',
          questionRange: { start: 20, end: 24 },
          type: 'multiple_choice_single',
          title: 'Questions 20–24',
          instructions: 'Choose the correct letter, A, B, C, or D.',
          questions: [
            {
              number: 20,
              prompt: 'Why did cane toads fail to control the cane beetle population?',
              options: [
                { key: 'A', text: 'The toads were too small to swallow the beetles.' },
                { key: 'B', text: 'The beetles lived on upper stalks while toads stayed on the ground.' },
                { key: 'C', text: 'The sugar cane fields were too arid for amphibians.' },
                { key: 'D', text: 'Native birds ate the toads before they reached maturity.' },
              ],
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
            },
            {
              number: 21,
              prompt: 'How quickly do cane toad eggs hatch into tadpoles?',
              options: [
                { key: 'A', text: 'Within two days' },
                { key: 'B', text: 'Within two weeks' },
                { key: 'C', text: 'Within one month' },
                { key: 'D', text: 'Within six months' },
              ],
              acceptedAnswers: ['A'],
              evidenceParagraph: 'C',
            },
            {
              number: 22,
              prompt: 'What adaptation has allowed cane toads to spread faster in recent years?',
              options: [
                { key: 'A', text: 'Thicker skin to resist heat' },
                { key: 'B', text: 'Stronger toxins in their glands' },
                { key: 'C', text: 'Longer, stronger legs' },
                { key: 'D', text: 'Ability to climb tall trees' },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'E',
            },
            {
              number: 23,
              prompt: 'What is the main purpose of tadpole traps developed at the University of Sydney?',
              options: [
                { key: 'A', text: 'To harvest toad meat for predator training' },
                { key: 'B', text: 'To disperse synthetic pesticides into rivers' },
                { key: 'C', text: 'To lure and capture tadpoles using pheromones' },
                { key: 'D', text: 'To measure bufotoxin levels in water' },
              ],
              acceptedAnswers: ['C'],
              evidenceParagraph: 'F',
            },
            {
              number: 24,
              prompt: 'Which native species has suffered population crashes exceeding 90 percent?',
              options: [
                { key: 'A', text: 'The northern quoll' },
                { key: 'B', text: 'The grey-backed beetle' },
                { key: 'C', text: 'The sugar cane frog' },
                { key: 'D', text: 'The Kimberley wallaby' },
              ],
              acceptedAnswers: ['A'],
              evidenceParagraph: 'D',
            },
          ],
        },
      ],
    },
    {
      id: 'passage-3',
      partNumber: 3,
      title: 'The Mystery of the Voynich Manuscript',
      rubric: 'You should spend about 20 minutes on Questions 25–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 'p3-a',
          label: 'A',
          text: "The Voynich Manuscript is often described as the world's most mysterious book. It is an illustrated hand-written codex written in an unknown writing system, referred to by cryptographers as 'Voynichise'. The manuscript is named after Wilfrid Voynich, a Polish-Samogitian book dealer who purchased the ancient document in 1912 at the Villa Mondragone in Italy. Since its discovery, the manuscript has been intensively studied by numerous professional and amateur cryptographers, including American and British codebreakers from both World War I and World War II. Yet, despite centuries of effort, no one has succeeded in deciphering the text or identifying the origin of its strange script.",
        },
        {
          id: 'p3-b',
          label: 'B',
          text: 'In 2009, researchers at the University of Arizona conducted radiocarbon dating tests on small samples of the vellum (animal skin parchment) taken from the manuscript. The results conclusively dated the parchment to between 1404 and 1438, placing its creation firmly in the early 15th century during the Italian Renaissance. Further scientific testing of the ink used throughout the manuscript revealed that it was consistent with medieval recipes of that period, ruling out modern forgery of the physical materials. However, while the physical parchment and ink are proven to be medieval, scholars remain divided on whether the writing itself was inscribed at the time of manufacture or added at a later date.',
        },
        {
          id: 'p3-c',
          label: 'C',
          text: 'The manuscript consists of roughly 240 pages, though some pages are missing. Almost every page contains detailed illustrations, which scientists use to categorize the text into distinct sections based on topic: Herbal (drawings of unfamiliar plants and roots, most of which do not match known earthly species); Astronomical (circular diagrams containing suns, moons, and stars, along with zodiac symbols such as Pisces, Taurus, and Sagittarius); Biological (illustrations showing tiny naked women bathing in interconnected tubes and pools filled with green or blue liquid); Pharmaceutical (drawings of plant parts alongside jars and vessels used by medieval apothecaries); and Recipes (short paragraphs separated by star-like bullets, thought to be instructions).',
        },
        {
          id: 'p3-d',
          label: 'D',
          text: "Over the decades, multiple theories have been proposed regarding the nature of the manuscript. One early theory championed by William Newbold, a professor of philosophy, suggested that the manuscript was written by the 13th-century English philosopher and friar Roger Bacon. Newbold claimed to have discovered a microscopic code within the letters that revealed advanced scientific knowledge of microscopic cells and telescope optics. However, his theory was later completely discredited by cryptographer John Manly, who proved that Newbold's method relied on selective interpretation and imagination rather than consistent mathematical rules.",
        },
        {
          id: 'p3-e',
          label: 'E',
          text: 'Another prominent theory proposes that the manuscript is an elaborate hoax created to profit from wealthy collectors. In 2003, computer scientist Gordon Rugg demonstrated that text with characteristics identical to Voynichise could be generated using a 16th-century encoding tool called a Cardan grille combined with a matrix of prefix, root, and suffix syllables. Rugg argued that the manuscript could have been fabricated by the Elizabethan alchemist Edward Kelley to fool Emperor Rudolf II of Germany, who reportedly purchased the book for a massive sum of gold.',
        },
        {
          id: 'p3-f',
          label: 'F',
          text: "Conversely, modern linguists like Dr. Stephen Bax argued that the text is not a hoax or a complex code, but rather a script of a lost or extinct natural language—possibly an Asian or Near Eastern dialect that lacked a standard writing system. Dr. Bax identified several plant names (such as coriander and hellebore) next to their respective drawings by comparing the text with medieval Arabic manuscripts. While research continues using artificial intelligence and natural language processing models, the Voynich Manuscript remains one of history's greatest unsolved linguistic enigmas, residing securely in Yale University’s Beinecke Rare Book and Manuscript Library.",
        },
      ],
      questionGroups: [
        {
          id: 'p3-g1',
          questionRange: { start: 25, end: 29 },
          type: 'yes_no_not_given',
          title: 'Questions 25–29',
          instructions:
            'Do the following statements agree with the claims in Reading Passage 3? Choose YES, NO, or NOT GIVEN.',
          questions: [
            {
              number: 25,
              prompt: 'The Voynich Manuscript was named after the Italian town where it was bought in 1912.',
              acceptedAnswers: ['NO'],
              evidenceParagraph: 'A',
              explanation: 'It was named after book dealer Wilfrid Voynich, not Villa Mondragone.',
            },
            {
              number: 26,
              prompt: 'Radiocarbon testing confirmed that the vellum was created in the early 15th century.',
              acceptedAnswers: ['YES'],
              evidenceParagraph: 'B',
              explanation: 'Paragraph B dates the parchment to 1404–1438 (early 15th century).',
            },
            {
              number: 27,
              prompt: 'Most of the plants depicted in the Herbal section can be easily identified in modern botany books.',
              acceptedAnswers: ['NO'],
              evidenceParagraph: 'C',
              explanation: 'Paragraph C notes most plants do not match known earthly species.',
            },
            {
              number: 28,
              prompt: 'Chemical analysis of the ink showed that it was manufactured in the 20th century.',
              acceptedAnswers: ['NO'],
              evidenceParagraph: 'B',
              explanation: 'The ink was consistent with medieval recipes, ruling out modern forgery.',
            },
            {
              number: 29,
              prompt: 'Emperor Rudolf II personally translated several pages of the Recipes section.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'E',
              explanation: 'Paragraph E only mentions he reportedly purchased the book.',
            },
          ],
        },
        {
          id: 'p3-g2',
          questionRange: { start: 30, end: 34 },
          type: 'matching_features',
          title: 'Questions 30–34',
          instructions:
            'Match each statement with the correct person (A–E) below.',
          sharedOptions: [
            { key: 'A', text: 'Wilfrid Voynich' },
            { key: 'B', text: 'William Newbold' },
            { key: 'C', text: 'John Manly' },
            { key: 'D', text: 'Gordon Rugg' },
            { key: 'E', text: 'Stephen Bax' },
          ],
          questions: [
            {
              number: 30,
              prompt: 'Proved that an earlier theory about Roger Bacon’s authorship was inaccurate and flawed.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'D',
            },
            {
              number: 31,
              prompt: 'Claimed that the text could represent a natural language by matching plant names with Arabic texts.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'F',
            },
            {
              number: 32,
              prompt: 'Demonstrated how the manuscript text could have been generated as a hoax using a Cardan grille.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'E',
            },
            {
              number: 33,
              prompt: 'Proposed that the manuscript contained hidden microscopic codes written by Roger Bacon.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'D',
            },
            {
              number: 34,
              prompt: 'Purchased the ancient codex in Italy in the early twentieth century.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'A',
            },
          ],
        },
        {
          id: 'p3-g3',
          questionRange: { start: 35, end: 40 },
          type: 'summary_completion',
          title: 'Questions 35–40',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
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
                  "The Voynich Manuscript contains approximately 240 pages featuring unusual text and detailed illustrations. Scientific tests on the {{q:35}} used for pages dated the material between 1404 and 1438. The illustrations allow researchers to divide the book into sections, such as astronomical diagrams containing {{q:36}} symbols, and a biological section depicting women in pools filled with colorful {{q:37}}. While some scholars once believed the book was created by {{q:38}}, others argue it was a hoax fabricated by Edward Kelley for {{q:39}}. Today, the original manuscript is kept at Yale University's {{q:40}} Library.",
                ],
              },
            ],
          },
          questions: [
            { number: 35, prompt: 'Blank 35', acceptedAnswers: ['vellum', 'parchment'], evidenceParagraph: 'B' },
            { number: 36, prompt: 'Blank 36', acceptedAnswers: ['zodiac'], evidenceParagraph: 'C' },
            { number: 37, prompt: 'Blank 37', acceptedAnswers: ['liquid'], evidenceParagraph: 'C' },
            { number: 38, prompt: 'Blank 38', acceptedAnswers: ['Roger Bacon'], evidenceParagraph: 'D' },
            { number: 39, prompt: 'Blank 39', acceptedAnswers: ['Emperor Rudolf II', 'Rudolf II'], evidenceParagraph: 'E' },
            { number: 40, prompt: 'Blank 40', acceptedAnswers: ['Beinecke'], evidenceParagraph: 'F' },
          ],
        },
      ],
    },
  ],
};
