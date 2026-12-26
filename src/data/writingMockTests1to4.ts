import type { WritingTest } from '../types/ielts';

const CREATED_AT = '2026-12-25T00:00:00.000Z';

export const WRITING_MOCK_TEST_1: WritingTest = {
  id: 'ielts-writing-mock-test-1',
  module: 'writing',
  variant: 'academic',
  testNumber: 1,
  title: 'Writing Mock Test 1',
  topicLabel: 'Air Pollution and Private Cars',
  sourceLabel: 'Real Exam Writing Pack — Set 1 (July 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-1-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'bar_chart',
      prompt:
        'The bar chart illustrates the daily minimum and maximum concentrations of two major air pollutants, Sulphur Dioxide (SO₂) and Dinitrous Oxide (N₂O), measured across four metropolitan cities—Los Angeles, Calcutta, Beijing and Mexico City—in the year 2000.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'bar_chart',
        title: 'Air Pollution in Four Big Cities, 2000',
        yMax: 250,
        yStep: 50,
        showValues: false,
        categories: ['Los Angeles', 'Calcutta', 'Beijing', 'Mexico'],
        series: [
          {
            name: 'Min Sulphur dioxide (SO₂)',
            color: '#60a5fa',
            values: [59, 71, 52, 114],
          },
          {
            name: 'Max Sulphur Dioxide (SO₂)',
            color: '#ef4444',
            values: [null, 81, 128, 228],
          },
          {
            name: 'Min Dinitrous Oxide (N₂O)',
            color: '#eab308',
            values: [70, null, 50, null],
          },
          {
            name: 'Max Dinitrous Oxide (N₂O)',
            color: '#9333ea',
            values: [128, 62, 85, 162],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Air Pollution in Four Big Cities, 2000 — bar chart. Note: In the source figure, "Mexico" denotes Mexico City; Los Angeles omits Max SO₂ and Calcutta/Mexico City omit Min N₂O. The source legend prints "Max Sulptrous Oxide (N₂O)" in red, which represents Max Sulphur Dioxide (SO₂). Values are plotted directly from the 0–250 gridline scale.',
      modelAnswer:
        'The provided bar chart illustrates information regarding the minimum and maximum daily levels of two air pollutants, sulphur dioxide and dinitrous oxide, in four major cities, namely Los Angeles, Calcutta, Beijing and Mexico City, in 2000.\n\nOverall, it is evident that Mexico City recorded by far the highest pollution levels, whereas Calcutta displayed the smallest variation between its figures. It should also be noted that the chart does not provide every measurement for each city.\n\nLooking at the details, it can be observed that the maximum sulphur dioxide level in Mexico City reached approximately 230 units, while its peak for dinitrous oxide stood at just over 160. Likewise, its minimum sulphur dioxide figure, at around 115, was the highest among the four cities. Beijing came second in terms of maximum sulphur dioxide, at nearly 130, although its minimum figures for both gases remained close to 50.\n\nUpon closer inspection, it is apparent that Los Angeles witnessed a considerable gap in dinitrous oxide, which ranged from 70 to almost 130, while its minimum sulphur dioxide level was about 60. On the other hand, the figures for Calcutta remained moderate, with sulphur dioxide varying only slightly from around 70 to 80. Lastly, its maximum dinitrous oxide level, at roughly 60, was the lowest peak for this gas.',
      sampleResponse:
        'The provided bar chart illustrates information regarding the minimum and maximum daily levels of two air pollutants, sulphur dioxide and dinitrous oxide, in four major cities, namely Los Angeles, Calcutta, Beijing and Mexico City, in 2000.\n\nOverall, it is evident that Mexico City recorded by far the highest pollution levels, whereas Calcutta displayed the smallest variation between its figures. It should also be noted that the chart does not provide every measurement for each city.\n\nLooking at the details, it can be observed that the maximum sulphur dioxide level in Mexico City reached approximately 230 units, while its peak for dinitrous oxide stood at just over 160. Likewise, its minimum sulphur dioxide figure, at around 115, was the highest among the four cities. Beijing came second in terms of maximum sulphur dioxide, at nearly 130, although its minimum figures for both gases remained close to 50.\n\nUpon closer inspection, it is apparent that Los Angeles witnessed a considerable gap in dinitrous oxide, which ranged from 70 to almost 130, while its minimum sulphur dioxide level was about 60. On the other hand, the figures for Calcutta remained moderate, with sulphur dioxide varying only slightly from around 70 to 80. Lastly, its maximum dinitrous oxide level, at roughly 60, was the lowest peak for this gas.',
    },
    {
      id: 'writing-mock-test-1-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'In many major cities, air pollution has reached dangerous levels. Some people believe that banning private cars in city centers is the best solution, while others argue that improving public transport and investing in renewable energy are more effective.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, numerous cities are struggling with dangerous levels of air pollution. While some people argue that private cars should be banned from city centres, others believe that better public transport and renewable energy would be more effective. From my perspective, the latter approach is superior, although limited car restrictions can support it. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of banning private vehicles from central areas. Firstly, one of the main reasons is that the results are almost immediate. Fewer cars mean fewer exhaust fumes on the busiest streets, where office workers, shoppers and children are most exposed. Consequently, the air can become noticeably cleaner without waiting years for new infrastructure. Furthermore, quieter roads encourage walking and cycling. As a result, residents can enjoy not only fresher air but also a healthier lifestyle.\n\nOn the other hand, some believe that a ban alone would fail to solve the problem. First and foremost, many commuters have no realistic alternative to driving, so traffic may simply shift to surrounding neighbourhoods. In contrast, frequent and affordable buses and trains give people a genuine reason to leave their cars at home. Additionally, pollution does not come from vehicles alone, since power stations burning coal or gas also contaminate the air. For instance, replacing such plants with solar and wind energy would reduce emissions across an entire region, including the electricity that powers electric trains. Thus, this strategy tackles the root causes rather than a single symptom.\n\nIn conclusion, while banning cars can bring quick relief to city centres, investment in public transport and clean energy offers a broader and more lasting solution. Hence, I firmly believe that governments should prioritise the latter. Ultimately, car restrictions will work best once citizens have a reliable alternative to embrace.",
      sampleResponse:
        "In today's world, numerous cities are struggling with dangerous levels of air pollution. While some people argue that private cars should be banned from city centres, others believe that better public transport and renewable energy would be more effective. From my perspective, the latter approach is superior, although limited car restrictions can support it. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of banning private vehicles from central areas. Firstly, one of the main reasons is that the results are almost immediate. Fewer cars mean fewer exhaust fumes on the busiest streets, where office workers, shoppers and children are most exposed. Consequently, the air can become noticeably cleaner without waiting years for new infrastructure. Furthermore, quieter roads encourage walking and cycling. As a result, residents can enjoy not only fresher air but also a healthier lifestyle.\n\nOn the other hand, some believe that a ban alone would fail to solve the problem. First and foremost, many commuters have no realistic alternative to driving, so traffic may simply shift to surrounding neighbourhoods. In contrast, frequent and affordable buses and trains give people a genuine reason to leave their cars at home. Additionally, pollution does not come from vehicles alone, since power stations burning coal or gas also contaminate the air. For instance, replacing such plants with solar and wind energy would reduce emissions across an entire region, including the electricity that powers electric trains. Thus, this strategy tackles the root causes rather than a single symptom.\n\nIn conclusion, while banning cars can bring quick relief to city centres, investment in public transport and clean energy offers a broader and more lasting solution. Hence, I firmly believe that governments should prioritise the latter. Ultimately, car restrictions will work best once citizens have a reliable alternative to embrace.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_2: WritingTest = {
  id: 'ielts-writing-mock-test-2',
  module: 'writing',
  variant: 'academic',
  testNumber: 2,
  title: 'Writing Mock Test 2',
  topicLabel: 'Social Indicators and Foreign Aid',
  sourceLabel: 'Real Exam Writing Pack — Set 2 (July 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-2-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'table',
      prompt:
        'The table shows social and economic indicators for four countries in 1994, according to United Nations statistics.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'table',
        title: 'Social and Economic Indicators for Four Countries (1994)',
        tables: [
          {
            subtitle: 'Source: United Nations Statistics, 1994',
            headers: ['Indicators', 'Country A', 'Country B', 'Country C', 'Country D'],
            rows: [
              ['Annual income per person (in $US)', '11,100', '15,760', '160', '130'],
              ['Life expectancy at birth (years)', '76', '78', '51', '47'],
              ['Daily calorie supply per person', '3,326', '2,846', '1,927', '1,749'],
              ['Adult literacy rate (%)', '99', '99', '68', '34'],
            ],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Social and Economic Indicators for Four Countries, 1994 — table. Source: United Nations Statistics, 1994.',
      modelAnswer:
        "The provided table illustrates information regarding four social and economic indicators, namely annual income, life expectancy, daily calorie supply and adult literacy, in four countries in 1994.\n\nOverall, it is evident that Countries A and B enjoyed far higher living standards than Countries C and D across all four measures. It is also clear that Country D ranked lowest in every category.\n\nLooking at the details, it can be observed that annual income per person was highest in Country B, at $15,760, followed by Country A with $11,100. By contrast, the figures for Countries C and D stood at only $160 and $130 respectively. Similarly, people in Country B could expect to live for 78 years, which was slightly longer than in Country A (76 years) but considerably longer than in Country C (51) and Country D (47).\n\nUpon closer inspection, it is apparent that Country A had the largest daily calorie supply, at 3,326, despite earning less than Country B, where the figure was 2,846. Countries C and D, however, remained below 2,000 calories. Lastly, both wealthier nations recorded a literacy rate of 99%, whereas Country C reached 68% and Country D only 34%, exactly half of Country C's figure.",
      sampleResponse:
        "The provided table illustrates information regarding four social and economic indicators, namely annual income, life expectancy, daily calorie supply and adult literacy, in four countries in 1994.\n\nOverall, it is evident that Countries A and B enjoyed far higher living standards than Countries C and D across all four measures. It is also clear that Country D ranked lowest in every category.\n\nLooking at the details, it can be observed that annual income per person was highest in Country B, at $15,760, followed by Country A with $11,100. By contrast, the figures for Countries C and D stood at only $160 and $130 respectively. Similarly, people in Country B could expect to live for 78 years, which was slightly longer than in Country A (76 years) but considerably longer than in Country C (51) and Country D (47).\n\nUpon closer inspection, it is apparent that Country A had the largest daily calorie supply, at 3,326, despite earning less than Country B, where the figure was 2,846. Countries C and D, however, remained below 2,000 calories. Lastly, both wealthier nations recorded a literacy rate of 99%, whereas Country C reached 68% and Country D only 34%, exactly half of Country C's figure.",
    },
    {
      id: 'writing-mock-test-2-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Wealthy nations have a moral obligation to provide financial aid to developing countries in order to reduce global poverty and improve healthcare and education.\n\nTo what extent do you agree or disagree? Write at least 250 words.',
      modelAnswer:
        "In today's world, the gap between rich and poor nations remains remarkably wide. Some people argue that wealthy countries are morally bound to assist developing ones financially. I strongly agree with this view, provided that the money is managed transparently. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are compelling reasons for offering such support. Firstly, it saves lives. Many low-income countries cannot afford vaccines, clean water or properly equipped hospitals. Consequently, people die from illnesses that are easily preventable elsewhere, and those with the means to help can hardly justify ignoring this. Furthermore, funding education enables children to acquire skills and secure better jobs. As a result, communities can gradually escape the cycle of poverty and become less dependent on outside help.\n\nOn the other hand, critics raise some legitimate concerns. First and foremost, the most crucial issue is corruption, as funds may end up in the pockets of officials instead of reaching those in need. Additionally, governments in richer nations have their own citizens to support. However, these problems do not remove the moral duty; they simply show that aid must be carefully delivered. For instance, donors can channel money directly into specific projects, such as vaccination programmes or school construction, and demand independent audits. Thus, waste can be limited while vulnerable people still benefit. It is also worth remembering that poverty often fuels conflict and forced migration, which affect wealthy countries too.\n\nIn conclusion, although corruption and domestic pressures are genuine challenges, helping poorer nations is not only an ethical responsibility but also a sensible investment in global stability. Hence, I firmly believe that affluent countries should provide this assistance. Ultimately, the success of aid will depend on how responsibly both donors and recipients choose to manage it.",
      sampleResponse:
        "In today's world, the gap between rich and poor nations remains remarkably wide. Some people argue that wealthy countries are morally bound to assist developing ones financially. I strongly agree with this view, provided that the money is managed transparently. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are compelling reasons for offering such support. Firstly, it saves lives. Many low-income countries cannot afford vaccines, clean water or properly equipped hospitals. Consequently, people die from illnesses that are easily preventable elsewhere, and those with the means to help can hardly justify ignoring this. Furthermore, funding education enables children to acquire skills and secure better jobs. As a result, communities can gradually escape the cycle of poverty and become less dependent on outside help.\n\nOn the other hand, critics raise some legitimate concerns. First and foremost, the most crucial issue is corruption, as funds may end up in the pockets of officials instead of reaching those in need. Additionally, governments in richer nations have their own citizens to support. However, these problems do not remove the moral duty; they simply show that aid must be carefully delivered. For instance, donors can channel money directly into specific projects, such as vaccination programmes or school construction, and demand independent audits. Thus, waste can be limited while vulnerable people still benefit. It is also worth remembering that poverty often fuels conflict and forced migration, which affect wealthy countries too.\n\nIn conclusion, although corruption and domestic pressures are genuine challenges, helping poorer nations is not only an ethical responsibility but also a sensible investment in global stability. Hence, I firmly believe that affluent countries should provide this assistance. Ultimately, the success of aid will depend on how responsibly both donors and recipients choose to manage it.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_3: WritingTest = {
  id: 'ielts-writing-mock-test-3',
  module: 'writing',
  variant: 'academic',
  testNumber: 3,
  title: 'Writing Mock Test 3',
  topicLabel: 'Humpback Whales and Wildlife Funding',
  sourceLabel: 'Real Exam Writing Pack — Set 3 (July 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-3-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'bar_chart',
      prompt:
        'The bar chart illustrates the number of male and female humpback whale calves recorded between 2009 and 2016.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'bar_chart',
        title: 'Number of Male and Female Humpback Whale Calves (2009–2016)',
        unit: 'Calves',
        yMax: 25,
        yStep: 5,
        showValues: false,
        categories: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'],
        series: [
          {
            name: 'Male',
            color: '#86efac',
            values: [17, 6, 15, 20, 8, 9, 3, 11.5],
          },
          {
            name: 'Female',
            color: '#5b21b6',
            values: [7, 4, 8, 10, 8, 18, 6, 23],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Number of Male and Female Humpback Whale Calves, 2009–2016 — bar chart. Readings from the source axis: 2009 (M: 17, F: 7), 2010 (M: 6, F: 4), 2011 (M: 15, F: 8), 2012 (M: 20, F: 10), 2013 (M: 8, F: 8), 2014 (M: 9, F: 18), 2015 (M: 3, F: 6), 2016 (M: ~11.5, F: 23).',
      modelAnswer:
        'The provided bar chart illustrates information regarding the number of male and female humpback whale calves recorded over an eight-year period, from 2009 to 2016.\n\nOverall, it is evident that both figures fluctuated considerably. Male calves were more numerous in the first four years, whereas females outnumbered them in the last three.\n\nLooking at the details, it can be observed that 17 male calves were recorded in 2009, compared with only 7 females. Both figures then dropped in 2010, to 6 and 4 respectively. After this, the number of males climbed markedly, reaching a peak of 20 in 2012, which was exactly double the figure for females. Likewise, female calves rose steadily to 10 in the same year.\n\nUpon closer inspection, it is apparent that 2013 was the only year in which the two genders were equal, at 8 each. In 2014, the number of females surged to 18, while males increased only slightly to 9. Both figures then plunged in 2015, with males hitting their lowest point of just 3. Lastly, 2016 witnessed a sharp recovery, as female calves reached a high of 23, roughly twice the number of males (about 12).',
      sampleResponse:
        'The provided bar chart illustrates information regarding the number of male and female humpback whale calves recorded over an eight-year period, from 2009 to 2016.\n\nOverall, it is evident that both figures fluctuated considerably. Male calves were more numerous in the first four years, whereas females outnumbered them in the last three.\n\nLooking at the details, it can be observed that 17 male calves were recorded in 2009, compared with only 7 females. Both figures then dropped in 2010, to 6 and 4 respectively. After this, the number of males climbed markedly, reaching a peak of 20 in 2012, which was exactly double the figure for females. Likewise, female calves rose steadily to 10 in the same year.\n\nUpon closer inspection, it is apparent that 2013 was the only year in which the two genders were equal, at 8 each. In 2014, the number of females surged to 18, while males increased only slightly to 9. Both figures then plunged in 2015, with males hitting their lowest point of just 3. Lastly, 2016 witnessed a sharp recovery, as female calves reached a high of 23, roughly twice the number of males (about 12).',
    },
    {
      id: 'writing-mock-test-3-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Many marine and land species are currently facing extinction due to human activity. Some argue that governments should spend more money protecting endangered wildlife, while others believe funds should be directed toward human needs such as healthcare and housing.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, numerous species are on the brink of extinction because of human activity. While some people argue that governments should devote more money to protecting them, others believe that human needs must come first. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of prioritising human welfare. Firstly, one of the main reasons is that shortages of healthcare and housing cause immediate suffering. A family without shelter or a patient without treatment cannot wait for help. Consequently, many taxpayers expect public money to address these urgent problems before anything else. Furthermore, budgets are limited, particularly in developing countries. As a result, spending heavily on wildlife may seem a luxury that such nations cannot afford.\n\nOn the other hand, some believe that protecting animals deserves considerably more funding. First and foremost, humans are largely responsible for the damage, through pollution, hunting and the clearing of forests, so they have a duty to repair it. Additionally, our own survival is closely linked to healthy ecosystems. For instance, the decline of bees and other pollinators can reduce crop production, which raises food prices and harms the poorest families. Thus, conservation is not separate from human welfare but part of it. Moreover, once a species disappears, no amount of money can bring it back.\n\nIn my view, governments should continue to treat healthcare and housing as their primary expense while reserving a larger and dependable share for conservation than they currently might.\n\nIn conclusion, although meeting basic human needs is undeniably urgent, protecting endangered species not only preserves nature but also safeguards our future. Hence, I firmly believe that both must be funded together. Ultimately, a balanced budget is the wisest path for societies to embrace.",
      sampleResponse:
        "In today's world, numerous species are on the brink of extinction because of human activity. While some people argue that governments should devote more money to protecting them, others believe that human needs must come first. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of prioritising human welfare. Firstly, one of the main reasons is that shortages of healthcare and housing cause immediate suffering. A family without shelter or a patient without treatment cannot wait for help. Consequently, many taxpayers expect public money to address these urgent problems before anything else. Furthermore, budgets are limited, particularly in developing countries. As a result, spending heavily on wildlife may seem a luxury that such nations cannot afford.\n\nOn the other hand, some believe that protecting animals deserves considerably more funding. First and foremost, humans are largely responsible for the damage, through pollution, hunting and the clearing of forests, so they have a duty to repair it. Additionally, our own survival is closely linked to healthy ecosystems. For instance, the decline of bees and other pollinators can reduce crop production, which raises food prices and harms the poorest families. Thus, conservation is not separate from human welfare but part of it. Moreover, once a species disappears, no amount of money can bring it back.\n\nIn my view, governments should continue to treat healthcare and housing as their primary expense while reserving a larger and dependable share for conservation than they currently might.\n\nIn conclusion, although meeting basic human needs is undeniably urgent, protecting endangered species not only preserves nature but also safeguards our future. Hence, I firmly believe that both must be funded together. Ultimately, a balanced budget is the wisest path for societies to embrace.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_4: WritingTest = {
  id: 'ielts-writing-mock-test-4',
  module: 'writing',
  variant: 'academic',
  testNumber: 4,
  title: 'Writing Mock Test 4',
  topicLabel: 'Household Expenditure and Cost of Living',
  sourceLabel: 'Real Exam Writing Pack — Set 4 (July 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-4-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'pie_chart',
      prompt:
        'The pie chart illustrates the proportion of household spending allocated to five essential categories: housing, food, transport, education, and healthcare.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'pie_chart',
        charts: [
          {
            title: 'Distribution of Household Expenditure',
            slices: [
              { label: 'Housing', value: 30, color: '#e69f00' },
              { label: 'Food', value: 25, color: '#56b4e9' },
              { label: 'Transport', value: 20, color: '#009e73' },
              { label: 'Education', value: 15, color: '#f0e442' },
              { label: 'Healthcare', value: 10, color: '#0072b2' },
            ],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Distribution of Household Expenditure — pie chart. Housing: 30.0%, Food: 25.0%, Transport: 20.0%, Education: 15.0%, Healthcare: 10.0%.',
      modelAnswer:
        'The provided pie chart illustrates information regarding how household spending is divided among five essential categories: housing, food, transport, education and healthcare. The figures are expressed as percentages.\n\nOverall, it is evident that housing accounts for the largest share of expenditure, whereas healthcare represents the smallest. It is also clear that housing and food together make up more than half of the total.\n\nLooking at the details, it can be observed that households allocate 30% of their budget to housing, which is three times the proportion spent on healthcare. Food is the second-largest expense, standing at exactly a quarter of all spending. Combined, these two basic necessities absorb 55% of the household budget.\n\nUpon closer inspection, it is apparent that the remaining categories each account for a fifth or less. Transport makes up 20%, followed by education at 15%. Furthermore, the spending on these two areas together amounts to 35%, which is only slightly higher than the figure for housing alone. Lastly, healthcare receives just 10%, meaning that families devote half as much money to medical needs as they do to transport.',
      sampleResponse:
        'The provided pie chart illustrates information regarding how household spending is divided among five essential categories: housing, food, transport, education and healthcare. The figures are expressed as percentages.\n\nOverall, it is evident that housing accounts for the largest share of expenditure, whereas healthcare represents the smallest. It is also clear that housing and food together make up more than half of the total.\n\nLooking at the details, it can be observed that households allocate 30% of their budget to housing, which is three times the proportion spent on healthcare. Food is the second-largest expense, standing at exactly a quarter of all spending. Combined, these two basic necessities absorb 55% of the household budget.\n\nUpon closer inspection, it is apparent that the remaining categories each account for a fifth or less. Transport makes up 20%, followed by education at 15%. Furthermore, the spending on these two areas together amounts to 35%, which is only slightly higher than the figure for housing alone. Lastly, healthcare receives just 10%, meaning that families devote half as much money to medical needs as they do to transport.',
    },
    {
      id: 'writing-mock-test-4-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'In many countries, the cost of housing and basic necessities is rising much faster than average incomes. What are the main causes of this problem, and what measures can governments take to address it?\n\nWrite at least 250 words.',
      modelAnswer:
        'The rising cost of living has become an increasingly common problem in numerous countries, as prices for homes and daily essentials are growing much faster than salaries. This essay will discuss the main causes of this issue and examine the measures that governments can take to address it.\n\nOn the one hand, there are several reasons why this gap is widening. Firstly, one major cause is a shortage of housing, particularly in large cities. As more people move there for work, demand outstrips supply. Consequently, both rents and property prices soar. Furthermore, the cost of energy and transport affects almost every product. When fuel becomes more expensive, farmers and retailers pass the extra cost on to customers. Meanwhile, wages are often reviewed only once a year and may barely increase. As a result, families can afford less with the same income.\n\nOn the other hand, governments can take several practical steps. First and foremost, the most effective measure is to increase the supply of affordable homes. This can be achieved by building public housing and simplifying planning rules for private developers. For instance, unused government land could be allocated to low-cost apartments, which would gradually ease pressure on rents. Additionally, authorities should regularly adjust the minimum wage in line with inflation. They could also reduce taxes on basic food items and offer targeted support to low-income households. Thus, the most vulnerable citizens would be protected while longer-term reforms take effect.\n\nIn conclusion, not only limited housing but also expensive energy and slow wage growth are major causes of this crisis. Hence, I firmly believe that governments must combine immediate financial support with long-term investment in housing. Ultimately, decisive action can make basic necessities affordable once again.',
      sampleResponse:
        'The rising cost of living has become an increasingly common problem in numerous countries, as prices for homes and daily essentials are growing much faster than salaries. This essay will discuss the main causes of this issue and examine the measures that governments can take to address it.\n\nOn the one hand, there are several reasons why this gap is widening. Firstly, one major cause is a shortage of housing, particularly in large cities. As more people move there for work, demand outstrips supply. Consequently, both rents and property prices soar. Furthermore, the cost of energy and transport affects almost every product. When fuel becomes more expensive, farmers and retailers pass the extra cost on to customers. Meanwhile, wages are often reviewed only once a year and may barely increase. As a result, families can afford less with the same income.\n\nOn the other hand, governments can take several practical steps. First and foremost, the most effective measure is to increase the supply of affordable homes. This can be achieved by building public housing and simplifying planning rules for private developers. For instance, unused government land could be allocated to low-cost apartments, which would gradually ease pressure on rents. Additionally, authorities should regularly adjust the minimum wage in line with inflation. They could also reduce taxes on basic food items and offer targeted support to low-income households. Thus, the most vulnerable citizens would be protected while longer-term reforms take effect.\n\nIn conclusion, not only limited housing but also expensive energy and slow wage growth are major causes of this crisis. Hence, I firmly believe that governments must combine immediate financial support with long-term investment in housing. Ultimately, decisive action can make basic necessities affordable once again.',
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TESTS_1_TO_4: WritingTest[] = [
  WRITING_MOCK_TEST_1,
  WRITING_MOCK_TEST_2,
  WRITING_MOCK_TEST_3,
  WRITING_MOCK_TEST_4,
];
