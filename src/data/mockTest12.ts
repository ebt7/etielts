import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_12: ReadingTest = {
  "id": "ielts-reading-test-12",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 12",
  "sourceLabel": "Batch 1 PDFs (Ahead of its time, History of Tea, Age-proofing our brains)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 39,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t12-passage-1",
      "partNumber": 1,
      "title": "Ahead of its time",
      "subtitle": "A chance discovery in New Zealand has challenged the country's recorded history",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t12-p1-a",
          "label": "A",
          "text": "One October afternoon, a young New Zealander, Sam Tobin, called his dogs and went for a walk down to the nearby Ruamahanga River. Having been very high for days, the river had at last fallen, and Tobin was eager to see what changes the floods had brought. The family farm borders the river and a four-metre-high flood bank testifies to its natural tendency to flood."
        },
        {
          "id": "t12-p1-b",
          "label": "B",
          "text": "Tobin stepped out onto a broad shoulder of river sand, where he noticed what he initially took to be a whitish rock, lit by the sun. Then, getting closer, he realised it was a bone. Such a thing was not uncommon in these parts - he had often come across bone fragments, or even whole skeletons, of cows and sheep. But as he scraped aside the stones he realised it was a human bone, something quite new in his experience. As he picked it up, he saw it was a skull, discoloured with age."
        },
        {
          "id": "t12-p1-c",
          "label": "C",
          "text": "Tobin replaced the skull and hurried home to tell his mother what the river had delivered to their doorstep. It would prove to be a spectacular find, setting in motion an investigation by some of the country's most respected specialists, and ultimately challenging our most firmly held assertions about the human settlement of New Zealand."
        },
        {
          "id": "t12-p1-d",
          "label": "D",
          "text": "The police were immediately called, but despite a thorough search could find nothing that might shed light on the identity of the Ruamahanga skull, or the circumstances of its sudden appearance. The skull was then taken north to be examined by forensic pathologist Dr Ferris, at Auckland Hospital. Despite being hampered by its damaged and incomplete condition - the jawbone and lower left portion of the cranium were missing - Dr Ferris determined that the skull was that of a female. He then consulted with a colleague, Dr Koelmeyer, who believed that the deterioration of the bone placed the time of death 'before living memory' and, most significantly as it would turn out, the skull appeared to be European in origin."
        },
        {
          "id": "t12-p1-e",
          "label": "E",
          "text": "Wellington-based forensic anthropologist Dr Watt also examined the skull, and suggested it belonged to a 40-45 year-old. He believed that it could be the remains of an old farm burial, but was not certain, and proposed the use of radiocarbon dating to make sure it wasn't a recent death. As a result, the Institute of Geological and Nuclear Sciences (GNS) in Lower Hutt was contacted, and provided with a sample of bone that had originated in the top of the skull. In a little over three weeks the seemingly astonishing results from the GNS laboratory came back. Cutting through the bewildering complexity of the scientific analysis was a single line reading: conventional radiocarbon age approximately 296 years. This was staggering, for the skull was about 200 years older than Dr Koelmeyer had believed."
        },
        {
          "id": "t12-p1-f",
          "label": "F",
          "text": "Of course, a skull of this age wasn't particularly unusual in New Zealand. The Maori people have been living in the country for at least 800 years and scientists frequently come across human remains of considerable age. The fascinating question, however, was how a skull of this race, let alone this gender, had reached these remote islands in the South Pacific at such a time, long before the arrival of the explorer Captain Cook in 1769, and perhaps even before the very first European landfall - the fleeting visit of the Dutch explorer Tasman in 1642 - neither of whom had women among their crews."
        },
        {
          "id": "t12-p1-g",
          "label": "G",
          "text": "The first known European women in the Pacific came with a doomed colonising venture which sailed from Peru in 1595 under the command of Spanish captain Mendana. However, it is unlikely the Ruamahanga skull originated from this expedition because no evidence of Mendana's ships has ever been found in New Zealand, while a team of archaeologists working in the Solomon Islands in 1970 did discover the remains of European vessels dating from the 16th century."
        },
        {
          "id": "t12-p1-h",
          "label": "H",
          "text": "Two centuries were to pass before the first recorded European females arrived in New Zealand, both having escaped from prison in Australia. Kathleen Hagerty and Charlotte Edgar are known to have reached the country in 1806. How then do we account for the Ruamahanga skull, which appears to be about 100 years older than that? It is impossible to say with certainty, but the most likely explanation is that a Spanish or Portuguese trading-ship was washed onto these wild shores as a result of a shipwreck and a woman got ashore. Implausible, perhaps, but the Ruamahanga skull, today resting in the Wellington Museum, could be the kind of concrete evidence that demands such a drastic re-evaluation of history."
        }
      ],
      "questionGroups": [
        {
          "id": "t12-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 4
          },
          "type": "true_false_not_given",
          "title": "Questions 1–4: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 1,
              "prompt": "The Ruamahanga River often floods.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 2,
              "prompt": "When Tobin first found the object in the river, he mistook it for something else.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 3,
              "prompt": "Tobin could not decide what part of the body the bone came from.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 4,
              "prompt": "Tobin's mother was surprised that the skull caused debate among specialists.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "C"
            }
          ]
        },
        {
          "id": "t12-p1-g2",
          "questionRange": {
            "start": 5,
            "end": 9
          },
          "type": "flow_chart_completion",
          "title": "Questions 5–9: Flow-Chart Completion",
          "instructions": "Complete the flow-chart below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN TWO WORDS AND/OR A NUMBER"
          },
          "structuredTemplate": {
            "heading": "The events after the river flooded",
            "layout": "flow_chart",
            "blocks": [
              {
                "lines": [
                  "Tobin found a human skull."
                ]
              },
              {
                "lines": [
                  "The {{q:5}} were initially involved in trying to explain the presence of the skull."
                ]
              },
              {
                "lines": [
                  "Dr Koelmeyer suggested it was a {{q:6}} skull."
                ]
              },
              {
                "lines": [
                  "Dr Watt recommended {{q:7}} to establish the skull's age."
                ]
              },
              {
                "lines": [
                  "A bone {{q:8}} was sent to the GNS."
                ]
              },
              {
                "lines": [
                  "The age of the skull was about {{q:9}} years."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 5,
              "prompt": "The ___ were initially involved in trying to explain the presence of the skull.",
              "acceptedAnswers": [
                "police"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 6,
              "prompt": "Dr Koelmeyer suggested it was a ___ skull.",
              "acceptedAnswers": [
                "European"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 7,
              "prompt": "Dr Watt recommended ___ to establish the skull's age.",
              "acceptedAnswers": [
                "radiocarbon dating"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 8,
              "prompt": "A bone ___ was sent to the GNS.",
              "acceptedAnswers": [
                "sample"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 9,
              "prompt": "The age of the skull was about ___ years.",
              "acceptedAnswers": [
                "296"
              ],
              "evidenceParagraph": "E"
            }
          ]
        },
        {
          "id": "t12-p1-g3",
          "questionRange": {
            "start": 10,
            "end": 13
          },
          "type": "note_completion",
          "title": "Questions 10–13: Note Completion",
          "instructions": "Complete the notes below. Write ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Problem of the skull's origins",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "Old bones common in NZ – Maori living there for 800 years. Ruamahanga skull surprising because of its:",
                "lines": [
                  "age",
                  "{{q:10}}",
                  "gender"
                ]
              },
              {
                "subheading": "Mendana expedition",
                "lines": [
                  "possible source of skull",
                  "but probably did not visit NZ",
                  "evidence of this expedition found elsewhere by {{q:11}}"
                ]
              },
              {
                "subheading": "New Zealand",
                "lines": [
                  "first European explorer arrived in 1642",
                  "Hagerty and Edgar arrived in 1806 from {{q:12}}, where they had been imprisoned"
                ]
              },
              {
                "subheading": "Possible solution",
                "lines": [
                  "Ruamahanga skull may have reached NZ in 17th century after a {{q:13}}"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 10,
              "prompt": "Ruamahanga skull surprising because of its age, ___, and gender",
              "acceptedAnswers": [
                "race"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 11,
              "prompt": "evidence of this expedition found elsewhere by ___",
              "acceptedAnswers": [
                "archaeologists"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 12,
              "prompt": "Hagerty and Edgar arrived in 1806 from ___, where they had been imprisoned",
              "acceptedAnswers": [
                "Australia"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 13,
              "prompt": "Ruamahanga skull may have reached NZ in 17th century after a ___",
              "acceptedAnswers": [
                "shipwreck"
              ],
              "evidenceParagraph": "H"
            }
          ]
        }
      ]
    },
    {
      "id": "t12-passage-2",
      "partNumber": 2,
      "title": "A Brief History of Tea",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t12-p2-a",
          "label": "A",
          "text": "The story of tea began in ancient China over 5,000 years ago. According to legend, the Emperor Shen Nung was a skilled ruler, creative scientist and patron of the arts. His far-sighted edicts required, among other things, that all drinking water be boiled as a hygienic precaution. One summer day while visiting a distant region of his realm, he and the court stopped to rest. In accordance with his ruling, the servants began to boil water for the court to drink. Dried leaves from a nearby bush fell into the boiling water, and as the leaves infused the water turned brown. As a scientist, the Emperor was intrigued by the new liquid, drank some, and found it very refreshing. And so, according to legend, tea was created."
        },
        {
          "id": "t12-p2-b",
          "label": "B",
          "text": "Tea consumption spread throughout Chinese culture, reaching into every aspect of the society. The first definitive book was written on tea - a book clearly reflecting Zen Buddhist philosophy - 1,200 years ago. The first tea seeds were brought to Japan by a returning Buddhist priest, who had seen the value of tea in enhancing meditation in China. As a result, he is known as the 'Father of Tea' in Japan. Because of this early association, tea in Japan has always been linked with Zen Buddhism. Tea received the Japanese Emperors support almost instantly and spread rapidly from the royal court and monasteries to other sections of society."
        },
        {
          "id": "t12-p2-c",
          "label": "C",
          "text": "Tea was elevated to an art form in the Japanese tea ceremony, in which supreme importance is given to making tea in the most perfect, most polite, most graceful, most charming manner possible. Such a purity of expression prompted the creation of a particular form of architecture for tea house: duplicating the simplicity of a forest cottage. The cultural/artistic hostesses of Japan, the geishas, began to specialize in the presentation of the tea ceremony. However, as more and more people became involved in the excitement surrounding tea, the purity of the original concept was lost, and for a period the tea ceremony became corrupted, boisterous and highly embellished. Efforts were then made to return to the earlier simplicity, with the result that, in the 15th and 16th centuries, tea was viewed as the ultimate gift. Even warlords paused for tea before battles."
        },
        {
          "id": "t12-p2-d",
          "label": "D",
          "text": "While tea was at this high level of development in parts of Asia, information concerning the then unknown beverage began to filter back to Europe. Earlier traders had mentioned it, but were unclear as to whether tea should be eaten or drunk. The first European to personally encounter tea and write about it was Portuguese -Portugal, with her technologically advanced navy, had been successful in gaining the first right of trade with China."
        },
        {
          "id": "t12-p2-e",
          "label": "E",
          "text": "Tea finally arrived in Europe in the 16th century, brought to Holland by the country's navy, and becoming very fashionable in the Dutch capital, the Hague. This was due in part to tea being very expensive (over $100 per pound), which immediately made it the domain of the wealthy. Slowly, as the amount of tea imported increased, the price fell, and by 1675 it was available in common food shops throughout Holland."
        },
        {
          "id": "t12-p2-f",
          "label": "F",
          "text": "As the consumption of tea increased dramatically in Dutch society, doctors and university authorities in Holland argued as to its benefits or drawbacks. The public largely ignored the scholarly debate and continued to enjoy their new beverage, through the controversy lasted from 1635 to roughly 1657. Throughout this period, France and Holland led Europe in the use of tea."
        },
        {
          "id": "t12-p2-g",
          "label": "G",
          "text": "As the craze for all things oriental swept through Europe, tea became part of the way of life. Adding milk to the drink was first mentioned in 1680. Around that time, Dutch inns provided the first restaurant service of tea. Innkeepers would furnish guests with a portable tea set complete with a heating unit. The Dutchman would then prepare tea for himself and his friends outside in the inn garden. Tea remained popular in France for only about fifty years, being replaced by a preference for wine, chocolate, and exotic coffees. Tea was introduced into England in 1660 by King Charles II and his Portuguese queen, who were both confirmed tea drinkers. Tea mania swept across England as it had earlier spread throughout France and Holland. By 1708 tea importation had risen to thirteen times the 1699 level. Tea was drunk by all levels of society."
        },
        {
          "id": "t12-p2-h",
          "label": "H",
          "text": "The Russian interest in tea began as early as 1618, when the Chinese embassy in Moscow presented several chests of tea to the Emperor, Czar Alexis. Later in the century, a trade treaty between Russia and China allowed caravans to cross back and forth freely between the two countries. Still, the journey was not easy. The average caravan consisted of 200 to 300 camels, and the 18,000-kilometre trip took over 16 months to complete. Eventually, however, tea became - as it still is - one of the most popular drinks in the country."
        }
      ],
      "questionGroups": [
        {
          "id": "t12-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 21
          },
          "type": "matching_headings",
          "title": "Questions 14–21: Matching Headings",
          "instructions": "Choose the correct heading for each paragraph from the list of headings below. Write the correct number, i–x.",
          "sharedOptions": [
            {
              "key": "i",
              "text": "Not enough tea to meet demand"
            },
            {
              "key": "ii",
              "text": "Religious objections"
            },
            {
              "key": "iii",
              "text": "In - and sometimes out of - fashion"
            },
            {
              "key": "iv",
              "text": "A connection between tea and religion"
            },
            {
              "key": "v",
              "text": "A luxury item"
            },
            {
              "key": "vi",
              "text": "News of tea reaches another continent"
            },
            {
              "key": "vii",
              "text": "Is tea a good or bad thing?"
            },
            {
              "key": "viii",
              "text": "A chance discovery"
            },
            {
              "key": "ix",
              "text": "Tea-making as a ritual"
            },
            {
              "key": "x",
              "text": "Difficulties in importing tea"
            }
          ],
          "questions": [
            {
              "number": 14,
              "prompt": "Paragraph A",
              "acceptedAnswers": [
                "viii"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 15,
              "prompt": "Paragraph B",
              "acceptedAnswers": [
                "iv"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 16,
              "prompt": "Paragraph C",
              "acceptedAnswers": [
                "ix"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 17,
              "prompt": "Paragraph D",
              "acceptedAnswers": [
                "vi"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 18,
              "prompt": "Paragraph E",
              "acceptedAnswers": [
                "v"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 19,
              "prompt": "Paragraph F",
              "acceptedAnswers": [
                "vii"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 20,
              "prompt": "Paragraph G",
              "acceptedAnswers": [
                "iii"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 21,
              "prompt": "Paragraph H",
              "acceptedAnswers": [
                "x"
              ],
              "evidenceParagraph": "H"
            }
          ]
        },
        {
          "id": "t12-p2-g2",
          "questionRange": {
            "start": 22,
            "end": 26
          },
          "type": "matching_features",
          "title": "Questions 22–26: Matching Countries",
          "instructions": "Look at the following statements (Questions 22–26) and the list of countries below. Match each statement with the correct country, A–G.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "China"
            },
            {
              "key": "B",
              "text": "Japan"
            },
            {
              "key": "C",
              "text": "Portugal"
            },
            {
              "key": "D",
              "text": "Holland"
            },
            {
              "key": "E",
              "text": "France"
            },
            {
              "key": "F",
              "text": "England"
            },
            {
              "key": "G",
              "text": "Russia"
            }
          ],
          "questions": [
            {
              "number": 22,
              "prompt": "Claims that tea might be harmful failed to affect its popularity.",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 23,
              "prompt": "Tea lost favour to other drinks.",
              "acceptedAnswers": [
                "E"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 24,
              "prompt": "Special buildings were constructed in which to drink tea.",
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 25,
              "prompt": "Animals were involved in importing tea.",
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 26,
              "prompt": "A ruler's specialist knowledge led to an interest in tea.",
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "A"
            }
          ]
        }
      ]
    },
    {
      "id": "t12-passage-3",
      "partNumber": 3,
      "title": "Age-proofing our brains",
      "rubric": "You should spend about 20 minutes on Questions 27–39, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t12-p3-a",
          "label": "A",
          "text": "While it may not be possible to completely age-proof our brains, a brave new world of anti-aging research shows that our gray matter may be far more flexible than we thought. So no one, no matter how old, has to lose their mind. The brain has often been called the three-pound universe. It's our most powerful and mysterious organ, the seat of the self, laced with as many billions of neurons as the galaxy has stars. No wonder the mere notion of an aging, falling brain—and the prospect of memory loss, confusion, and the unraveling of our personality—is so terrifying.\n\nAs Mark Williams, M.D., author of The American Geriatrics Society's Complete Guide to Aging and Health, says, 'The fear of dementia is stronger than the fear of death itself.' Yet the degeneration of the brain is far from inevitable. 'Its design features are such that it should continue to function for a lifetime,' says Zaven Khachaturian, Ph.D., director of the Alzheimer's Association's Ronald and Nancy Reagan Research Institute.\n\n'There's no reason to expect it to deteriorate with age, even though many of us are living longer lives. In fact, scientists' view of the brain's potential is rapidly changing,' according to Stanford University neuroscientist Robert Sapolsky, Ph.D. Thirty-five years ago we thought Alzheimer's disease was a dramatic version of normal aging. Now we realize it's a disease with a distinct pathology. In fact, some people simply don't experience any mental decline, so we've begun to study them. Antonio Damasio, M.D., Ph.D., head of the Department of Neurology at the University of Iowa and author of Descartes' Error, concurs. 'Older people can continue to have extremely rich and healthy mental lives.'"
        },
        {
          "id": "t12-p3-b",
          "label": "B",
          "text": "The seniors were tested in 1988 and again in 1991. Four factors were found to be related to their mental fitness: levels of education and physical activity, lung function, and feelings of self-efficacy. 'Each of these elements alters the way our brain functions,' says Marilyn Albert, Ph.D., of Harvard Medical School, and colleagues from Yale, Duke, and Brandeis Universities and the Mt. Sinai School of Medicine, who hypothesizes that regular exercise may actually stimulate blood flow to the brain and nerve growth, both of which create more densely branched neurons, rendering the neurons stronger and better able to resist disease. Moderate aerobic exercise, including long brisk walks and frequently climbing stairs, will accomplish this."
        },
        {
          "id": "t12-p3-c",
          "label": "C",
          "text": "Education also seems to enhance brain function. People who have challenged themselves with at least a college education may actually stimulate the neurons in their brains. Moreover, native intelligence may protect our brains. It's possible that smart people begin life with a greater number of neurons, and therefore have a greater reserve to fall back on if some begin to fail. \"If you have a lot of neurons and keep them busy, you may be able to tolerate more damage to your brain before it shows,\" says Peter Davies, M.D., of the Albert Einstein College of Medicine in the Bronx, New York.\n\nEarly linguistic ability also seems to help our brains later in life. A recent study in the New England Journal of Medicine looked at 93 elderly nuns and examined the autobiographies they had written 60 years earlier, just as they were joining a convent. The nuns whose essays were complex and dense with ideas remained sharp into their eighties and nineties."
        },
        {
          "id": "t12-p3-d",
          "label": "D",
          "text": "Finally, personality seems to play an important role in protecting our mental prowess. A sense of self-efficacy may protect our brain, buffeting it from the harmful effects of stress. According to Albert, there's evidence that elevated levels of stress hormones may harm brain cells and cause the hippocampus—a small seahorse-shaped organ that's a crucial moderator of memory—to atrophy.\n\nA sense that we can effectively chart our own course in the world may retard the release of stress hormones and protect us as we age. \"It's not a matter of whether you experience stress or not,\" Albert concludes, \"it's your attitude toward it.\" Reducing stress by meditating on a regular basis may buffer the brain as well. It also increases the activity of the brain's pineal gland, the source of the antioxidant hormone melatonin, which regulates sleep and may retard the aging process.\n\nStudies at the University of Massachusetts Medical Center and the University of Western Ontario found that people who meditated regularly had higher levels of melatonin than those who took 5-milligram supplements. Another study, conducted jointly by Maharishi International University, Harvard University, and the University of Maryland, found that seniors who meditated for three months experienced dramatic improvements in their psychological well-being, compared to their non-meditative peers."
        },
        {
          "id": "t12-p3-e",
          "label": "E",
          "text": "Animal studies confirm that both mental and physical activity boost brain fitness. At the Beckman Institute for Advanced Science and Technology in Urbana, Illinois, psychologist William Greenough, Ph.D., let some rats play with a profusion of toys. These rodents developed about 25 percent more connections between their neurons than did rats that didn't get any mentally stimulating recreation. In addition, rats that exercised on a treadmill developed more capillaries in specific parts of their brains than did their sedentary counterparts. This increased the blood flow to their brains. \"Clearly the message is to do as many different things as possible,\" Greenough says."
        },
        {
          "id": "t12-p3-f",
          "label": "F",
          "text": "It's not just scientists who are catching anti-aging fever. Walk into any health food store, and you'll find nutritional formulas—with names like Brainstorm and Smart ALEC—that claim to sharpen mental ability. The book Smart Drugs & Nutrients, by Ward Dean, M.D., and John Morgenthaler, was self-published in 1990 and has sold over 120,000 copies worldwide. It has also spawned an underground network of people tweaking their own brain chemistry with nutrients and drugs—the latter sometimes obtained from Europe and Mexico.\n\nSales of ginkgo—an extract from the leaves of the 200-million-year-old ginkgo tree, which has been shown in published studies to increase oxygen in the and meliorate symptoms of Alzheimer's disease—are up by 22 percent in the last six months alone, according to Paddy Spence, president of SPINS, a San Francisco-based market research firm. Indeed, products that increase and preserve mental performance are a small but emerging segment of the supplements industry, says Linda Gilbert, president of HealthFocus, a company that researches consumer health trends. While neuroscientists like Khachaturian liken the use of these products to the superstition of tossing salt over your shoulder, the public is nevertheless gobbling up nutrients that promise cognitive enhancement."
        }
      ],
      "questionGroups": [
        {
          "id": "t12-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 30
          },
          "type": "multiple_choice_multi",
          "title": "Questions 27–30: Choose FOUR Letters",
          "instructions": "Choose the FOUR correct letters, A–G.",
          "maxSelections": 4,
          "questions": [
            {
              "number": 27,
              "prompt": "Which FOUR situations or conditions assist the brain's function? (Choice 1 of 4)",
              "options": [
                {
                  "key": "A",
                  "text": "Preventive treatment against Alzheimer's disease"
                },
                {
                  "key": "B",
                  "text": "Doing active aerobic exercise and frequently climbing stairs"
                },
                {
                  "key": "C",
                  "text": "High levels of education"
                },
                {
                  "key": "D",
                  "text": "Early verbal or language competence training"
                },
                {
                  "key": "E",
                  "text": "Having more supplements such as ginkgo tree"
                },
                {
                  "key": "F",
                  "text": "Participating in more physical activity involving stimulating tasks"
                },
                {
                  "key": "G",
                  "text": "Personality and feelings of self-fulfillment"
                }
              ],
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 28,
              "prompt": "Which FOUR situations or conditions assist the brain's function? (Choice 2 of 4)",
              "options": [
                {
                  "key": "A",
                  "text": "Preventive treatment against Alzheimer's disease"
                },
                {
                  "key": "B",
                  "text": "Doing active aerobic exercise and frequently climbing stairs"
                },
                {
                  "key": "C",
                  "text": "High levels of education"
                },
                {
                  "key": "D",
                  "text": "Early verbal or language competence training"
                },
                {
                  "key": "E",
                  "text": "Having more supplements such as ginkgo tree"
                },
                {
                  "key": "F",
                  "text": "Participating in more physical activity involving stimulating tasks"
                },
                {
                  "key": "G",
                  "text": "Personality and feelings of self-fulfillment"
                }
              ],
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 29,
              "prompt": "Which FOUR situations or conditions assist the brain's function? (Choice 3 of 4)",
              "options": [
                {
                  "key": "A",
                  "text": "Preventive treatment against Alzheimer's disease"
                },
                {
                  "key": "B",
                  "text": "Doing active aerobic exercise and frequently climbing stairs"
                },
                {
                  "key": "C",
                  "text": "High levels of education"
                },
                {
                  "key": "D",
                  "text": "Early verbal or language competence training"
                },
                {
                  "key": "E",
                  "text": "Having more supplements such as ginkgo tree"
                },
                {
                  "key": "F",
                  "text": "Participating in more physical activity involving stimulating tasks"
                },
                {
                  "key": "G",
                  "text": "Personality and feelings of self-fulfillment"
                }
              ],
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 30,
              "prompt": "Which FOUR situations or conditions assist the brain's function? (Choice 4 of 4)",
              "options": [
                {
                  "key": "A",
                  "text": "Preventive treatment against Alzheimer's disease"
                },
                {
                  "key": "B",
                  "text": "Doing active aerobic exercise and frequently climbing stairs"
                },
                {
                  "key": "C",
                  "text": "High levels of education"
                },
                {
                  "key": "D",
                  "text": "Early verbal or language competence training"
                },
                {
                  "key": "E",
                  "text": "Having more supplements such as ginkgo tree"
                },
                {
                  "key": "F",
                  "text": "Participating in more physical activity involving stimulating tasks"
                },
                {
                  "key": "G",
                  "text": "Personality and feelings of self-fulfillment"
                }
              ],
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "D"
            }
          ]
        },
        {
          "id": "t12-p3-g2",
          "questionRange": {
            "start": 31,
            "end": 38
          },
          "type": "matching_features",
          "title": "Questions 31–38: Matching People",
          "instructions": "Look at the following people A–G and the list of statements below. Match each statement with the correct person.",
          "allowReuseOptions": true,
          "sharedOptions": [
            {
              "key": "A",
              "text": "Zaven Khachaturian"
            },
            {
              "key": "B",
              "text": "William Greenough"
            },
            {
              "key": "C",
              "text": "Marilyn Albert"
            },
            {
              "key": "D",
              "text": "Robert Sapolsky"
            },
            {
              "key": "E",
              "text": "Linda Gilbert"
            },
            {
              "key": "F",
              "text": "Peter Davies"
            },
            {
              "key": "G",
              "text": "Paddy Spence"
            }
          ],
          "questions": [
            {
              "number": 31,
              "prompt": "Alzheimer's was probably a kind of disease rather than a normal aging process.",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 32,
              "prompt": "Keeping neurons busy, people may be able to endure more harm to their brain.",
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 33,
              "prompt": "Regular exercise boosts blood flow to the brain and increases antidiabetic ability.",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 34,
              "prompt": "A significant increase in sales of ginkgo has been shown.",
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 35,
              "prompt": "More links between neurons are found among stimulated animals.",
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 36,
              "prompt": "The effectiveness of using brain supplement products can have little scientific proof.",
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 37,
              "prompt": "Heightened levels of stress may damage brain cells and cause part of the brain to deteriorate.",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 38,
              "prompt": "Products that upgrade and preserve mental competence are still a newly developing industry.",
              "acceptedAnswers": [
                "E"
              ],
              "evidenceParagraph": "F"
            }
          ]
        },
        {
          "id": "t12-p3-g3",
          "questionRange": {
            "start": 39,
            "end": 39
          },
          "type": "multiple_choice_single",
          "title": "Question 39: Multiple Choice",
          "instructions": "Choose the correct letter, A–D.",
          "questions": [
            {
              "number": 39,
              "prompt": "According to the passage, what is the most appropriate title for this passage?",
              "options": [
                {
                  "key": "A",
                  "text": "Making Our Minds Last a Lifetime"
                },
                {
                  "key": "B",
                  "text": "Amazing Pills of the Ginkgo"
                },
                {
                  "key": "C",
                  "text": "How to Stay Healthy in Your Old Hood"
                },
                {
                  "key": "D",
                  "text": "More Able a Brain and Neurons"
                }
              ],
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "A"
            }
          ]
        }
      ]
    }
  ]
};
