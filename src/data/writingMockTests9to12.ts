import type { WritingTest } from '../types/ielts';

const CREATED_AT = '2026-12-25T00:00:00.000Z';

export const WRITING_MOCK_TEST_9: WritingTest = {
  id: 'ielts-writing-mock-test-9',
  module: 'writing',
  variant: 'academic',
  testNumber: 9,
  title: 'Writing Mock Test 9',
  topicLabel: 'Plastic Waste',
  sourceLabel: 'Real Exam Writing Pack — Set 9 (September 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-9-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'process',
      prompt:
        'The diagram below shows how plastic waste is made into clothes.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      imageUrl: '/assets/writing/test9-plastic-waste.png',
      visualStimulusUrl: '/assets/writing/test9-plastic-waste.png',
      visualData: {
        kind: 'process',
        title: 'PLASTIC WASTE TO CLOTHING',
        layout: 'cycle',
        steps: [
          { stepNumber: 1, label: 'Plastic bottles' },
          { stepNumber: 2, label: 'Rinsing / Washing' },
          { stepNumber: 3, label: 'Shredding' },
          { stepNumber: 4, label: 'Melting oven', detail: 'Emerges as a solid bar' },
          { stepNumber: 5, label: 'Melting oven' },
          { stepNumber: 6, label: 'Pellets' },
          { stepNumber: 7, label: 'Clothing yarn' },
          { stepNumber: 8, label: 'Finished clothing' },
        ],
      },
      visualStimulusCaption:
        'Figure: PLASTIC WASTE TO CLOTHING — cyclical process diagram: Plastic bottles → Rinsing / Washing → Shredding → Melting oven (solid bar) → Melting oven (furnace) → Pellets → Clothing yarn → Finished clothing → Plastic bottles.',
      modelAnswer:
        'The provided diagram illustrates information regarding the process by which discarded plastic bottles are turned into clothing.\n\nOverall, it is evident that the process is cyclical and involves several stages, beginning with the collection of plastic bottles and ending with finished garments. The material is first cleaned and broken down before being reshaped into yarn.\n\nLooking at the details, it can be observed that the process starts with used plastic bottles, which are rinsed and washed to remove any dirt. After this, they are fed into a shredding machine, where they are cut into small pieces. These fragments are then heated in a melting oven, and the diagram shows the material emerging as a solid bar.\n\nUpon closer inspection, it is apparent that the material subsequently passes through a second melting oven. Following this, it is formed into small pellets. Furthermore, these pellets are converted into clothing yarn, which is wound onto a spool. Lastly, the yarn is used to manufacture items such as T-shirts and trousers. The arrow leading from the finished clothing back to the bottles indicates that the cycle then continues.',
      sampleResponse:
        'The provided diagram illustrates information regarding the process by which discarded plastic bottles are turned into clothing.\n\nOverall, it is evident that the process is cyclical and involves several stages, beginning with the collection of plastic bottles and ending with finished garments. The material is first cleaned and broken down before being reshaped into yarn.\n\nLooking at the details, it can be observed that the process starts with used plastic bottles, which are rinsed and washed to remove any dirt. After this, they are fed into a shredding machine, where they are cut into small pieces. These fragments are then heated in a melting oven, and the diagram shows the material emerging as a solid bar.\n\nUpon closer inspection, it is apparent that the material subsequently passes through a second melting oven. Following this, it is formed into small pellets. Furthermore, these pellets are converted into clothing yarn, which is wound onto a spool. Lastly, the yarn is used to manufacture items such as T-shirts and trousers. The arrow leading from the finished clothing back to the bottles indicates that the cycle then continues.',
    },
    {
      id: 'writing-mock-test-9-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Although recycling is widely encouraged, the amount of plastic waste produced globally continues to rise. Why is recycling alone not enough to solve the plastic pollution problem, and what else should be done?\n\nWrite at least 250 words.',
      modelAnswer:
        'Plastic pollution has become an increasingly serious problem across the world, even though recycling is widely encouraged. This essay will discuss why recycling alone cannot solve this issue and examine what else should be done.\n\nOn the one hand, there are several reasons why recycling is not enough. Firstly, one major reason is that many plastics are difficult or costly to process. Items made from mixed materials, such as food pouches, are often burned or buried. Consequently, only part of what people carefully separate is actually reused. Furthermore, plastic usually loses quality each time it is recycled, so new material is still required. Meanwhile, companies continue to produce vast quantities of single-use packaging because it is cheap. As a result, waste is created faster than it can be handled.\n\nOn the other hand, stronger action can be taken. First and foremost, the most important step is to reduce the amount of plastic produced in the first place. Governments could ban unnecessary items, such as disposable bags and straws, and require manufacturers to pay for collecting their packaging. Additionally, businesses should be encouraged to offer refillable containers. For instance, supermarkets could let customers fill their own bottles with shampoo or cooking oil. Individuals can also help by carrying reusable bags and cups. Thus, the problem would be tackled at its source rather than after the damage is done.\n\nIn conclusion, not only technical limits but also excessive production prevent recycling from ending plastic pollution. Hence, I firmly believe that reducing and reusing must come first, with recycling as a final step. Ultimately, progress requires governments, companies and consumers to embrace their share of responsibility.',
      sampleResponse:
        'Plastic pollution has become an increasingly serious problem across the world, even though recycling is widely encouraged. This essay will discuss why recycling alone cannot solve this issue and examine what else should be done.\n\nOn the one hand, there are several reasons why recycling is not enough. Firstly, one major reason is that many plastics are difficult or costly to process. Items made from mixed materials, such as food pouches, are often burned or buried. Consequently, only part of what people carefully separate is actually reused. Furthermore, plastic usually loses quality each time it is recycled, so new material is still required. Meanwhile, companies continue to produce vast quantities of single-use packaging because it is cheap. As a result, waste is created faster than it can be handled.\n\nOn the other hand, stronger action can be taken. First and foremost, the most important step is to reduce the amount of plastic produced in the first place. Governments could ban unnecessary items, such as disposable bags and straws, and require manufacturers to pay for collecting their packaging. Additionally, businesses should be encouraged to offer refillable containers. For instance, supermarkets could let customers fill their own bottles with shampoo or cooking oil. Individuals can also help by carrying reusable bags and cups. Thus, the problem would be tackled at its source rather than after the damage is done.\n\nIn conclusion, not only technical limits but also excessive production prevent recycling from ending plastic pollution. Hence, I firmly believe that reducing and reusing must come first, with recycling as a final step. Ultimately, progress requires governments, companies and consumers to embrace their share of responsibility.',
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_10: WritingTest = {
  id: 'ielts-writing-mock-test-10',
  module: 'writing',
  variant: 'academic',
  testNumber: 10,
  title: 'Writing Mock Test 10',
  topicLabel: 'Commonwealth Games',
  sourceLabel: 'Real Exam Writing Pack — Set 10 (September 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-10-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'table',
      prompt:
        'The two tables compare the number of medals obtained by Australia and Canada in the Commonwealth Games held in 1930, 1970 and 2010.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'table',
        title: 'Medals Won at the Commonwealth Games (1930, 1970 and 2010)',
        tables: [
          {
            title: 'Table 1: Medals won by Australia',
            headers: ['Year', 'Gold', 'Silver', 'Bronze', 'Total'],
            rows: [
              ['1930', '8', '5', '4', '17'],
              ['1970', '36', '24', '16', '76'],
              ['2010', '74', '55', '48', '177'],
            ],
          },
          {
            title: 'Table 2: Medals won by Canada',
            headers: ['Year', 'Gold', 'Silver', 'Bronze', 'Total'],
            rows: [
              ['1930', '18', '20', '15', '53'],
              ['1970', '18', '24', '19', '61'],
              ['2010', '26', '17', '32', '75'],
            ],
          },
        ],
      },
      visualStimulusCaption:
        'Tables: Table 1 (Medals won by Australia): 1930 (8 Gold, 5 Silver, 4 Bronze, 17 Total), 1970 (36, 24, 16, 76), 2010 (74, 55, 48, 177). Table 2 (Medals won by Canada): 1930 (18 Gold, 20 Silver, 15 Bronze, 53 Total), 1970 (18, 24, 19, 61), 2010 (26, 17, 32, 75).',
      modelAnswer:
        "The provided tables illustrate information regarding the number of gold, silver and bronze medals won by Australia and Canada at the Commonwealth Games in 1930, 1970 and 2010.\n\nOverall, it is evident that both countries increased their total medals over the years, but Australia's growth was far more dramatic. Canada led in 1930, whereas Australia was ahead in the other two years.\n\nLooking at the details, it can be observed that Australia won only 17 medals in 1930, less than a third of Canada's total of 53. However, its figure climbed sharply to 76 in 1970 and then to 177 in 2010. In comparison, Canada's total rose more modestly to 61 and 75 respectively.\n\nUpon closer inspection, it is apparent that Australia's gold medals jumped from 8 to 36 and then to 74. Likewise, its silver and bronze figures reached 55 and 48 in the final year. On the other hand, Canada won 18 golds in both 1930 and 1970, before the number increased to 26. Lastly, its silver medals fell from 24 to 17 between 1970 and 2010, while bronze rose from 19 to 32.",
      sampleResponse:
        "The provided tables illustrate information regarding the number of gold, silver and bronze medals won by Australia and Canada at the Commonwealth Games in 1930, 1970 and 2010.\n\nOverall, it is evident that both countries increased their total medals over the years, but Australia's growth was far more dramatic. Canada led in 1930, whereas Australia was ahead in the other two years.\n\nLooking at the details, it can be observed that Australia won only 17 medals in 1930, less than a third of Canada's total of 53. However, its figure climbed sharply to 76 in 1970 and then to 177 in 2010. In comparison, Canada's total rose more modestly to 61 and 75 respectively.\n\nUpon closer inspection, it is apparent that Australia's gold medals jumped from 8 to 36 and then to 74. Likewise, its silver and bronze figures reached 55 and 48 in the final year. On the other hand, Canada won 18 golds in both 1930 and 1970, before the number increased to 26. Lastly, its silver medals fell from 24 to 17 between 1970 and 2010, while bronze rose from 19 to 32.",
    },
    {
      id: 'writing-mock-test-10-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Hosting major international sporting events such as the Olympics or Commonwealth Games requires huge financial investment. Some people believe this money is well spent, while others argue it should be used for public services instead.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, hosting events such as the Olympics or the Commonwealth Games costs enormous sums of money. While some people consider this worthwhile, others argue that the funds should be spent on public services. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of hosting such events. Firstly, one of the main reasons is the economic boost. Thousands of visitors spend money on hotels, food and transport. Consequently, local businesses earn more and temporary jobs are created. Moreover, cities often build new railways, roads and sports facilities for the occasion. As a result, residents can benefit from them for many years. Such events also strengthen national pride and inspire young people to take up sport.\n\nOn the other hand, some believe that this money would be better used elsewhere. First and foremost, hospitals and schools affect people's lives every day, whereas a sporting event lasts only a few weeks. Additionally, costs frequently exceed the original budget, leaving taxpayers with heavy debts. For instance, Montreal took roughly three decades to pay off the debt linked to its 1976 Olympics. Furthermore, some expensive stadiums are rarely used afterwards. Thus, the promised long-term rewards may never appear.\n\nIn my view, public services should take priority, and a country ought to bid only if it already has much of the necessary infrastructure and a realistic budget.\n\nIn conclusion, although major events can bring not only income but also national pride, the financial risks are considerable. Hence, I firmly believe that the money is usually better invested in essential services. Ultimately, each government must judge carefully before choosing to embrace such a commitment.",
      sampleResponse:
        "In today's world, hosting events such as the Olympics or the Commonwealth Games costs enormous sums of money. While some people consider this worthwhile, others argue that the funds should be spent on public services. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of hosting such events. Firstly, one of the main reasons is the economic boost. Thousands of visitors spend money on hotels, food and transport. Consequently, local businesses earn more and temporary jobs are created. Moreover, cities often build new railways, roads and sports facilities for the occasion. As a result, residents can benefit from them for many years. Such events also strengthen national pride and inspire young people to take up sport.\n\nOn the other hand, some believe that this money would be better used elsewhere. First and foremost, hospitals and schools affect people's lives every day, whereas a sporting event lasts only a few weeks. Additionally, costs frequently exceed the original budget, leaving taxpayers with heavy debts. For instance, Montreal took roughly three decades to pay off the debt linked to its 1976 Olympics. Furthermore, some expensive stadiums are rarely used afterwards. Thus, the promised long-term rewards may never appear.\n\nIn my view, public services should take priority, and a country ought to bid only if it already has much of the necessary infrastructure and a realistic budget.\n\nIn conclusion, although major events can bring not only income but also national pride, the financial risks are considerable. Hence, I firmly believe that the money is usually better invested in essential services. Ultimately, each government must judge carefully before choosing to embrace such a commitment.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_11: WritingTest = {
  id: 'ielts-writing-mock-test-11',
  module: 'writing',
  variant: 'academic',
  testNumber: 11,
  title: 'Writing Mock Test 11',
  topicLabel: 'Recycling Aluminium Cans',
  sourceLabel: 'Real Exam Writing Pack — Set 11 (September 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-11-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'process',
      prompt:
        'The diagram below shows the recycling process of aluminium cans.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      imageUrl: '/assets/writing/test11-aluminium-cans.png',
      visualStimulusUrl: '/assets/writing/test11-aluminium-cans.png',
      visualData: {
        kind: 'process',
        title: 'The diagram below shows the recycling process of aluminium cans.',
        layout: 'linear',
        durationNote: 'Six weeks',
        steps: [
          { stepNumber: 1, label: 'Waste' },
          { stepNumber: 2, label: 'Deposit' },
          { stepNumber: 3, label: 'Water' },
          { stepNumber: 4, label: 'Crush' },
          { stepNumber: 5, label: 'Process' },
          { stepNumber: 6, label: 'Erase with chemicals' },
          { stepNumber: 7, label: 'Heat' },
          { stepNumber: 8, label: 'Mould' },
          { stepNumber: 9, label: 'Weighting' },
          { stepNumber: 10, label: 'Rolling' },
          { stepNumber: 11, label: 'New cans' },
        ],
      },
      visualStimulusCaption:
        'Figure: The recycling process of aluminium cans (Six weeks total) — 1 Waste, 2 Deposit, 3 Water, 4 Crush, 5 Process, 6 Erase with chemicals, 7 Heat, 8 Mould, 9 Weighting, 10 Rolling, 11 New cans.',
      modelAnswer:
        'The provided diagram illustrates information regarding the process by which used aluminium cans are recycled into new ones.\n\nOverall, it is evident that the process consists of eleven stages, starting with the collection of waste and ending with the production of new cans. The whole cycle takes six weeks to complete.\n\nLooking at the details, it can be observed that waste cans are first collected by a truck and deposited at a plant. After this, they are cleaned with water and then crushed into compact blocks. These blocks are subsequently processed at a factory, where chemicals are used to erase the existing coating from the metal.\n\nUpon closer inspection, it is apparent that the next phase involves heating the aluminium in a furnace. Following this, the melted metal is poured into a mould to form solid blocks, which are then weighed. Furthermore, the aluminium is rolled into thin sheets, which can be seen wound into coils. Lastly, these sheets are used to manufacture new cans, which are ready to be used again.',
      sampleResponse:
        'The provided diagram illustrates information regarding the process by which used aluminium cans are recycled into new ones.\n\nOverall, it is evident that the process consists of eleven stages, starting with the collection of waste and ending with the production of new cans. The whole cycle takes six weeks to complete.\n\nLooking at the details, it can be observed that waste cans are first collected by a truck and deposited at a plant. After this, they are cleaned with water and then crushed into compact blocks. These blocks are subsequently processed at a factory, where chemicals are used to erase the existing coating from the metal.\n\nUpon closer inspection, it is apparent that the next phase involves heating the aluminium in a furnace. Following this, the melted metal is poured into a mould to form solid blocks, which are then weighed. Furthermore, the aluminium is rolled into thin sheets, which can be seen wound into coils. Lastly, these sheets are used to manufacture new cans, which are ready to be used again.',
    },
    {
      id: 'writing-mock-test-11-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Some people believe that individuals have the primary responsibility to protect the environment through habits like recycling, while others think governments and large corporations should bear the main responsibility.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, protecting the environment has become an urgent priority. While some people believe that individuals carry the main responsibility, others argue that governments and large companies should lead. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of placing the duty on individuals. Firstly, one of the main reasons is that everyday choices add up. Recycling, saving electricity and using public transport may seem minor, but millions of such actions can make a real difference. Furthermore, consumers influence businesses through what they buy. As a result, firms are more likely to offer greener products when customers demand them.\n\nOn the other hand, some believe that governments and corporations have far greater power. First and foremost, industries produce vast amounts of pollution and decide how goods are made and packaged. Consequently, a single change in their methods can achieve more than the efforts of thousands of households. Additionally, only governments can pass laws and fund large projects. For instance, people cannot easily travel by train or use clean energy if these services are not available or affordable. Thus, personal effort has clear limits without support from above.\n\nIn my opinion, the main responsibility lies with authorities and companies, although citizens should still play their part.\n\nIn conclusion, while individual habits are not only helpful but also necessary, large-scale change depends on policy and industry. Hence, I firmly believe that governments and corporations should bear the greater burden. Ultimately, the best results will come when every group chooses to embrace its role.",
      sampleResponse:
        "In today's world, protecting the environment has become an urgent priority. While some people believe that individuals carry the main responsibility, others argue that governments and large companies should lead. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of placing the duty on individuals. Firstly, one of the main reasons is that everyday choices add up. Recycling, saving electricity and using public transport may seem minor, but millions of such actions can make a real difference. Furthermore, consumers influence businesses through what they buy. As a result, firms are more likely to offer greener products when customers demand them.\n\nOn the other hand, some believe that governments and corporations have far greater power. First and foremost, industries produce vast amounts of pollution and decide how goods are made and packaged. Consequently, a single change in their methods can achieve more than the efforts of thousands of households. Additionally, only governments can pass laws and fund large projects. For instance, people cannot easily travel by train or use clean energy if these services are not available or affordable. Thus, personal effort has clear limits without support from above.\n\nIn my opinion, the main responsibility lies with authorities and companies, although citizens should still play their part.\n\nIn conclusion, while individual habits are not only helpful but also necessary, large-scale change depends on policy and industry. Hence, I firmly believe that governments and corporations should bear the greater burden. Ultimately, the best results will come when every group chooses to embrace its role.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_12: WritingTest = {
  id: 'ielts-writing-mock-test-12',
  module: 'writing',
  variant: 'academic',
  testNumber: 12,
  title: 'Writing Mock Test 12',
  topicLabel: 'Landfill and Household Waste',
  sourceLabel: 'Real Exam Writing Pack — Set 12 (September 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-12-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'process',
      prompt:
        'The diagram below shows the design of a modern landfill for household waste.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      imageUrl: '/assets/writing/test12-modern-landfill.png',
      visualStimulusUrl: '/assets/writing/test12-modern-landfill.png',
      visualData: {
        kind: 'process',
        title: 'Design of a modern landfill for household waste',
        layout: 'linear',
        steps: [
          { stepNumber: 1, label: 'CONSTRUCTION', detail: 'Man-made hole' },
          { stepNumber: 2, label: 'Clay', detail: 'Clay lining and drainage pipe' },
          { stepNumber: 3, label: 'Household waste', detail: 'Waste • Liquid' },
          { stepNumber: 4, label: 'CLOSURE', detail: 'Gases escape pipe' },
        ],
      },
      visualStimulusCaption:
        'Figure: Design of a modern landfill for household waste — 1 CONSTRUCTION (Man-made hole), 2 Clay (lined base with drainage pipe), 3 Household waste (Waste • Liquid), 4 CLOSURE (sealed with grass cover and Gases pipe).',
      modelAnswer:
        'The provided diagram illustrates information regarding how a modern landfill for household waste is designed, filled and finally closed.\n\nOverall, it is evident that there are four main stages, beginning with the construction of a large hole and ending with its closure. The design includes protective layers and pipes to control liquid and gases.\n\nLooking at the details, it can be observed that the first step involves digging a man-made hole in the ground. After this, the bottom and sides are lined with clay and further layers. A drainage system is also installed at the base, with a pipe leading away from the site.\n\nUpon closer inspection, it is apparent that the third stage is when household waste is deposited into the lined pit until it rises slightly above ground level. The liquid produced by the rubbish is collected at the bottom. Lastly, once the landfill is full, it is sealed with covering layers and topped with grass. Furthermore, a pipe is inserted through the cover so that gases can escape from the buried waste.',
      sampleResponse:
        'The provided diagram illustrates information regarding how a modern landfill for household waste is designed, filled and finally closed.\n\nOverall, it is evident that there are four main stages, beginning with the construction of a large hole and ending with its closure. The design includes protective layers and pipes to control liquid and gases.\n\nLooking at the details, it can be observed that the first step involves digging a man-made hole in the ground. After this, the bottom and sides are lined with clay and further layers. A drainage system is also installed at the base, with a pipe leading away from the site.\n\nUpon closer inspection, it is apparent that the third stage is when household waste is deposited into the lined pit until it rises slightly above ground level. The liquid produced by the rubbish is collected at the bottom. Lastly, once the landfill is full, it is sealed with covering layers and topped with grass. Furthermore, a pipe is inserted through the cover so that gases can escape from the buried waste.',
    },
    {
      id: 'writing-mock-test-12-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Modern consumer societies generate enormous amounts of household waste every day. What are the main causes of this increase, and what solutions can reduce the amount of waste sent to landfills?\n\nWrite at least 250 words.',
      modelAnswer:
        'Household waste has become an increasingly serious problem in modern consumer societies, placing great pressure on landfills. This essay will discuss the main causes of this increase and examine the possible solutions.\n\nOn the one hand, there are several reasons why households produce so much rubbish. Firstly, one major cause is excessive packaging. Many products, especially food and online orders, are wrapped in several layers of plastic and cardboard. Consequently, bins fill up very quickly. Furthermore, goods have become cheaper and fashions change rapidly. People often replace clothes, phones and furniture that are still usable. In addition, repairing an item can cost almost as much as buying a new one. As a result, throwing things away seems the easiest choice.\n\nOn the other hand, a number of effective measures can be adopted. First and foremost, the most important solution is to prevent waste from being created. Governments could tax unnecessary packaging and require manufacturers to make products that last longer and are easy to repair. Additionally, councils should provide separate bins for paper, glass, metal and food. For instance, food scraps can be turned into compost instead of being buried. Individuals can also contribute by donating unwanted items and buying second-hand goods. Thus, far less material would end up in landfills.\n\nIn conclusion, not only wasteful packaging but also a throwaway culture is responsible for this growing problem. Hence, I firmly believe that a combination of regulation, better recycling facilities and careful shopping is required. Ultimately, lasting change will depend on the habits that people choose to embrace.',
      sampleResponse:
        'Household waste has become an increasingly serious problem in modern consumer societies, placing great pressure on landfills. This essay will discuss the main causes of this increase and examine the possible solutions.\n\nOn the one hand, there are several reasons why households produce so much rubbish. Firstly, one major cause is excessive packaging. Many products, especially food and online orders, are wrapped in several layers of plastic and cardboard. Consequently, bins fill up very quickly. Furthermore, goods have become cheaper and fashions change rapidly. People often replace clothes, phones and furniture that are still usable. In addition, repairing an item can cost almost as much as buying a new one. As a result, throwing things away seems the easiest choice.\n\nOn the other hand, a number of effective measures can be adopted. First and foremost, the most important solution is to prevent waste from being created. Governments could tax unnecessary packaging and require manufacturers to make products that last longer and are easy to repair. Additionally, councils should provide separate bins for paper, glass, metal and food. For instance, food scraps can be turned into compost instead of being buried. Individuals can also contribute by donating unwanted items and buying second-hand goods. Thus, far less material would end up in landfills.\n\nIn conclusion, not only wasteful packaging but also a throwaway culture is responsible for this growing problem. Hence, I firmly believe that a combination of regulation, better recycling facilities and careful shopping is required. Ultimately, lasting change will depend on the habits that people choose to embrace.',
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TESTS_9_TO_12: WritingTest[] = [
  WRITING_MOCK_TEST_9,
  WRITING_MOCK_TEST_10,
  WRITING_MOCK_TEST_11,
  WRITING_MOCK_TEST_12,
];
