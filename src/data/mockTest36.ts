import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_36: ReadingTest = {
  id: 'ielts-reading-test-36',
  module: 'reading',
  variant: 'academic',
  title: 'IELTS Reading Mock Test 36',
  sourceLabel: 'Official CD-IELTS Practice Pack — Test 36',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 39,
  passages: [
    {
      id: 't36-p1',
      partNumber: 1,
      title: 'The History of Dolls',
      subtitle: "A surprisingly rich history of a simple children's toy",
      rubric:
        'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.',
      paragraphs: [
        {
          id: 't36-p1-A',
          label: 'A',
          text: "What is today a simple children's toy has a surprisingly rich history. Dolls have been a part of humankind for thousands of years. Often depicting religious figures, or used as playthings, early dolls were probably made from primitive materials such as clay, fur, or wood. Dolls constructed of flat pieces of wood, painted with various designs, and with hair made of clay, have often been found in Egyptian graves dating back to 2000 BC. Egyptian tombs of wealthy families have included pottery dolls. Dolls being placed in these graves leads some to believe that they were cherished possessions.",
        },
        {
          id: 't36-p1-B',
          label: 'B',
          text: "Girls from ancient Greece and Rome offered their wooden dolls to goddesses after they were too 'grown-up' to play with dolls. Most ancient dolls that were found in tombs were very simple creations, often made from such materials as clay, rags, wood, or bone. Some of the more unique dolls were made with ivory or wax. The main goal was to make the doll as lifelike as possible. That ideal led to the creation of dolls with movable limbs and removable garments, dating back to 600 BC.",
        },
        {
          id: 't36-p1-C',
          label: 'C',
          text: 'Following the era of the ancient dolls, Europe became a major hub for doll production. These dolls were primarily made of wood. Fewer than 30 examples of primitive wooden stump dolls from England survive today. The Grodnertal area of Germany produced many peg wooden dolls, a type of doll that has very simple peg joints and resembles a clothespin (a device for hanging washing on a clotheline). An alternative to wood was developed in the 1800s.',
        },
        {
          id: 't36-p1-D',
          label: 'D',
          text: "'Composition' is a collective term for mixtures of pulped wood or paper that were used to make doll heads and bodies. These mixtures were moulded under pressure, creating a durable doll that could be mass produced. Manufacturers closely guarded the recipes for their mixtures, sometimes using strange ingredients like ash or eggshells. Papiermache, a type of composition, was one of the most popular mixtures.",
        },
        {
          id: 't36-p1-E',
          label: 'E',
          text: "In addition to wooden dolls, wax dolls grew in popularity in the 17th and 18th centuries. Much in Germany was a major manufacturing center for wax dolls. Wax dollmakers would model a doll's head in wax or clay, and then cover it with plaster to create a mould. Then they would pour melted wax into the cast. The wax for the head would be very thin, no more than 3 mm. Some of the most distinctive wax dolls were created in England between 1850 and 1930. One of the first dolls that portrayed a baby was made in England from wax at the beginning of the 19th century.",
        },
        {
          id: 't36-p1-F',
          label: 'F',
          text: 'Around the same time porcelain became popular. It is made by firing special clays in a kiln at more than 2372 degrees Fahrenheit (1300°C), and only a few clays can withstand firing at such high temperatures. Porcelain is used generically to refer to both china and bisque dolls; china is glazed, whereas bisque is unglazed. Germany, France, and Denmark started creating china heads for dolls in the 1840s. These china heads were replaced in the 1860s by ones made of bisque. Bisque, which is porcelain fired twice with colour added to it after the first firing, looked more like skin than china did.',
        },
        {
          id: 't36-p1-G',
          label: 'G',
          text: 'In France, the bebe was popular in the 1880s, and it has become a highly sought after doll today. The bebe, first made in the 1850s, was different from its predecessors because it depicted a younger girl. Until then, most French dolls were representations of adults. Although the French dolls were unrivalled in their artistry, German bisque dolls became quite popular because they were not as expensive. Kammer & Reinhardt introduced a bisque character doll in the 1900s, starting a trend of creating realistic dolls.',
        },
        {
          id: 't36-p1-H',
          label: 'H',
          text: "For many centuries, rag dolls were made by mothers for their children. The term 'rag doll' refers generically to dolls made of any fabric. 'Cloth doll' refers to a subset of rag dolls made of linen or cotton. Commercially produced rag dolls were first introduced in the 1850s by English and American manufacturers. Although not as sophisticated as dolls made from other materials, rag dolls were well loved, often as a child's first toy.",
        },
        {
          id: 't36-p1-I',
          label: 'I',
          text: 'Dollmaking did not become an industry in the United States until after the Civil War in the 1860s. Doll production was concentrated in the New England region of the United States, with dolls made from a variety of materials such as leather, rubber, papiermache, and cloth. Celluloid was developed in the state of New Jersey in the late 1860s and was used to manufacture dolls until the mid-1950s. German, French, American, and Japanese factories churned out cheaply produced celluloid dolls in mass quantities. However, celluloid fell out of favour because of its extreme flammability and propensity to fade in bright light.',
        },
        {
          id: 't36-p1-J',
          label: 'J',
          text: 'After World War I, doll makers experimented with plastics. Hard plastic dolls were manufactured in the 1940s. They resembled composition dolls, but they were much more durable. Other materials used in doll manufacturing included rubber, foam rubber, and vinyl in the 1950s and 1960s. Vinyl changed doll making, allowing doll makers to root hair into the head, rather than using wigs or painting the hair. Although most dolls are now mass-manufactured using these modern materials, many modern doll makers are still using the techniques and craftsmanship of earlier centuries, creating limited-edition dolls that are highly prized by collectors. These handmade dolls often reflect traditional methods, emphasising fine detail and artistic quality over mass production.',
        },
      ],
      questionGroups: [
        {
          id: 't36-p1-g1',
          questionRange: { start: 1, end: 6 },
          type: 'note_completion',
          title: 'Questions 1–6: Note Completion',
          instructions:
            'Complete the notes below.\nChoose ONE WORD ONLY for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'Earliest known dolls',
            layout: 'bullet_notes',
            blocks: [
              {
                lines: [
                  'Bodies were made of {{q:1}}',
                  '{{q:2}} was used for the hair',
                  'Ancient Greece and Rome — Dolls were given to {{q:3}} by older girls',
                  '600 BC — realistic dolls had separate clothes and {{q:4}} that could be put in different positions',
                  '17th and 18th centuries — Dolls made of {{q:5}}',
                  '1800s — {{q:6}} became more common',
                ],
              },
            ],
          },
          questions: [
            { number: 1, prompt: 'Bodies were made of ___', acceptedAnswers: ['wood'] },
            { number: 2, prompt: '___ was used for the hair', acceptedAnswers: ['clay'] },
            {
              number: 3,
              prompt: 'Ancient Greece and Rome — Dolls were given to ___ by older girls',
              acceptedAnswers: ['goddesses'],
            },
            {
              number: 4,
              prompt:
                '600 BC — realistic dolls had separate clothes and ___ that could be put in different positions',
              acceptedAnswers: ['limbs'],
            },
            {
              number: 5,
              prompt: '17th and 18th centuries — Dolls made of ___',
              acceptedAnswers: ['wax'],
            },
            {
              number: 6,
              prompt: '1800s — ___ became more common',
              acceptedAnswers: ['composition'],
            },
          ],
        },
        {
          id: 't36-p1-g2',
          questionRange: { start: 7, end: 13 },
          type: 'true_false_not_given',
          title: 'Questions 7–13: True / False / Not Given',
          instructions:
            'Do the following statements agree with the information in the Reading Passage?\nTRUE — if the statement agrees with the information\nFALSE — if it contradicts the information\nNOT GIVEN — if there is no information',
          questions: [
            {
              number: 7,
              prompt: 'Bisque dolls appear less realistic than dolls made of China.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 8,
              prompt: 'French dolls tended to cost more than German bisque dolls.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 9,
              prompt: 'The first rag dolls were manufactured in the 1850s.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 10,
              prompt: 'Only dolls made of cotton or linen are classified as cloth dolls.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 11,
              prompt: 'Dolls made of celluloid tended to lose their colour.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 12,
              prompt: 'Composition dolls lasted longer than the plastic dolls that were made in the 1940s.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 13,
              prompt: 'Doll collectors prefer a doll to be dressed in its original clothing.',
              acceptedAnswers: ['NOT GIVEN'],
            },
          ],
        },
      ],
    },
    {
      id: 't36-p2',
      partNumber: 2,
      title: 'The Olmec and their great stone heads',
      rubric: 'Read the text and answer questions 14–26.',
      paragraphs: [
        {
          id: 't36-p2-p1',
          text: "The Olmec civilisation thrived in what is today eastern Mexico, along the coast of the Gulf of Mexico, from 1200 to 400 BC. The Olmec was the first major culture in Mesoamerica, a geographical area including Mexico and Central America. As in many ancient societies, the majority of the Olmec population laboured in the fields producing crops, while some spent their days fishing in the rivers. But the Olmec also developed cities – powerful population centres with political and cultural significance and influence – as early as 1200 BC. They were great traders who maintained contacts with other societies in the area. They traded their finely made masks and small statues, in return for materials such as semi-precious stones, crocodile skins, sea shells, sharks' teeth, and brightly coloured feathers, as well as basic necessities like salt. Their skill as traders helped spread their culture to different contemporary civilisations and to several later related civilisations such as the Aztecs and the Maya.",
        },
        {
          id: 't36-p2-p2',
          text: "Despite the influence the Olmec had, their great city of La Venta went into sharp decline around 400 BC. Soon after this, other Olmec population centres disappeared and much of the Olmec civilisation along with them. The once impressive cities were swallowed up by surrounding jungle, not to be seen again for thousands of years. Why the Olmec vanished so rapidly remains a mystery. It may have been due to changes in the climate because the Olmec were dependent on a few basic crops, and climate change could have seriously affected their harvests. Human actions, such as warfare, over-farming or deforestation may also have played a role in the Olmec's decline.",
        },
        {
          id: 't36-p2-p3',
          text: 'The Olmec were extremely talented artists, and their most lasting artistic contribution was without doubt the enormous sculpted stone heads they created. Most of the heads were buried and forgotten for nearly 3,000 years until the first excavation of a head by Europeans in 1871, with the last one being unearthed in 1994. Seventeen Olmec great stone heads have been found in four Olmec cities: San Lorenzo, La Venta, Tres Zapotes and La Cobata. It is almost impossible to pinpoint the exact dates when the heads were made. The San Lorenzo heads were almost certainly all completed before 900 BC because that city went into steep decline at that time. Others are even more difficult to date; an examination of the head at La Cobata indicates it was never actually finished, and the heads at Tres Zapotes were removed from their original locations before their historical context could be documented.',
        },
        {
          id: 't36-p2-p4',
          text: 'The round face of each stone head with its characteristic wide, flat nose and full lips makes the heads readily identifiable. Several of the heads are taller than an average adult human male. The largest stands about three metres tall and weighs an estimated 40 tonnes. Each head is generally flattened at the back and not carved all the way around – they are meant to be viewed from the front and sides. Some tiny remains of colour on one of the San Lorenzo heads indicate that some may once have been painted.',
        },
        {
          id: 't36-p2-p5',
          text: 'The creation of these heads was a significant undertaking. The basalt stone boulders and blocks used to create the heads came from mountains located as far as 100 kilometres away from where they were displayed. Archaeologists suggest this involved a laborious process of slowly moving the stones, using a combination of manpower and, when possible, rafts on rivers. Once the stones reached a workshop, they would have been shaped using only crude tools such as stone hammers. The Olmec did not have metal tools, which makes the sculptures all the more remarkable. Once the heads were ready, they were put into position, although it is possible that they were occasionally moved to create scenes together with other Olmec sculptures.',
        },
        {
          id: 't36-p2-p6',
          text: 'The exact meaning of the great heads has been lost to time, but over the years there have been several theories. At one time, many archaeologists felt their sheer size suggested they represented gods. Other archaeologists argued that the helmet or cap on each of the heads looks like the headdress worn by players in an ancient game the Olmec played with rubber balls. Most archaeologists today, however, have come to believe that the heads actually represent Olmec rulers. Part of the evidence for this is the fact that each of the faces has a distinct human look and personality, suggesting they represented real individuals of great power and importance.',
        },
        {
          id: 't36-p2-p7',
          text: 'The Olmec left behind other stone carvings, small and large, including thrones and statues. There are also a few surviving wooden carvings and paintings in nearby caves. Nevertheless, the most striking examples of Olmec art are the great heads, and they have taught researchers a great deal about the ancient Olmec people. Their greatest value today, however, is probably artistic. The sculptures are truly amazing and inspirational and a popular attraction at the museums where they are housed. Most of them are in regional museums close to where they were found, while two are in Mexico City. In addition, reproductions have been made and can be seen in museums around the world.',
        },
      ],
      questionGroups: [
        {
          id: 't36-p2-g1',
          questionRange: { start: 14, end: 19 },
          type: 'true_false_not_given',
          title: 'Questions 14–19: True / False / Not Given',
          instructions:
            'Choose\nTRUE if the statement agrees with the information given in the text, choose\nFALSE if the statement contradicts the information, or choose\nNOT GIVEN if there is no information on this.',
          questions: [
            { number: 14, prompt: 'Many Olmec people were farmers.', acceptedAnswers: ['TRUE'] },
            {
              number: 15,
              prompt: 'The Olmec established a trading network based on river transport.',
              acceptedAnswers: ['NOT GIVEN'],
            },
            {
              number: 16,
              prompt: 'Some of the cultural practices of the Olmec were adopted by the Aztecs.',
              acceptedAnswers: ['TRUE'],
            },
            {
              number: 17,
              prompt: 'La Venta was the last Olmec city to go into decline.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 18,
              prompt:
                'The Olmec grew a large variety of agricultural products before their civilisation vanished.',
              acceptedAnswers: ['FALSE'],
            },
            {
              number: 19,
              prompt: 'The Olmec fought many battles with enemies from neighbouring areas.',
              acceptedAnswers: ['NOT GIVEN'],
            },
          ],
        },
        {
          id: 't36-p2-g2',
          questionRange: { start: 20, end: 26 },
          type: 'note_completion',
          title: 'Questions 20–26: Note Completion',
          instructions:
            'Complete the notes below.\nWrite ONE WORD ONLY from the passage for each answer.',
          wordLimit: {
            maxWords: 1,
            allowNumbers: false,
            instructionText: 'ONE WORD ONLY',
          },
          structuredTemplate: {
            heading: 'The Olmec heads',
            layout: 'bullet_notes',
            blocks: [
              {
                subheading: 'Discovery',
                lines: ['the {{q:20}} of the Olmec heads took place between 1871 and 1994'],
              },
              {
                subheading: 'Appearance',
                lines: ['a San Lorenzo head had traces of colour'],
              },
              {
                subheading: 'Creation',
                lines: [
                  'the basalt stone the heads are made from was taken from {{q:21}} in distant locations',
                  'the stones were moved by river on {{q:22}} and also dragged by men',
                  'the heads are a remarkable achievement since the Olmec did not have tools made of {{q:23}}',
                ],
              },
              {
                subheading: 'Importance',
                lines: [
                  'some archaeologists believed the {{q:24}} of the heads indicated they represented gods',
                  'other archaeologists thought the stone helmets were like those worn in an Olmec',
                  "today's most widely accepted theory is that the heads depict Olmec {{q:25}}",
                  'reproductions of the Olmec heads are now displayed internationally {{q:26}}',
                ],
              },
            ],
          },
          questions: [
            {
              number: 20,
              prompt: 'the ___ of the Olmec heads took place between 1871 and 1994',
              acceptedAnswers: ['excavation'],
            },
            {
              number: 21,
              prompt: 'the basalt stone the heads are made from was taken from ___ in distant locations',
              acceptedAnswers: ['mountains'],
            },
            {
              number: 22,
              prompt: 'the stones were moved by river on ___ and also dragged by men',
              acceptedAnswers: ['rafts'],
            },
            {
              number: 23,
              prompt: 'the heads are a remarkable achievement since the Olmec did not have tools made of ___',
              acceptedAnswers: ['metal'],
            },
            {
              number: 24,
              prompt: 'some archaeologists believed the ___ of the heads indicated they represented gods',
              acceptedAnswers: ['size'],
            },
            {
              number: 25,
              prompt: "today's most widely accepted theory is that the heads depict Olmec ___",
              acceptedAnswers: ['rulers'],
            },
            {
              number: 26,
              prompt: 'reproductions of the Olmec heads are now displayed internationally ___',
              acceptedAnswers: ['museums'],
            },
          ],
        },
      ],
    },
    {
      id: 't36-p3',
      partNumber: 3,
      title: 'The Farmers! Parade of history',
      rubric:
        'You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3.',
      paragraphs: [
        {
          id: 't36-p3-A',
          label: 'A',
          text: 'History of Fanner Trading Company: In 1909, Robert Laidlaw established the mail-order company Laidlaw Leeds in Fort Street, Auckland. Then, Branch expansion: purchase of Green and Colebrook chain store; further provincial stores in Auckland and Waikato to follow. Opening of the first furniture and boot factory. In 1920, the company now has 29 branches; the Whangarei store was purchased. Doors open at Hobson Street for direct selling to the public. The firm establishes London and New York buying offices. With permission from the Harbour Board, the large FARMERS electric sign on the Wyndham Street frontage is erected.',
        },
        {
          id: 't36-p3-B',
          label: 'B',
          text: 'In 1935, if the merchandise had changed, the language of the catalogs hadn\'t. Robert Laidlaw, the Scottish immigrant who established the century-old business, might have been scripting a modern-day television commercial when he told his earliest customers: Satisfaction, or your money back. "It was the first money-back guarantee ever offered in New Zealand by any firm," says lan Hunter, business historian. "And his mission statement was, potentially, only the second one ever found in the world." Laidlaw\'s stated aims were simple: to build the greatest business in New Zealand, to simplify every transaction, to eliminate all delays, and to only sell goods that would pay the customer to buy.',
        },
        {
          id: 't36-p3-C',
          label: 'C',
          text: 'This year, the company that began as a mail-order business and now employs 3500 staff across 58 stores turns 100. Its centenary will be celebrated with the release of a book and major community fundraising projects, to be announced next week. Hunter, who is writing the centenary history, says "coming to a Fanners store once a week was a part of the New Zealand way of life". By 1960, one in every 10 people had an account with die company. It was the place where teenage girls shopped for their first bra, where newlyweds purchased their first dinner sets, where first pay cheques were used to pay off hire purchase furniture, where Santa paraded every Christmas.',
        },
        {
          id: 't36-p3-D',
          label: 'D',
          text: 'Gary Blumenthal\'s mother shopped there, and so does he. The fondest memory for the Rotorua resident? "We were on holiday in Auckland... I decided that upon the lookout tower on top of the Farmers building would be a unique place to fit the ring on my new fiancee\'s finger." The lovebirds, who had to wait for "an annoying youth" to leave the tower before they could enjoy their engagement kiss, celebrate their 50th wedding anniversary in June.',
        },
        {
          id: 't36-p3-E',
          label: 'E',
          text: 'Farmers, says Hunter, has always had a heart. This, from a 1993 North & South interview with a former board chairman, Rawdon Busfield: "One day I was in the Hobson Street shop and I saw a woman with two small children. They were clean and tidily dressed, but poor, you could tell. That week we had a special on a big bar of chocolate for one shilling. I heard the woman say to her boy, \'no, your penny won\'t buy that\'. He wasn\'t wearing shoes. So I went up to the boy said, Son, have you got your penny? \'He handed it to me. It was hot he\'d had it in his hand for hours. I took the penny and gave him the chocolate."',
        },
        {
          id: 't36-p3-F',
          label: 'F',
          text: 'Farmers was once the home of genteel tearooms, children\'s playgrounds and an annual sale of celebration for birthday of Hector the Parrot (the store mascot died, aged 131, in the 1970s his stuffed remains still occupy pride of place at the company\'s head office). You could buy houses from Farmers. Its saddle factory supplied the armed forces, and its upright grand overstrung pianos offered "the acme of value" according to those early catalogues hand-drawn by Robert Laidlaw himself. Walk through a Farmers store today and get hit by bright lights and big brands. Its Albany branch houses 16 international cosmetics companies. It buys from approximately 500 suppliers, and about 30% of those are locally owned.',
        },
        {
          id: 't36-p3-G',
          label: 'G',
          text: '"Eight, 10 years ago," says current chief executive Rod McDermott, "lots of brands wouldn\'t partner with us. The stores were quite distressed. We were first price point focused, we weren\'t fashion focused." Remove the rose-tinted nostalgia, and Farmers is, quite simply, a business, doing business in hard times. Dancing with the Stars presenter Candy Lane launches a clothing line? "We put a trial on, and we thought it was really lovely, but the uptake wasn\'t what we thought it would be. It\'s got to be what the customer wants," says McDermott.',
        },
        {
          id: 't36-p3-H',
          label: 'H',
          text: 'He acknowledges retailers suffer in a recession: "We\'re celebrating 100 years because we can and because we should." Farmers almost didn\'t pull through one economic crisis. By the mid 1980s, it had stores across the country. It had acquired the South Island\'s Calder Mackay chain of stores and bought out Haywrights. Then, with sales topping $375 million, it was taken over by Chase Corporation. Lincoln Laidlaw, now aged 88, and the son of the company\'s founder, remembers the dark days following the stock market crash and the collapse of Chase. "I think, once, Farmers was like a big family and all of the people who worked for it felt they were building something which would ultimately be to their benefit and to the benefit of New Zealand... then the business was being divided up and so that kind of family situation was dispelled and it hasn\'t been recovered." For a turbulent few years, the stores were controlled, first by a consortium of Australian banks and later Deka, the Maori Development Corporation and Foodland Associated Ltd. In 2003, it went back to "family" ownership, with the purchase by the James Pascoe Group... "Sheer power of the brand," says McDermott, "pulled Farmers through and now we\'re becoming the brand it used to be again." ... "It\'s like the rebirth of an icon," says McDermott.',
        },
      ],
      questionGroups: [
        {
          id: 't36-p3-g1',
          questionRange: { start: 27, end: 31 },
          type: 'matching_information',
          title: 'Questions 27–31: Matching Information',
          instructions:
            'The Reading Passage has eight paragraphs, A–H.\nWhich paragraph contains the following information?\nWrite the correct letter, A–H, in the boxes below.',
          allowReuseOptions: true,
          sharedOptions: [
            { key: 'A', text: 'Paragraph A' },
            { key: 'B', text: 'Paragraph B' },
            { key: 'C', text: 'Paragraph C' },
            { key: 'D', text: 'Paragraph D' },
            { key: 'E', text: 'Paragraph E' },
            { key: 'F', text: 'Paragraph F' },
            { key: 'G', text: 'Paragraph G' },
            { key: 'H', text: 'Paragraph H' },
          ],
          questions: [
            {
              number: 27,
              prompt: 'An act of generosity towards a customer in need.',
              acceptedAnswers: ['E'],
            },
            {
              number: 28,
              prompt: "An innovative offer introduced by the company's founder.",
              acceptedAnswers: ['B'],
            },
            {
              number: 29,
              prompt: 'A time when the company was not focused on fashion.',
              acceptedAnswers: ['G'],
            },
            {
              number: 30,
              prompt: 'A romantic event that took place on the roof of a Farmers building.',
              acceptedAnswers: ['D'],
            },
            {
              number: 31,
              prompt: 'The sale of Farmers to a privately owned company.',
              acceptedAnswers: ['H'],
            },
          ],
        },
        {
          id: 't36-p3-g2',
          questionRange: { start: 32, end: 36 },
          type: 'summary_completion',
          title: 'Questions 32–36: Complete the Summary',
          instructions:
            'Complete the following summary.\nChoose NO MORE THAN TWO WORDS from the Reading Passage for each answer.',
          wordLimit: {
            maxWords: 2,
            allowNumbers: false,
            instructionText: 'NO MORE THAN TWO WORDS',
          },
          structuredTemplate: {
            heading: 'The History of Farmers',
            layout: 'prose',
            blocks: [
              {
                lines: [
                  'Farmers was first founded as a {{q:32}} in Auckland by Mr Laidlaw. Farmers expanded rapidly and bought one {{q:33}}. During its overseas expansion, Farmers established {{q:34}} in cities such as London. Farmers held an {{q:35}} once a year to celebrate the birthday of the well-known parrot. In the opinion of Lincoln Laidlaw, Farmers was like a {{q:36}} for its employees, benefiting not only them but also the whole country.',
                ],
              },
            ],
          },
          questions: [
            {
              number: 32,
              prompt: 'Farmers was first founded as a ___ in Auckland by Mr Laidlaw.',
              acceptedAnswers: ['mail-order company'],
            },
            {
              number: 33,
              prompt: 'Farmers expanded rapidly and bought one ___.',
              acceptedAnswers: ['chain store'],
            },
            {
              number: 34,
              prompt: 'During its overseas expansion, Farmers established ___ in cities such as London.',
              acceptedAnswers: ['buying offices'],
            },
            {
              number: 35,
              prompt: 'Farmers held an ___ once a year to celebrate the birthday of the well-known parrot.',
              acceptedAnswers: ['celebration'],
            },
            {
              number: 36,
              prompt:
                'In the opinion of Lincoln Laidlaw, Farmers was like a ___ for its employees, benefiting not only them but also the whole country.',
              acceptedAnswers: ['big family'],
            },
          ],
        },
        {
          id: 't36-p3-g3',
          questionRange: { start: 37, end: 39 },
          type: 'matching_features',
          title: 'Questions 37–39: Matching People with Opinions or Deeds',
          instructions:
            'Use the information in the passage to match the people (A–C) with the opinions or deeds below.\nChoose the appropriate letter, A–C.\nYou may use any letter more than once.',
          allowReuseOptions: true,
          sharedOptions: [
            { key: 'A', text: 'Lincoln Laidlaw' },
            { key: 'B', text: 'Rod McDermott' },
            { key: 'C', text: 'Ian Hunter' },
          ],
          questions: [
            {
              number: 37,
              prompt: 'The company was not sufficiently focused on fashion in the past.',
              acceptedAnswers: ['B'],
            },
            {
              number: 38,
              prompt: 'A unique guarantee was introduced by Farmers in New Zealand.',
              acceptedAnswers: ['C'],
            },
            {
              number: 39,
              prompt: 'The character of the company changed over time.',
              acceptedAnswers: ['A'],
            },
          ],
        },
      ],
    },
  ],
  createdAt: '2026-12-24T05:30:00.000Z',
  updatedAt: '2026-12-24T05:30:00.000Z',
};
