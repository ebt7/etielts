import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_24: ReadingTest = {
  "id": "ielts-reading-test-24",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 24",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 24",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "passages": [
    {
      "id": "t24-p1",
      "partNumber": 1,
      "title": "How the Mind Ages",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t24-p1-p1",
          "text": "The way mental function changes is largely determined by three factors—mental lifestyle, the impact of chronic disease, and flexibility of the mind."
        },
        {
          "id": "t24-p1-p2",
          "text": "Experiments have shown that younger monkeys consistently outperform their older colleagues on memory tests. Formerly, psychologists concluded that memory and other mental functions in humans deteriorate over time because of changes in the brain. Thus, mental decline after young adulthood appeared inevitable. The truth, however, is not quite so simple."
        },
        {
          "id": "t24-p1-p3",
          "text": "Stanley Rapoport at the National Institute of Health in the United States measured the flow of blood in the brains of old and young people as they completed different tasks. Since blood flow reflects neural activity, Rapoport could compare which networks of neurons were the same. The neural networks they used were significantly different. The older subjects used different internal strategies to accomplish comparable results at the same time,' Rapoport says. At the Georgia Institute of Technology, psychologist Timothy Salthouse compared a group of fast and accurate typists of college age with another group in their 60s. Both groups typed 60 words a minute. The older typists, it turned out, achieved their speed with cunning little strategies that made them more efficient than their younger counterparts. They made fewer finger shifts, gaining a fraction of a second here and there. They also read ahead in the test. The neural networks involved in typing appear to have been reshaped to compensate for losses in motor skills or other age changes."
        },
        {
          "id": "t24-p1-p4",
          "text": "In fact, there's evidence that deterioration in mental functions can actually be reversed. Neuropsychologist Marion Diamond at the University of California has shown that mental activity makes neurons sprout new dendrites* which establish connections with other neurons. The dendrites shrink when the mind is idle. For example, 'when a rat is kept in isolation, the animal's brain shrinks, but if we put that rat with other rats in a large cage and give them an assortment of toys, we can show, after four days, significant differences in its brain,' says Diamond. After a month in the enriched surroundings, the whole cerebral cortex has expanded, as has its blood supply. 'But even in the enriched surroundings, rats get bored unless the toys are varied. Animals are just like we are. They need stimulation,' says Diamond. A busy mental lifestyle keeps the human mind fit, says Warner Schaie of Penn State University. ‘People who regularly participate in challenging tasks retain their intellectual abilities better than mental couch potatoes.’"
        },
        {
          "id": "t24-p1-p5",
          "text": "In his studies, Schaie detected a decline in mental function among individuals who underwent lengthy stays in hospital for chronic illness. He postulated it might be due to the mental passivity encouraged by hospital routine."
        },
        {
          "id": "t24-p1-p6",
          "text": "One of the most profoundly important mental functions is memory. Memory exists in more than one form. What we call knowledge—facts—is what psychologists such as Harry Bahrick of Ohio Wesleyan University call semantic memory. Events, conversations and occurrences in time and space, on the other hand, make up episodic memory. It's true that episodic memory begins to decline when most people are in their 50s, but it's never perfect at any age."
        },
        {
          "id": "t24-p1-p7",
          "text": "Probing the longevity of knowledge, Bahrick tested 1,000 high school graduates to see how well they remembered the school subject algebra. Some had completed the course a month before, others 50 years earlier. Surprisingly, he found that a person's grasp of algebra did not depend on how long ago he'd taken the course. The determining factor was the duration of instruction. Those who had spent only a few months learning algebra forgot most of it within two or three years, while others who had been instructed for longer remembered better. According to Bahrick, 'the long-term residue of knowledge remains stable over the decades, independent of the age of the person and the memory.'"
        },
        {
          "id": "t24-p1-p8",
          "text": "Perhaps even more important than the ability to remember is the ability to manage memory—a mental function known as metamemory. 'You could say metamemory is a byproduct of going to school,' says psychologist Robert Kail of Purdue University. 'The question-and-answer process, especially exam taking, helps children learn and teaches them how their memory functions. This may be one reason why the better educated a person is, the more likely they are to perform well in many aspects of life and in psychological assessments.' A group of adult novice chess players were compared with a group of child experts at the game. But when asked to remember the patterns of chess pieces arranged on a board, the children won. 'Because they'd played a lot of chess, their knowledge of chess was better organized than that of the adults, and their existing knowledge of chess served as a framework for new memory,' explains Kail."
        },
        {
          "id": "t24-p1-p9",
          "text": "Cognitive style, another factor in maintaining mental function, is what Schaie calls the ability to adapt and roll with life's punches. He measured mental flexibility with questions and tests requiring people to carry out in an offbeat way an everyday activity they had done millions of times. One example was asking people to copy a paragraph, substituting uppercase letters for lowercase ones. These tests seem silly, but flexible-minded people manage to complete them,' says Schaie. The rigid person responds with tension instead and performs poorly. Those who score highly on tests of cognition at an advanced age are those who tested high in mental flexibility at middle age."
        },
        {
          "id": "t24-p1-p10",
          "text": "On a more optimistic note, one mental resource that only improves with time is specialized knowledge. Crystallised intelligence about one's occupation apparently does not decline at all until at least age 75. Vocabulary is another such specialized form of knowledge. Research clearly shows that vocabulary develops with time. Retired teachers and journalists consistently score higher on tests of vocabulary and general information than college students."
        },
        {
          "id": "t24-p1-p11",
          "text": "*Dendrites: branch-like extensions of nerve cells that receive signals from other neurons."
        }
      ],
      "questionGroups": [
        {
          "id": "t24-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 3
          },
          "type": "multiple_choice_single",
          "title": "Questions 1–3: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.\nWrite the correct letter in boxes 1–3 on your answer sheet.",
          "questions": [
            {
              "number": 1,
              "prompt": "What does the writer say about the performance of older typists on the test?",
              "options": [
                {
                  "key": "A",
                  "text": "They used different motor skills from younger typists."
                },
                {
                  "key": "B",
                  "text": "They had been more efficiently trained than younger typists."
                },
                {
                  "key": "C",
                  "text": "They used more time-saving techniques than younger typists."
                },
                {
                  "key": "D",
                  "text": "They had better concentration skills than younger typists."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 2,
              "prompt": "The experiment with the rats showed that",
              "options": [
                {
                  "key": "A",
                  "text": "brain structure only changed when the rats were given a familiar toy."
                },
                {
                  "key": "B",
                  "text": "the rats became anxious after a lengthy period of time alone."
                },
                {
                  "key": "C",
                  "text": "the rats lived longer when they were part of a social group."
                },
                {
                  "key": "D",
                  "text": "the rats' brains expanded or shrank depending on the level of mental activity."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 3,
              "prompt": "A comparison between adults and children who played chess showed that",
              "options": [
                {
                  "key": "A",
                  "text": "the children were as capable as the adults of remembering a series of numbers."
                },
                {
                  "key": "B",
                  "text": "the children had better recall of the layout of pieces."
                },
                {
                  "key": "C",
                  "text": "the adults stored memories of chess moves in a more logical manner."
                },
                {
                  "key": "D",
                  "text": "the adults had clearer memories of chess games they had played."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            }
          ]
        },
        {
          "id": "t24-p1-g2",
          "questionRange": {
            "start": 4,
            "end": 9
          },
          "type": "summary_completion",
          "title": "Questions 4–9: Summary Completion",
          "instructions": "Complete the summary below.\nChoose ONE WORD ONLY from the passage for each answer.\nWrite your answers in boxes 4–9 on your answer sheet.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Types of Memory",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Psychologists distinguish between two different types of memory: {{q:4}} and {{q:5}} memory. A study was conducted into people's knowledge of {{q:6}} to determine recall ability. This aspect of memory was found to be a function not of age but rather of length of tuition.",
                  "School also helps with a brain function called {{q:7}}. This is why a more highly educated person is generally more successful and does better in {{q:8}} tests.",
                  "Some of our mental functions remain unaffected by age or even improve. For example, as we get older, our knowledge of {{q:9}} increases."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 4,
              "prompt": "two different types of memory: ___ and episodic memory",
              "acceptedAnswers": [
                "semantic"
              ]
            },
            {
              "number": 5,
              "prompt": "semantic and ___ memory",
              "acceptedAnswers": [
                "episodic"
              ]
            },
            {
              "number": 6,
              "prompt": "people's knowledge of ___ to determine recall ability",
              "acceptedAnswers": [
                "algebra"
              ]
            },
            {
              "number": 7,
              "prompt": "School also helps with a brain function called ___",
              "acceptedAnswers": [
                "metamemory"
              ]
            },
            {
              "number": 8,
              "prompt": "more successful and does better in ___ tests",
              "acceptedAnswers": [
                "psychological"
              ]
            },
            {
              "number": 9,
              "prompt": "as we get older, our knowledge of ___ increases",
              "acceptedAnswers": [
                "vocabulary"
              ]
            }
          ]
        },
        {
          "id": "t24-p1-g3",
          "questionRange": {
            "start": 10,
            "end": 13
          },
          "type": "matching_features",
          "title": "Questions 10–13: Match the People",
          "instructions": "Look at the following statements and the list of people below.\nMatch each statement with the correct person, A–E.\nWrite the correct letter, A–E, in boxes 10–13 on your answer sheet.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "Stanley Rapoport"
            },
            {
              "key": "B",
              "text": "Marion Diamond"
            },
            {
              "key": "C",
              "text": "Warner Schaie"
            },
            {
              "key": "D",
              "text": "Harry Bahrick"
            },
            {
              "key": "E",
              "text": "Robert Kail"
            }
          ],
          "allowReuseOptions": false,
          "questions": [
            {
              "number": 10,
              "prompt": "The educational system makes students aware of how their memory works.",
              "acceptedAnswers": [
                "E"
              ]
            },
            {
              "number": 11,
              "prompt": "Although older people may use a different mental approach when completing a task, they can still achieve the same result as younger people.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 12,
              "prompt": "Being open to new ways of doing things can have a positive impact on your mental condition as we get older.",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 13,
              "prompt": "Both animals and humans need to exist in an environment full of interest.",
              "acceptedAnswers": [
                "B"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t24-p2",
      "partNumber": 2,
      "title": "Extinct: the Giant Deer",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t24-p2-p1",
          "text": "Toothed cats, mastodons, giant sloths, woolly rhinos, and many other big, shaggy mammals are widely thought to have died out around the end of the last ice age, some 10,500 years ago."
        },
        {
          "id": "t24-p2-p2",
          "text": "The Irish elk is also known as the giant deer (Megaloceros giganteus). Analysis of ancient bones and teeth by scientists based in Britain and Russia show the huge herbivore survived until about 5,000 B.C. – more than three millennia later than previously believed. The research team says this suggests additional factors, besides climate change, probably hastened the giant deer’s eventual extinction. The factors could include hunting or habitat destruction by humans.",
          "label": "A"
        },
        {
          "id": "t24-p2-p3",
          "text": "The Irish elk, so-called because its well-preserved remains are often found in lake sediments under peat bogs in Ireland, first appeared about 400,000 years ago in Europe and Central Asia. Through a combination of radiocarbon dating of skeletal remains and the mapping of locations where the remains were unearthed, the team shows the Irish elk was widespread across Europe before the last “big freeze.” The deer’s range later contracted to the Ural Mountains, in modern-day Russia, which separate Europe from Asia.",
          "label": "B"
        },
        {
          "id": "t24-p2-p4",
          "text": "The giant deer made its last stand in western Siberia, some 3,000 years after the ice sheets receded, said the study’s co-author, Adrian Lister, professor of palaeobiology at University College London, England. “The eastern foothills of the Urals became very densely forested about 8,000 years ago, which could have pushed them on to the plain,” he said. He added that pollen analysis indicates the region then became very dry in response to further climatic change, leading to the loss of important food plants. “In combination with human pressures, this could have finally snuffed them out,” Lister said.",
          "label": "C"
        },
        {
          "id": "t24-p2-p5",
          "text": "Hunting by humans has often been put forward as a contributory cause of extinction of the Pleistocene megafauna. The team, though, said their new date for the Irish elk’s extinction hints at an additional human-made problem – habitat destruction. Lister said, “We haven’t got just hunting 7,000 years ago – this was also about the time the first Neolithic people settled in the region. They were farmers who would have cleared the land.” The presence of humans may help explain why the Irish elk was unable to tough out the latest of many climatic fluctuations – periods it had survived in the past.",
          "label": "D"
        },
        {
          "id": "t24-p2-p6",
          "text": "Meanwhile, Lister cast doubt on another possible explanation for the deer’s demise – the male’s huge antlers. Some scientists have suggested this exaggerated feature – the result of females preferring stags with the largest antlers, possibly because they advertised a male’s fitness – contributed to the mammal’s downfall. They say such antlers would have been a serious inconvenience in the dense forests that spread northward after the last ice age. But, Lister said, “That’s a hard argument to make because the deer previously survived perfectly well through wooded interglacials [warmer periods between ice ages].” Some research has suggested that a lack of sufficient high-quality forage caused the extinction of the elk. High amounts of calcium and phosphate compounds are required to form antlers, and therefore large quantities of these minerals are required for the massive structures of the Irish Elk. The males (and male deer in general) met this requirement partly from their bones, replenishing them from food plants after the antlers were grown or reclaiming the nutrients from discarded antlers (as has been observed in extant deer). Thus, in the antler growth phase, Giant Deer was suffering from a condition similar to osteoporosis. When the climate changed at the end of the last glacial period, the vegetation in the animal’s habitat also changed towards species that presumably could not deliver sufficient amounts of the required minerals, at least in the western part of its range.",
          "label": "E"
        },
        {
          "id": "t24-p2-p7",
          "text": "The extinction of megafauna around the world was almost completed by the end of the last ice age. It is believed that megafauna initially came into existence in response to glacial conditions and became extinct with the onset of warmer climates. Tropical and subtropical areas have experienced less radical climatic change. The most dramatic of these changes was the transformation of a vast area of North Africa into the world’s largest desert. Significantly, Africa escaped major faunal extinction as did tropical and sub-tropical Asia. The human exodus from Africa and our entrance into the Americas and Australia were also accompanied by climate change. Australia’s climate changed from cold-dry to warm-dry. As a result, surface water became scarce. Most inland lakes became completely dry or dry in the warmer seasons. Most large, predominantly browsing animals lost their habitat and retreated to a narrow band in eastern Australia, where there were permanent water and better vegetation. Some animals may have survived until about 7000 years ago. If people have been in Australia for up to 60 000 years, then megafauna must have co-existed with humans for at least 30 000 years. Regularly hunted modern kangaroos survived not only 10 000 years of Aboriginal hunting, but also an onslaught of commercial shooters.",
          "label": "F"
        },
        {
          "id": "t24-p2-p8",
          "text": "The group of scientists led by A.J. Stuart focused on northern Eurasia, which he was taking as Europe, plus Siberia, essentially, where they’ve got the best data that animals became extinct in Europe during the Late Pleistocene. Some cold-adapted animals, go through into the last part of the cold stage and then become extinct up there. So you’ve actually got two phases of extinction. Now, neither of these coincide – these are Neanderthals here being replaced by modern humans. There’s no obvious coincidence between the arrival of humans or climatic change alone and these extinctions. There’s a climatic change here, so there’s a double effect here. Again, as animals come through to the last part of the cold stage, here there’s a fundamental change in the climate, reorganization of vegetation, and the combination of the climatic change and the presence of humans – of advanced Paleolithic humans – causes this wave of extinction. There’s a profound difference between the North American data and that of Europe, which summarize that the extinctions in northern Eurasia, in Europe, are moderate and staggered, and in North America severe and sudden. And these things relate to the differences in the timing of human arrival. The extinction follows from human predation, but only at times of fundamental changes in the environment.",
          "label": "G"
        }
      ],
      "questionGroups": [
        {
          "id": "t24-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 18
          },
          "type": "summary_completion",
          "title": "Questions 14–18: Summary Completion",
          "instructions": "Complete the following summary of the paragraphs of Reading Passage 2.\nUsing NO MORE THAN THREE WORDS from the Reading Passage for each answer.\nWrite your answers in boxes 14–18 on your answer sheet.",
          "wordLimit": {
            "maxWords": 3,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN THREE WORDS"
          },
          "structuredTemplate": {
            "heading": "The Giant Deer (Irish Elk)",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Having been preserved well in Europe and Central Asia, the remains of the Irish elk was initially found approximately {{q:14}}. Around {{q:15}}, they were driven to live in the plain after being restricted to the Ural Mountains. Hunting was considered as one of the important factors of Irish elk’s extinction, people have not started hunting until {{q:16}} when Irish elk used to get through under a variety of climatic fluctuations.",
                  "The huge antlers may possibly contribute to the reason why Irish elk extinct, which was highly controversial as they live pleasantly over the span of {{q:17}}. Generally, it is well-known that, at the last maximum ice age, mammals become extinct about {{q:18}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 14,
              "prompt": "the remains of the Irish elk was initially found approximately ___",
              "acceptedAnswers": [
                "under peat bogs"
              ]
            },
            {
              "number": 15,
              "prompt": "Around ___, they were driven to live in the plain after being restricted to the Ural Mountains",
              "acceptedAnswers": [
                "8,000 years ago"
              ]
            },
            {
              "number": 16,
              "prompt": "people have not started hunting until ___",
              "acceptedAnswers": [
                "7,000 years ago"
              ]
            },
            {
              "number": 17,
              "prompt": "as they live pleasantly over the span of ___",
              "acceptedAnswers": [
                "wooded interglacials"
              ]
            },
            {
              "number": 18,
              "prompt": "at the last maximum ice age, mammals become extinct about ___",
              "acceptedAnswers": [
                "the end",
                "end"
              ]
            }
          ]
        },
        {
          "id": "t24-p2-g2",
          "questionRange": {
            "start": 19,
            "end": 21
          },
          "type": "short_answer",
          "title": "Questions 19–21: Short-Answer Questions",
          "instructions": "Answer the questions below.\nChoose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
          "wordLimit": {
            "maxWords": 3,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN THREE WORDS AND/OR A NUMBER"
          },
          "questions": [
            {
              "number": 19,
              "prompt": "What kind of physical characteristics eventually contributed to the extinction of Irish elk?",
              "acceptedAnswers": [
                "huge antlers"
              ]
            },
            {
              "number": 20,
              "prompt": "What kind of nutrient substance needed in maintaining the huge size of Irish elk?",
              "acceptedAnswers": [
                "calcium and phosphate compounds"
              ]
            },
            {
              "number": 21,
              "prompt": "What geographical evidence suggested the advent of human resulted in the extinction of Irish elk?",
              "acceptedAnswers": [
                "North Africa"
              ]
            }
          ]
        },
        {
          "id": "t24-p2-g3",
          "questionRange": {
            "start": 22,
            "end": 25
          },
          "type": "matching_features",
          "title": "Questions 22–25: Match Continents",
          "instructions": "Choose the letter A–D and write your answers in boxes 22–25 on your answer sheet.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "Eurasia"
            },
            {
              "key": "B",
              "text": "Australia"
            },
            {
              "key": "C",
              "text": "Asia"
            },
            {
              "key": "D",
              "text": "Africa"
            }
          ],
          "allowReuseOptions": false,
          "questions": [
            {
              "number": 22,
              "prompt": "the continents where humans imposed a little impact on large mammals extinction",
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 23,
              "prompt": "the continents where the climatic change was mild and fauna remains",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 24,
              "prompt": "the continents where both humans and climatic change are the causes",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 25,
              "prompt": "the continents where the climatic change along caused a massive extinction",
              "acceptedAnswers": [
                "B"
              ]
            }
          ]
        },
        {
          "id": "t24-p2-g4",
          "questionRange": {
            "start": 26,
            "end": 26
          },
          "type": "multiple_choice_single",
          "title": "Question 26: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 26,
              "prompt": "Which statement is true according to the Stuart team’s finding?",
              "options": [
                {
                  "key": "A",
                  "text": "Neanderthals rather than modern humans caused the extinction in Europe"
                },
                {
                  "key": "B",
                  "text": "Paleolithic humans in Europe along kill the big animals such as Giant deer"
                },
                {
                  "key": "C",
                  "text": "climatic change was not solely responsible for the megafauna extinction in Europe"
                },
                {
                  "key": "D",
                  "text": "moderate and staggered extinction was mainly the result of fundamental climatic change"
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t24-p3",
      "partNumber": 3,
      "title": "Language diversity",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t24-p3-p1",
          "text": "One of the most influential ideas in the study of languages is that of universal grammar (UG). Put forward by Noam Chomsky in the 1960s, it is widely interpreted as meaning that all languages are basically the same, and that the human brain is born language-ready, with an inbuilt programme that is able to interpret the common rules underlying any mother tongue. For five decades this idea prevailed, and influenced work in linguistics, psychology and cognitive science. To understand language, it implied, you must sweep aside the huge diversity of languages, and find their common human core."
        },
        {
          "id": "t24-p3-p2",
          "text": "Since the theory of UG was proposed, linguists have identified many universal language rules. However, there are almost always exceptions. It was once believed, for example, that if a language had syllables that begin with a vowel and end with a consonant (VC), it would also have syllables that begin with a consonant and end with a vowel (CV). This universal lasted until 1999, when linguists showed that Arrernte, spoken by Indigenous Australians from the area around Alice Springs in the Northern Territory, has VC syllables but no CV syllables."
        },
        {
          "id": "t24-p3-p3",
          "text": "Other non-universal describe the basic rules of putting words together. Take the rule that every language contains four basic word classes: nouns, verbs, adjectives and adverbs. Work in the past two decades has shown that several languages lack an open adverb class, which means that new adverbs cannot be readily formed, unlike in English where you can turn any adjective into an adverb, for example 'soft' into 'softly'. Others, such as Lao, spoken in Laos, have no adjectives at all. More controversially, some linguists argue that a few languages, such as Straits Salish, spoken by indigenous people from north-western regions of North America, do not even have distinct nouns or verbs. Instead, they have a single class of words to include events, objects and qualities."
        },
        {
          "id": "t24-p3-p4",
          "text": "Even apparently indisputable universals have been found lacking. This includes recursion, or the ability to infinitely place one grammatical unit inside a similar unit, such as 'Jack thinks that Mary thinks that ... the bus will be on time'. It is widely considered to be the most essential characteristic of human language, one that sets it apart from the communications of all other animals. Yet Dan Everett at Illinois State University recently published controversial work showing that Amazonian Piraha does not have this quality."
        },
        {
          "id": "t24-p3-p5",
          "text": "But what if the very diversity of languages is the key to understanding human communication? Linguists Nicholas Evans of the Australian National University in Canberra, and Stephen Levinson of the Max Planck Institute for Psycholinguistics in Nijmegen, the Netherlands, believe that languages do not share a common set of rules. Instead, they say, their sheer variety is a defining feature of human communication - something not seen in other animals. While there is no doubt that human thinking influences the form that language takes, if Evans and Levinson are correct, language in turn shapes our brains. This suggests that humans are more diverse than we thought, with our brains having differences depending on the language environment in which we grew up. And that leads to a disturbing conclusion: every time a language becomes extinct, humanity loses an important piece of diversity."
        },
        {
          "id": "t24-p3-p6",
          "text": "If languages do not obey a single set of shared rules, then how are they created? \"Instead of universals, you get standard engineering solutions that languages adopt again and again, and then you get outliers,\" says Evans. He and Levinson argue that this is because any given language is a complex system shaped by many factors, including culture, genetics and history. There are no absolutely universal traits of language, they say, only tendencies. And it is a mix of strong and weak tendencies that characterises the 'bio-cultural' mix that we call language."
        },
        {
          "id": "t24-p3-p7",
          "text": "According to the two linguists, the strong tendencies explain why many languages display common patterns. A variety of factors tend to push language in a similar direction, such as the structure of the brain, the biology of speech, and the efficiencies of communication. Widely shared linguistic elements may also be the result of a particularly human kind of reasoning. For example, the fact that before we learn to speak we perceive the world as a place full of things causing actions (agents) and things having actions done to them (patients) explains why most languages deploy these grammatical categories."
        },
        {
          "id": "t24-p3-p8",
          "text": "Weak tendencies, in contrast, are explained by the idiosyncrasies of different languages. Evans and Levinson argue that many aspects of the particular natural history of a population may affect its language. For instance, Andy Butcher at Flinders University in Adelaide, South Australia, has observed that Indigenous Australian children have by far the highest incidence of chronic middle-ear infection of any population on the planet, and that most Indigenous Australian languages lack many sounds that are common in other languages, but which are hard to hear with a middle-ear infection. Whether this condition has shaped the sound systems of these languages is unknown, says Evans, but it is important to consider the idea."
        },
        {
          "id": "t24-p3-p9",
          "text": "Levinson and Evans are not the first to question the theory of universal grammar, but no one has summarised these ideas quite as persuasively, and given them as much reach. As a result, their arguments have generated widespread enthusiasm, particularly among those linguists who are tired of trying to squeeze their findings into the straitjacket of 'absolute universals'. To some, it is the final nail in UG's coffin. Michael Tomasello, co-director of the Max Planck Institute for Evolutionary Anthropology in Leipzig, Germany, has been a long-standing critic of the idea that all languages conform to a set of rules. \"Universal grammar is dead,\" he says."
        }
      ],
      "questionGroups": [
        {
          "id": "t24-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 32
          },
          "type": "yes_no_not_given",
          "title": "Questions 27–32: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the views of the writer in Reading Passage 3?\nYES if the statement agrees with the claims of the writer.\nNO if the statement contradicts the claims of the writer.\nNOT GIVEN if it is impossible to say what the writer thinks about this.",
          "questions": [
            {
              "number": 27,
              "prompt": "In the final decades of the twentieth century, a single theory of language learning was dominant.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "YES"
              ]
            },
            {
              "number": 28,
              "prompt": "The majority of UG rules proposed by linguists do apply to all human languages.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 29,
              "prompt": "There is disagreement amongst linguists about an aspect of Straits Salish grammar.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "YES"
              ]
            },
            {
              "number": 30,
              "prompt": "The search for new universal language rules has largely ended.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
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
              "number": 31,
              "prompt": "If Evans and Levinson are right, people develop in the same way no matter what language they speak.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 32,
              "prompt": "The loss of any single language might have implications for the human race.",
              "options": [
                {
                  "key": "YES",
                  "text": "YES"
                },
                {
                  "key": "NO",
                  "text": "NO"
                },
                {
                  "key": "NOT GIVEN",
                  "text": "NOT GIVEN"
                }
              ],
              "acceptedAnswers": [
                "YES"
              ]
            }
          ]
        },
        {
          "id": "t24-p3-g2",
          "questionRange": {
            "start": 33,
            "end": 37
          },
          "type": "multiple_choice_single",
          "title": "Questions 33–37: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 33,
              "prompt": "Which of the following views about language are held by Evans and Levinson?",
              "options": [
                {
                  "key": "A",
                  "text": "Each of the world's languages develops independently."
                },
                {
                  "key": "B",
                  "text": "The differences between languages outweigh the similarities."
                },
                {
                  "key": "C",
                  "text": "Only a few language features are universal."
                },
                {
                  "key": "D",
                  "text": "Each language is influenced by the characteristics of other languages."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 34,
              "prompt": "According to Evans and Levinson, apparent similarities between languages could be due to",
              "options": [
                {
                  "key": "A",
                  "text": "close social contact."
                },
                {
                  "key": "B",
                  "text": "faulty analysis."
                },
                {
                  "key": "C",
                  "text": "shared modes of perception."
                },
                {
                  "key": "D",
                  "text": "narrow descriptive systems."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 35,
              "prompt": "In the eighth paragraph, what does the reference to a middle-ear infection serve as?",
              "options": [
                {
                  "key": "A",
                  "text": "A justification for something."
                },
                {
                  "key": "B",
                  "text": "A contrast with something."
                },
                {
                  "key": "C",
                  "text": "The possible cause of something."
                },
                {
                  "key": "D",
                  "text": "The likely result of something."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 36,
              "prompt": "What does the writer suggest about Evans' and Levinson's theory of language development?",
              "options": [
                {
                  "key": "A",
                  "text": "It had not been previously considered."
                },
                {
                  "key": "B",
                  "text": "It is presented in a convincing way."
                },
                {
                  "key": "C",
                  "text": "It has been largely rejected by other linguists."
                },
                {
                  "key": "D",
                  "text": "It is not supported by the evidence."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 37,
              "prompt": "Which of the following best describes the writer's purpose?",
              "options": [
                {
                  "key": "A",
                  "text": "To describe progress in the field of cognitive science."
                },
                {
                  "key": "B",
                  "text": "To defend a long-held view of language learning."
                },
                {
                  "key": "C",
                  "text": "To identify the similarities between particular languages."
                },
                {
                  "key": "D",
                  "text": "To outline opposing views concerning the nature of language."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        },
        {
          "id": "t24-p3-g3",
          "questionRange": {
            "start": 38,
            "end": 40
          },
          "type": "matching_sentence_endings",
          "title": "Questions 38–40: Matching Sentence Endings",
          "instructions": "Complete each sentence with the correct ending, A–E, below.\nDrag the correct ending into the box next to each statement.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "words of a certain grammatical type."
            },
            {
              "key": "B",
              "text": "a sequence of sounds predicted by UG."
            },
            {
              "key": "C",
              "text": "words which can have more than one meaning."
            },
            {
              "key": "D",
              "text": "the language feature regarded as the most basic."
            },
            {
              "key": "E",
              "text": "sentences beyond a specified length."
            }
          ],
          "allowReuseOptions": false,
          "questions": [
            {
              "number": 38,
              "prompt": "The Arrernte language breaks a 'rule' concerning ___.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 39,
              "prompt": "The Lao language has been identified as lacking ___.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 40,
              "prompt": "It has now been suggested that Amazonian Piraha does not have ___.",
              "acceptedAnswers": [
                "D"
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
