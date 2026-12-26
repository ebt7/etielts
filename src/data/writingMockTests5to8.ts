import type { WritingTest } from '../types/ielts';

const CREATED_AT = '2026-12-25T00:00:00.000Z';

export const WRITING_MOCK_TEST_5: WritingTest = {
  id: 'ielts-writing-mock-test-5',
  module: 'writing',
  variant: 'academic',
  testNumber: 5,
  title: 'Writing Mock Test 5',
  topicLabel: 'Tourism Spending and International Tourism',
  sourceLabel: 'Real Exam Writing Pack — Set 5 (August 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-5-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'bar_chart',
      prompt:
        'The chart below shows the amount of money in billions of dollars spent on international tourism by people from seven different countries in 2011 and 2012.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'bar_chart',
        title: 'Spending in International Tourism ($billion) in 2011 and 2012',
        unit: 'Billions ($)',
        yMax: 120,
        yStep: 20,
        showValues: false,
        categories: [
          'China',
          'Germany',
          'US',
          'UK',
          'Russian Federation',
          'France',
          'Canada',
        ],
        series: [
          {
            name: '2011',
            color: '#3f3f46',
            values: [102, 94, 91, 89, 73, 61, 48],
          },
          {
            name: '2012',
            color: '#bdbdbd',
            values: [80, 90, 90, 84, 65, 51, 37],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Spending in International Tourism ($billion) in 2011 and 2012 — bar chart. Readings from the source 0–120 scale: China (2011: ~102, 2012: 80), Germany (94, 90), US (91, 90), UK (89, 84), Russian Federation (73, 65), France (61, 51), Canada (48, 37).',
      modelAnswer:
        "The provided bar chart illustrates information regarding how much money, in billions of dollars, people from seven different countries spent on international tourism in 2011 and 2012.\n\nOverall, it is evident that expenditure fell in all seven nations over this period, with China experiencing the sharpest drop. It is also clear that Canada spent the least in both years.\n\nLooking at the details, it can be observed that China was the highest spender in 2011, at just over $100 billion, but its figure declined dramatically to $80 billion in 2012. In comparison, Germany and the US recorded only slight decreases, from about $94 billion to $90 billion and from $91 billion to $90 billion respectively, making them the joint leaders in the second year. Likewise, spending by the UK dipped from nearly $90 billion to around $84 billion.\n\nUpon closer inspection, it is apparent that the other three countries remained below $80 billion. The figure for the Russian Federation fell from approximately $73 billion to $65 billion. Furthermore, France saw a reduction from about $61 billion to $51 billion. Lastly, Canada's expenditure slid from roughly $48 billion to $37 billion.",
      sampleResponse:
        "The provided bar chart illustrates information regarding how much money, in billions of dollars, people from seven different countries spent on international tourism in 2011 and 2012.\n\nOverall, it is evident that expenditure fell in all seven nations over this period, with China experiencing the sharpest drop. It is also clear that Canada spent the least in both years.\n\nLooking at the details, it can be observed that China was the highest spender in 2011, at just over $100 billion, but its figure declined dramatically to $80 billion in 2012. In comparison, Germany and the US recorded only slight decreases, from about $94 billion to $90 billion and from $91 billion to $90 billion respectively, making them the joint leaders in the second year. Likewise, spending by the UK dipped from nearly $90 billion to around $84 billion.\n\nUpon closer inspection, it is apparent that the other three countries remained below $80 billion. The figure for the Russian Federation fell from approximately $73 billion to $65 billion. Furthermore, France saw a reduction from about $61 billion to $51 billion. Lastly, Canada's expenditure slid from roughly $48 billion to $37 billion.",
    },
    {
      id: 'writing-mock-test-5-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'International tourism has become one of the fastest-growing industries in the world. While it brings significant economic benefits to host countries, it can also cause environmental and cultural damage.\n\nDo the advantages of international tourism outweigh the disadvantages? Write at least 250 words.',
      modelAnswer:
        "In today's world, international tourism has become one of the fastest-growing industries. Although it can harm the environment and local culture, it brings enormous economic rewards. Therefore, from my perspective, the advantages of this trend do outweigh the disadvantages, provided that it is properly managed. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, vital downsides exist. First and foremost, the most crucial issue is environmental damage. Large numbers of visitors produce waste, consume scarce water and disturb fragile habitats. As a consequence, popular beaches and mountain trails can quickly deteriorate. Additionally, local traditions may be turned into shows for foreigners. For instance, a sacred festival can lose its original meaning when it is shortened and staged simply to sell tickets. Thus, communities risk losing part of their identity.\n\nOn the other hand, there are clear and substantial benefits. Firstly, tourism creates a huge number of jobs, not only in hotels and restaurants but also in transport, farming and handicrafts. Consequently, families in regions with few industries can earn a stable income. Furthermore, governments collect considerable tax revenue, which can be spent on roads, hospitals and schools that serve residents all year round. This income can even protect the very things that tourism threatens, as entrance fees often pay for the upkeep of national parks and historic sites. As a result, the damage can be reduced through visitor limits and sensible rules, while the economic gains are difficult to replace.\n\nIn conclusion, while tourism can put pressure on nature and culture, it remains a powerful source of employment and development. Hence, I firmly believe that its benefits surpass the demerits. Ultimately, the outcome will depend on how responsibly governments and travellers choose to behave.",
      sampleResponse:
        "In today's world, international tourism has become one of the fastest-growing industries. Although it can harm the environment and local culture, it brings enormous economic rewards. Therefore, from my perspective, the advantages of this trend do outweigh the disadvantages, provided that it is properly managed. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, vital downsides exist. First and foremost, the most crucial issue is environmental damage. Large numbers of visitors produce waste, consume scarce water and disturb fragile habitats. As a consequence, popular beaches and mountain trails can quickly deteriorate. Additionally, local traditions may be turned into shows for foreigners. For instance, a sacred festival can lose its original meaning when it is shortened and staged simply to sell tickets. Thus, communities risk losing part of their identity.\n\nOn the other hand, there are clear and substantial benefits. Firstly, tourism creates a huge number of jobs, not only in hotels and restaurants but also in transport, farming and handicrafts. Consequently, families in regions with few industries can earn a stable income. Furthermore, governments collect considerable tax revenue, which can be spent on roads, hospitals and schools that serve residents all year round. This income can even protect the very things that tourism threatens, as entrance fees often pay for the upkeep of national parks and historic sites. As a result, the damage can be reduced through visitor limits and sensible rules, while the economic gains are difficult to replace.\n\nIn conclusion, while tourism can put pressure on nature and culture, it remains a powerful source of employment and development. Hence, I firmly believe that its benefits surpass the demerits. Ultimately, the outcome will depend on how responsibly governments and travellers choose to behave.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_6: WritingTest = {
  id: 'ielts-writing-mock-test-6',
  module: 'writing',
  variant: 'academic',
  testNumber: 6,
  title: 'Writing Mock Test 6',
  topicLabel: 'University Courses and Subjects',
  sourceLabel: 'Real Exam Writing Pack — Set 6 (August 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-6-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'line_graph',
      prompt:
        'The line graph below shows the percentage of university students in the USA choosing one of six courses between 1990 and 2014.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'line_graph',
        title: 'Percentage of Students Choosing Six Courses (1990–2014)',
        unit: '% of Students',
        xLabel: 'Year',
        yMin: 0,
        yMax: 100,
        yStep: 20,
        xLabels: ['1990', '1995', '2000', '2005', '2010', '2014'],
        series: [
          {
            name: 'Computer Science',
            color: '#1f77b4',
            values: [41, 49, 66, 70, 74, 95],
          },
          {
            name: 'Physics',
            color: '#2ca02c',
            values: [49, 53, 60, 63, 67, 80],
          },
          {
            name: 'Medicine',
            color: '#9467bd',
            values: [24, 30, 34, null, null, null],
          },
          {
            name: 'Law',
            color: '#d62728',
            values: [36, 40, 44, 47, 51, 58],
          },
          {
            name: 'Political Science',
            color: '#ff7f0e',
            values: [31, 33, 36, 40, 44, 50],
          },
          {
            name: 'Arts',
            color: '#8c564b',
            values: [34, 34, 34, 34.5, 35, 36],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Percentage of Students Choosing Six Courses (1990–2014) — line graph. Note: Medicine ends at 2000 (34%) with no later points visible in the source figure. Arts runs continuously from 2000 (34%) to 2010 (35%) without a plotted marker at 2005 in the source image.',
      modelAnswer:
        'The provided line graph illustrates information regarding the percentage of university students in the USA who chose six courses, namely Computer Science, Physics, Medicine, Law, Political Science and Arts, between 1990 and 2014.\n\nOverall, it is evident that most subjects became more popular, with Computer Science experiencing the greatest growth, whereas the figure for Arts remained almost unchanged.\n\nLooking at the details, it can be observed that Physics was the leading choice in 1990, at just under 50%, followed by Computer Science at about 41%. However, Computer Science overtook Physics in the late 1990s and climbed dramatically to 95% by 2014. Likewise, Physics rose steadily to reach 80% in the final year.\n\nUpon closer inspection, it is apparent that Law increased gradually from 36% to 58%, while Political Science showed a similar pattern, growing from around 31% to 50%. In contrast, Arts stayed at roughly 34% to 36% throughout the period. Lastly, Medicine, which was the least popular option in 1990 at 24%, rose to match Arts at 34% in 2000, although its figures for later years are not visible on the graph.',
      sampleResponse:
        'The provided line graph illustrates information regarding the percentage of university students in the USA who chose six courses, namely Computer Science, Physics, Medicine, Law, Political Science and Arts, between 1990 and 2014.\n\nOverall, it is evident that most subjects became more popular, with Computer Science experiencing the greatest growth, whereas the figure for Arts remained almost unchanged.\n\nLooking at the details, it can be observed that Physics was the leading choice in 1990, at just under 50%, followed by Computer Science at about 41%. However, Computer Science overtook Physics in the late 1990s and climbed dramatically to 95% by 2014. Likewise, Physics rose steadily to reach 80% in the final year.\n\nUpon closer inspection, it is apparent that Law increased gradually from 36% to 58%, while Political Science showed a similar pattern, growing from around 31% to 50%. In contrast, Arts stayed at roughly 34% to 36% throughout the period. Lastly, Medicine, which was the least popular option in 1990 at 24%, rose to match Arts at 34% in 2000, although its figures for later years are not visible on the graph.',
    },
    {
      id: 'writing-mock-test-6-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Some people think that universities should focus primarily on teaching practical skills and science/technology subjects that lead directly to employment, while others believe that arts and humanities subjects are equally important for society.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, the purpose of university education is widely debated. While some people think that institutions should concentrate on science, technology and practical skills, others argue that arts and humanities are equally valuable. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of career-focused education. Firstly, one of the main reasons is employability. Tuition is often expensive, so students naturally expect their degree to lead to a well-paid job. Consequently, courses such as engineering, nursing and computing appear to be a safer investment. Furthermore, economies require skilled workers in these fields. As a result, funding them can boost productivity and encourage innovation.\n\nOn the other hand, some believe that the arts and humanities should not be neglected. First and foremost, these subjects develop critical thinking, communication and an understanding of human behaviour, which are useful in almost every profession. Additionally, they preserve a nation's language, history and culture. For instance, historians help citizens learn from past mistakes, while philosophers question whether new technologies are being used ethically. Thus, a society consisting only of technical experts might know how to build things but not whether they ought to be built.\n\nIn my opinion, universities should offer strong support to both areas and give science students some exposure to the humanities, and vice versa.\n\nIn conclusion, although technical subjects provide clear career benefits, the humanities not only enrich culture but also sharpen judgement. Hence, I firmly believe that both are equally essential. Ultimately, the choice of course should depend on each student's talents and the path they wish to embrace.",
      sampleResponse:
        "In today's world, the purpose of university education is widely debated. While some people think that institutions should concentrate on science, technology and practical skills, others argue that arts and humanities are equally valuable. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of career-focused education. Firstly, one of the main reasons is employability. Tuition is often expensive, so students naturally expect their degree to lead to a well-paid job. Consequently, courses such as engineering, nursing and computing appear to be a safer investment. Furthermore, economies require skilled workers in these fields. As a result, funding them can boost productivity and encourage innovation.\n\nOn the other hand, some believe that the arts and humanities should not be neglected. First and foremost, these subjects develop critical thinking, communication and an understanding of human behaviour, which are useful in almost every profession. Additionally, they preserve a nation's language, history and culture. For instance, historians help citizens learn from past mistakes, while philosophers question whether new technologies are being used ethically. Thus, a society consisting only of technical experts might know how to build things but not whether they ought to be built.\n\nIn my opinion, universities should offer strong support to both areas and give science students some exposure to the humanities, and vice versa.\n\nIn conclusion, although technical subjects provide clear career benefits, the humanities not only enrich culture but also sharpen judgement. Hence, I firmly believe that both are equally essential. Ultimately, the choice of course should depend on each student's talents and the path they wish to embrace.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_7: WritingTest = {
  id: 'ielts-writing-mock-test-7',
  module: 'writing',
  variant: 'academic',
  testNumber: 7,
  title: 'Writing Mock Test 7',
  topicLabel: 'Journeys to School',
  sourceLabel: 'Real Exam Writing Pack — Set 7 (August 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-7-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'bar_chart',
      prompt:
        'The charts below show how children in one European country went to school in 1996 and 2006.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'bar_chart',
        title: 'How Children Went to School (1996 vs 2006)',
        showValues: false,
        categories: ['Age 5–10', 'Age 11–16'],
        series: [],
        panels: [
          {
            title: 'How children went to school – 1996',
            unit: '% of children',
            yMax: 60,
            yStep: 20,
            showValues: false,
            categories: ['Age 5–10', 'Age 11–16'],
            series: [
              { name: 'walking', color: '#374151', values: [51, 43] },
              { name: 'car', color: '#1d4e89', values: [22, 16] },
              { name: 'bus', color: '#0f766e', values: [4, 27] },
              { name: 'bicycle', color: '#b45309', values: [8, 1] },
            ],
          },
          {
            title: 'How children went to school – 2006',
            unit: '% of children',
            yMax: 60,
            yStep: 20,
            showValues: false,
            categories: ['Age 5–10', 'Age 11–16'],
            series: [
              { name: 'walking', color: '#374151', values: [32, 35] },
              { name: 'car', color: '#1d4e89', values: [47, 21] },
              { name: 'bus', color: '#0f766e', values: [6, 28] },
              { name: 'bicycle', color: '#b45309', values: [21, 1] },
            ],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: How children went to school – 1996 and 2006 — paired bar charts. Source axis readings — 1996: Age 5–10 (walking: 51%, car: 22%, bus: 4%, bicycle: 8%), Age 11–16 (walking: 43%, car: 16%, bus: 27%, bicycle: ~1%). 2006: Age 5–10 (walking: 32%, car: 47%, bus: 6%, bicycle: 21%), Age 11–16 (walking: 35%, car: 21%, bus: 28%, bicycle: ~1%).',
      modelAnswer:
        'The provided bar charts illustrate information regarding how children in two age groups, 5 to 10 and 11 to 16, travelled to school in a European country in 1996 and 2006.\n\nOverall, it is evident that walking became less common in both groups, while car use increased. The most striking change was that the car replaced walking as the main choice for younger children.\n\nLooking at the details, it can be observed that just over half of children aged 5 to 10 walked to school in 1996, but this figure dropped considerably to 32% in 2006. In contrast, the proportion travelling by car more than doubled, from 22% to 47%. Likewise, cycling rose sharply from 8% to 21%, whereas bus use remained low, edging up from 4% to 6%.\n\nUpon closer inspection, it is apparent that the changes among older children were less dramatic. Walking remained the most popular method, despite falling from 43% to 35%. Furthermore, car travel increased from 16% to 21%, while the figure for buses was almost stable at around 27% to 28%. Lastly, only about 1% of this age group cycled in both years.',
      sampleResponse:
        'The provided bar charts illustrate information regarding how children in two age groups, 5 to 10 and 11 to 16, travelled to school in a European country in 1996 and 2006.\n\nOverall, it is evident that walking became less common in both groups, while car use increased. The most striking change was that the car replaced walking as the main choice for younger children.\n\nLooking at the details, it can be observed that just over half of children aged 5 to 10 walked to school in 1996, but this figure dropped considerably to 32% in 2006. In contrast, the proportion travelling by car more than doubled, from 22% to 47%. Likewise, cycling rose sharply from 8% to 21%, whereas bus use remained low, edging up from 4% to 6%.\n\nUpon closer inspection, it is apparent that the changes among older children were less dramatic. Walking remained the most popular method, despite falling from 43% to 35%. Furthermore, car travel increased from 16% to 21%, while the figure for buses was almost stable at around 27% to 28%. Lastly, only about 1% of this age group cycled in both years.',
    },
    {
      id: 'writing-mock-test-7-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Increasingly, parents are driving their children to school instead of allowing them to walk or cycle. What are the reasons for this trend, and what effects does it have on children and society?\n\nWrite at least 250 words.',
      modelAnswer:
        'Driving children to school has become an increasingly common habit in numerous countries, replacing walking and cycling. This essay will discuss the main reasons for this trend and examine its effects on children and society.\n\nOn the one hand, there are several reasons why parents choose to drive. Firstly, one major reason is concern about safety. Busy roads and fears about strangers make many adults reluctant to let their children travel alone. Consequently, the car feels like the most secure option. Furthermore, modern families often have tight schedules. Parents who work full time can drop their children at school on the way to the office. In addition, some pupils live far from their school, particularly when families select a better one outside their neighbourhood. As a result, walking becomes impractical.\n\nOn the other hand, this habit has serious consequences. First and foremost, the most significant is its negative impact on children\'s health. Those who are driven everywhere get less exercise, which increases the risk of obesity. Additionally, they have fewer chances to become independent and learn how to cross roads or make decisions for themselves. Society is affected as well. For instance, hundreds of cars arriving at the school gates at the same time create congestion and polluted air. Thus, the roads become more dangerous, which encourages even more parents to drive, creating a vicious cycle.\n\nIn conclusion, not only safety worries but also busy lifestyles and long distances explain this trend, which can harm children\'s fitness and worsen traffic. Hence, I firmly believe that safer pavements, cycle lanes and school buses are needed. Ultimately, parents are more likely to change their habits when a secure alternative exists.',
      sampleResponse:
        'Driving children to school has become an increasingly common habit in numerous countries, replacing walking and cycling. This essay will discuss the main reasons for this trend and examine its effects on children and society.\n\nOn the one hand, there are several reasons why parents choose to drive. Firstly, one major reason is concern about safety. Busy roads and fears about strangers make many adults reluctant to let their children travel alone. Consequently, the car feels like the most secure option. Furthermore, modern families often have tight schedules. Parents who work full time can drop their children at school on the way to the office. In addition, some pupils live far from their school, particularly when families select a better one outside their neighbourhood. As a result, walking becomes impractical.\n\nOn the other hand, this habit has serious consequences. First and foremost, the most significant is its negative impact on children\'s health. Those who are driven everywhere get less exercise, which increases the risk of obesity. Additionally, they have fewer chances to become independent and learn how to cross roads or make decisions for themselves. Society is affected as well. For instance, hundreds of cars arriving at the school gates at the same time create congestion and polluted air. Thus, the roads become more dangerous, which encourages even more parents to drive, creating a vicious cycle.\n\nIn conclusion, not only safety worries but also busy lifestyles and long distances explain this trend, which can harm children\'s fitness and worsen traffic. Hence, I firmly believe that safer pavements, cycle lanes and school buses are needed. Ultimately, parents are more likely to change their habits when a secure alternative exists.',
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_8: WritingTest = {
  id: 'ielts-writing-mock-test-8',
  module: 'writing',
  variant: 'academic',
  testNumber: 8,
  title: 'Writing Mock Test 8',
  topicLabel: 'Sugar in India and Sugar Tax',
  sourceLabel: 'Real Exam Writing Pack — Set 8 (August 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-8-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'line_graph',
      prompt:
        'The graph below shows the consumption and production of sugar in India from 2001 to 2011.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'line_graph',
        title: 'Sugar Production and Consumption in India (2001–2011)',
        unit: 'Million tonnes',
        xLabel: 'Year',
        yMin: 0,
        yMax: 35,
        yStep: 5,
        xLabels: ['2001', '2003', '2005', '2007', '2009', '2011'],
        series: [
          {
            name: 'Sugar Production',
            color: '#1e293b',
            values: [28, 26.5, 22.5, 33.5, 25, 31],
          },
          {
            name: 'Sugar Consumption',
            color: '#dc2626',
            values: [25.5, 26.5, 26.5, 27.5, 28, 29],
          },
        ],
      },
      visualStimulusCaption:
        'Figure: Sugar Production and Consumption in India (2001–2011) — line graph (million tonnes). Production: 2001 (28), 2003 (26.5), 2005 (22.5), 2007 (33.5), 2009 (25), 2011 (31). Consumption: 2001 (25.5), 2003 (26.5), 2005 (26.5), 2007 (27.5), 2009 (28), 2011 (29).',
      modelAnswer:
        'The provided line graph illustrates information regarding the production and consumption of sugar in India between 2001 and 2011. The figures are measured in million tonnes.\n\nOverall, it is evident that sugar production fluctuated considerably, whereas consumption grew gradually and steadily. Both figures were higher at the end of the period than at the beginning.\n\nLooking at the details, it can be observed that India produced 28 million tonnes of sugar in 2001, which exceeded consumption of around 25.5 million. Production then fell, matching demand at about 26.5 million in 2003, before dropping to its lowest point of roughly 22.5 million in 2005. Meanwhile, consumption remained unchanged between 2003 and 2005.\n\nUpon closer inspection, it is apparent that production surged to a peak of approximately 33.5 million tonnes in 2007, far above the 27.5 million consumed. However, it plunged to 25 million in 2009, leaving a shortfall of about 3 million. Lastly, production recovered to 31 million in 2011, once again surpassing consumption, which had climbed to 29 million tonnes.',
      sampleResponse:
        'The provided line graph illustrates information regarding the production and consumption of sugar in India between 2001 and 2011. The figures are measured in million tonnes.\n\nOverall, it is evident that sugar production fluctuated considerably, whereas consumption grew gradually and steadily. Both figures were higher at the end of the period than at the beginning.\n\nLooking at the details, it can be observed that India produced 28 million tonnes of sugar in 2001, which exceeded consumption of around 25.5 million. Production then fell, matching demand at about 26.5 million in 2003, before dropping to its lowest point of roughly 22.5 million in 2005. Meanwhile, consumption remained unchanged between 2003 and 2005.\n\nUpon closer inspection, it is apparent that production surged to a peak of approximately 33.5 million tonnes in 2007, far above the 27.5 million consumed. However, it plunged to 25 million in 2009, leaving a shortfall of about 3 million. Lastly, production recovered to 31 million in 2011, once again surpassing consumption, which had climbed to 29 million tonnes.',
    },
    {
      id: 'writing-mock-test-8-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Governments in some countries have introduced a special tax on sugary drinks and processed foods in order to reduce obesity and health problems.\n\nDo you think this is an effective way to encourage people to eat more healthily? What other measures could be taken? Write at least 250 words.',
      modelAnswer:
        "In today's world, obesity has become an increasingly common health problem, and some governments have responded by taxing sugary drinks and processed foods. From my perspective, this is a useful measure, but it is not sufficient on its own. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of such a tax. Firstly, higher prices discourage frequent purchases, especially among young people with limited money. Consequently, many consumers may switch to water or cheaper, healthier options. Furthermore, the tax can persuade manufacturers to reduce the sugar in their products in order to avoid paying more. As a result, even people who do not change their habits consume less sugar. However, its effect has limits, since some customers will simply pay the extra cost, and low-income families may suffer financially if healthy food remains expensive.\n\nOn the other hand, several other measures could be taken. First and foremost, the most crucial step is education. Schools should teach children how to read food labels and prepare simple balanced meals. Additionally, governments could use tax revenue to subsidise fruit and vegetables, making the healthy choice more affordable. They should also restrict junk food advertising aimed at children and build more parks and sports facilities. For instance, free exercise areas would allow people to stay active without paying gym fees. Thus, citizens would have both the knowledge and the opportunity to live well.\n\nIn conclusion, while a sugar tax can not only reduce consumption but also raise valuable funds, it cannot change lifestyles by itself. Hence, I firmly believe that it should be combined with education and subsidies. Ultimately, healthier habits grow when people find them easy to embrace.",
      sampleResponse:
        "In today's world, obesity has become an increasingly common health problem, and some governments have responded by taxing sugary drinks and processed foods. From my perspective, this is a useful measure, but it is not sufficient on its own. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of such a tax. Firstly, higher prices discourage frequent purchases, especially among young people with limited money. Consequently, many consumers may switch to water or cheaper, healthier options. Furthermore, the tax can persuade manufacturers to reduce the sugar in their products in order to avoid paying more. As a result, even people who do not change their habits consume less sugar. However, its effect has limits, since some customers will simply pay the extra cost, and low-income families may suffer financially if healthy food remains expensive.\n\nOn the other hand, several other measures could be taken. First and foremost, the most crucial step is education. Schools should teach children how to read food labels and prepare simple balanced meals. Additionally, governments could use tax revenue to subsidise fruit and vegetables, making the healthy choice more affordable. They should also restrict junk food advertising aimed at children and build more parks and sports facilities. For instance, free exercise areas would allow people to stay active without paying gym fees. Thus, citizens would have both the knowledge and the opportunity to live well.\n\nIn conclusion, while a sugar tax can not only reduce consumption but also raise valuable funds, it cannot change lifestyles by itself. Hence, I firmly believe that it should be combined with education and subsidies. Ultimately, healthier habits grow when people find them easy to embrace.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TESTS_5_TO_8: WritingTest[] = [
  WRITING_MOCK_TEST_5,
  WRITING_MOCK_TEST_6,
  WRITING_MOCK_TEST_7,
  WRITING_MOCK_TEST_8,
];
