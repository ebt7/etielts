import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_34: ReadingTest = {
  id: 'ielts-reading-test-34',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 34',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 34',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 39,
  passages: [
    {
      id: 't34-p1',
      partNumber: 1,
      title: 'The life of Beatrix Potter',
      subtitle: "The children's author and illustrator who created Peter Rabbit",
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.',
      paragraphs: [
        {
          id: 't34-p1-p1',
          text: "Beatrix Potter is one of the best-selling children's authors of all time. Her popular series of books that includes The Tale of Peter Rabbit was first published over one hundred years ago, and has never been out of print. Generations of children have enjoyed her many stories and illustrations, all of which celebrate the English lifestyle and rural landscape through the adventures of animals.",
        },
        {
          id: 't34-p1-p2',
          text: "Born to a comfortable middle-class family in London in 1866, Potter spent much of her early life in her own company. She was educated in her parents' house by a governess and rarely saw her brother Bertram, who was sent to boarding school. Having little social contact with children of her own age, Potter began to be drawn into her own world of writing. When Beatrix was 15, she began to keep a diary written in a secret code of her own invention. Even Beatrix herself, when she read back over it in later life, found it difficult to understand. It was not until 15 years after her death that the code was cracked. To the outside world Beatrix appeared a shy and reserved person, but in her diary she was able to express herself openly, and she was critical of the paintings of a number of artists of the day.",
        },
        {
          id: 't34-p1-p3',
          text: 'Potter was a naturally gifted artist, and with the aid of some art lessons she also learnt the technical side of drawing. During her childhood, she looked after many animals, such as rabbits, frogs, and even bats. She drew these animals throughout her childhood, gradually improving the standard of her work by sketching in museums. She was also interested in natural history. She would spend many hours drawing wildlife such as fungi and flowers, and at one time she had an ambition to develop this scientific interest. An uncle tried to help her become a student at the Royal Botanic Gardens at Kew in London, but she was rejected because of her gender. Nevertheless, she achieved a measure of respect from the scientific establishment for her illustrations and contribution to mycology, the study of fungi.',
        },
        {
          id: 't34-p1-p4',
          text: "When Potter was in her early 20s, her parents tried to arrange a partner for her to marry. Many likely suitors were found; however, Potter turned them all down. She was a fiercely independent woman, and she disliked the idea of being tied down to a domestic life that, at that time, consisted mostly of staying at home and bringing up children. Thus, unusually for British women of those times, she remained single and lived in her parents' home.",
        },
        {
          id: 't34-p1-p5',
          text: "For several years, Potter tried to get her first children's book, The Tale of Peter Rabbit, published. Her initial attempts proved unsuccessful, but she persevered and eventually the book was accepted for publication by Frederick Warne & Company. The book finally came out in 1902, when Potter was 36, but the publishers did not expect it would sell many copies. In fact, the project was given to the youngest brother in the family company, Norman Warne, for his first project as a kind of test. Luckily, he proved to be a good choice as he warmed to both the book and Potter. He was determined to make a success of the book and developed a good working relationship with Potter as they pored over the individual details of the book. It was Norman who insisted that each drawing would be in colour. Potter insisted that the book remain small so that it would be easy for children to hold, and by the end of the year, 28,000 copies were in print.",
        },
        {
          id: 't34-p1-p6',
          text: "The relationship between Warne and Potter blossomed, and eventually they became engaged. However, Potter's parents were unhappy about this because of his occupation. They eventually relented, but insisted the couple live apart for six months to give Potter time to change her mind. Tragically, before the wedding could take place, Warne developed pernicious anaemia, a blood disease, and passed away. Potter was devastated and she wrote in a letter to his sister, Millie, 'He did not live long, but he fulfilled a useful, happy life. I must try to make a fresh beginning next year.'",
        },
        {
          id: 't34-p1-p7',
          text: "After Warne's death, Potter moved to the Lake District in northern England. In 1905 she bought a small farm there, and for the next eight years she busied herself writing more books, some of which were based in or around the area. She lived there for the remainder of her life, but due to failing eyesight she was forced to stop writing children's books. Instead, she devoted her time to the breeding of sheep and helping with the conservation of farms in the district. Using proceeds from her very successful books and later her inheritance, Potter was able to buy many working farms. On her death, she left over 4,000 acres to the National Trust, an organisation which protects historical buildings and areas of countryside in England. It has meant that her beloved countryside is now accessible to many visitors.",
        },
      ],
      questionGroups: [
        {
          id: 't34-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'note_completion',
          title: 'Questions 1–6: Note Completion',
          instructions:
            'Complete the notes below.\nChoose NO MORE THAN ONE WORD from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'NO MORE THAN ONE WORD',
          },
          structuredTemplate: {
            heading: 'Beatrix Potter',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Success as an author',
                lines: ['Her books have been in print for over a century.'],
              },
              {
                subheading: 'Childhood',
                lines: [
                  'She was taught at home by a {{q:1}}.',
                  'She recorded her thoughts in a secret {{q:2}}.',
                  'She was critical of several contemporary {{q:3}}.',
                ],
              },
              {
                subheading: 'Artistic Development',
                lines: ['She improved her drawing skills by sketching in {{q:4}}.'],
              },
              {
                subheading: 'Scientific Interests',
                lines: [
                  'She had the {{q:5}} to work in natural history.',
                  'Her detailed illustrations aided the study of {{q:6}}.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 1,
              prompt: 'She was taught at home by a ___.',
              acceptedAnswers: ['governess'],
            },
            {
              number: 2,
              prompt: 'She recorded her thoughts in a secret ___.',
              acceptedAnswers: ['diary'],
            },
            {
              number: 3,
              prompt: 'She was critical of several contemporary ___.',
              acceptedAnswers: ['artists'],
            },
            {
              number: 4,
              prompt: 'She improved her drawing skills by sketching in ___.',
              acceptedAnswers: ['museums'],
            },
            {
              number: 5,
              prompt: 'She had the ___ to work in natural history.',
              acceptedAnswers: ['ambition'],
            },
            {
              number: 6,
              prompt: 'Her detailed illustrations aided the study of ___.',
              acceptedAnswers: ['mycology'],
            },
          ],
        },
        {
          id: 't34-p1-g2',
          questionRange: { start: 7, end: 13 },
          type: 'true_false_not_given',
          title: 'Questions 7–13: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in the reading passage?\nWrite:\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this',
          questions: [
            {
              number: 7,
              prompt: 'The life of a typical married woman at that time appealed to Potter.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 8,
              prompt: "Potter's publishers insisted on changing the title of her first book.",
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 9,
              prompt: "The publishers doubted whether Potter's first book would be successful.",
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 10,
              prompt:
                'Norman Warne suggested Potter include black and white illustrations in her first book.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 11,
              prompt: "At first, Potter's parents disapproved of Norman Warne as a potential husband.",
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 12,
              prompt: "Potter continued writing children's books until her death.",
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 13,
              prompt: "Potter's gift to the National Trust was the largest in recent times.",
              acceptedAnswers: ['NOT GIVEN'],
            },
          ],
        },
      ],
    },
    {
      id: 't34-p2',
      partNumber: 2,
      title: 'The History of the Guitar',
      rubric:
        'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.',
      paragraphs: [
        {
          id: 't34-p2-A',
          label: 'A',
          text: "The earliest stringed instruments currently known to archaeologists are bowl harps. For millennia, people made bowl harps using, for example, tortoise shells as resonators, with a bent stick for a neck and one or more gut or silk strings. The world's museums contain many such harps from the ancient Sumerian, Babylonian, and Egyptian civilisations. Around 2500-2000 BC more advanced harps, such as the beautifully carved 11-stringed instrument found in the tomb of Queen Shub-Ad in ancient Mesopotamia, now modern day Iraq, started to appear.",
        },
        {
          id: 't34-p2-B',
          label: 'B',
          text: 'The tanbur probably developed from the bowl harp. It was different from the bowl harp in that its neck was straightened out to allow the strings to be pressed down to create more notes. Tomb paintings and stone carvings in Egypt indicate that harps and tanburs - plus flutes and percussion instruments - were being played together 3,500-4,000 years ago. Archaeologists have also found many similar relics amongst the ruins of the ancient Mesopotamian civilisation. Many of these instruments have survived into modern times in almost unchanged form, for example folk instruments of the region such as the Turkish saz and Afghan panchtar.',
        },
        {
          id: 't34-p2-C',
          label: 'C',
          text: "At 3,500 years old, the tanbur which belonged to the Egyptian singer Har-Mose is the earliest known example of this instrument. Har-Mose's tanbur had three strings and a plectrum suspended from the neck by a cord. The soundbox, which increased the volume, was made of beautifully polished cedarwood and covered in rawhide. It can be seen today at the Archaeological Museum in Cairo.",
        },
        {
          id: 't34-p2-D',
          label: 'D',
          text: "In order to distinguish guitars from other stringed instruments, it is helpful to have a broad definition of the guitar. Music expert Dr Michael Kasha defines a guitar as having 'a long, fretted neck, flat wooden soundboard, ribs, and a flat back, most often with sides that curve inwards'. The oldest known visual representation of such an instrument is a stone carving at Alaca Huyuk in Turkey, which shows a 3,300-year-old instrument with a long neck and sides that clearly curve inwards.",
        },
        {
          id: 't34-p2-E',
          label: 'E',
          text: "The name 'guitar' comes from the ancient Sanskrit word for 'string' - 'tar'. Many popular stringed instruments used in central Asia today have existed in an unchanged form for several thousand years, as shown by archaeological finds in the area. Many have names that end in 'tar', with a prefix indicating the number of strings, such as the doter, a two-stringed instrument found in Turkestan, and the Persian three-stringed setar and four-stringed chartar. The Indian sitar almost certainly took its name from the setar, but over the centuries it evolved radically, following the Indians' own aesthetic and cultural ideals.",
        },
        {
          id: 't34-p2-F',
          label: 'F',
          text: 'Tanburs and harps spread around the ancient world with travellers, merchants and seamen. The earliest guitar-like instruments to arrive in Europe had, most often, four strings. Many such instruments, and variations with from three to five strings, can be seen in mediaeval illustrated manuscripts. They were also carved in stone in European churches and cathedrals, from the first century AD through until the 13th century.',
        },
        {
          id: 't34-p2-G',
          label: 'G',
          text: 'When the four-stringed Persian chartar arrived in Spain, however, it changed in form and construction, acquiring pairs of strings tuned to the same note instead of single strings. It became known as the chitarra. By the middle of the 14th century, the chitarra had become dominant, at least in most of Europe. The earliest known music for the eight-stringed chitarra was written in 16th-century Spain. The ten-string version first appeared in Italy at the same time, and gradually replaced the eight-stringed instrument. A further two strings first appeared in the 17th century, an innovation which guitar makers all over Europe quickly took up. However, this twelve-string arrangement gradually gave way to six single strings across the continent. The six-stringed guitar can thus be said to be a development of the twelve-stringed, rather than vice versa, as was thought previously.',
        },
        {
          id: 't34-p2-H',
          label: 'H',
          text: 'At the beginning of the 19th century, the present-day guitar began to take shape, although bodies were still fairly small and narrow-waisted. The modern classical guitar first appeared in its current form in the mid-19th century, when the Spanish guitar maker Antonio Torres increased the size of the body, altered its proportions, and introduced the revolutionary fan-braced top. His design radically increased the volume and improved the tone of the instrument, and very soon became the norm. This design has remained essentially unchanged to this day.',
        },
        {
          id: 't34-p2-I',
          label: 'I',
          text: 'At the time when Torres made his breakthrough, German immigrants to America - among them Christian Fredrich Martin - began making guitars with X-braced tops. Steel strings, which became widely available several decades later in the early 1900s, offered the promise of much louder guitar, but the increased tension was too much for the fan-braced top. The stronger X-braced top proved equal to the job, and quickly became the industry standard.',
        },
        {
          id: 't34-p2-J',
          label: 'J',
          text: 'At the end of the 19th century, guitar manufacturer Orville Gibson added steel strings to a body constructed like a cello, a combination which produced more volume. The electric guitar was born when pickups were fitted to Hawaiian and jazz guitars in the late 1920s, but met with little success until 1936, when Gibson introduced its famous ES150 model.',
        },
      ],
      questionGroups: [
        {
          id: 't34-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'true_false_not_given',
          title: 'Questions 14–19: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information given in Reading Passage 2?\nIn boxes 14–19 on your answer sheet, write:\nTRUE — if the statement agrees with the information\nFALSE — if the statement contradicts the information\nNOT GIVEN — if there is no information on this',
          questions: [
            {
              number: 14,
              prompt:
                "The instrument found in Queen Shub-Ad's tomb is the world's oldest known version of a harp.",
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 15,
              prompt: "Today's Afghan panchtar is very similar to an ancient Mesopotamian instrument.",
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 16,
              prompt: 'The Egyptian singer Har-Mose was an excellent tanbur player.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 17,
              prompt: 'Cairo Archaeological Museum contains many historic musical instruments.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 18,
              prompt:
                "The instrument carved in stone at Alaca Huyuk is consistent with Dr Michael Kasha's definition of a guitar.",
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 19,
              prompt:
                'The different instruments that appeared in medieval literature had the same number of strings.',
              acceptedAnswers: ['FALSE'],
            },
          ],
        },
        {
          id: 't34-p2-g2',
          questionRange: { start: 20, end: 26 },
          type: 'note_completion',
          title: 'Questions 20–26: Table Completion',
          instructions:
            'Complete the table below.\nChoose ONE WORD ONLY from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'The Development of the Guitar (Date | Type of instrument | Notes)',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: '13th–19th century — Chitarra',
                lines: [
                  'was a development of an earlier instrument called the {{q:20}}',
                  'extra strings added in 16th century in Italy',
                ],
              },
              {
                subheading: 'from around the 1850s — Classical guitar',
                lines: [
                  'its shape a result of modifications including a larger {{q:21}} introduced by Antonio Torres',
                  'changes produced better tone and greater {{q:22}}',
                ],
              },
              {
                subheading: 'X-braced top guitar',
                lines: [
                  'first made in {{q:23}} in mid-19th century',
                  'strings made of {{q:24}} became available around 1900',
                ],
              },
              {
                subheading: '1920s onwards — Electric guitar',
                lines: [
                  'in the 1920s, {{q:25}} added to guitars',
                  'a well-known version brought out by {{q:26}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 20,
              prompt: 'Chitarra — was a development of an earlier instrument called the ___',
              acceptedAnswers: ['chartar'],
            },
            {
              number: 21,
              prompt:
                'Classical guitar — its shape a result of modifications including a larger ___ introduced by Antonio Torres',
              acceptedAnswers: ['body'],
            },
            {
              number: 22,
              prompt: 'Classical guitar — changes produced better tone and greater ___',
              acceptedAnswers: ['volume'],
            },
            {
              number: 23,
              prompt: 'X-braced top guitar — first made in ___ in mid-19th century',
              acceptedAnswers: ['America'],
            },
            {
              number: 24,
              prompt: 'X-braced top guitar — strings made of ___ became available around 1900',
              acceptedAnswers: ['steel'],
            },
            {
              number: 25,
              prompt: 'Electric guitar — in the 1920s, ___ added to guitars',
              acceptedAnswers: ['pickups'],
            },
            {
              number: 26,
              prompt: 'Electric guitar — a well-known version brought out by ___',
              acceptedAnswers: ['Gibson'],
            },
          ],
        },
      ],
    },
    {
      id: 't34-p3',
      partNumber: 3,
      title: 'The Fashion Industry',
      rubric:
        'You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3.',
      paragraphs: [
        {
          id: 't34-p3-A',
          label: 'A',
          text: 'The fashion industry is a multibillion-dollar global enterprise devoted to the business of making and selling clothes. It encompasses all types of garments, from designer fashions to ordinary everyday clothing. Because data on the industry are typically reported for national economies, and expressed in terms of its many separate sectors, total figures for world production of textiles and clothing are difficult to obtain. However, by any measure, the industry accounts for a significant share of world economic output.',
        },
        {
          id: 't34-p3-B',
          label: 'B',
          text: 'The fashion industry is a product of the modern age. Prior to the mid-19th century, virtually all clothing was handmade for individuals, either as home production or on order from dressmakers and tailors. By the beginning of the 20th century, with the development of new technologies such as the sewing machine, the development of the factory system of production, and the growth of department stores and other retail outlets, clothing had increasingly come to be mass-produced in standard sizes, and sold at fixed prices. Although the fashion industry developed first in Europe, today it is highly globalised, with garments often designed in one country, manufactured in another, and sold in a third. For example, an American fashion company might source fabric in China and have the clothes manufactured in Vietnam, finished in Italy, and shipped to a warehouse in the United States for distribution to retail outlets internationally.',
        },
        {
          id: 't34-p3-C',
          label: 'C',
          text: "One of the first accomplishments of the Industrial Revolution in the 18th century was the partial automation of the spinning and weaving of wool, cotton, silk and other natural fibres. Today, these processes are highly automated and carried out by computer-controlled, high-speed machinery, and fabrics made from both natural fibres and synthetic fibres (such as nylon, acrylic, and polyester) are produced. A growing interest in sustainable fashion (or 'eco-fashion') has led to greater use of environmentally friendly fibres, such as hemp. In addition, high-tech synthetic fabrics confer such properties as moisture absorption, stain resistance, retention or dissipation of body heat, and protection against fire, weapons, cold, ultraviolet radiation, and other hazards. Fabrics are also produced with a wide range of visual effects through dyeing, weaving, printing, and other processes. Together with fashion forecasters, fabric manufacturers work well in advance of the clothing production cycle, to create fabrics with colours, textures, and other qualities that anticipate consumer demand.",
        },
        {
          id: 't34-p3-D',
          label: 'D',
          text: "Historically, very few fashion designers have become famous brands such as Coco Chanel or Calvin Klein: who have been responsible for prestigious high-fashion collections. These designers are influential in the fashion world but contrary to popular belief, they do not dictate new fashions; rather, they endeavour to design clothing that will meet consumer demand. The vast majority of designers work in anonymity for manufacturers, as part of design teams adapting designs into marketable garments for average consumers. They draw inspiration from a wide range of sources, including film and television costumes, street clothing, and active sportswear. The fashion industry's traditional design methods, such as paper sketches and the draping of fabric on mannequins, have been supplemented or replaced by computer-assisted design techniques. These allow designers to rapidly make changes to a proposed design, and instantaneously share the proposed changes with colleagues – whether they are in the next room or on another continent.",
        },
        {
          id: 't34-p3-E',
          label: 'E',
          text: 'An important stage in garment production is the translation of the clothing design into templates, in a range of sizes, for cutting the cloth. Because the proportions of the human body change with increases or decreases in weight, templates cannot simply be scaled up or down. Template making was traditionally a highly skilled profession. Today, despite innovations in computer programming, designs in larger sizes are difficult to adjust for every body shape. Whatever the size, the template – whether drawn on paper or programmed as a set of computer instructions – determines how fabric is cut into the pieces that will be joined to make a garment. For all but the most expensive clothing, fabric cutting is accomplished by computer-guided knives or high-intensity lasers that can cut many layers of fabric at once.',
        },
        {
          id: 't34-p3-F',
          label: 'F',
          text: "The next stage of production is the assembly process. Some companies use their own production facilities for some or all of the manufacturing process, but the majority rely on separately owned manufacturing firms or contractors to produce garments to their specifications. In the field of women's clothing, manufacturers typically produce several product lines a year, which they deliver to retailers on predetermined dates. Technological innovation, including the development of computer-guided machinery, has resulted in the automation of some stages of assembly. Nevertheless, the fundamental process of sewing remains labour-intensive. In the late 20th century, China emerged as the world's largest producer of clothing because of its low labour costs and highly disciplined workforce. Assembled items then go through various processes collectively known as 'finishing'. These include the addition of decorative elements, fasteners, brand-name labels, and other labels (often legally required) specifying fibre content, laundry instructions, and country of manufacture. Finished items are then pressed and packed for shipment.",
        },
        {
          id: 't34-p3-G',
          label: 'G',
          text: 'For much of the period following World War II, trade in textiles and garments was strictly regulated by purchasing countries, which imposed quotas and tariffs. Since the 1980s, these protectionist measures, which were intended (ultimately without success) to prevent textile and clothing production from moving from high-wage to low-wage countries, have gradually been abandoned. They have been replaced by a free-trade approach, under the regulatory control of global organisations. The advent of metal shipping containers and relatively inexpensive air freight have also made it possible for production to be closely tied to market conditions, even across globe-spanning distances.',
        },
      ],
      questionGroups: [
        {
          id: 't34-p3-g1',
          questionRange: { start: 27, end: 33 },
          type: 'matching_headings',
          title: 'Questions 27–33: Matching Headings',
          instructions:
            'The passage has seven sections, A–G.\nChoose the correct heading for each section from the list of headings below.\nWrite the correct Roman numeral, i–viii, in boxes 27–33 on your answer sheet.',
          sharedOptions: [
            { key: 'i', text: 'How new clothing styles are created' },
            { key: 'ii', text: 'The rise of the fashion industry' },
            { key: 'iii', text: 'Joining the garment pieces together' },
            { key: 'iv', text: 'Producing materials with a range of features' },
            { key: 'v', text: 'The importance of the fashion industry' },
            { key: 'vi', text: 'Factors affecting international commerce' },
            { key: 'vii', text: 'The attractions of becoming a fashion model' },
            { key: 'viii', text: 'Making patterns for people with different figures' },
          ],
          questions: [
            { number: 27, prompt: 'Section A', acceptedAnswers: ['v'] },
            { number: 28, prompt: 'Section B', acceptedAnswers: ['ii'] },
            { number: 29, prompt: 'Section C', acceptedAnswers: ['iv'] },
            { number: 30, prompt: 'Section D', acceptedAnswers: ['i'] },
            { number: 31, prompt: 'Section E', acceptedAnswers: ['viii'] },
            { number: 32, prompt: 'Section F', acceptedAnswers: ['iii'] },
            { number: 33, prompt: 'Section G', acceptedAnswers: ['vi'] },
          ],
        },
        {
          id: 't34-p3-g2',
          questionRange: { start: 34, end: 37 },
          type: 'summary_completion',
          title: 'Questions 34–37: Summary Completion',
          instructions:
            'Complete the summary below.\nChoose NO MORE THAN TWO WORDS from the passage for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The Development of a Modern Fashion Industry',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Up until the middle of the 19th century, people generally wore handmade clothes. After that, the situation changed, and by the 20th century, many clothes were mass-produced. This development was partly due to inventions such as the {{q:34}}. It was also the result of general changes in manufacturing systems, as well as the spread of shops such as {{q:35}}. These changes also led to the standardisation of sizes and the introduction of {{q:36}}. Today, despite the fact that the fashion industry originated in {{q:37}}, it has become a truly international enterprise.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 34,
              prompt: 'This development was partly due to inventions such as the ___.',
              acceptedAnswers: ['sewing machine'],
            },
            {
              number: 35,
              prompt: 'as well as the spread of shops such as ___.',
              acceptedAnswers: ['department stores'],
            },
            {
              number: 36,
              prompt: 'the standardisation of sizes and the introduction of ___.',
              acceptedAnswers: ['fixed prices'],
            },
            {
              number: 37,
              prompt: 'despite the fact that the fashion industry originated in ___, it has become a truly international enterprise.',
              acceptedAnswers: ['Europe'],
            },
          ],
        },
        {
          id: 't34-p3-g3',
          questionRange: { start: 38, end: 39 },
          type: 'multiple_choice_multi',
          title: 'Questions 38–39: Choose TWO Letters',
          instructions:
            'Choose TWO letters, A–E.\nWhich TWO of the following statements does the writer make about garment assembly?',
          maxSelections: 2,
          questions: [
            {
              number: 38,
              prompt:
                'Which TWO of the following statements does the writer make about garment assembly? (Choice 1 of 2)',
              options: [
                { key: 'A', text: 'The majority of sewing is done by computer-operated machines.' },
                { key: 'B', text: 'Highly skilled workers are the most important requirement.' },
                {
                  key: 'C',
                  text: 'Most businesses use other companies to manufacture their products.',
                },
                {
                  key: 'D',
                  text: 'Fasteners and labels are attached after the clothes have been assembled.',
                },
                {
                  key: 'E',
                  text: "Manufacturers usually produce one range of women's clothing annually.",
                },
              ],
              acceptedAnswers: ['C'],
            },
            {
              number: 39,
              prompt:
                'Which TWO of the following statements does the writer make about garment assembly? (Choice 2 of 2)',
              options: [
                { key: 'A', text: 'The majority of sewing is done by computer-operated machines.' },
                { key: 'B', text: 'Highly skilled workers are the most important requirement.' },
                {
                  key: 'C',
                  text: 'Most businesses use other companies to manufacture their products.',
                },
                {
                  key: 'D',
                  text: 'Fasteners and labels are attached after the clothes have been assembled.',
                },
                {
                  key: 'E',
                  text: "Manufacturers usually produce one range of women's clothing annually.",
                },
              ],
              acceptedAnswers: ['D'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T05:30:00.000Z',
  updatedAt: '2026-12-24T05:30:00.000Z',
};
