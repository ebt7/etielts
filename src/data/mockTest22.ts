import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_22: ReadingTest = {
  "id": "ielts-reading-test-22",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 22",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 22",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "passages": [
    {
      "id": "t22-p1",
      "partNumber": 1,
      "title": "Health in the Wild",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t22-p1-p1",
          "text": "For the past decade Dr Engel, a lecturer in environmental sciences at Britain’s Open University, has been collating examples of self-medicating behaviour in wild animals. She recently published a book on the subject. In a talk at the Edinburgh Science Festival earlier this month, she explained that the idea that animals can treat themselves has been regarded with some scepticism by her colleagues in the past. But a growing number of animal behaviourists now think that wild animals can and do deal with their own medical needs.",
          "label": "A"
        },
        {
          "id": "t22-p1-p2",
          "text": "One example of self-medication was discovered in 1987. Michael Huffman and Mohamedi Seifu, working in the Mahale Mountains National Park in Tanzania, noticed that local chimpanzees suffering from intestinal worms would dose themselves with the pith of a plant called Veronia. This plant produces poisonous chemicals called terpenes. Its pith contains a strong enough concentration to kill gut parasites, but not so strong as to kill chimps (nor people, for that matter; locals use the pith for the same purpose). Given that the plant is known locally as “goat-killer”, however, it seems that not all animals are as smart as chimps and humans. Some consume it indiscriminately and succumb.",
          "label": "B"
        },
        {
          "id": "t22-p1-p3",
          "text": "Since the Veronia-eating chimps were discovered, more evidence has emerged suggesting that animals often eat things for medical rather than nutritional reasons. Many species, for example, consume dirt a behaviour known as geophagy. Historically, the preferred explanation was that soil supplies minerals such as salt. But geophagy occurs in areas where the earth is not a useful source of minerals, and also in places where minerals can be more easily obtained from certain plants that are known to be rich in them. Clearly, the animals must be getting something else out of eating earth.",
          "label": "C"
        },
        {
          "id": "t22-p1-p4",
          "text": "The current belief is that soil—and particularly the clay in it—helps to detoxify the defensive poisons that some plants produce in an attempt to prevent themselves from being eaten. Evidence for the detoxifying nature of clay came in 1999, from an experiment carried out on macaws by James Gilardi and his colleagues at the University of California, Davis. Macaws eat seeds containing alkaloids, a group of chemicals that has some notoriously toxic members, such as strychnine. In the wild, the birds are frequently seen perched on eroding riverbanks eating clay. Dr Gilardi fed one group of macaws a mixture of harmless alkaloid and clay, and a second group just the alkaloid. Several hours later, the macaws that had eaten the clay had 60% less alkaloid in their bloodstreams than those that had not, suggesting that the hypothesis is correct.",
          "label": "D"
        },
        {
          "id": "t22-p1-p5",
          "text": "Other observations also support the idea that clay is detoxifying. Towards the tropics, the amount of toxic compounds in plants increases-and so does the amount of earth eaten by herbivores. Elephants lick clay from mud holes all year round, except in September when they are bingeing on fruit which, because it has evolved to be eaten, is not toxic. And the addition of clay to the diets of domestic cattle increases the amount of nutrients that they can absorb from their food by 10-20%.",
          "label": "E"
        },
        {
          "id": "t22-p1-p6",
          "text": "A third instance of animal self-medication is the use of mechanical scours to get rid of gut parasites, in 1972 Richard Wrangham, a researcher at the Gombe Stream Reserve in Tanzania, noticed that chimpanzees were eating the leaves of a tree called Aspilia. The chimps chose the leaves carefully by testing them in their mouths. Having chosen a leaf, a chimp would fold it into a fan and swallow it. Some of the chimps were noticed wrinkling their noses as they swallowed these leaves, suggesting the experience was unpleasant. Later, undigested leaves were found on the forest floor.",
          "label": "F"
        },
        {
          "id": "t22-p1-p7",
          "text": "Dr Wrangham rightly guessed that the leaves had a medicinal purpose—this was, indeed, one of the earliest interpretations of a behaviour pattern as self-medication. However, he guessed wrong about what the mechanism was. His (and everybody else’s) assumption was that Aspilia contained a drug, and this sparked more than two decades of phytochemical research to try to find out what chemical the chimps were after. But by the 1990s, chimps across Africa had been seen swallowing the leaves of 19 different species that seemed to have few suitable chemicals in common. The drug hypothesis was looking more and more dubious.",
          "label": "G"
        },
        {
          "id": "t22-p1-p8",
          "text": "It was Dr Huffman who got to the bottom of the problem. He did so by watching what came out of the chimps, rather than concentrating on what went in. He found that the egested leaves were full of intestinal worms. The factor common to all 19 species of leaves swallowed by the chimps was that they were covered with microscopic hooks. These caught the worms and dragged them from their lodgings.",
          "label": "H"
        },
        {
          "id": "t22-p1-p9",
          "text": "Following that observation, Dr Engel is now particularly excited about how knowledge of the way that animals look after themselves could be used to improve the health of livestock. People might also be able to learn a thing or two, and may, indeed, already have done so. Geophagy, for example, is a common behaviour in many parts of the world. The medical stalls in African markets frequently sell tablets made of different sorts of clays, appropriate to different medical conditions.",
          "label": "I"
        },
        {
          "id": "t22-p1-p10",
          "text": "Africans brought to the Americas as slaves continued this tradition, which gave their owners one more excuse to affect to despise them. Yet, as Dr Engel points out, Rwandan mountain gorillas eat a type of clay rather similar to kaolinite – the main ingredient of many patent medicines sold over the counter in the West for digestive complaints. Dirt can sometimes be good for you, and to be “as sick as a parrot” may, after all, be a state to be desired.",
          "label": "J"
        }
      ],
      "questionGroups": [
        {
          "id": "t22-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 4
          },
          "type": "true_false_not_given",
          "title": "Questions 1–4: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 1–4 on your answer sheet, write:\nTRUE — if the statement agrees with the information\nFALSE — if the statement contradicts the information\nNOT GIVEN — if there is no information on this",
          "questions": [
            {
              "number": 1,
              "prompt": "It is for 10 years that Dr Engel has been working on animal self-medication.",
              "options": [
                {
                  "key": "TRUE",
                  "text": "TRUE"
                },
                {
                  "key": "FALSE",
                  "text": "FALSE"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 2,
              "prompt": "In order to find plants for medication, animals usually need to walk a long distance.",
              "options": [
                {
                  "key": "TRUE",
                  "text": "TRUE"
                },
                {
                  "key": "FALSE",
                  "text": "FALSE"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 3,
              "prompt": "Birds such as macaws are seen eating clay because it is a part of their natural diet.",
              "options": [
                {
                  "key": "TRUE",
                  "text": "TRUE"
                },
                {
                  "key": "FALSE",
                  "text": "FALSE"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 4,
              "prompt": "According to Dr Engel, it is exciting that research into animal self-medication can be helpful in the invention of new painkillers.",
              "options": [
                {
                  "key": "TRUE",
                  "text": "TRUE"
                },
                {
                  "key": "FALSE",
                  "text": "FALSE"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            }
          ]
        },
        {
          "id": "t22-p1-g2",
          "questionRange": {
            "start": 5,
            "end": 9
          },
          "type": "note_completion",
          "title": "Questions 5–9: Complete the Notes / Table",
          "instructions": "Complete the notes below.\nChoose NO MORE THAN ONE WORD from the passage for each answer.\nWrite your answers in boxes 5–9 on your answer sheet.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN ONE WORD"
          },
          "structuredTemplate": {
            "heading": "Examples of Animal Self-Medication",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "1987 — Michael Huffman and Mohamedi Seifu (Chimpanzee)",
                "lines": [
                  "• Food: {{q:5}} of Vernonia",
                  "• Mechanism: Contained chemicals named {{q:6}} which can kill parasites"
                ]
              },
              {
                "subheading": "1999 — James Gilardi and his colleagues (Macaw)",
                "lines": [
                  "• Food: Seeds (contain {{q:7}}) and clay",
                  "• Mechanism: Clay can {{q:8}} the poisonous contents in food"
                ]
              },
              {
                "subheading": "1972 — Richard Wrangham (Chimpanzee)",
                "lines": [
                  "• Food: Leaves with tiny {{q:9}} on surface",
                  "• Mechanism: Such leaves can catch and expel worms from intestines"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 5,
              "prompt": "Food: ___ of Vernonia",
              "acceptedAnswers": [
                "pith"
              ]
            },
            {
              "number": 6,
              "prompt": "Contained chemicals named ___ which can kill parasites",
              "acceptedAnswers": [
                "terpenes"
              ]
            },
            {
              "number": 7,
              "prompt": "Seeds (contain ___) and clay",
              "acceptedAnswers": [
                "alkaloids"
              ]
            },
            {
              "number": 8,
              "prompt": "Clay can ___ the poisonous contents in food",
              "acceptedAnswers": [
                "detoxify"
              ]
            },
            {
              "number": 9,
              "prompt": "Leaves with tiny ___ on surface",
              "acceptedAnswers": [
                "hooks"
              ]
            }
          ]
        },
        {
          "id": "t22-p1-g3",
          "questionRange": {
            "start": 10,
            "end": 13
          },
          "type": "summary_completion",
          "title": "Questions 10–13: Summary Completion (Word Box)",
          "instructions": "Complete the summary below using words from the box.\nWrite your answers A–H in boxes 10–13 on your answer sheet.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "mineral"
            },
            {
              "key": "B",
              "text": "plants"
            },
            {
              "key": "C",
              "text": "unpleasant"
            },
            {
              "key": "D",
              "text": "toxic"
            },
            {
              "key": "E",
              "text": "clay tablets"
            },
            {
              "key": "F",
              "text": "nutritional"
            },
            {
              "key": "G",
              "text": "geophagy"
            },
            {
              "key": "H",
              "text": "harmless"
            }
          ],
          "structuredTemplate": {
            "heading": "Animal Self-Medication",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Though often doubted, the self-medicating behaviour of animals has been supported by an increasing amount of evidence. One piece of evidence particularly deals with {{q:10}}, a soil-consuming behaviour commonly found across animal species, because the earth, often clay, can neutralize the {{q:11}} content of their diet.",
                  "Such behaviour can also be found among humans in Africa, where people purchase {{q:12}} at market stalls as a kind of medication for their illnesses.",
                  "Another example of this is found in chimps eating leaves of often {{q:13}} taste but with no apparent medicinal value until their unique structure came to light."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 10,
              "prompt": "One piece of evidence particularly deals with ___, a soil-consuming behaviour",
              "acceptedAnswers": [
                "G"
              ]
            },
            {
              "number": 11,
              "prompt": "neutralize the ___ content of their diet",
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 12,
              "prompt": "people purchase ___ at market stalls as a kind of medication",
              "acceptedAnswers": [
                "E"
              ]
            },
            {
              "number": 13,
              "prompt": "eating leaves of often ___ taste",
              "acceptedAnswers": [
                "C"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t22-p2",
      "partNumber": 2,
      "title": "Mammoth Kill",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t22-p2-p1",
          "text": "Mammoth is any species of the extinct genus Mammuthus, proboscideans commonly equipped with long, curved tusks and, in northern species, a covering of long hair. They lived from the Pliocene epoch from around 5 million years ago, into the Holocene at about 4,500 years ago and were members of the family Elephantidae, which contains, along with mammoths, the two genera of modern elephants and their ancestors."
        },
        {
          "id": "t22-p2-p2",
          "text": "Like their modern relatives, mammoths were quite large. The largest known species reached heights in the region of 4 m at the shoulder and weights up to 8 tonnes, while exceptionally large males may have exceeded 12 tonnes. However, most species of mammoth were only about as large as a modern Asian elephant. Both sexes bore tusks. A first, small set appeared at about the age of six months and these were replaced at about 18 months by the permanent set. Growth of the permanent set was at a rate of about 1 to 6 inches per year. Based on studies of their close relatives, the modern elephants, mammoths probably had a gestation period of 22 months, resulting in a single calf being born. Their social structure was probably the same as that of African and Asian elephants, with females living in herds headed by a matriarch, whilst bulls lived solitary lives or formed loose groups after sexual maturity.",
          "label": "A"
        },
        {
          "id": "t22-p2-p3",
          "text": "MEXICO CITY - Although it's hard to imagine in this age of urban sprawl and automobiles, North America once belonged to mammoths, camels, ground sloths as large as cows, bear-size beavers and other formidable beasts. Some 11,000 years ago, however, these large bodied mammals and others - about 70 species in all - disappeared. Their demise coincided roughly with the arrival of humans in the New World and dramatic climatic change - factors that have inspired several theories about the die-off. Yet despite decades of scientific investigation, the exact cause remains a mystery. Now new findings offer support to one of these controversial hypotheses: that human hunting drove this megafaunal menagerie to extinction. The overkill model emerged in the 1960s, when it was put forth by Paul S. Martin of the University of Arizona. Since then, critics have charged that no evidence exists to support the idea that the first Americans hunted to the extent necessary to cause these extinctions. But at the annual meeting of the Society of Vertebrate Paleontology in Mexico City last October, paleoecologist John Alroy of the University of California at Santa Barbara argued that, in fact, hunting-driven extinction is not only plausible, it was unavoidable. He has determined, using a computer simulation, that even a very modest amount of hunting would have wiped these animals out.",
          "label": "B"
        },
        {
          "id": "t22-p2-p4",
          "text": "Assuming an initial human population of 100 people that grew no more than 2 percent annually, Alroy determined that if each band of, say, 50 people killed 15 to 20 large mammals a year, humans could have eliminated the animal populations within 1,000 years. Large mammals in particular would have been vulnerable to the pressure because they have longer gestation periods than smaller mammals and their young require extended care.",
          "label": "C"
        },
        {
          "id": "t22-p2-p5",
          "text": "Not everyone agrees with Alroy's assessment. For one, the results depend in part on population-size estimates for the extinct animals - figures that are not necessarily reliable. But a more specific criticism comes from mammalogist Ross D. E. MacPhee of the American Museum of Natural History in New York City, who points out that the relevant archaeological record contains barely a dozen examples of stone points embedded in mammoth bones (and none, it should be noted, are known from other megafaunal remains) - hardly what one might expect if hunting drove these animals to extinction. Furthermore, some of these species had huge ranges - the giant Jefferson's ground sloth, for example, lived as far north as the Yukon and as far south as Mexico - which would have made slaughtering them in numbers sufficient to cause their extinction rather implausible, he says.",
          "label": "D"
        },
        {
          "id": "t22-p2-p6",
          "text": "Macphee agrees that humans most likely brought about these extinctions (as well as others around the world that coincided with human arrival), but not directly. Rather he suggests that people may have introduced hyperlethal disease, perhaps through their dogs or hitchhiking vermin, which then spread wildly among the immunologically naive species of the New World. As in the overkill model, populations of large mammals would have a harder time recovering. Repeated outbreaks of a hyperdisease could thus quickly drive them to the point of no return. So far MacPhee does not have empirical evidence for the hyperdisease hypotheses, and it won't be easy to come by: hyperlethal disease would kill far too quickly to leave its signature on the bones themselves. But he hopes that analyses of tissue and DNA from the last mammoths to perish will eventually reveal murderous microbes.",
          "label": "E"
        },
        {
          "id": "t22-p2-p7",
          "text": "The third explanation for what brought on this North American extinction does not involve human beings. Instead, its proponents blame the loss on the water. The Pleistocene epoch witnessed considerable climatic instability, explains paleontologist Russell W. Graham of the Denver Museum of Nature and Science. As a result, certain habitats disappeared, and species that had once formed communities split apart. For some animals, this change brought opportunity. For much of the megafauna, however, the increasingly homogeneous environment left them with shrinking geographical ranges - a death sentence for large animals, which need large ranges. Although these creatures managed to maintain viable populations through most of the Pleistocene, the final major fluctuation - the so-called Younger Dryas event - pushed them over the edge, Graham says. For his part, Alroy is convinced that human hunters demolished the titans of the Ice Age. The overkill model explains everything the disease and climate scenarios explain, he asserts, and makes accurate predictions about which species would eventually go extinct. \"Personally, I'm a vegetarian,\" he remarks, \"and I find all of this kind of gross - but believable.\"",
          "label": "F"
        }
      ],
      "questionGroups": [
        {
          "id": "t22-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 20
          },
          "type": "summary_completion",
          "title": "Questions 14–20: Summary Completion",
          "instructions": "Complete the following summary of the paragraphs of Reading Passage 2.\nUsing NO MORE THAN THREE WORDS from the Reading Passage for each answer.\nWrite your answers in boxes 14–20 on your answer sheet.",
          "wordLimit": {
            "maxWords": 3,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN THREE WORDS"
          },
          "structuredTemplate": {
            "heading": "Why Large Mammals Became Extinct",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "The reason why large mammals became extinct 11,000 years ago is still hotly debated. The first explanation is that {{q:14}} of humans caused it to happen. This so-called {{q:15}}, which began in the 1960s, was suggested by an expert who, however, received criticism for a lack of further evidence. Another assumption, promoted by MacPhee, is that deadly {{q:16}} from humans caused their demise. However, his hypothesis required more {{q:17}} to testify to its validity. Graham proposed a third hypothesis that {{q:18}} in the Pleistocene epoch drove some species to disappear, reduced {{q:19}} posed a dangerous threat to these giants, and {{q:20}} finally wiped them out."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 14,
              "prompt": "The first explanation is that ___ of humans caused it to happen.",
              "acceptedAnswers": [
                "hunting"
              ]
            },
            {
              "number": 15,
              "prompt": "This so-called ___, which began in the 1960s",
              "acceptedAnswers": [
                "overkill model"
              ]
            },
            {
              "number": 16,
              "prompt": "deadly ___ from humans caused their demise",
              "acceptedAnswers": [
                "disease"
              ]
            },
            {
              "number": 17,
              "prompt": "his hypothesis required more ___ to testify to its validity",
              "acceptedAnswers": [
                "empirical evidence"
              ]
            },
            {
              "number": 18,
              "prompt": "___ in the Pleistocene epoch drove some species to disappear",
              "acceptedAnswers": [
                "climatic instability"
              ]
            },
            {
              "number": 19,
              "prompt": "reduced ___ posed a dangerous threat to these giants",
              "acceptedAnswers": [
                "geographical ranges"
              ]
            },
            {
              "number": 20,
              "prompt": "and ___ finally wiped them out",
              "acceptedAnswers": [
                "Younger Dryas event"
              ]
            }
          ]
        },
        {
          "id": "t22-p2-g2",
          "questionRange": {
            "start": 21,
            "end": 26
          },
          "type": "matching_features",
          "title": "Questions 21–26: Match the People",
          "instructions": "Use the information in the passage to match the people (A–C) with the opinions or actions below.\nWrite the appropriate letters A–C in boxes 21–26 on your answer sheet.\nNB: You may use any letter more than once.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "John Alroy"
            },
            {
              "key": "B",
              "text": "Ross D. E. MacPhee"
            },
            {
              "key": "C",
              "text": "Russell W. Graham"
            }
          ],
          "allowReuseOptions": true,
          "questions": [
            {
              "number": 21,
              "prompt": "Human hunting well explained which species would finally disappear.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 22,
              "prompt": "Further grounded proof is needed to explain the indirect impact of humans on mammals.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 23,
              "prompt": "Overhunting caused the extinction of large mammals.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 24,
              "prompt": "Illness rather than hunting caused extensive extinction.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 25,
              "prompt": "Doubts were raised through the study of several fossil records.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 26,
              "prompt": "Climate change is the main reason for extinction.",
              "acceptedAnswers": [
                "C"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t22-p3",
      "partNumber": 3,
      "title": "How Does Watching Sport Influence the Brain?",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
      "paragraphs": [
        {
          "id": "t22-p3-p1",
          "text": "During the epoch when the poet Homer unveiled his grand epic, the ancient Greeks initiated a festival where men contended in a race of roughly 200 metres. The victor would be rewarded with a symbolic olive branch. This event, known as the Olympics, has transcended its humble origins to embody the human quest for progress. The captivating nature of these games raises an intriguing question: what exactly draws us in as spectators? Is it the thrill of competition, the beauty of human movement, or something happening within our brains?",
          "label": "A"
        },
        {
          "id": "t22-p3-p2",
          "text": "In 1996, three Italian neuroscientists—Giacomo Rizzolatti, Leonardo Fogassi, and Vittorio Gallese conducted research on the premotor cortex of monkeys and made a groundbreaking discovery. They revealed a cluster of cells that act as a repository for motor actions, similar to ‘grammar of movement’. These cellular networks represent the ‘sentences’ of full-body motions that our brains meticulously retain and refine. Take the art of swinging a golf club as an example. For those who only watch the Masters Tournament on television, playing golf may appear deceptively effortless. However, for novices, smoothly manoeuvring the asymmetrical metal club presents a nearly impossible challenge. This is because novices rely on conscious effort, utilising brain regions adjacent to the premotor cortex. Experts, by contrast, instinctively execute perfectly balanced movements, as their actions are deeply ingrained and intertwined with neurons in the premotor cortex. Their swing occurs with the serenity of a refined autopilot, requiring no conscious control. This neural distinction between novices and experts provides insight into how long-term training can physically reshape the brain.",
          "label": "B"
        },
        {
          "id": "t22-p3-p3",
          "text": "These neurons in the premotor cortex not only help explain why some athletes seem to have exceptional skills, but they also exhibit a wondrous characteristic that prompted Rizzolatti,Fogassi, and Gallese to bestow upon them the exalted label of ‘mirror neuron’. They point out that mirror neurons are activated when a primate performs a particular action, such as grasping or holding an object, or when it witnesses another individual performing a comparable action. Humans possess an even more intricate mirror neuron system that reflects the external world in our brains, enabling us to internalise the behaviours of others. Nonetheless, these cells necessitate what scientists refer to as ‘goal-orientated movements’ to activate. If we stare at a photograph, a static image of a runner striding ahead, our mirror neurons remain utterly silent. It is solely when the runner is in action, be it in running, moving, or sprinting, that they are ignited. Movement, not stillness, is what speaks to our brains.",
          "label": "C"
        },
        {
          "id": "t22-p3-p4",
          "text": "This mirroring mechanism is fundamental to our experience as spectators. When we witness a spectacular bicycle kick in football or a perfectly executed slam dunk in basketball, our mirror neuron systems are subtly stimulated, allowing us to mentally simulate the same action. This internal simulation fosters a profound connection with the athlete, as if we are participating in the movement ourselves. This phenomenon extends beyond mere observation; it can trigger a release of neurotransmitters like dopamine and endorphins, which are associated with pleasure and reward. Consequently, witnessing an athlete’s success can generate a sense of euphoria and shared triumph, while their failure might evoke a palpable sense of shared anxiety. This neural mirroring is thus a key biological basis for the emotional rollercoaster we experience while watching sports.",
          "label": "D"
        },
        {
          "id": "t22-p3-p5",
          "text": "However, the influence of the brain on athletic performance is not confined to the premotor cortex. The anterior cingulate cortex, a region adept at error detection, also plays a pivotal role. During a high-stakes competition, this area continuously monitors an athlete’s actions, comparing intended movements with actual outcomes. When a discrepancy arises, such as a tennis player misjudging a volley, it signals an error, prompting immediate corrective adjustments. This vigilant system works in concert with the mirror neuron network to maintain performance under pressure. While mirror neurons help in the fluid execution of learned skills, the anterior cingulate ensures precision by learning from mistakes in real-time, thus safeguarding the athlete’s technique from deteriorating during critical moments.",
          "label": "E"
        },
        {
          "id": "t22-p3-p6",
          "text": "Ultimately, the brain’s capacity to mirror and refine movement is not merely a tool for elite athletes; it is also the very reason why sport holds such universal appeal. The sight of an athlete pushing the limits of human potential does more than just entertain us. It activates a sophisticated neural network that allows us to embody the grace, power, and determination on display. This process, which integrates visual cues with our own motor representations, transforms passive watching into an active, internalised experience. We do not just see the action; we feel it, and in doing so, we connect with the fundamental human drive for excellence that has captivated us since the first races in ancient Greece.",
          "label": "F"
        }
      ],
      "questionGroups": [
        {
          "id": "t22-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 32
          },
          "type": "matching_information",
          "title": "Questions 27–32: Matching Information",
          "instructions": "Reading Passage 3 has six paragraphs, A–F.\nWhich paragraph contains the following information?\nChoose the correct letter, A–F, in boxes 27–32 on your answer sheet.\nNB You may use any letter more than once.",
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
            }
          ],
          "allowReuseOptions": true,
          "questions": [
            {
              "number": 27,
              "prompt": "reasons why watching sport can bring emotional satisfaction",
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 28,
              "prompt": "an explanation of why beginners struggle with sports tasks",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 29,
              "prompt": "a factor that can work alongside mirroring in sports competitions to maintain peak performance",
              "acceptedAnswers": [
                "E"
              ]
            },
            {
              "number": 30,
              "prompt": "a comparison between the mirror neurons of human beings and primates",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 31,
              "prompt": "mention of integrating visual and motor processes to understand athletic movements",
              "acceptedAnswers": [
                "F"
              ]
            },
            {
              "number": 32,
              "prompt": "reference to the first discovery of mirror neurons",
              "acceptedAnswers": [
                "B"
              ]
            }
          ]
        },
        {
          "id": "t22-p3-g2",
          "questionRange": {
            "start": 33,
            "end": 36
          },
          "type": "matching_features",
          "title": "Questions 33–36: Match Findings with Implications",
          "instructions": "Look at the following researchers and findings and the list of implications below.\nMatch each finding with the correct implication, A–F.\nChoose the correct letter, A–F, in boxes 33–36 on your answer sheet.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "This allows for immediate correction of actions during a game."
            },
            {
              "key": "B",
              "text": "This is why static images do not stimulate these brain cells."
            },
            {
              "key": "C",
              "text": "This explains why their actions appear effortless and automatic."
            },
            {
              "key": "D",
              "text": "This is why long-term training is necessary to change the brain."
            },
            {
              "key": "E",
              "text": "This enables us to internalise and understand the actions of others."
            },
            {
              "key": "F",
              "text": "This helps athletes to ignore distractions from the crowd."
            }
          ],
          "allowReuseOptions": false,
          "questions": [
            {
              "number": 33,
              "prompt": "Experts’ movements are deeply ingrained in the premotor cortex.",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 34,
              "prompt": "Mirror neurons require goal-orientated movement to activate.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 35,
              "prompt": "The anterior cingulate cortex signals errors during performance.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 36,
              "prompt": "Human mirror neuron systems are highly intricate.",
              "acceptedAnswers": [
                "E"
              ]
            }
          ]
        },
        {
          "id": "t22-p3-g3",
          "questionRange": {
            "start": 37,
            "end": 40
          },
          "type": "summary_completion",
          "title": "Questions 37–40: Summary Completion",
          "instructions": "Complete the summary below.\nChoose NO MORE THAN TWO WORDS from the passage for each answer.\nWrite your answers in boxes 37–40 on your answer sheet.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "The appeal of sports spectatorship",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "The appeal of sports spectatorship is deeply rooted in brain function. A key discovery involved cells known as {{q:37}} which store patterns for motor actions. These cells are activated not only when we perform an action but also when we observe someone else performing a similar one, but only if the movement is {{q:38}}. This neural activity allows spectators to mentally simulate the athletic performance they are watching. Furthermore, watching sports can trigger the release of chemicals associated with pleasure. Another brain area, the {{q:39}}, contributes to performance by detecting mistakes. Ultimately, watching sport is an engaging experience because it uses a neural process that combines what we see with our own {{q:40}} for movement."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 37,
              "prompt": "cells known as ___ which store patterns for motor actions",
              "acceptedAnswers": [
                "mirror neurons"
              ]
            },
            {
              "number": 38,
              "prompt": "only if the movement is ___",
              "acceptedAnswers": [
                "goal-orientated",
                "goal-oriented"
              ]
            },
            {
              "number": 39,
              "prompt": "Another brain area, the ___, contributes to performance by detecting mistakes",
              "acceptedAnswers": [
                "anterior cingulate cortex"
              ]
            },
            {
              "number": 40,
              "prompt": "combines what we see with our own ___ for movement",
              "acceptedAnswers": [
                "motor representations"
              ]
            }
          ]
        }
      ]
    }
  ],
  "createdAt": "2026-12-23T09:00:00.000Z",
  "updatedAt": "2026-12-23T09:00:00.000Z"
};
