import type { WritingTest } from '../types/ielts';

const CREATED_AT = '2026-12-25T00:00:00.000Z';

export const WRITING_MOCK_TEST_13: WritingTest = {
  id: 'ielts-writing-mock-test-13',
  module: 'writing',
  variant: 'academic',
  testNumber: 13,
  title: 'Writing Mock Test 13',
  topicLabel: 'Electronic Devices and Family Life',
  sourceLabel: 'Real Exam Writing Pack — Set 13 (October 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-13-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'bar_chart',
      prompt:
        'The bar chart below shows the percentage of households in three countries (Japan, Canada, and the UK) that owned various types of electronic devices in 2015 and 2025.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'bar_chart',
        title:
          'The chart below shows the percentage of households in three countries (Japan, Canada, and the UK) that owned various types of electronic devices in 2015 and 2025',
        unit: 'Percentage (%)',
        yMax: 100,
        yStep: 20,
        showValues: true,
        categories: ['Smartphones', 'Laptops', 'Televisions', 'Tablets'],
        series: [
          { name: '2015 — Japan', color: '#1e40af', values: [85, 81, 94, 98] },
          { name: '2015 — Canada', color: '#2563eb', values: [86, 86, 93, 90] },
          { name: '2015 — UK', color: '#60a5fa', values: [84, 83, 92, 64] },
          { name: '2025 — Japan', color: '#c2410c', values: [87, 89, 95, 99] },
          { name: '2025 — Canada', color: '#ea580c', values: [88, 91, 96, 95] },
          { name: '2025 — UK', color: '#fb923c', values: [89, 90, 95, 94] },
        ],
      },
      visualStimulusCaption:
        'Bar chart: Household ownership (%) in Japan, Canada, and the UK in 2015 vs 2025. Smartphones — 2015: 85/86/84, 2025: 87/88/89; Laptops — 2015: 81/86/83, 2025: 89/91/90; Televisions — 2015: 94/93/92, 2025: 95/96/95; Tablets — 2015: 98/90/64, 2025: 99/95/94.',
      modelAnswer:
        'The provided bar chart illustrates information regarding the percentage of households in Japan, Canada and the UK that owned smartphones, laptops, televisions and tablets in 2015 and 2025.\n\nOverall, it is evident that ownership of every device increased in all three countries. The most remarkable change was the rise in tablet ownership in the UK.\n\nLooking at the details, it can be observed that smartphone ownership stood at around 84% to 86% in 2015, before climbing to between 87% and 89% ten years later. Likewise, the figures for laptops grew from 81% to 89% in Japan, from 86% to 91% in Canada and from 83% to 90% in the UK. Televisions were already very common, rising only slightly from just over 90% to about 95% or 96%.\n\nUpon closer inspection, it is apparent that tablets showed the widest differences in 2015, when 98% of Japanese households owned one, compared with 90% in Canada and only 64% in the UK. However, the UK figure surged to 94% in 2025. Lastly, ownership reached 95% in Canada and 99% in Japan, the highest figure on the chart.',
      sampleResponse:
        'The provided bar chart illustrates information regarding the percentage of households in Japan, Canada and the UK that owned smartphones, laptops, televisions and tablets in 2015 and 2025.\n\nOverall, it is evident that ownership of every device increased in all three countries. The most remarkable change was the rise in tablet ownership in the UK.\n\nLooking at the details, it can be observed that smartphone ownership stood at around 84% to 86% in 2015, before climbing to between 87% and 89% ten years later. Likewise, the figures for laptops grew from 81% to 89% in Japan, from 86% to 91% in Canada and from 83% to 90% in the UK. Televisions were already very common, rising only slightly from just over 90% to about 95% or 96%.\n\nUpon closer inspection, it is apparent that tablets showed the widest differences in 2015, when 98% of Japanese households owned one, compared with 90% in Canada and only 64% in the UK. However, the UK figure surged to 94% in 2025. Lastly, ownership reached 95% in Canada and 99% in Japan, the highest figure on the chart.',
    },
    {
      id: 'writing-mock-test-13-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'The widespread ownership of smartphones, laptops, and tablets has transformed how people work, learn, and communicate. Overall, do you think this technological shift has had a positive or negative effect on family life?\n\nWrite at least 250 words.',
      modelAnswer:
        "In today's world, numerous families own several smartphones, laptops and tablets. Although these devices are undeniably convenient, they often reduce the quality of time that relatives spend together. Therefore, from my perspective, their effect on family life has been more negative than positive. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of this technology. Firstly, it keeps relatives connected. Parents working abroad can see their children through video calls, and grandparents can share daily moments from far away. Furthermore, many employees are able to work from home. As a result, they save commuting time and may be more available to their families.\n\nOn the other hand, vital downsides exist. First and foremost, the most crucial issue is the loss of genuine interaction. Family members may sit in the same room while each of them stares at a separate screen. As a consequence, conversations become shorter and emotional bonds weaker. Additionally, the boundary between work and home has become blurred. For instance, a parent who answers office emails during dinner is physically present but mentally elsewhere. Children may copy this behaviour and turn to games or social media instead of talking about their problems. Thus, devices that were designed to connect people can easily separate those who live under one roof.\n\nIn conclusion, while technology not only links distant relatives but also offers flexibility, it frequently damages everyday closeness. Hence, I firmly believe that the drawbacks surpass the benefits. Ultimately, families can change this if they choose to embrace simple rules, such as keeping meals free of screens.",
      sampleResponse:
        "In today's world, numerous families own several smartphones, laptops and tablets. Although these devices are undeniably convenient, they often reduce the quality of time that relatives spend together. Therefore, from my perspective, their effect on family life has been more negative than positive. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of this technology. Firstly, it keeps relatives connected. Parents working abroad can see their children through video calls, and grandparents can share daily moments from far away. Furthermore, many employees are able to work from home. As a result, they save commuting time and may be more available to their families.\n\nOn the other hand, vital downsides exist. First and foremost, the most crucial issue is the loss of genuine interaction. Family members may sit in the same room while each of them stares at a separate screen. As a consequence, conversations become shorter and emotional bonds weaker. Additionally, the boundary between work and home has become blurred. For instance, a parent who answers office emails during dinner is physically present but mentally elsewhere. Children may copy this behaviour and turn to games or social media instead of talking about their problems. Thus, devices that were designed to connect people can easily separate those who live under one roof.\n\nIn conclusion, while technology not only links distant relatives but also offers flexibility, it frequently damages everyday closeness. Hence, I firmly believe that the drawbacks surpass the benefits. Ultimately, families can change this if they choose to embrace simple rules, such as keeping meals free of screens.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_14: WritingTest = {
  id: 'ielts-writing-mock-test-14',
  module: 'writing',
  variant: 'academic',
  testNumber: 14,
  title: 'Writing Mock Test 14',
  topicLabel: 'Internet Use',
  sourceLabel: 'Real Exam Writing Pack — Set 14 (October 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-14-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'mixed',
      prompt:
        'The pie charts show the percentage of people in four different age groups who use the internet, and the bar chart shows the average number of hours per day spent online by people of different ages.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'mixed',
        title: 'Internet Usage by Age Group',
        items: [
          {
            kind: 'pie_chart',
            title: 'Percentage of People Who Use the Internet',
            charts: [
              {
                title: 'Aged 17 to 24',
                slices: [
                  { label: 'Internet users', value: 70, color: '#1b314c' },
                  { label: 'Non-users', value: 30, color: '#d4d6d9' },
                ],
              },
              {
                title: 'Aged 25 to 34',
                slices: [
                  { label: 'Internet users', value: 70, color: '#1b314c' },
                  { label: 'Non-users', value: 30, color: '#d4d6d9' },
                ],
              },
              {
                title: 'Aged 35 to 49',
                slices: [
                  { label: 'Internet users', value: 80, color: '#1b314c' },
                  { label: 'Non-users', value: 20, color: '#d4d6d9' },
                ],
              },
              {
                title: 'Aged 50 to 65',
                slices: [
                  { label: 'Internet users', value: 70, color: '#1b314c' },
                  { label: 'Non-users', value: 30, color: '#d4d6d9' },
                ],
              },
            ],
          },
          {
            kind: 'bar_chart',
            title: 'Average hours per day',
            unit: 'Hours',
            yMax: 3.5,
            yStep: 0.5,
            showValues: true,
            categories: ['17', '25', '35', '50', '65'],
            series: [
              {
                name: 'Average hours per day',
                color: '#1b314c',
                values: [1.8, 2.36, 3.1, 2.65, 1.75],
              },
            ],
          },
        ],
      },
      visualStimulusCaption:
        'Mixed charts: Pie charts show internet users — Aged 17–24 (70%), Aged 25–34 (70%), Aged 35–49 (80%), Aged 50–65 (70%). Bar chart shows average hours per day online by age (source axis readings) — 17 (~1.8h), 25 (~2.36h), 35 (~3.1h), 50 (~2.65h), 65 (~1.75h).',
      modelAnswer:
        'The provided pie charts illustrate information regarding the proportion of internet users in four age groups, while the bar chart displays the average number of hours that people of different ages spend online each day.\n\nOverall, it is evident that those aged 35 to 49 had the highest proportion of internet users. Similarly, daily time online peaked at the age of 35.\n\nLooking at the details, it can be observed that 80% of people aged 35 to 49 used the internet. In contrast, the figure was identical in the other three groups, namely 17 to 24, 25 to 34 and 50 to 65, at 70% each.\n\nOn the other hand, the bar chart indicates that 17-year-olds spent about 1.8 hours online per day. This figure rose to nearly 2.4 hours at the age of 25 and reached a peak of just over 3 hours at 35. However, it then declined to around 2.7 hours at 50. Lastly, those aged 65 spent the least time on the internet, at approximately 1.75 hours, which was only slightly below the figure for 17-year-olds.',
      sampleResponse:
        'The provided pie charts illustrate information regarding the proportion of internet users in four age groups, while the bar chart displays the average number of hours that people of different ages spend online each day.\n\nOverall, it is evident that those aged 35 to 49 had the highest proportion of internet users. Similarly, daily time online peaked at the age of 35.\n\nLooking at the details, it can be observed that 80% of people aged 35 to 49 used the internet. In contrast, the figure was identical in the other three groups, namely 17 to 24, 25 to 34 and 50 to 65, at 70% each.\n\nOn the other hand, the bar chart indicates that 17-year-olds spent about 1.8 hours online per day. This figure rose to nearly 2.4 hours at the age of 25 and reached a peak of just over 3 hours at 35. However, it then declined to around 2.7 hours at 50. Lastly, those aged 65 spent the least time on the internet, at approximately 1.75 hours, which was only slightly below the figure for 17-year-olds.',
    },
    {
      id: 'writing-mock-test-14-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'People of all ages are spending an increasing amount of time online each day. What are the potential risks of excessive internet use, and how can individuals and governments encourage healthier digital habits?\n\nWrite at least 250 words.',
      modelAnswer:
        'Spending long hours online has become an increasingly common habit among people of all ages. This essay will discuss the main risks of excessive internet use and examine how individuals and governments can encourage healthier habits.\n\nOn the one hand, there are several serious dangers. First and foremost, the most significant is the impact on health. Sitting in front of a screen for hours can cause eye strain, back pain and weight gain, while late-night browsing disturbs sleep. Consequently, people may feel tired and struggle to concentrate. Furthermore, heavy use of social media can lead to anxiety, as users constantly compare their lives with those of others. In addition, spending more time online increases exposure to fraud and false information. As a result, both wellbeing and personal security may suffer.\n\nOn the other hand, practical steps can be taken. Firstly, individuals can set daily time limits, switch off notifications and keep phones out of the bedroom. They can also replace some screen time with sport or face-to-face meetings. Additionally, governments should run public awareness campaigns and include digital safety in the school curriculum. For instance, lessons could teach pupils how to recognise online scams and manage their screen time. Authorities could also require technology companies to turn off addictive features, such as automatic video playing, for children. Thus, healthier choices would become much easier.\n\nIn conclusion, excessive internet use threatens not only physical health but also mental wellbeing and safety. Hence, I firmly believe that personal discipline must be supported by education and sensible regulation. Ultimately, the internet is a valuable tool when people choose to use it wisely.',
      sampleResponse:
        'Spending long hours online has become an increasingly common habit among people of all ages. This essay will discuss the main risks of excessive internet use and examine how individuals and governments can encourage healthier habits.\n\nOn the one hand, there are several serious dangers. First and foremost, the most significant is the impact on health. Sitting in front of a screen for hours can cause eye strain, back pain and weight gain, while late-night browsing disturbs sleep. Consequently, people may feel tired and struggle to concentrate. Furthermore, heavy use of social media can lead to anxiety, as users constantly compare their lives with those of others. In addition, spending more time online increases exposure to fraud and false information. As a result, both wellbeing and personal security may suffer.\n\nOn the other hand, practical steps can be taken. Firstly, individuals can set daily time limits, switch off notifications and keep phones out of the bedroom. They can also replace some screen time with sport or face-to-face meetings. Additionally, governments should run public awareness campaigns and include digital safety in the school curriculum. For instance, lessons could teach pupils how to recognise online scams and manage their screen time. Authorities could also require technology companies to turn off addictive features, such as automatic video playing, for children. Thus, healthier choices would become much easier.\n\nIn conclusion, excessive internet use threatens not only physical health but also mental wellbeing and safety. Hence, I firmly believe that personal discipline must be supported by education and sensible regulation. Ultimately, the internet is a valuable tool when people choose to use it wisely.',
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_15: WritingTest = {
  id: 'ielts-writing-mock-test-15',
  module: 'writing',
  variant: 'academic',
  testNumber: 15,
  title: 'Writing Mock Test 15',
  topicLabel: 'Tea and Industrial Farming',
  sourceLabel: 'Real Exam Writing Pack — Set 15 (October/November 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-15-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'process',
      prompt:
        'The diagram shows how tea is produced, from sowing and growing the plants through harvesting, withering, rolling/crushing, fermentation, and drying/baking to the finished tea.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      imageUrl: '/assets/writing/test15-tea-production.png',
      visualStimulusUrl: '/assets/writing/test15-tea-production.png',
      visualData: {
        kind: 'process',
        title: 'The diagram below shows how tea is produced.',
        layout: 'linear',
        steps: [
          { stepNumber: 1, label: 'Sowing / Growing' },
          { stepNumber: 2, label: 'Harvesting' },
          { stepNumber: 3, label: 'Withering' },
          { stepNumber: 4, label: 'Rolling / Crushing' },
          { stepNumber: 5, label: 'Fermentation' },
          { stepNumber: 6, label: 'Drying / Baking', detail: 'Produces Finished Tea' },
        ],
      },
      visualStimulusCaption:
        'Figure: How tea is produced — 6-step linear process diagram: 1 Sowing / Growing, 2 Harvesting, 3 Withering, 4 Rolling / Crushing, 5 Fermentation, 6 Drying / Baking → Finished Tea.',
      modelAnswer:
        'The provided diagram illustrates information regarding the process by which tea is produced, from planting to the finished product.\n\nOverall, it is evident that the process is linear and consists of six main stages, beginning with the growing of tea plants and ending with drying. Both natural conditions and machines play an important role.\n\nLooking at the details, it can be observed that tea plants are first sown and grown with the help of sunlight and rain. Once they are ready, the leaves are picked by hand and collected in a basket. After this, the harvested leaves are spread on a rack, where fans blow air over them so that they wither.\n\nUpon closer inspection, it is apparent that the withered leaves are then placed in a rotating machine, which rolls and crushes them. Following this, they are left in trays to ferment, during which their colour changes from green to brown. Lastly, the leaves are dried or baked in an oven. The result is finished tea, which can be packaged and brewed as a drink.',
      sampleResponse:
        'The provided diagram illustrates information regarding the process by which tea is produced, from planting to the finished product.\n\nOverall, it is evident that the process is linear and consists of six main stages, beginning with the growing of tea plants and ending with drying. Both natural conditions and machines play an important role.\n\nLooking at the details, it can be observed that tea plants are first sown and grown with the help of sunlight and rain. Once they are ready, the leaves are picked by hand and collected in a basket. After this, the harvested leaves are spread on a rack, where fans blow air over them so that they wither.\n\nUpon closer inspection, it is apparent that the withered leaves are then placed in a rotating machine, which rolls and crushes them. Following this, they are left in trays to ferment, during which their colour changes from green to brown. Lastly, the leaves are dried or baked in an oven. The result is finished tea, which can be packaged and brewed as a drink.',
    },
    {
      id: 'writing-mock-test-15-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'In many parts of the world, traditional agricultural methods are being replaced by large-scale industrial farming.\n\nDo the advantages of industrial farming outweigh its disadvantages? Write at least 250 words.',
      modelAnswer:
        "In today's world, traditional agriculture is increasingly being replaced by large-scale industrial farming. Although this shift produces plentiful and cheap food, it causes severe environmental and social harm. Therefore, from my perspective, the advantages of this trend do not overshadow the disadvantages. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of industrial farming. Firstly, it is highly productive. Modern machinery, fertilisers and improved seeds allow farmers to harvest far more from the same land. Consequently, a growing population can be fed. Furthermore, mass production lowers costs. As a result, items such as meat, eggs and grain become affordable for ordinary families.\n\nOn the other hand, vital downsides exist. First and foremost, the most crucial issue is environmental damage. Growing a single crop repeatedly exhausts the soil, while heavy use of chemicals pollutes rivers and kills useful insects. As a consequence, the land may become less productive for future generations. Additionally, small farmers often cannot compete with huge companies. For instance, a family with a few fields is unable to buy expensive equipment and may be forced to sell its land, which weakens rural communities. Moreover, animals kept in crowded conditions suffer, and diseases can spread quickly among them. Thus, the low price in the shops does not reflect the true cost.\n\nIn conclusion, while industrial farming is not only efficient but also economical, the harm it causes to nature, rural life and animals is too great. Hence, I firmly believe that its benefits do not surpass the demerits. Ultimately, governments should encourage farmers to embrace more sustainable methods.",
      sampleResponse:
        "In today's world, traditional agriculture is increasingly being replaced by large-scale industrial farming. Although this shift produces plentiful and cheap food, it causes severe environmental and social harm. Therefore, from my perspective, the advantages of this trend do not overshadow the disadvantages. I will elaborate on this viewpoint and provide a reasoned conclusion.\n\nOn the one hand, there are clear benefits of industrial farming. Firstly, it is highly productive. Modern machinery, fertilisers and improved seeds allow farmers to harvest far more from the same land. Consequently, a growing population can be fed. Furthermore, mass production lowers costs. As a result, items such as meat, eggs and grain become affordable for ordinary families.\n\nOn the other hand, vital downsides exist. First and foremost, the most crucial issue is environmental damage. Growing a single crop repeatedly exhausts the soil, while heavy use of chemicals pollutes rivers and kills useful insects. As a consequence, the land may become less productive for future generations. Additionally, small farmers often cannot compete with huge companies. For instance, a family with a few fields is unable to buy expensive equipment and may be forced to sell its land, which weakens rural communities. Moreover, animals kept in crowded conditions suffer, and diseases can spread quickly among them. Thus, the low price in the shops does not reflect the true cost.\n\nIn conclusion, while industrial farming is not only efficient but also economical, the harm it causes to nature, rural life and animals is too great. Hence, I firmly believe that its benefits do not surpass the demerits. Ultimately, governments should encourage farmers to embrace more sustainable methods.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TEST_16: WritingTest = {
  id: 'ielts-writing-mock-test-16',
  module: 'writing',
  variant: 'academic',
  testNumber: 16,
  title: 'Writing Mock Test 16',
  topicLabel: 'Carbon Emissions',
  sourceLabel: 'Real Exam Writing Pack — Set 16 (November 2025)',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-test-16-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      minWords: 150,
      visualType: 'line_graph',
      prompt:
        'The line graph shows global carbon dioxide emissions (in billion metric tons) from three sectors —Electricity & Heat Generation, Transportation, and Manufacturing & Industry—between 1970 and 2020.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualData: {
        kind: 'line_graph',
        title: 'Global Carbon Dioxide Emissions from Three Sectors (1970–2020)',
        unit: 'Emissions (Billion metric tons)',
        xLabel: 'Year',
        yMin: 0,
        yMax: 14,
        yStep: 2,
        xLabels: ['1970', '1980', '1990', '2000', '2010', '2020'],
        series: [
          {
            name: 'Electricity & Heat Generation',
            color: '#2563eb',
            values: [4.2, 5.8, 7.5, 9.2, 12, 13.8],
          },
          {
            name: 'Transportation',
            color: '#dc2626',
            values: [2.5, 3.6, 4.8, 5.9, 7.1, 8.2],
          },
          {
            name: 'Manufacturing & Industry',
            color: '#16a34a',
            values: [3.8, 4.5, 4.2, 4.8, 5.5, 6.1],
          },
        ],
      },
      visualStimulusCaption:
        'Line graph: Global CO₂ emissions (billion metric tons), 1970–2020 (source axis readings). Electricity & Heat Generation: 4.2, 5.8, 7.5, 9.2, 12.0, 13.8; Transportation: 2.5, 3.6, 4.8, 5.9, 7.1, 8.2; Manufacturing & Industry: 3.8, 4.5, 4.2, 4.8, 5.5, 6.1.',
      modelAnswer:
        'The provided line graph illustrates information regarding global carbon dioxide emissions from three sectors, namely electricity and heat generation, transportation, and manufacturing and industry, between 1970 and 2020. The figures are measured in billion metric tons.\n\nOverall, it is evident that emissions rose in all three sectors. Electricity and heat generation remained the largest source throughout and also grew the most.\n\nLooking at the details, it can be observed that electricity and heat generation produced just over 4 billion tons in 1970. This figure climbed steadily to about 9 billion in 2000, before surging to 12 billion in 2010 and nearly 14 billion in 2020.\n\nUpon closer inspection, it is apparent that transportation was the smallest source at the start, at 2.5 billion tons. However, it overtook manufacturing in the 1980s and reached just over 8 billion by the end. On the other hand, emissions from manufacturing increased more slowly, from 3.8 to 4.5 billion in 1980, followed by a slight dip in 1990. Lastly, they rose gradually to about 6 billion in 2020.',
      sampleResponse:
        'The provided line graph illustrates information regarding global carbon dioxide emissions from three sectors, namely electricity and heat generation, transportation, and manufacturing and industry, between 1970 and 2020. The figures are measured in billion metric tons.\n\nOverall, it is evident that emissions rose in all three sectors. Electricity and heat generation remained the largest source throughout and also grew the most.\n\nLooking at the details, it can be observed that electricity and heat generation produced just over 4 billion tons in 1970. This figure climbed steadily to about 9 billion in 2000, before surging to 12 billion in 2010 and nearly 14 billion in 2020.\n\nUpon closer inspection, it is apparent that transportation was the smallest source at the start, at 2.5 billion tons. However, it overtook manufacturing in the 1980s and reached just over 8 billion by the end. On the other hand, emissions from manufacturing increased more slowly, from 3.8 to 4.5 billion in 1980, followed by a slight dip in 1990. Lastly, they rose gradually to about 6 billion in 2020.',
    },
    {
      id: 'writing-mock-test-16-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      minWords: 250,
      prompt:
        'Electricity generation and transportation are the largest contributors to global carbon emissions. Some people believe that switching to renewable energy and electric vehicles is sufficient to combat climate change, while others argue that people must also drastically change their lifestyles.\n\nDiscuss both views and give your own opinion. Write at least 250 words.',
      modelAnswer:
        "In today's world, electricity generation and transport are major sources of carbon emissions. Some people believe that renewable energy and electric vehicles are enough to fight climate change, however others argue that lifestyles must change drastically too. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of relying on technology. Firstly, one of the main reasons is that it targets the largest sources of pollution. Solar and wind power can replace coal and gas, while electric cars produce no exhaust fumes. Consequently, emissions could fall sharply without people giving up their comforts. Furthermore, such changes are easier to accept. As a result, governments can introduce them with less public opposition.\n\nOn the other hand, some believe that technology alone cannot solve the problem. First and foremost, electric vehicles still require energy and materials to manufacture, and their batteries depend on mining. Additionally, activities such as frequent flying and heavy meat consumption create emissions that solar panels cannot remove. For instance, there is still no widely available electric alternative for long-distance flights. Thus, reducing demand remains essential.\n\nIn my opinion, clean technology should form the foundation of climate action, but it must be accompanied by meaningful changes in daily habits, such as flying less, wasting less food and using public transport.\n\nIn conclusion, although renewable energy and electric cars are not only practical but also powerful tools, they are insufficient by themselves. Hence, I firmly believe that lifestyle changes are also necessary. Ultimately, success will depend on the choices that societies are willing to embrace.",
      sampleResponse:
        "In today's world, electricity generation and transport are major sources of carbon emissions. Some people believe that renewable energy and electric vehicles are enough to fight climate change, however others argue that lifestyles must change drastically too. In this essay, an attempt will be made to examine both perspectives and offer a reasoned conclusion.\n\nOn the one hand, numerous people are in favour of relying on technology. Firstly, one of the main reasons is that it targets the largest sources of pollution. Solar and wind power can replace coal and gas, while electric cars produce no exhaust fumes. Consequently, emissions could fall sharply without people giving up their comforts. Furthermore, such changes are easier to accept. As a result, governments can introduce them with less public opposition.\n\nOn the other hand, some believe that technology alone cannot solve the problem. First and foremost, electric vehicles still require energy and materials to manufacture, and their batteries depend on mining. Additionally, activities such as frequent flying and heavy meat consumption create emissions that solar panels cannot remove. For instance, there is still no widely available electric alternative for long-distance flights. Thus, reducing demand remains essential.\n\nIn my opinion, clean technology should form the foundation of climate action, but it must be accompanied by meaningful changes in daily habits, such as flying less, wasting less food and using public transport.\n\nIn conclusion, although renewable energy and electric cars are not only practical but also powerful tools, they are insufficient by themselves. Hence, I firmly believe that lifestyle changes are also necessary. Ultimately, success will depend on the choices that societies are willing to embrace.",
    },
  ],
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

export const WRITING_MOCK_TESTS_13_TO_16: WritingTest[] = [
  WRITING_MOCK_TEST_13,
  WRITING_MOCK_TEST_14,
  WRITING_MOCK_TEST_15,
  WRITING_MOCK_TEST_16,
];
