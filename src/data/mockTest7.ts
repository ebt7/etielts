import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_7: ReadingTest = {
  "id": "ielts-reading-test-7",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 7",
  "sourceLabel": "newpassages.pdf (Reading Test 1)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-13T23:45:00.000Z",
  "updatedAt": "2026-12-13T23:45:00.000Z",
  "passages": [
    {
      "id": "t7-passage-1",
      "partNumber": 1,
      "title": "The Hidden Architecture of Honeybee Societies",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t7-p1-1",
          "text": "At first glance, a honeybee hive appears to be a chaotic frenzy of buzzing wings and frantic movement. However, strip away the outer layer of noise, and you will find one of the most highly organized biological systems on Earth. A honeybee colony acts not as a collection of thousands of individuals, but as a single \"superorganism,\" where the colony as a whole possesses intelligence and capabilities far exceeding the sum of its parts. This success is driven by an intricate social structure, sophisticated communication, and architectural engineering that rivals human design."
        },
        {
          "id": "t7-p1-2",
          "text": "The foundation of the colony's success lies in its physical home: the honeycomb. For centuries, mathematicians and engineers have marveled at the hexagonal structure of the comb. Ancient Greek scholars suspected that the hexagonal shape was chosen because it allows for the storage of the maximum amount of honey with the minimum amount of beeswax. Modern analysis has confirmed this. Wax is metabolically expensive for bees to produce; they must consume approximately eight ounces of honey to produce just one ounce of wax. By building cells in the shape of perfect hexagons, bees ensure that every ounce of wax is used efficiently, creating a structure that is light, incredibly strong, and devoid of wasted space."
        },
        {
          "id": "t7-p1-3",
          "text": "Within this wax metropolis, the colony is governed by a strict division of labor known as age polyethism. Unlike human societies where career paths are often chosen based on talent or preference, a worker bee's role is dictated almost entirely by her age. When a worker bee first emerges from her cell, she is young and weak, so her first job is cleaning the nursery cells to prepare them for new eggs. As she ages and her glands develop, she becomes a \"nurse bee,\" feeding the developing larvae. Around the second week of life, her wax-producing glands mature, and she moves to construction duties, building and repairing the comb. Finally, in the last phase of her life, she takes on the most dangerous task: foraging outside the hive for nectar and pollen. This age-based progression ensures that the most experienced—and expendable—members of the colony face the external risks, preserving the younger generation within the safety of the hive."
        },
        {
          "id": "t7-p1-4",
          "text": "Coordinating these thousands of workers requires a communication system of stunning complexity. While bees use chemical signals called pheromones to convey alarm or identify the queen, their most famous method of information transfer is the \"waggle dance.\" Discovered by Austrian ethologist Karl von Frisch, this behavior allows a scout bee to tell her sisters the exact distance and direction of a food source. By vibrating her abdomen and running in a figure-eight pattern, the dancer translates the location of the flowers relative to the position of the sun. The duration of the \"waggle\" run indicates the distance, while the angle of the dance conveys the direction. It is a symbolic language that allows the colony to exploit resources miles away with military precision."
        },
        {
          "id": "t7-p1-5",
          "text": "Perhaps the most remarkable feat of the honeybee colony is its ability to regulate its own environment. Honeybee larvae are extremely sensitive to temperature and must be kept at a precise 33°C to 36°C to develop correctly. In the heat of summer, the hive can easily overheat. To combat this, workers act as living air conditioners. They fetch water and deposit it around the hive, then line up at the entrance and fan their wings to create airflow, causing evaporative cooling. Conversely, in the depths of winter, the bees form a tight cluster around the queen and the brood. They detach their wing muscles and vibrate their thoraxes—shivering—to generate body heat. Through this collective effort, the center of the cluster remains a tropical 35°C, even if the temperature outside drops well below freezing."
        },
        {
          "id": "t7-p1-6",
          "text": "This ability to control their internal climate has allowed honeybees to colonize a vast range of environments, from tropical rainforests to the edges of the Arctic Circle. They are not merely passive inhabitants of their ecosystem but active engineers of their own survival. The \"chaos\" of the hive is, in reality, a masterclass in efficiency, cooperation, and biological architecture."
        }
      ],
      "questionGroups": [
        {
          "id": "t7-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 6
          },
          "type": "true_false_not_given",
          "title": "Questions 1–6: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Write TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 1,
              "prompt": "Ancient Greek scholars were the first to prove mathematically that hexagons are the most efficient shape for honeycomb.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 2,
              "prompt": "Bees need to consume a large amount of honey in order to produce a small amount of beeswax.",
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 3,
              "prompt": "A worker bee's role in the hive is primarily determined by her physical size.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 4,
              "prompt": "Foraging is considered the riskiest job for a worker bee.",
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 5,
              "prompt": "The waggle dance is performed by the queen to direct workers to food sources.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 6,
              "prompt": "Honeybees are able to survive in extremely cold climates by hibernating individually in the soil.",
              "acceptedAnswers": [
                "FALSE"
              ]
            }
          ]
        },
        {
          "id": "t7-p1-g2",
          "questionRange": {
            "start": 7,
            "end": 13
          },
          "type": "summary_completion",
          "title": "Questions 7–13: Summary Completion",
          "instructions": "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "The Working Life of a Honeybee",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "The organization of a honeybee colony is based on a system called {{q:7}}, where tasks are assigned according to the age of the bee. A newly hatched worker begins her life with the task of {{q:8}} to ensure they are ready for new eggs.",
                  "As the bee gets older, physical changes allow her to take on different roles. When her glands develop, she works as a {{q:9}}, responsible for feeding the larvae. Later, she participates in {{q:10}} duties, which involve creating and fixing the honeycomb using wax.",
                  "The final stage of a worker's life is spent {{q:11}} outside the hive. This system is beneficial because it keeps the younger bees safe while the older bees face external dangers. Throughout this process, the colony also maintains a stable environment. In winter, bees create a {{q:12}} and vibrate their muscles to produce {{q:13}}, ensuring the survival of the queen and brood."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 7,
              "prompt": "Summary blank 7",
              "acceptedAnswers": [
                "AGE POLYETHISM"
              ]
            },
            {
              "number": 8,
              "prompt": "Summary blank 8",
              "acceptedAnswers": [
                "CLEANING",
                "CLEANING CELLS"
              ]
            },
            {
              "number": 9,
              "prompt": "Summary blank 9",
              "acceptedAnswers": [
                "NURSE BEE"
              ]
            },
            {
              "number": 10,
              "prompt": "Summary blank 10",
              "acceptedAnswers": [
                "CONSTRUCTION"
              ]
            },
            {
              "number": 11,
              "prompt": "Summary blank 11",
              "acceptedAnswers": [
                "FORAGING"
              ]
            },
            {
              "number": 12,
              "prompt": "Summary blank 12",
              "acceptedAnswers": [
                "CLUSTER",
                "TIGHT CLUSTER"
              ]
            },
            {
              "number": 13,
              "prompt": "Summary blank 13",
              "acceptedAnswers": [
                "BODY HEAT"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t7-passage-2",
      "partNumber": 2,
      "title": "THE GLOBAL RISE OF MEGACITIES: PEAKS, PLATEAUS, AND THE SECOND CITY BOOM",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t7-p2-1",
          "text": "Megacities, defined by the United Nations as urban agglomerations exceeding ten million inhabitants, have long dominated the imagination, symbolizing the zenith of civilization, opportunity, and technological prowess. For the last half-century, they have been the engines of the global economy, growing from just two cities of this size to over twenty in the current era. Cities like London, New York, and Tokyo became synonymous with global finance and the future."
        },
        {
          "id": "t7-p2-2",
          "text": "However, the unchallenged dominance of the megacity appears to be reaching a plateau. Data over the last decade suggests a significant shift: the typical growth rate of the population within a megacity has slowed dramatically, from above eight percent in the 1980s to less than four percent recently, and this trend is expected to remain static over the next quarter century. The factors driving this slowdown are multifaceted. As cities grow past a critical threshold—estimated by some demographers to be around six million people—a tipping point is reached where the very success of the megacity begins to work against it."
        },
        {
          "id": "t7-p2-3",
          "text": "The primary issues are chronic overcrowding and exorbitant costs. The success of knowledge- based industries, particularly finance, in the 1990s led to soaring real estate prices. This created \"gated regions\" where the urban core and surrounding suburbs became unaffordable for all but the very wealthy."
        },
        {
          "id": "t7-p2-4",
          "text": "Furthermore, escalating traffic congestion leads to immense economic losses from time delays and fuel expenditure, with average commuting times doubling in some major metropolitan areas. These pressures create a situation where, despite the city centre remaining a prime location, the outlying areas become increasingly difficult to live and work in for the average citizen."
        },
        {
          "id": "t7-p2-5",
          "text": "A natural, though largely unexpected, outcome of this saturation has been the emergence of the \"Second City.\" These are smaller, often humbler metropolises, ranging from regional centres to exurbs (residential areas outside the suburbs of a town), which are now booming. Already, half the city dwellers in the world live in metropolitan areas with fewer than half a million residents. The world's smallest cities (under 500,000 people) and the next smallest (one million to five million people) are projected to show far higher growth rates than their mega-sized counterparts in the coming years."
        },
        {
          "id": "t7-p2-6",
          "text": "The success of these Second Cities hinges on their ability to offer the advantages of urban life without the severe disadvantages of the megacity. Technological decentralization is a key driver; new technologies allow booming service industries to leave expensive megacity premises and relocate to 'Rising Urban Stars' such as Dubai, Montpellier, and Cape Town. Crucial to this relocation is excellent transport infrastructure, especially links to larger commercial centres, and the presence of technical institutes and universities that supply the necessary skilled workforce. For example, the South Korean city of Goyang has become one of the fastest-growing in part due to its 30-minute subway link to Seoul."
        },
        {
          "id": "t7-p2-7",
          "text": "The long-term survival of all these urban hubs remains a critical concern, threatened by issues like structural deterioration, housing shortages, and air pollution, which are only exacerbated by explosive population growth. However, the future of global urbanisation may lie not in a few colossal giants, but in a vast, interconnected network of smaller, well-managed, and specialized urban centres."
        }
      ],
      "questionGroups": [
        {
          "id": "t7-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 20
          },
          "type": "short_answer",
          "title": "Questions 14–20: Short Answer",
          "instructions": "Answer the questions below using NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN TWO WORDS AND/OR A NUMBER"
          },
          "questions": [
            {
              "number": 14,
              "prompt": "What is the minimum population required for a city to be formally classified as a megacity by the UN?",
              "acceptedAnswers": [
                "TEN MILLION"
              ]
            },
            {
              "number": 15,
              "prompt": "How many megacities existed in the world approximately fifty years ago?",
              "acceptedAnswers": [
                "TWO"
              ]
            },
            {
              "number": 16,
              "prompt": "What was the typical percentage growth rate for a megacity in the 1980s?",
              "acceptedAnswers": [
                "EIGHT PERCENT"
              ]
            },
            {
              "number": 17,
              "prompt": "According to some demographers, what population size represents the critical tipping point for megacities?",
              "acceptedAnswers": [
                "SIX MILLION"
              ]
            },
            {
              "number": 18,
              "prompt": "Which type of industrial sector saw a significant increase in wealth in megacities during the 1990s?",
              "acceptedAnswers": [
                "FINANCE"
              ]
            },
            {
              "number": 19,
              "prompt": "What type of new transportation was instrumental in the growth of the French city of Montpellier?",
              "acceptedAnswers": [
                "HIGH-SPEED TRAIN"
              ]
            },
            {
              "number": 20,
              "prompt": "The city of Goyang in South Korea is linked to Seoul by what kind of public transport?",
              "acceptedAnswers": [
                "SUBWAY"
              ]
            }
          ]
        },
        {
          "id": "t7-p2-g2",
          "questionRange": {
            "start": 21,
            "end": 26
          },
          "type": "multiple_choice_single",
          "title": "Questions 21–26: Multiple Choice (Choose TWO Letters)",
          "instructions": "Choose TWO letters, A–E.",
          "questions": [
            {
              "number": 21,
              "prompt": "Questions 21 and 22: Which TWO factors are mentioned as being responsible for the slowdown in megacity population growth? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Government restrictions on new building developments."
                },
                {
                  "key": "B",
                  "text": "The cost of buying property in the cities."
                },
                {
                  "key": "C",
                  "text": "An unexpected decline in the birth rate."
                },
                {
                  "key": "D",
                  "text": "The rise of decentralised work arrangements."
                },
                {
                  "key": "E",
                  "text": "Extremely long travel times for daily commuters."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 22,
              "prompt": "Questions 21 and 22: Which TWO factors are mentioned as being responsible for the slowdown in megacity population growth? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Government restrictions on new building developments."
                },
                {
                  "key": "B",
                  "text": "The cost of buying property in the cities."
                },
                {
                  "key": "C",
                  "text": "An unexpected decline in the birth rate."
                },
                {
                  "key": "D",
                  "text": "The rise of decentralised work arrangements."
                },
                {
                  "key": "E",
                  "text": "Extremely long travel times for daily commuters."
                }
              ],
              "acceptedAnswers": [
                "E"
              ]
            },
            {
              "number": 23,
              "prompt": "Questions 23 and 24: Which TWO characteristics are shared by the three \"Rising Urban Stars\" mentioned in the passage (Dubai, Montpellier, and Cape Town)? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "They have the highest proportion of service industries globally."
                },
                {
                  "key": "B",
                  "text": "They are all located on major international shipping routes."
                },
                {
                  "key": "C",
                  "text": "They have invested in better internet infrastructure."
                },
                {
                  "key": "D",
                  "text": "They offer a skilled labour pool from educational institutions."
                },
                {
                  "key": "E",
                  "text": "They were all established within the last few decades."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 24,
              "prompt": "Questions 23 and 24: Which TWO characteristics are shared by the three \"Rising Urban Stars\" mentioned in the passage (Dubai, Montpellier, and Cape Town)? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "They have the highest proportion of service industries globally."
                },
                {
                  "key": "B",
                  "text": "They are all located on major international shipping routes."
                },
                {
                  "key": "C",
                  "text": "They have invested in better internet infrastructure."
                },
                {
                  "key": "D",
                  "text": "They offer a skilled labour pool from educational institutions."
                },
                {
                  "key": "E",
                  "text": "They were all established within the last few decades."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 25,
              "prompt": "Questions 25 and 26: Which TWO elements are cited as challenges that threaten the long- term viability of all large urban centres? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "A lack of interest from foreign investors."
                },
                {
                  "key": "B",
                  "text": "Damage to the physical infrastructure."
                },
                {
                  "key": "C",
                  "text": "Increasing political independence of the cities."
                },
                {
                  "key": "D",
                  "text": "Dangerous levels of air pollution."
                },
                {
                  "key": "E",
                  "text": "Insufficient medical and healthcare services."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 26,
              "prompt": "Questions 25 and 26: Which TWO elements are cited as challenges that threaten the long- term viability of all large urban centres? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "A lack of interest from foreign investors."
                },
                {
                  "key": "B",
                  "text": "Damage to the physical infrastructure."
                },
                {
                  "key": "C",
                  "text": "Increasing political independence of the cities."
                },
                {
                  "key": "D",
                  "text": "Dangerous levels of air pollution."
                },
                {
                  "key": "E",
                  "text": "Insufficient medical and healthcare services."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t7-passage-3",
      "partNumber": 3,
      "title": "THE FUTURE OF RENEWABLE ENERGY STORAGE: BEYOND THE LITHIUM-ION BATTERY",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t7-p3-A",
          "label": "A",
          "text": "The widespread adoption of intermittent renewable energy sources—primarily solar and wind—is constrained not by the ability to generate power, but by the ability to store it. The sun sets, and the wind drops; without reliable storage, the stability of the entire electricity grid is jeopardized. The dominant technology today is the Lithium-ion (Li-ion) battery, which has successfully powered the electric vehicle revolution. However, scaling Li-ion for grid-level storage—holding terawatt-hours of energy—presents several obstacles. These batteries are expensive, rely on finite and geopolitically sensitive raw materials like cobalt and lithium, and degrade significantly over a decade of use. Furthermore, safety remains a concern, as they are susceptible to overheating and fire in large installations."
        },
        {
          "id": "t7-p3-B",
          "label": "B",
          "text": "One promising alternative, which leverages existing infrastructure, is Compressed Air Energy Storage (CAES). This technology is elegant in its simplicity: when surplus electricity is available, large motors compress air into massive underground caverns, abandoned mines, or purpose-built tanks. When power is needed, the compressed air is released and expanded through a turbine to generate electricity. Modern CAES systems are now being refined, moving from adiabatic (constant heat) to diabatic (heat-controlled) processes to increase efficiency. CAES is durable, relying on mature mechanical components, and has an operational lifespan measured in decades, far exceeding Li-ion. Its main geographical restriction, however, is the need for suitable geological formations, such as salt domes or deep, hard rock reservoirs, which are not universally available."
        },
        {
          "id": "t7-p3-C",
          "label": "C",
          "text": "Another solution drawing on physical principles is Gravity Energy Storage (GES). These systems use renewable energy to raise heavy blocks or large masses of material (often concrete or steel) to a high elevation. This converts electrical energy into potential energy. When the energy is required, the blocks are slowly lowered, and the gravitational pull drives a motor acting as a generator. While this technology has a lower energy density than Li-ion, its longevity is virtually indefinite, limited only by the structural integrity of the construction materials. The most ambitious version of this is Pumped Hydroelectric Storage (PHS), which uses water instead of blocks, pumping it uphill to a reservoir. PHS accounts for over 90% of current grid storage capacity worldwide, yet its future growth is limited by dependence on specific topography and large land area."
        },
        {
          "id": "t7-p3-D",
          "label": "D",
          "text": "For long-duration storage—powering a city for weeks rather than hours—the focus shifts to chemical solutions like Flow Batteries. Unlike conventional batteries where the energy is stored inside the electrode material, flow batteries store energy in large tanks of liquid electrolyte. The electrolytes are pumped through an electrochemical cell, where chemical energy is converted into electrical current. This setup allows energy capacity (the size of the tanks) to be decoupled from power output (the size of the cell). Vanadium-based flow batteries are the current standard, offering exceptional lifespan and safety since the electrolytes are non- flammable. Though their overall energy density is low, their ability to deliver sustained power for very long periods makes them ideal for bolstering a grid relying heavily on solar power during a stretch of cloudy days."
        },
        {
          "id": "t7-p3-E",
          "label": "E",
          "text": "The future storage landscape will almost certainly not be dominated by a single technology, but by a \"Portfolio Approach,\" where each technology fills a specific niche. Li-ion will remain vital for short-term and vehicular needs. CAES and GES will provide medium-duration, high-power cycling, acting as reliable buffers. And Flow Batteries will handle the crucial long- duration challenges. The true test for policymakers and engineers is integrating this diverse array of technologies into a single, cohesive, and resilient 'smart grid,' ensuring that the entire system operates with minimum energy loss and maximum reliability, ultimately achieving the necessary shift away from fossil fuels."
        }
      ],
      "questionGroups": [
        {
          "id": "t7-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 31
          },
          "type": "matching_headings",
          "title": "Questions 27–31: Matching Headings",
          "instructions": "The reading passage has five sections, A–E. Choose the correct heading for each section from the list of headings below. Write the correct number, i–vii.",
          "sharedOptions": [
            {
              "key": "i",
              "text": "The advantages of decoupling capacity from output"
            },
            {
              "key": "ii",
              "text": "The primary constraints on existing energy storage"
            },
            {
              "key": "iii",
              "text": "The unsuitability of renewable energy for daily use"
            },
            {
              "key": "iv",
              "text": "Creating a network of diverse solutions"
            },
            {
              "key": "v",
              "text": "Harnessing natural forces for medium-term storage"
            },
            {
              "key": "vi",
              "text": "Utilizing underground space for mechanical energy"
            },
            {
              "key": "vii",
              "text": "The search for the next generation of automotive batteries"
            }
          ],
          "questions": [
            {
              "number": 27,
              "prompt": "Section A",
              "acceptedAnswers": [
                "ii"
              ]
            },
            {
              "number": 28,
              "prompt": "Section B",
              "acceptedAnswers": [
                "vi"
              ]
            },
            {
              "number": 29,
              "prompt": "Section C",
              "acceptedAnswers": [
                "v"
              ]
            },
            {
              "number": 30,
              "prompt": "Section D",
              "acceptedAnswers": [
                "i"
              ]
            },
            {
              "number": 31,
              "prompt": "Section E",
              "acceptedAnswers": [
                "iv"
              ]
            }
          ]
        },
        {
          "id": "t7-p3-g2",
          "questionRange": {
            "start": 32,
            "end": 35
          },
          "type": "multiple_choice_single",
          "title": "Questions 32–35: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C, or D.",
          "questions": [
            {
              "number": 32,
              "prompt": "What is the main drawback of scaling up Lithium-Ion batteries for grid use?",
              "options": [
                {
                  "key": "A",
                  "text": "They require significant amounts of water."
                },
                {
                  "key": "B",
                  "text": "They are extremely sensitive to external temperatures."
                },
                {
                  "key": "C",
                  "text": "They are too costly and use scarce materials."
                },
                {
                  "key": "D",
                  "text": "They cannot be used to power electric vehicles."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 33,
              "prompt": "The efficiency of modern Compressed Air Energy Storage (CAES) is being improved by adjusting:",
              "options": [
                {
                  "key": "A",
                  "text": "the materials used in the turbine blades."
                },
                {
                  "key": "B",
                  "text": "the speed at which the air is compressed."
                },
                {
                  "key": "C",
                  "text": "the depth of the underground cavern."
                },
                {
                  "key": "D",
                  "text": "the thermal control of the compression process."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 34,
              "prompt": "What is the primary limitation on the future growth of Pumped Hydroelectric Storage (PHS)?",
              "options": [
                {
                  "key": "A",
                  "text": "The lifespan of the pumping equipment."
                },
                {
                  "key": "B",
                  "text": "The reliance on specific geographical features."
                },
                {
                  "key": "C",
                  "text": "The high cost of building concrete reservoirs."
                },
                {
                  "key": "D",
                  "text": "Its inability to store large amounts of energy."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 35,
              "prompt": "What key benefit do Flow Batteries offer that makes them suitable for long-duration storage?",
              "options": [
                {
                  "key": "A",
                  "text": "Their ability to operate safely without overheating."
                },
                {
                  "key": "B",
                  "text": "Their higher overall energy density compared to Li-ion."
                },
                {
                  "key": "C",
                  "text": "Their reliance on readily available nickel and cadmium."
                },
                {
                  "key": "D",
                  "text": "Their ability to provide power for weeks at a time."
                }
              ],
              "acceptedAnswers": [
                "A"
              ]
            }
          ]
        },
        {
          "id": "t7-p3-g3",
          "questionRange": {
            "start": 36,
            "end": 40
          },
          "type": "yes_no_not_given",
          "title": "Questions 36–40: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer? Write YES, NO, or NOT GIVEN.",
          "questions": [
            {
              "number": 36,
              "prompt": "The biggest hurdle to greater renewable energy use is the technology for generating power.",
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 37,
              "prompt": "Compressed Air Energy Storage (CAES) systems generally last longer than Lithium-Ion batteries.",
              "acceptedAnswers": [
                "YES"
              ]
            },
            {
              "number": 38,
              "prompt": "Gravity Energy Storage (GES) is the newest form of physical-principle storage technology.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 39,
              "prompt": "The size of the energy tanks in a flow battery determines the power output.",
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 40,
              "prompt": "For short-term power needs, Lithium-Ion batteries are expected to be replaced completely in the near future.",
              "acceptedAnswers": [
                "NO"
              ]
            }
          ]
        }
      ]
    }
  ]
};
