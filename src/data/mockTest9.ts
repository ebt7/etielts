import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_9: ReadingTest = {
  "id": "ielts-reading-test-9",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 9",
  "sourceLabel": "Batch 1 PDFs (Ballet, Sleeping on the Job, Synaesthesia)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t9-passage-1",
      "partNumber": 1,
      "title": "A Brief History of Ballet",
      "subtitle": "Classical ballet on pointe",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t9-p1-a",
          "label": "A",
          "text": "Ballet originated in the Italian Renaissance of the 15th century. The nobility were treated to extravagant events, especially wedding celebrations, where dancing and music created a detailed and fascinating spectacle. Dancing masters taught the dance steps to the nobility, who participated in the performances. In the 16th century Catherine de Medici, an Italian noblewoman, wife of the king of France and a great patron of the arts, began to fund ballet in the French court. Her elaborate festivals encouraged the growth of ballet de cour, a programme that included dance, costume, song, music and poetry. A century later, King Louis XIV helped to popularise and standardise the ballet. A passionate dancer, he performed many roles himself, including that of the Sun King in Ballet de la Nuit. His love of ballet raised it from a hobby for amateurs to a skill requiring professional training."
        },
        {
          "id": "t9-p1-b",
          "label": "B",
          "text": "By 1661, a dance academy had opened in Paris, and in 1681 ballet moved to the stage. The French opera Le Triomphe de L'Amour incorporated ballet elements in its performance, creating a long-standing opera-ballet tradition in France. In the mid-18th century, however, French ballet master Jean Georges Noverre rebelled against the artifice of opera-ballet, believing that ballet could stand on its own as an art form. His idea — that ballet should contain expressive dramatic movement, and this should reveal relationships between characters — introduced the ballet d'action, a dramatic style of ballet that features a narrative. Noverre's work is considered the forerunner to the narrative ballets of the 19th century."
        },
        {
          "id": "t9-p1-c",
          "label": "C",
          "text": "Early classical ballets such as Giselle explored the world of spirits and magic, and often showed women as passive and fragile. These themes are reflected in the ballets of the time which are called romantic ballets. This is the period which dancing on tiptoe, known as pointe work, became the normal style for the ballerina. The romantic tutu, a calf-length, full skirt, was also introduced at this time."
        },
        {
          "id": "t9-p1-d",
          "label": "D",
          "text": "By the 19th century the popularity of ballet had soared in Russia and by the end of that century its composers and choreographers — who designed the movements and steps the dancers took — had taken the art form to new levels. The Nutcracker and The Sleeping Beauty, as choreographed by Marius Petipa, represent classical ballet in its grandest form. The primary purpose of Russian ballet in this period was to display classical technique such as pointe work, high leg lifts and precision of movement. Complicated sequences that drew attention to demanding steps, leaps and turns were choreographed into the story. The classical tutu, much shorter and stiffer than the romantic tutu, was introduced in the second half of the century to reveal a ballerina's legs and emphasise the skill of her footwork. George Balanchine is considered by many to be the greatest innovator of the contemporary \"plotless\" ballet, with no definite story line. Its purpose is to use movement to express the music and to depict human emotions. Today, the ballet takes many forms. Classical approaches, traditional stories and contemporary choreographic innovations blend together to produce the character of modern ballet."
        },
        {
          "id": "t9-p1-e",
          "label": "E",
          "text": "Despite all the changes which ballet has undergone, pointe shoes, which were first worn in the 1830s, have remained the key ballet equipment. Specially made to allow ballerinas to dance on tiptoe, they create an illusion of lightness and even give a sense that the ballerina is floating on air. While they look very delicate, pointe shoes are, in fact, quite the opposite. The tip of the shoe is a rigid box made of densely packed layers of fabric, cardboard or paper which has been hardened by glue. The box needs to be extremely sturdy since the entire weight of the dancer's body is balanced on it. The rest of the shoe is made of leather, cotton and satin, and each shoe is hand- made to fit a dancer's specifications, which means that you'll never see two pairs that are identical. Sometimes, men will also wear pointe shoes, usually for comedic effect, but male dancers usually wear a leather or canvas slipper with a soft sole, which provides flexibility when jumping."
        },
        {
          "id": "t9-p1-f",
          "label": "F",
          "text": "Each time a ballerina gets a new pair of pointe shoes, she has to break them in. This is done by pounding the box of the shoe with a hammer to soften it. Dancers also sew on ribbons and elastic to hold their shoes in place. Despite this time-consuming preparation, the shoes may only last for one performance, or even part of a performance, depending on the difficulty of the ballet. In the course of a single season, a professional ballerina can go through 100-120 pairs of pointe shoes."
        }
      ],
      "questionGroups": [
        {
          "id": "t9-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 7
          },
          "type": "true_false_not_given",
          "title": "Questions 1–7: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
          "questions": [
            {
              "number": 1,
              "prompt": "The first form of ballet was designed as entertainment for Italian society's upper classes.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "A",
              "explanation": "Paragraph A states ballet originated in the 15th-century Italian Renaissance where the nobility were treated to extravagant events."
            },
            {
              "number": 2,
              "prompt": "The Ballet de la Nuit was Louis XIV's favourite ballet.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "A",
              "explanation": "Paragraph A notes he performed the role of the Sun King in Ballet de la Nuit, but does not state it was his favourite."
            },
            {
              "number": 3,
              "prompt": "The strong link between ballet and opera was challenged in mid-18th century France.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B states French ballet master Jean Georges Noverre rebelled against the artifice of opera-ballet in the mid-18th century."
            },
            {
              "number": 4,
              "prompt": "In the first half of the 19th century the majority of ballet dancers were women.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "C",
              "explanation": "Paragraph C describes how women were depicted in romantic ballets, not the proportion of female dancers."
            },
            {
              "number": 5,
              "prompt": "Choreographers in 19th-century Russia were mostly interested in telling a story.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "D",
              "explanation": "Paragraph D mentions displaying classical technique as the primary purpose, without stating whether choreographers were mostly interested in storytelling."
            },
            {
              "number": 6,
              "prompt": "The classical tutu was very popular with ballerinas when it was first introduced.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "D",
              "explanation": "Paragraph D states when and why the classical tutu was introduced, not whether ballerinas liked it."
            },
            {
              "number": 7,
              "prompt": "George Balanchine began his ballet career in New York.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "D",
              "explanation": "Paragraph D praises Balanchine as an innovator of plotless ballet, without mentioning New York or where his career began."
            }
          ]
        },
        {
          "id": "t9-p1-g2",
          "questionRange": {
            "start": 8,
            "end": 13
          },
          "type": "note_completion",
          "title": "Questions 8–13: Note Completion",
          "instructions": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": true,
            "instructionText": "ONE WORD AND/OR A NUMBER"
          },
          "structuredTemplate": {
            "heading": "Pointe Shoes",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "First worn in the 1830s",
                  "Make it seem as if the dancer is {{q:8}} on air rather than dancing",
                  "Shoes are {{q:9}} in appearance, but this is misleading",
                  "In the tip, layers of fabric, cardboard or paper form a rigid {{q:10}}",
                  "{{q:11}} is used to make the materials tougher",
                  "No two pairs are identical",
                  "A {{q:12}} is used to prepare shoes for dancing",
                  "Dancers attach ribbons or elastic to their shoes",
                  "A ballerina can wear up to {{q:13}} pairs in one season"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 8,
              "prompt": "Make it seem as if the dancer is ___ on air rather than dancing",
              "acceptedAnswers": [
                "floating"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 9,
              "prompt": "Shoes are ___ in appearance, but this is misleading",
              "acceptedAnswers": [
                "delicate"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 10,
              "prompt": "In the tip, layers of fabric, cardboard or paper form a rigid ___",
              "acceptedAnswers": [
                "box"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 11,
              "prompt": "___ is used to make the materials tougher",
              "acceptedAnswers": [
                "glue"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 12,
              "prompt": "A ___ is used to prepare shoes for dancing",
              "acceptedAnswers": [
                "hammer"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 13,
              "prompt": "A ballerina can wear up to ___ pairs in one season",
              "acceptedAnswers": [
                "120"
              ],
              "evidenceParagraph": "F"
            }
          ]
        }
      ]
    },
    {
      "id": "t9-passage-2",
      "partNumber": 2,
      "title": "Sleeping on the Job",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t9-p2-a",
          "label": "A",
          "text": "Can curling up under your desk, or in a purpose-built sleep pod, for a 10-minute sleep improve your performance at work? There are times, typically in the afternoon, when many office workers experience a feeling of tiredness and may even drift off to sleep in front of their computers. Many workplaces consider artificial stimulation, provided by coffee or a chocolate bar, more acceptable than a short sleep when attempting to combat this daytime sleepiness."
        },
        {
          "id": "t9-p2-b",
          "label": "B",
          "text": "However, there is considerable evidence that trying to work during a spell of daytime drowsiness can be costly. \"Workplace accidents and errors peak at the same time that our circadian rhythms (sleep-wake cycle) cause a drop in alertness,\" says Dr. Gerard Kennedy, a sleep specialist based in Melbourne, Australia. \"That's between about two and five pm,\" he says. These biologically based downturns in alertness are natural and occur even if you've had a good night's sleep. Most workers simply continue during the after-lunch decline or reach for the nearest energiser: a strong coffee, a can of high caffeine soft drink, a cigarette or some secretly stored chocolate in the top drawer."
        },
        {
          "id": "t9-p2-c",
          "label": "C",
          "text": "However, a growing number of workers are taking very short sleeps, or \"power naps\" instead. \"Research shows that a nap can improve your mood and productivity, alleviate tiredness, increase alertness and reduce errors at work,\" says Kennedy. \"A nap as brief as 10 minutes will produce these results.\""
        },
        {
          "id": "t9-p2-d",
          "label": "D",
          "text": "It seems that the length of the nap is significant. Professor Leon Lack, from the School of Psychology at Adelaide's Flinders University, has compared 5-, 10-, 20- and 30-minute naps; he measured sleepiness, reaction time and cognitive performance before and immediately after a nap and again during the next three hours. \"The 5-minute nap delivered very few benefits,\" says Lack. \"The 20- and 30-minute naps produced improvements but the subjects took at least half an hour to wake up completely.\" Lack explains that the longer the sleep, the deeper it is, which can lead to a feeling called sleep inertia. \"The 10-minute nap delivered immediate benefits that lasted for two to three hours, including a small but significant increase in alertness.\""
        },
        {
          "id": "t9-p2-e",
          "label": "E",
          "text": "But how can just 10 minutes of sleep be ensured, when not in lab conditions? Most people take 5 to 10 minutes to fall asleep so they need to lie down for a total of 20 minutes to allow for 10 to 15 minutes of sleep. First, we need to change our attitudes to rest."
        },
        {
          "id": "t9-p2-f",
          "label": "F",
          "text": "Australians work an average of 1811 hours each year, according to 2005 figures from the Organisation for Economic Co-operation and Development (OECD). This is the fifth highest figure from 20 nations surveyed. In addition, Dr. Kennedy stated that 9% of 20- to 30-year-olds and 16% of 30- to 50-year-olds are reporting sleeping problems. But in Australia, a culture where doing anything at all is considered better than doing nothing, lying down for a while—in the face of deadlines and urgent requests—is regarded as unacceptable by most companies."
        },
        {
          "id": "t9-p2-g",
          "label": "G",
          "text": "Some companies, however, are listening to experts who advise on ways to help employees take quick naps. Both low- and high-tech napping methods are available for those who want to try. Low-tech napping can include the use of a basic relaxation room, or, in the case of the strategic public relations firm Wordplay, a 'CushoBed'. This combination of a very large cushion and a couch provides Wordplay's staff with a comfortable place to curl up for a short sleep."
        },
        {
          "id": "t9-p2-h",
          "label": "H",
          "text": "Then there's the high-tech 'TechnoSnooze,' an up-market sleeping pod that arrived in Australia from New York earlier this year, and which has been leased out to several companies on trial, including advertising agencies State Right Australia and Instant Publicity. Looking like a space-age reclining armchair, the TechnoSnooze has a rounded hood that lowers over the head and headphones that play relaxation music. The pod inclines forward to allow for easy entry, then reclines so that the user's feet are slightly elevated. This promotes blood circulation and reduces pressure on the lower back. After 20 minutes, the pod vibrates gently to wake you."
        },
        {
          "id": "t9-p2-i",
          "label": "I",
          "text": "Harry Baker, the managing director of another large company, doesn't need such a high-tech approach. He makes good use of his media company's meditation room, which includes quiet music, candles, and incense. He encourages his staff to use it too. 'Napping is a good idea,' says Baker. 'It's like a traffic signal that slows down your brain.'"
        },
        {
          "id": "t9-p2-j",
          "label": "J",
          "text": "However, employees need strong workplace support from their bosses and co-workers to feel they have permission for a mini-sleep as a regular part of their working day. 'Workplace napping made a huge amount of sense to me very quickly, and I assumed the idea would sell itself, but that wasn't always the case,' says Kevin Hopkins from State Right Australia, which trialled pod-style napping for a month. 'For napping to be beneficial, you need to ensure good briefing of the managers so they are clear about the positive outcomes and are equipped to endorse, role-model, and support staff, since staff will usually take their lead from managers.'"
        },
        {
          "id": "t9-p2-k",
          "label": "K",
          "text": "He says staff response was positive: 43% of those who booked themselves in for a pod nap said they felt 'good' and 21% 'excellent' afterwards."
        }
      ],
      "questionGroups": [
        {
          "id": "t9-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 17
          },
          "type": "true_false_not_given",
          "title": "Questions 14–17: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 2? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 14,
              "prompt": "The majority of mistakes in the workplace occur in the afternoon.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B quotes Dr. Gerard Kennedy: workplace accidents and errors peak between 2 and 5 pm."
            },
            {
              "number": 15,
              "prompt": "A five-minute nap is enough to reduce errors at work.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "D",
              "explanation": "Paragraph D states the 5-minute nap delivered very few benefits, while 10 minutes produced improvements."
            },
            {
              "number": 16,
              "prompt": "People who work long hours are more likely to experience sleeping problems.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "F",
              "explanation": "Paragraph F mentions working hours and sleeping problems separately without linking them causally."
            },
            {
              "number": 17,
              "prompt": "Doing nothing is considered acceptable in Australian culture.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "F",
              "explanation": "Paragraph F states doing anything at all is considered better than doing nothing in Australia."
            }
          ]
        },
        {
          "id": "t9-p2-g2",
          "questionRange": {
            "start": 18,
            "end": 23
          },
          "type": "note_completion",
          "title": "Questions 18–23: Complete the Table",
          "instructions": "Complete the table below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN TWO WORDS AND/OR A NUMBER"
          },
          "structuredTemplate": {
            "heading": "Workplace Napping Facilities",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "CushoBed (Used by: Wordplay)",
                "lines": [
                  "Blends features of a giant {{q:18}} and a sofa"
                ]
              },
              {
                "subheading": "TechnoSnooze (Used by: State Right Australia)",
                "lines": [
                  "An ultra-modern lounger with a {{q:19}} at the top",
                  "Lessens stress on the {{q:20}}",
                  "Allows you to sleep for a maximum of {{q:21}}"
                ]
              },
              {
                "subheading": "Harry Baker",
                "lines": [
                  "Where nap takes place: {{q:22}}",
                  "A sweet-smelling room with subtle lighting and background {{q:23}}"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 18,
              "prompt": "CushoBed — Blends features of a giant ___ and a sofa",
              "acceptedAnswers": [
                "cushion"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 19,
              "prompt": "TechnoSnooze — An ultra-modern lounger with a ___ at the top",
              "acceptedAnswers": [
                "rounded hood"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 20,
              "prompt": "TechnoSnooze — Lessens stress on the ___",
              "acceptedAnswers": [
                "lower back"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 21,
              "prompt": "TechnoSnooze — Allows you to sleep for a maximum of ___",
              "acceptedAnswers": [
                "20 minutes"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 22,
              "prompt": "Where nap takes place (Used by Harry Baker)",
              "acceptedAnswers": [
                "meditation room"
              ],
              "evidenceParagraph": "I"
            },
            {
              "number": 23,
              "prompt": "A sweet-smelling room with subtle lighting and background ___",
              "acceptedAnswers": [
                "quiet music"
              ],
              "evidenceParagraph": "I"
            }
          ]
        },
        {
          "id": "t9-p2-g3",
          "questionRange": {
            "start": 24,
            "end": 26
          },
          "type": "short_answer",
          "title": "Questions 24–26: Short-Answer Questions",
          "instructions": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "wordLimit": {
            "maxWords": 3,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN THREE WORDS"
          },
          "questions": [
            {
              "number": 24,
              "prompt": "To what does Harry Baker compare napping?",
              "acceptedAnswers": [
                "a traffic signal",
                "traffic signal"
              ],
              "evidenceParagraph": "I"
            },
            {
              "number": 25,
              "prompt": "Apart from their superiors, who do workers need consent from if they are to feel comfortable taking a nap at work?",
              "acceptedAnswers": [
                "co-workers",
                "coworkers"
              ],
              "evidenceParagraph": "J"
            },
            {
              "number": 26,
              "prompt": "What do managers need to understand before they can support their staff in “sleeping on the job”?",
              "acceptedAnswers": [
                "the positive outcomes",
                "positive outcomes"
              ],
              "evidenceParagraph": "J"
            }
          ]
        }
      ]
    },
    {
      "id": "t9-passage-3",
      "partNumber": 3,
      "title": "Synaesthesia",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t9-p3-a",
          "label": "A",
          "text": "Imagine a page with a square box in the middle. The box is lined with rows of the number 5, repeated over and over. All of the 5s are identical in size, font and colour, and equally distributed across the box. There is, however, a trick: among those 5s, hiding in plain sight is a single, capital letter S. Almost the same in shape, it is impossible to spot without straining your eyes for a good few minutes. Unless that is, you are a grapheme – colour synaesthete – a person who sees each letter and number in different colours. With all the 5s painted in one colour and the rogue S painted in another, a grapheme – colour synaesthete will usually only need a split second to identify the latter."
        },
        {
          "id": "t9-p3-b",
          "label": "B",
          "text": "Synaesthesia, loosely translated as “senses coming together” from the Greek words syn (“with”) and aesthesis (“sensation”), is an interesting neurological phenomenon that causes different senses to be combined. This might mean that words have a particular taste (for example, the word “door” might taste like bacon), or that certain smells produce a particular colour. It might also mean that each letter and number has its own personality-the letter A might be perky, the letter B might be shy and self-conscious, etc. Some synaesthetes might even experience other people’s sensations, for example feeling pain in their chest when they witness a film character gets shot. The possibilities are endless: even though synaesthesia is believed to affect less than 5% of the general population, at least 60 different combinations of senses have been reported so far. What all these sensory associations have in common is that they are all involuntary and impossible to repress and that they usually remain quite stable over time."
        },
        {
          "id": "t9-p3-c",
          "label": "C",
          "text": "Synaesthesia was first documented in the early 19th century by German physician Georg Sachs, who dedicated two pages of his dissertation on his own experience with the condition. It wasn’t, however, until the mid-1990s that empirical research proved its existence when Professor Simon Baron-Cohen and his colleagues used fMRls on six synaesthetes and discovered that the parts of the brain associated with vision were active during auditory stimulation, even though the subjects were blindfolded."
        },
        {
          "id": "t9-p3-d",
          "label": "D",
          "text": "What makes synaesthesia a particularly interesting condition is that it isn’t an illness at all. If anything, synaesthetes often report feeling sorry for the rest of the population, as they don’t have the opportunity to experience the world in a multisensory fashion like they do. Very few drawbacks have been described, usually minimal: for instance, some words might have an unpleasant taste (imagine the word “hello” tasting like spoilt milk), while some synaesthetes find it distressing when they encounter people with names which don’t reflect their personality (imagine meeting a very interesting person named “Lee”, when the letter E has a dull or hideous colour for you-or vice versa). Overall, however, synaesthesia is widely considered more of a blessing than a curse and it is often linked to intelligence and creativity, with celebrities such as Lady Gaga and Pharrell Williams claiming to have it."
        },
        {
          "id": "t9-p3-e",
          "label": "E",
          "text": "Another fascinating side of synaesthesia is the way it could potentially benefit future generations. In a 2013 study, Dr Witthof and Dr Winawer discovered that grapheme-colour synaesthetes who had never met each other before experienced strikingly similar pairings between graphemes and colours-pairings which were later traced back to a popular set of Fischer-Price magnets that ten out of eleven participants distinctly remembered possessing as children. This was particularly peculiar as synaesthesia is predominantly considered to be a hereditary condition, and the findings suggested that a synaesthete’s environment might play a determining role in establishing synaesthetic associations. If that was true, researchers asked, then might it not be possible that synaesthesia can actually be taught?"
        },
        {
          "id": "t9-p3-f",
          "label": "F",
          "text": "As it turns out, the benefits of teaching synaesthesia would be tremendous. According to research conducted by Dr Clare Jonas at the University of East London, teaching people to create grapheme-colour associations the same way as a synaesthete may have the possibility to improve cognitive function and memory. As she put it, ‘one possibility is guarding against cognitive decline in older people-using synaesthesia in the creation of mnemonics to remember things such as shopping lists.’ To that end, researchers in the Netherlands have already begun developing a web browser plug-in that will change the colours of certain letters. Rothen and his colleagues corroborate the theory: in a paper published in 2011, they suggest that synaesthesia might be more than a hereditary condition, as the non-synaesthetic subjects of their study were able to mimic synaesthetic associations long after leaving the lab."
        },
        {
          "id": "t9-p3-g",
          "label": "G",
          "text": "There is obviously still a long way to go before we can fully understand synaesthesia and what causes it. Once we do, however, it might not be too long before we find out how to teach non-synaesthetes how to imitate its symptoms in a way that induces the same benefits 4.4% of the world’s population currently enjoy."
        }
      ],
      "questionGroups": [
        {
          "id": "t9-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 33
          },
          "type": "matching_information",
          "title": "Questions 27–33: Matching Information",
          "instructions": "The reading passage has 7 paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter, A–G.",
          "allowReuseOptions": true,
          "sharedOptions": [
            {
              "key": "A",
              "text": "Paragraph A"
            },
            {
              "key": "B",
              "text": "Paragraph B"
            },
            {
              "key": "C",
              "text": "Paragraph C"
            },
            {
              "key": "D",
              "text": "Paragraph D"
            },
            {
              "key": "E",
              "text": "Paragraph E"
            },
            {
              "key": "F",
              "text": "Paragraph F"
            },
            {
              "key": "G",
              "text": "Paragraph G"
            }
          ],
          "questions": [
            {
              "number": 27,
              "prompt": "some of the disadvantages related to synaesthesia",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 28,
              "prompt": "what scientists think about synaesthesia's real-life usefulness",
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 29,
              "prompt": "a prediction for the future of synaesthesia",
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 30,
              "prompt": "an example of how grapheme-colour synaesthesia works",
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 31,
              "prompt": "a brief history of synaesthesia",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 32,
              "prompt": "some of the various different types of synaesthesia",
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 33,
              "prompt": "information about a study that suggests synaesthetic symptoms aren't arbitrary",
              "acceptedAnswers": [
                "E"
              ],
              "evidenceParagraph": "E"
            }
          ]
        },
        {
          "id": "t9-p3-g2",
          "questionRange": {
            "start": 34,
            "end": 37
          },
          "type": "true_false_not_given",
          "title": "Questions 34–37: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 3? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 34,
              "prompt": "There are 60 different types of synaesthesia.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B states \"at least 60 different combinations of senses have been reported so far.\""
            },
            {
              "number": 35,
              "prompt": "Before Professor Simon Baron-Cohen's research, synaesthesia was thought to be a myth.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 36,
              "prompt": "A lot of celebrities are affected by synaesthesia.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 37,
              "prompt": "Most scientists believe that synaesthesia runs in families.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "E",
              "explanation": "Paragraph E notes synaesthesia is \"predominantly considered to be a hereditary condition\"."
            }
          ]
        },
        {
          "id": "t9-p3-g3",
          "questionRange": {
            "start": 38,
            "end": 40
          },
          "type": "summary_completion",
          "title": "Questions 38–40: Summary Completion",
          "instructions": "Complete the summary. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Summary",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Synaesthesia is a unique neurological condition that causes different senses to get mixed.",
                  "Recent research has suggested that teaching synaesthesia to non-synaesthetes can enhance {{q:38}} and guard against the deterioration of cognitive {{q:39}}.",
                  "Unfortunately, it might be a while before we come up with a beneficial way to {{q:40}} it to the general population."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 38,
              "prompt": "enhance ___",
              "acceptedAnswers": [
                "memory"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 39,
              "prompt": "guard against the deterioration of cognitive ___",
              "acceptedAnswers": [
                "function"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 40,
              "prompt": "a beneficial way to ___ it to the general population",
              "acceptedAnswers": [
                "teach"
              ],
              "evidenceParagraph": "G"
            }
          ]
        }
      ]
    }
  ]
};
