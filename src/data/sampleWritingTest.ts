import type { WritingTest } from '../types/ielts';

export const SAMPLE_WRITING_TEST_1: WritingTest = {
  id: 'ielts-academic-writing-mock-01',
  module: 'writing',
  variant: 'academic',
  title: 'Academic Writing Mock Test 1',
  sourceLabel: 'Official CD-IELTS Sample Pack',
  status: 'published',
  durationMinutes: 60,
  totalQuestions: 2,
  tasks: [
    {
      id: 'writing-mock-01-task-1',
      taskNumber: 1,
      recommendedMinutes: 20,
      minimumWords: 150,
      prompt:
        'The bar chart below compares the percentage of total national electricity generated from renewable sources in four countries—Denmark, Germany, the United Kingdom, and Japan—in 2000 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      visualStimulusUrl: '/assets/writing-task1-energy-chart.svg',
      visualStimulusCaption:
        'Figure 1: Share of national electricity generated from renewable sources (%), 2000 vs 2024 — Denmark (16% -> 82%), Germany (7% -> 58%), United Kingdom (3% -> 47%), Japan (10% -> 26%).',
      sampleResponse:
        'The bar chart illustrates the proportion of national electricity produced from renewable energy sources in Denmark, Germany, the United Kingdom, and Japan in the years 2000 and 2024.\n\nOverall, every country experienced a substantial expansion in renewable electricity generation over the 24-year period. Denmark maintained the highest share in both years, while the three European nations outpaced Japan by a considerable margin by 2024, despite Japan having held second place in 2000.\n\nIn 2000, renewable sources accounted for a relatively modest fraction of electricity supply across all four countries. Denmark led at 16%, followed by Japan at 10%. Germany generated 7% of its electricity from renewables, whereas the United Kingdom recorded the lowest figure at just 3%.\n\nBy 2024, dramatic shifts had occurred. Denmark surged to 82%, representing a fivefold increase and placing it well ahead of its peers. Germany and the United Kingdom also registered remarkable growth, climbing to 58% and 47% respectively; notably, the UK expanded its share more than fifteenfold. By contrast, although Japan more than doubled its renewable output to 26%, its pace of growth lagged behind the European countries, leaving it with the smallest share in 2024.',
      bandDescriptors:
        'Band 8.0+ Task 1 criteria: Clear overview identifying both the universal upward trend and the divergence between the European nations and Japan; accurate selection and comparison of exact figures (16%->82%, 7%->58%, 3%->47%, 10%->26%); cohesive paragraphing and varied academic structures (e.g., passive/active voice, proportional multipliers).',
    },
    {
      id: 'writing-mock-01-task-2',
      taskNumber: 2,
      recommendedMinutes: 40,
      minimumWords: 250,
      prompt:
        'Some people believe that governments should invest heavily in public transport infrastructure such as high-speed rail and metro networks, while others argue that funding should prioritise expanding electric-vehicle charging stations and modernising road networks.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
      sampleResponse:
        'As urban populations grow and nations seek to curb carbon emissions, policymakers face difficult choices regarding transport investment. While some advocate prioritising electric-vehicle (EV) charging networks and upgraded highways, others contend that large-scale public transit deserves the bulk of public funds. Although private electric mobility plays a useful supporting role, I believe governments should allocate the majority of infrastructure spending to public transport.\n\nProponents of investing in roads and EV infrastructure point out that private vehicles remain indispensable outside dense city centres. In rural and suburban regions, constructing underground rail lines is often financially unviable, leaving residents reliant on cars for commuting, healthcare, and commerce. Expanding rapid-charging networks directly reduces range anxiety and accelerates the transition away from petrol engines without requiring citizens to abandon the flexibility of door-to-door travel.\n\nNevertheless, focusing predominantly on private electric vehicles fails to address several systemic urban challenges. Replacing combustion cars with electric ones lowers tailpipe emissions, yet it does nothing to alleviate severe traffic congestion, road fatalities, or the vast urban space consumed by motorways and parking lots. High-capacity rail and metro systems, by contrast, move tens of thousands of passengers per hour using a fraction of the energy and land per capita. Furthermore, affordable public transit promotes social equity by guaranteeing reliable mobility for low-income households, students, and older citizens who cannot afford to purchase an electric car.\n\nIn conclusion, while targeted subsidies for EV charging are sensible in sparsely populated areas, public transport yields far broader environmental, economic, and social returns. Governments should therefore place mass transit at the heart of national transport strategy.',
      bandDescriptors:
        'Band 8.0+ Task 2 criteria: Fully addresses both perspectives with balanced, well-extended arguments and presents a clear, consistent personal position throughout; logical paragraph progression with natural cohesive devices; precise topic-specific vocabulary (range anxiety, tailpipe emissions, social equity, per capita); wide range of complex clauses with rare errors.',
    },
  ],
  createdAt: '2026-03-01T00:00:00.000Z',
  updatedAt: '2026-03-01T00:00:00.000Z',
};
