import type { SpeakingTest } from '../types/ielts';

export const SAMPLE_SPEAKING_TEST_1: SpeakingTest = {
  id: 'ielts-speaking-sample-01',
  module: 'speaking',
  variant: 'academic',
  title: 'Speaking Practice Set 1: Urban Spaces & Lifelong Learning',
  sourceLabel: 'Official Format Speaking Pack',
  status: 'published',
  durationMinutes: 14,
  totalQuestions: 9,
  part1: {
    topic: 'Hometown & Daily Routines',
    questions: [
      {
        id: 'sp1-q1',
        text: 'What do you appreciate most about the neighbourhood or city where you currently live?',
        sampleAnswer:
          'What stands out most to me is how walkable my neighbourhood is. Even though it sits near a busy commercial avenue, there are tree-lined side streets, a small bookshop on the corner, and a riverside path where residents jog in the evenings, so daily errands feel calm rather than rushed.',
      },
      {
        id: 'sp1-q2',
        text: 'Has your daily schedule changed noticeably over the last two years?',
        sampleAnswer:
          'Yes, quite significantly. A couple of years ago I used to commute across town during peak hours, which left very little energy for study. Nowadays I batch my focused work early in the morning before midday, which keeps my evenings clear for reading and exercise.',
      },
      {
        id: 'sp1-q3',
        text: 'Do you prefer spending free time outdoors in parks or indoors at cafes and libraries?',
        sampleAnswer:
          'It honestly depends on the weather and my mood, though I lean toward outdoor parks whenever it is mild. Getting away from screens for an hour in green space resets my concentration far better than sitting inside a noisy cafe.',
      },
    ],
  },
  part2: {
    cueCardTitle: 'Describe a quiet public place where you enjoy reading, studying, or reflecting.',
    prompts: [
      'Where this place is located and how you first discovered it',
      'What the atmosphere and surroundings are like',
      'What you usually do when you spend time there',
      'And explain why this particular place helps you focus or relax',
    ],
    closingInstruction:
      'You will have 1 minute to prepare your notes and 1 to 2 minutes to speak on this topic.',
    prepSeconds: 60,
    speakSeconds: 120,
    sampleResponse:
      'A quiet place I return to whenever I need deep concentration is the upper reading room of our municipal library, which sits right behind the botanical gardens downtown. I first stumbled across it three years ago while sheltering from a sudden downpour, and I was immediately struck by how calm it felt compared with the street outside.\n\nArchitecturally, the room has tall arched windows overlooking mature oak trees, so natural daylight fills the timber desks throughout the afternoon without harsh glare. Most visitors come there to study or read newspapers, which creates an unspoken agreement to keep noise to an absolute minimum—all you really hear is the occasional turning of pages or rain tapping on the glass.\n\nWhenever I visit on Saturday mornings, I leave my phone in my bag, bring a notebook and two reference books, and spend about ninety minutes outlining essays or reviewing difficult reading passages. The reason it works so well for me is psychological as much as physical: stepping into a space dedicated purely to quiet thought signals to my brain that distractions are off limits, so I get twice as much done in half the time.',
  },
  part3: {
    topic: 'Public Spaces, Urban Architecture & Attention',
    questions: [
      {
        id: 'sp3-q1',
        text: 'Why do modern cities sometimes struggle to preserve quiet, non-commercial public spaces?',
        sampleAnswer:
          'I think the primary pressure comes from urban land values. City councils face tight budgets, so plots in central districts are frequently leased to retail developments or high-density offices that generate immediate tax revenue, whereas parks and public libraries offer long-term civic benefits that are harder to quantify on a balance sheet.',
      },
      {
        id: 'sp3-q2',
        text: 'Do you think digital devices have changed the way young people use libraries and study spaces?',
        sampleAnswer:
          'Undoubtedly. Rather than browsing physical shelves, students now bring laptops and treat libraries as quiet co-working hubs with reliable power and Wi-Fi. At the same time, constant notifications mean that even in a silent room, maintaining genuine deep attention requires deliberate boundaries.',
      },
      {
        id: 'sp3-q3',
        text: 'How might urban planners design neighbourhoods in the future to support mental wellbeing?',
        sampleAnswer:
          'Progressive planners are already moving toward mixed-use, fifteen-minute neighbourhoods where pocket parks, pedestrian plazas, and shaded footpaths sit within a short walk of housing. Reducing through-traffic and adding natural greenery measurably lowers ambient noise and encourages everyday social connection.',
      },
    ],
  },
  rubricNotes:
    'Band 9 Performance Markers: Speak naturally at a steady pace without rehearsed filler phrases, extend Part 1 answers to 2–3 natural sentences, organize Part 2 using clear temporal signposts, and support Part 3 arguments with concrete examples and balanced contrasts.',
  createdAt: '2026-01-10T00:00:00.000Z',
  updatedAt: '2026-01-10T00:00:00.000Z',
};
