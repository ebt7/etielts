import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_4: ReadingTest = {
  id: 'ielts-reading-test-4',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 4',
  sourceLabel: 'Passage.pdf (Passages 10–12)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 40,
  createdAt: '2026-12-13T00:00:00.000Z',
  updatedAt: '2026-12-13T00:00:00.000Z',
  passages: [
    {
      id: 't4-passage-1',
      partNumber: 1,
      title: 'Buying Time',
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't4-p1-a',
          label: 'A',
          text: 'Global climate change is accelerating at a rate that exceeds the natural adaptive capacity of many plant and animal species. As global temperatures rise, habitats are shifting faster than many organisms can migrate or adapt. In response, conservation biologists are pursuing strategies designed to "buy time" for vulnerable ecosystems. These temporary interventions aim to buffer species against the immediate impacts of climate change while international policy agreements work toward long-term greenhouse gas reductions.',
        },
        {
          id: 't4-p1-b',
          label: 'B',
          text: 'One controversial method receiving increased attention is assisted migration, also known as managed relocation. This strategy involves human intervention to physically transport species from their historic ranges to new geographic locations where climatic conditions are expected to remain suitable in the future. Proponents argue that for slow-dispersing organisms—such as long-lived trees or specialized mountain amphibians—assisted migration represents their only chance of survival. However, critics express concern over potential ecological risks, warning that introduced species could become invasive or disrupt existing food webs in their target host environments.',
        },
        {
          id: 't4-p1-c',
          label: 'C',
          text: 'An alternative approach to buying time focuses on enhancing the natural resilience of existing ecosystems by mitigating localized human stressors. Scientists have observed that ecosystems already weakened by overfishing, industrial pollution, or habitat fragmentation are far more susceptible to climate-induced events such as drought and heatwaves. By establishing strictly protected marine reserves and reducing agricultural runoff, for instance, coral reefs gain an improved ability to recover from thermal bleaching events. Reducing local pressures does not eliminate global warming, but it provides a vital safety margin for marine life.',
        },
        {
          id: 't4-p1-d',
          label: 'D',
          text: 'Large-scale reforestation and forest restoration initiatives also serve as effective tools for buying time. Forests act as massive biological carbon sinks, absorbing vast quantities of carbon dioxide from the atmosphere during photosynthesis. Restoring degraded tropical and temperate forests helps sequester carbon immediately, slowing the rate of atmospheric warming. However, researchers stress that the choice of plant species is critical. Monoculture tree plantations of fast-growing timber species provide far fewer ecological benefits and carbon storage stability than complex, biodiverse native forests.',
        },
        {
          id: 't4-p1-e',
          label: 'E',
          text: 'Despite the promise of these mitigation techniques, conservationists universally agree that buying time is not a permanent solution. These strategies are designed to serve as temporary emergency measures to prevent immediate species extinctions. If systemic global carbon emissions are not drastically reduced in the coming decades, even the most carefully managed reserves and resilient species will eventually cross irreversible ecological tipping points. Buying time simply provides humanity with a narrow window of opportunity to implement comprehensive, long-term climate solutions.',
        },
      ],
      questionGroups: [
        {
          id: 't4-p1-g1',
          questionRange: { start: 1, end: 5 },
          type: 'matching_headings',
          title: 'Questions 1–5: Matching Headings',
          instructions:
            'Reading Passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list of headings below.',
          sharedOptions: [
            {
              key: 'i',
              text: 'The limitations of buying time without reducing emissions',
            },
            {
              key: 'ii',
              text: 'Using carbon-absorbing forests to slow down warming',
            },
            {
              key: 'iii',
              text: 'The debate surrounding the physical relocation of species',
            },
            {
              key: 'iv',
              text: 'Reducing local damage to help ecosystems resist heat stress',
            },
            {
              key: 'v',
              text: 'The urgent need for temporary conservation measures',
            },
          ],
          questions: [
            {
              number: 1,
              prompt: 'Paragraph A',
              acceptedAnswers: ['v'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: The urgent need for temporary conservation measures',
            },
            {
              number: 2,
              prompt: 'Paragraph B',
              acceptedAnswers: ['iii'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: The debate surrounding the physical relocation of species',
            },
            {
              number: 3,
              prompt: 'Paragraph C',
              acceptedAnswers: ['iv'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: Reducing local damage to help ecosystems resist heat stress',
            },
            {
              number: 4,
              prompt: 'Paragraph D',
              acceptedAnswers: ['ii'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: Using carbon-absorbing forests to slow down warming',
            },
            {
              number: 5,
              prompt: 'Paragraph E',
              acceptedAnswers: ['i'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: The limitations of buying time without reducing emissions',
            },
          ],
        },
        {
          id: 't4-p1-g2',
          questionRange: { start: 6, end: 9 },
          type: 'true_false_not_given',
          title: 'Questions 6–9: True / False / Not Given',
          instructions:
            'In boxes 6–9 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 6,
              prompt:
                'Assisted migration guarantees that relocated species will not disrupt native ecosystems.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: critics warn introduced species could become invasive or disrupt food webs.',
            },
            {
              number: 7,
              prompt:
                'Reducing local pollution helps coral reefs recover better from bleaching.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: reducing runoff gives coral reefs an improved ability to recover from bleaching.',
            },
            {
              number: 8,
              prompt:
                'Monoculture tree plantations store more carbon over time than natural native forests.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: monoculture plantations provide far fewer ecological benefits than native forests.',
            },
            {
              number: 9,
              prompt:
                'Conservationists view "buying time" as a permanent fix for global warming.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: conservationists agree buying time is not a permanent solution.',
            },
          ],
        },
        {
          id: 't4-p1-g3',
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
            heading: 'Strategies for Protecting Ecosystems',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'To protect species unable to adapt quickly, scientists use strategies to buy time. One approach, called {{q:10}}, involves moving species to areas with suitable future climates, though it carries ecological risks. Another strategy focuses on increasing ecosystem resilience by removing local stressors like {{q:11}} and pollution. Additionally, restoring native forests creates effective {{q:12}} that absorb atmospheric carbon. However, experts emphasize these steps only offer a temporary {{q:13}} to cut global emissions before ecological tipping points are reached.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 10,
              prompt: 'One approach, called ___, involves moving species',
              acceptedAnswers: ['assisted migration', 'managed relocation'],
              evidenceParagraph: 'B',
            },
            {
              number: 11,
              prompt: 'removing local stressors like ___ and pollution.',
              acceptedAnswers: ['agricultural runoff', 'overfishing'],
              evidenceParagraph: 'C',
            },
            {
              number: 12,
              prompt: 'restoring native forests creates effective ___',
              acceptedAnswers: ['carbon sinks'],
              evidenceParagraph: 'D',
            },
            {
              number: 13,
              prompt: 'these steps only offer a temporary ___',
              acceptedAnswers: ['window of opportunity'],
              evidenceParagraph: 'E',
            },
          ],
        },
      ],
    },
    {
      id: 't4-passage-2',
      partNumber: 2,
      title: 'Life on Mars',
      rubric:
        'You should spend about 20 minutes on Questions 14–27, which are based on Reading Passage 2 below.',
      paragraphs: [
        {
          id: 't4-p2-a',
          label: 'A',
          text: 'For centuries, the human imagination has been captivated by the possibility of life on Mars. Early astronomers, viewing the Red Planet through primitive telescopes, mistook dark seasonal markings for vegetation and linear channels for artificial canals built by an advanced civilization. While modern space exploration has dispelled these romantic fantasies, scientific interest in Martian life has only intensified. Today, rather than looking for intelligent beings, astrobiologists are searching for evidence of microscopic life—either past biosignatures preserved in ancient rocks or extremophile microorganisms surviving beneath the harsh Martian surface.',
        },
        {
          id: 't4-p2-b',
          label: 'B',
          text: "Conditions on the surface of present-day Mars are extraordinarily hostile to terrestrial biology. The atmosphere is extremely thin—less than one percent of Earth's atmospheric pressure—and composed almost entirely of carbon dioxide. Without a thick atmosphere or a protective global magnetic field, the surface is bombarded by lethal doses of solar ultraviolet radiation and galactic cosmic rays. Furthermore, temperatures are frigid, averaging around minus 60 degrees Celsius, and liquid water cannot long exist on the surface without rapidly evaporating or freezing.",
        },
        {
          id: 't4-p2-c',
          label: 'C',
          text: 'Despite this modern desert landscape, orbital imagery and robotic rover discoveries have provided overwhelming evidence that ancient Mars was vastly different. Geological features such as dry river valleys, ancient lake beds, and delta formations indicate that liquid water once flowed abundantly across the surface around 3.5 to 4 billion years ago. During this early period, known as the Noachian era, Mars possessed a denser atmosphere and a warmer climate, creating conditions that were remarkably similar to those on early Earth when life first emerged.',
        },
        {
          id: 't4-p2-d',
          label: 'D',
          text: 'The search for biological activity received a major boost with the detection of methane gas in the Martian atmosphere. On Earth, the vast majority of atmospheric methane is produced by biological organisms, particularly microbes known as methanogens. Space probes and ground-based telescopes have observed localized, seasonal plumes of methane rising from the Martian surface. While biological sources remain a tantalizing possibility, scientists caution that non-biological geological processes, such as serpentinization—the interaction of water with iron-rich minerals—can also generate methane gas.',
        },
        {
          id: 't4-p2-e',
          label: 'E',
          text: "Recent missions, such as NASA's Curiosity and Perseverance rovers, have focused their search on locations with high potential for preserving organic molecules. Perseverance landed in Jezero Crater, an ancient impact crater that once contained a standing lake fed by a river delta. By analyzing sedimentary rocks rich in clay and carbonate minerals, the rover is collecting core samples containing organic carbon compounds. These samples are being stored in sealed tubes for a future Sample Return Mission, which will bring them back to Earth for high-precision laboratory analysis.",
        },
        {
          id: 't4-p2-f',
          label: 'F',
          text: 'If evidence of past or present life is eventually confirmed on Mars, it will trigger profound scientific and philosophical consequences. Proving that life arose independently on two adjacent worlds in our solar system would suggest that life is not a rare cosmic fluke, but rather a common natural outcome of planetary evolution wherever suitable chemical and environmental conditions exist.',
        },
      ],
      questionGroups: [
        {
          id: 't4-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'matching_information',
          title: 'Questions 14–19: Matching Information',
          instructions:
            'Which paragraph contains the following information? Write the correct letter, A–F, in boxes 14–19 on your answer sheet.',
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
                'A explanation of why liquid water cannot remain stable on current Martian surface conditions.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "liquid water cannot long exist on the surface without rapidly evaporating or freezing"',
            },
            {
              number: 15,
              prompt:
                'Reference to a planned future space mission to bring rock samples back to Earth.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "stored in sealed tubes for a future Sample Return Mission, which will bring them back to Earth"',
            },
            {
              number: 16,
              prompt:
                'A description of how early astronomical observations created false impressions about Mars.',
              acceptedAnswers: ['A'],
              evidenceParagraph: 'A',
              explanation:
                'Paragraph A: "Early astronomers... mistook dark seasonal markings for vegetation and linear channels for artificial canals"',
            },
            {
              number: 17,
              prompt:
                'Details of non-biological chemical processes that could produce atmospheric methane.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "non-biological geological processes, such as serpentinization... can also generate methane gas"',
            },
            {
              number: 18,
              prompt:
                'Mention of a historic period when Mars had a climate comparable to early Earth.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "Noachian era... conditions that were remarkably similar to those on early Earth"',
            },
            {
              number: 19,
              prompt:
                'The philosophical implication of finding life on more than one planet.',
              acceptedAnswers: ['F'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "trigger profound scientific and philosophical consequences..."',
            },
          ],
        },
        {
          id: 't4-p2-g2',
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
            heading: 'Evidence of Past Water and Current Detection',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Robotic rovers have found geological proof such as ancient {{q:20}} and lake beds, proving water once flowed on Mars billions of years ago. Scientists are intrigued by the presence of {{q:21}} gas in the atmosphere, which on Earth is mostly produced by {{q:22}}. To search for organic compounds, the Perseverance rover is exploring {{q:23}}, an area that used to feature a river delta and lake.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 20,
              prompt: 'geological proof such as ancient ___ and lake beds',
              acceptedAnswers: ['river valleys'],
              evidenceParagraph: 'C',
            },
            {
              number: 21,
              prompt: 'presence of ___ gas in the atmosphere',
              acceptedAnswers: ['methane'],
              evidenceParagraph: 'D',
            },
            {
              number: 22,
              prompt: 'which on Earth is mostly produced by ___.',
              acceptedAnswers: ['microbes', 'organisms'],
              evidenceParagraph: 'D',
            },
            {
              number: 23,
              prompt: 'the Perseverance rover is exploring ___',
              acceptedAnswers: ['Jezero Crater'],
              evidenceParagraph: 'E',
            },
          ],
        },
        {
          id: 't4-p2-g3',
          questionRange: { start: 24, end: 27 },
          type: 'true_false_not_given',
          title: 'Questions 24–27: True / False / Not Given',
          instructions:
            'In boxes 24–27 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 24,
              prompt:
                'Present-day Mars has a global magnetic field that shields it from cosmic radiation.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "Without a thick atmosphere or a protective global magnetic field..."',
            },
            {
              number: 25,
              prompt:
                'Mars enjoyed a warmer and wetter climate during the Noachian era.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "denser atmosphere and a warmer climate..."',
            },
            {
              number: 26,
              prompt:
                'Scientists have definitively proven that Martian methane comes from living organisms.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "While biological sources remain a tantalizing possibility, scientists caution that non-biological... processes can also generate methane"',
            },
            {
              number: 27,
              prompt:
                "Samples gathered by the Perseverance rover are analyzed immediately inside the rover's internal laboratory.",
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "stored in sealed tubes for a future Sample Return Mission... to bring them back to Earth for... laboratory analysis"',
            },
          ],
        },
      ],
    },
    {
      id: 't4-passage-3',
      partNumber: 3,
      title: 'Hurricanes Can Be Moderated or Diverted',
      rubric:
        'You should spend about 20 minutes on Questions 28–40, which are based on Reading Passage 3 below.',
      paragraphs: [
        {
          id: 't4-p3-a',
          label: 'A',
          text: "Hurricanes—also known as typhoons or tropical cyclones depending on their geographic region—are among the most destructive natural forces on Earth. Every year, these massive storm systems cause catastrophic loss of life and billions of dollars in infrastructure damage across coastal communities. For decades, meteorologists and atmospheric scientists have pondered a daring question: rather than simply predicting the path of a hurricane and evacuating populations, is it possible to actively moderate a hurricane's intensity or divert its path before it makes landfall?",
        },
        {
          id: 't4-p3-b',
          label: 'B',
          text: "The earliest major effort to manipulate tropical storms began in the mid-20th century with Project STORMFURY, a government-backed research program in the United States operating from 1962 to 1983. Scientists hypothesized that seeding the clouds surrounding a hurricane's eyewall with silver iodide would cause supercooled water droplets to freeze. This artificial freezing was intended to release latent heat, expanding the eyewall and thereby reducing the storm’s peak wind speeds. However, subsequent atmospheric observations revealed that natural hurricanes contained far less supercooled water than originally assumed, rendering cloud seeding largely ineffective. Project STORMFURY was eventually abandoned.",
        },
        {
          id: 't4-p3-c',
          label: 'C',
          text: 'In recent years, attention has shifted from atmospheric intervention to ocean engineering. Hurricanes derive their energy primarily from warm surface sea waters; a sea surface temperature of at least 26.5 degrees Celsius is generally required to fuel and sustain a storm system. Recognizing this dependency, researchers have proposed deploying vast arrays of ocean pumps—floating vertical pipes driven by wave action—to pump cold water up from deep oceanic layers to cool the warm surface waters in a hurricane’s predicted path. Computer modeling suggests that lowering surface water temperatures by just one or two degrees Celsius could significantly weaken storm intensity.',
        },
        {
          id: 't4-p3-d',
          label: 'D',
          text: 'Another chemical engineering concept proposes spreading a thin, biodegradable oil film across the sea surface in regions where a hurricane is expected to pass. This surface layer would act as a barrier to evaporation, disrupting the rapid transfer of heat and moisture from the ocean into the atmosphere that powers storm clouds. While small-scale laboratory experiments have demonstrated that liquid films can inhibit evaporation, applying and maintaining a continuous coating over thousands of square kilometers of turbulent ocean during storm conditions presents immense engineering challenges.',
        },
        {
          id: 't4-p3-e',
          label: 'E',
          text: 'More futuristic proposals involve using space-based solar power satellites equipped with giant mirrors or high-power microwave transmitters. Orbiting satellites would beam concentrated microwave energy down into specific regions of a hurricane’s outer rainbands. By heating localized air masses, scientists hypothesize that they could alter atmospheric pressure gradients and atmospheric steering currents, effectively nudging the hurricane away from densely populated coastal areas toward open ocean waters.',
        },
        {
          id: 't4-p3-f',
          label: 'F',
          text: "Despite the theoretical feasibility of these technologies, many atmospheric scientists urge extreme caution. Modifying global weather systems presents complex ethical, legal, and environmental dilemmas. For instance, successfully diverting a hurricane away from one country’s coastline might inadvertently push the storm into another nation, creating severe international liability issues. Furthermore, large-scale ocean cooling could disrupt local marine ecosystems and fishing industries. Consequently, until these uncertainties are resolved, enhancing early warning systems and building resilient coastal infrastructure remain humanity’s primary defenses against hurricane devastation.",
        },
      ],
      questionGroups: [
        {
          id: 't4-p3-g1',
          questionRange: { start: 28, end: 32 },
          type: 'matching_information',
          title: 'Questions 28–32: Matching Information',
          instructions:
            'Which paragraph contains the following information? Write the correct letter, A–F, in boxes 28–32 on your answer sheet.',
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
              number: 28,
              prompt:
                'A description of a historical initiative that attempted to weaken storms using cloud seeding.',
              acceptedAnswers: ['B'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B: "Project STORMFURY... seeding the clouds... with silver iodide"',
            },
            {
              number: 29,
              prompt:
                "Mention of the potential international legal problems caused by changing a storm's direction.",
              acceptedAnswers: ['F'],
              evidenceParagraph: 'F',
              explanation:
                'Paragraph F: "diverting a hurricane away... might inadvertently push the storm into another nation, creating severe international liability issues"',
            },
            {
              number: 30,
              prompt:
                'Details of how space-based technology could be used to alter atmospheric air pressure.',
              acceptedAnswers: ['E'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E: "space-based solar power satellites... beam concentrated microwave energy... alter atmospheric pressure gradients"',
            },
            {
              number: 31,
              prompt:
                'The minimum ocean surface temperature required for hurricanes to develop and survive.',
              acceptedAnswers: ['C'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "sea surface temperature of at least 26.5 degrees Celsius is generally required"',
            },
            {
              number: 32,
              prompt:
                'An explanation of how a liquid barrier could block the evaporative process.',
              acceptedAnswers: ['D'],
              evidenceParagraph: 'D',
              explanation:
                'Paragraph D: "thin, biodegradable oil film... act as a barrier to evaporation"',
            },
          ],
        },
        {
          id: 't4-p3-g2',
          questionRange: { start: 33, end: 36 },
          type: 'summary_completion',
          title: 'Questions 33–36: Summary Completion',
          instructions:
            'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer:',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'Methods for Moderating Hurricanes',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Scientists are researching ways to lessen hurricane impact. During Project STORMFURY, researchers tried to freeze water droplets using {{q:33}}, but the project failed because hurricanes lacked enough supercooled water. Modern proposals focus on ocean water temperatures. One idea uses wave-driven {{q:34}} to bring up deep cold water. Another technique involves using a {{q:35}} film on the ocean surface to stop {{q:36}}, which cuts off the storm’s energy supply.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 33,
              prompt: 'tried to freeze water droplets using ___',
              acceptedAnswers: ['silver iodide'],
              evidenceParagraph: 'B',
            },
            {
              number: 34,
              prompt: 'uses wave-driven ___ to bring up deep cold water',
              acceptedAnswers: ['ocean pumps'],
              evidenceParagraph: 'C',
            },
            {
              number: 35,
              prompt: 'using a ___ film on the ocean surface',
              acceptedAnswers: ['biodegradable oil', 'oil'],
              evidenceParagraph: 'D',
            },
            {
              number: 36,
              prompt: 'to stop ___, which cuts off the storm’s energy supply.',
              acceptedAnswers: ['evaporation'],
              evidenceParagraph: 'D',
            },
          ],
        },
        {
          id: 't4-p3-g3',
          questionRange: { start: 37, end: 40 },
          type: 'true_false_not_given',
          title: 'Questions 37–40: True / False / Not Given',
          instructions:
            'In boxes 37–40 on your answer sheet, write: TRUE if the statement agrees with the information given in the text; FALSE if the statement contradicts the information; NOT GIVEN if there is no information on this.',
          questions: [
            {
              number: 37,
              prompt:
                'Project STORMFURY was officially cancelled due to budget cuts.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'B',
              explanation:
                'Paragraph B attributes abandonment to ineffective cloud seeding, not budget cuts.',
            },
            {
              number: 38,
              prompt:
                'Lowering sea surface temperatures by a few degrees can reduce the strength of a storm.',
              acceptedAnswers: ['TRUE'],
              evidenceParagraph: 'C',
              explanation:
                'Paragraph C: "lowering surface water temperatures by just one or two degrees Celsius could significantly weaken storm intensity"',
            },
            {
              number: 39,
              prompt:
                'Microwave transmitters in space have already successfully diverted a real hurricane.',
              acceptedAnswers: ['FALSE'],
              evidenceParagraph: 'E',
              explanation:
                'Paragraph E describes space-based transmitters as futuristic proposals, not accomplished diversions.',
            },
            {
              number: 40,
              prompt:
                'Spreading oil films on ocean waters is currently cheaper than building coastal defenses.',
              acceptedAnswers: ['NOT GIVEN'],
              evidenceParagraph: 'D',
              explanation:
                'No cost comparison is given in the passage.',
            },
          ],
        },
      ],
    },
  ],
};
