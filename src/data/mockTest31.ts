import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_31: ReadingTest = {
  "id": "ielts-reading-test-31",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 31",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 31",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 41,
  "passages": [
    {
      "id": "t31-p1",
      "partNumber": 1,
      "title": "The Dunedin Study",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t31-p1-p1",
          "text": "The Dunedin Study is one of the world's longest-running and most influential longitudinal research projects, tracking the lives of a single group of people from birth into adulthood. It began in the early 1970s in Dunedin, a small city on the South Island of New Zealand, and has continued for more than five decades. Over this period, the study has provided valuable insights into human health, behaviour and development across the entire lifespan."
        },
        {
          "id": "t31-p1-p2",
          "text": "The study originally enrolled 1,037 babies born at Queen Mary Hospital in Dunedin between April 1972 and March 1973. These children were first assessed at the age of three, and the research team has continued to assess them at regular intervals ever since - at ages 5, 7, 9, 11, 13, 15, 18, 21, 26, 32, 38, and most recently at age 45. Remarkably, the study has retained more than 90% of the original participants, an extraordinary achievement in longitudinal research. Many participants now travel back to Dunedin from around the world for each assessment phase, demonstrating their commitment to the project."
        },
        {
          "id": "t31-p1-p3",
          "text": "The scope of the Dunedin Study is exceptionally broad. Researchers have collected data on virtually every aspect of human life: physical health, mental health, personality, cognitive abilities, family relationships, education, employment, and social behaviour. Participants have undergone physical examinations, dental checks, lung function tests, and brain scans. They have completed questionnaires about their life satisfaction, relationships, and experiences. They have provided blood samples for genetic analysis. This wealth of data has made the study a unique resource for understanding how early life experiences shape later outcomes."
        },
        {
          "id": "t31-p1-p4",
          "text": "One of the most famous findings from the Dunedin Study concerns the development of self-control. Researchers found that children with low self-control at age three were more likely to experience health problems, financial difficulties, and criminal behaviour as adults. This finding held true even after accounting for differences in intelligence and social background. It suggested that teaching self-control skills in early childhood could have lifelong benefits. Another important discovery related to ageing: the study showed that biological ageing begins earlier than previously thought, with signs of decline detectable in some people as young as 26."
        },
        {
          "id": "t31-p1-p5",
          "text": "The study has also made major contributions to understanding mental illness. By following the same individuals over time, researchers could distinguish between temporary difficulties and persistent problems. They identified that most people who experience mental health problems do so at some point in their lives, but that the minority with persistent problems account for a disproportionate share of the burden on health services. This finding has influenced mental health policy in New Zealand and elsewhere."
        },
        {
          "id": "t31-p1-p6",
          "text": "In the realm of genetics, the Dunedin Study has been at the forefront of research into gene-environment interactions. By combining genetic data with detailed life histories, researchers have shown that genetic predispositions often only lead to problems in combination with environmental stressors. For example, individuals with a particular variant of a gene involved in serotonin transport were more likely to become depressed, but only if they had experienced stressful life events. This helped resolve the long-standing debate about whether depression is \"genetic\" or \"environmental\" - it is both."
        },
        {
          "id": "t31-p1-p7",
          "text": "The study's influence extends far beyond New Zealand. Its findings have been published in leading scientific journals and have informed policy in areas such as child welfare, education, criminal justice, and health care. Governments and international organisations have drawn on its results to design interventions aimed at improving life outcomes for vulnerable children. The study has also trained generations of researchers who have gone on to lead similar projects in other countries."
        },
        {
          "id": "t31-p1-p8",
          "text": "As the original participants enter their fifties, the Dunedin Study is entering a new phase. Researchers are now focusing on ageing and the transition to later life. They are studying how the experiences of midlife work stress, relationships, health behaviours - influence health and well-being in old age. They are also beginning to study the children of the original participants, creating a third generation of data that will allow even deeper insights into how traits and conditions are passed down through families."
        },
        {
          "id": "t31-p1-p9",
          "text": "The success of the Dunedin Study rests on several factors: the stability of the research team, the commitment of the participants, and the vision of its founders. It stands as a testament to the value of long-term investment in research and to the power of following a single group of people through the twists and turns of their lives."
        }
      ],
      "questionGroups": [
        {
          "id": "t31-p1-g1",
          "questionRange": { "start": 1, "end": 6 },
          "type": "true_false_not_given",
          "title": "Questions 1–6: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 1–6, select:\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this",
          "questions": [
            {
              "number": 1,
              "prompt": "Many participants travel back to Dunedin for each assessment phase.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 2,
              "prompt": "The study originally enrolled more than 2,000 babies born in Dunedin.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 3,
              "prompt": "The study has retained less than 50% of the original participants.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 4,
              "prompt": "Researchers found that self-control at age three predicts adult outcomes.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 5,
              "prompt": "The study showed that biological ageing begins after age 40.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 6,
              "prompt": "The study’s findings have influenced policy in several countries.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            }
          ]
        },
        {
          "id": "t31-p1-g2",
          "questionRange": { "start": 7, "end": 10 },
          "type": "sentence_completion",
          "title": "Questions 7–10: Sentence Completion",
          "instructions": "Complete the sentences below.\nChoose NO MORE THAN TWO WORDS from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "The Dunedin Study",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "Participants have undergone physical examinations, dental checks, and {{q:7}} scans.",
                  "Children with low {{q:8}} at age three were more likely to have problems as adults.",
                  "The study helped resolve the debate about whether depression is genetic or {{q:9}}.",
                  "Researchers are now beginning to study the {{q:10}} of the original participants."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 7,
              "prompt": "Participants have undergone physical examinations, dental checks, and ___ scans.",
              "acceptedAnswers": ["brain", "brain scans"]
            },
            {
              "number": 8,
              "prompt": "Children with low ___ at age three were more likely to have problems as adults.",
              "acceptedAnswers": ["self-control", "self control"]
            },
            {
              "number": 9,
              "prompt": "The study helped resolve the debate about whether depression is genetic or ___.",
              "acceptedAnswers": ["environmental"]
            },
            {
              "number": 10,
              "prompt": "Researchers are now beginning to study the ___ of the original participants.",
              "acceptedAnswers": ["children"]
            }
          ]
        },
        {
          "id": "t31-p1-g3",
          "questionRange": { "start": 11, "end": 13 },
          "type": "multiple_choice_single",
          "title": "Questions 11–13: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C, or D.",
          "questions": [
            {
              "number": 11,
              "prompt": "How many participants were originally enrolled in the Dunedin Study?",
              "options": [
                { "key": "A", "text": "1,037" },
                { "key": "B", "text": "2,000" },
                { "key": "C", "text": "500" },
                { "key": "D", "text": "45" }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 12,
              "prompt": "What did the study find about mental health problems?",
              "options": [
                { "key": "A", "text": "Most people never experience mental health problems." },
                { "key": "B", "text": "Only a small number of people experience any mental health problems." },
                { "key": "C", "text": "A minority with persistent problems account for most of the burden on health services." },
                { "key": "D", "text": "Mental health problems are usually temporary and resolve without treatment." }
              ],
              "acceptedAnswers": ["C"]
            },
            {
              "number": 13,
              "prompt": "What factor has contributed to the success of the Dunedin Study?",
              "options": [
                { "key": "A", "text": "Large government funding" },
                { "key": "B", "text": "The stability of the research team" },
                { "key": "C", "text": "The diversity of the original participants" },
                { "key": "D", "text": "International media attention" }
              ],
              "acceptedAnswers": ["B"]
            }
          ]
        }
      ]
    },
    {
      "id": "t31-p2",
      "partNumber": 2,
      "title": "The art of deception",
      "subtitle": "Do tiny changes of facial expression show whether someone is telling lies?",
      "rubric": "You should spend about 20 minutes on Questions 14–27, which are based on Reading Passage 2.",
      "paragraphs": [
        {
          "id": "t31-p2-p1",
          "text": "Forty years ago, the research psychologist Dr Paul Ekman was addressing a group of young psychiatrists in training when he was asked a question, the answer to which has kept him busy ever since. Suppose the group wanted to know, a particular patient swears they are telling the truth. They look and sound since. So here is the question is there any way you can be sure they are telling the truth? Ekman did not know the answer then, but wanted to find out."
        },
        {
          "id": "t31-p2-p2",
          "text": "As part of his research, he had already filmed a series of 12- minutes interview with psychiatric patients. In a subsequent conversation, one of the patients sold him that she had lied to him. So, Ekman sat and looked at the film but saw nothing noteworthy. Then he slowed it down and looked again. Then he slowed it even further. And suddenly, there, across just two frames of the film, he saw it: an intense expression of extreme anguish. It lasted less than a 15th of a second, but once he had spotted the first expression, he soon found three more examples in that same interview. He termed his discovery \"micro- expression: very rapid intense demonstrations of emotion that the subject intended to be concealed."
        },
        {
          "id": "t31-p2-p3",
          "text": "Over the course of the next four-decade Ekman successfully demonstrated a proposition first suggested by Charles Darwin: that the ways in which we express rage, disgust, contempt, fear, surprise, happiness and sadness are universal. The facial muscles triggered by those seven basic emotions are, he has shown, essentially standard, regardless of language and culture, from the US to Japan and Brazil to Papua New Guinea. What is more, expressions of emotion are impossible to suppress and, particularly when we are lying, micro- expressions of powerfully felt emotions will inevitably flit across our face before we get the chance to stop them."
        },
        {
          "id": "t31-p2-p4",
          "text": "Fortunately for liars, most people will fail to spot these fleeting signals of inner torment. Of the 15000 Ekman has tested, only 50 people, whom he calls \"naturals\", have been able to do it. But given a little more training. Ekman says, almost anyone can develop the skill. He should know, since these tests were completed in the mid-1980s and the first publication of his research, he has been called in by the FBI and CIA (among countless more law-enforcement and other agencies around the world), not just to solve cases, but to teach them how to use his technique for themselves. He has held workshops for defense and prosecution lawyers, health professionals, even jealous spouses, all of them wanting to know exactly when someone is not being 100 per cent candid."
        },
        {
          "id": "t31-p2-p5",
          "text": "Most recently, Ekman's research has resulted in a new television series about the exploits of the fictional Dr Cal Lightman, a scientist who studies involuntary body language to discover not only if you are lying. But why you might have been motivated to do so. According to the publicity blurb, Lightman is a human lie detector, even more accurate than a polygraph test. Ekman concedes has was skeptical when the producer first approached him with the idea of turning his life's work into a TV series, and initially would have stopped the project if he could. In particular, he was fearful that the show would exaggerate the effectiveness of his techniques and create the quite inaccurate impression among audiences that criminals could no longer hope to get away with lying. In the worst-case scenario, he was concerned about unfair convictions, that one day someone not properly trained in his techniques might be sitting on a jury and wrongly find someone guilty of a crime simply on the basis of a television programme."
        },
        {
          "id": "t31-p2-p6",
          "text": "In the end though, he was won over because the series is unusual in several respects. It is the first time, as far as Ekman is aware, that a commercial TV drama has been based on the work of just one scientist. That scientist is also deeply involved in the project, talking through plot ideas and checking five successive drafts of each script to ensure details are correct. He was also impressed with the producer's manifestly serious and well- intentioned reasons for making the programme. Now that the first series has been completed, he believes probably 80-90 per cent of the show is based on fact and that's good enough for what is. After all, a drama, not a documentary."
        },
        {
          "id": "t31-p2-p7",
          "text": "Ekman, incidentally, professes to have been a terrible liar ever since he was a small boy and observes that ability to detect a lie and the ability to lie successfully are completely unrelated. He has been asked by people running for high office if he could teach them to become\" more credible with the public but has always refused to use his skills in that way on ethical grounds. He also insists that there are various kinds of lies. A \"true\" lie can be identified by having two essential characteristics there must be a deliberate intent to mislead and there must be no notification that this is what is occurring. This means that an actor or a poker player isn't a true liar. They' are supposed to deceiving you, it's part of the game, and the same is true of flattery. He prefers to focus on the kinds of lies where the liar would be on grave trouble if they were found out, and where the target would feel properly aggrieved if they knew."
        }
      ],
      "questionGroups": [
        {
          "id": "t31-p2-g1",
          "questionRange": { "start": 14, "end": 18 },
          "type": "multiple_choice_single",
          "title": "Questions 14–18: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.\nWrite the correct letter in boxes 14–18 on your answer sheet.",
          "questions": [
            {
              "number": 14,
              "prompt": "According to the writer, Ekman became interested in lying after a question from his",
              "options": [
                { "key": "A", "text": "peers" },
                { "key": "B", "text": "patients" },
                { "key": "C", "text": "students" },
                { "key": "D", "text": "teachers" }
              ],
              "acceptedAnswers": ["C"]
            },
            {
              "number": 15,
              "prompt": "The writer refers to the 12-minute interviews in order to",
              "options": [
                { "key": "A", "text": "illustrate how frequently patients lie" },
                { "key": "B", "text": "describe the origins of Ekman’s theories" },
                { "key": "C", "text": "compare Ekman’s research to previous studies" },
                { "key": "D", "text": "show how patients’ behaviour is affected by filming" }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 16,
              "prompt": "What is the writer’s point in the third paragraph?",
              "options": [
                { "key": "A", "text": "Micro-expressions are common to all people." },
                { "key": "B", "text": "Recent research has refuted an old idea." },
                { "key": "C", "text": "With practice we can learn to control our micro-expressions." },
                { "key": "D", "text": "Human society is too complex to allow for generalisations." }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 17,
              "prompt": "What are we told about Ekman’s conclusions from his tests?",
              "options": [
                { "key": "A", "text": "It’s natural for people to lie." },
                { "key": "B", "text": "Few untrained people can detect lying." },
                { "key": "C", "text": "Most liars suffer from periods of depression." },
                { "key": "D", "text": "All of his subjects were trained to identify micro-expressions." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 18,
              "prompt": "What point does the writer make about Ekman’s techniques in the fourth paragraph?",
              "options": [
                { "key": "A", "text": "They take decades to teach." },
                { "key": "B", "text": "They have been in great demand." },
                { "key": "C", "text": "They have aroused the suspicions of some agencies." },
                { "key": "D", "text": "They can be used by a limited range of occupations." }
              ],
              "acceptedAnswers": ["B"]
            }
          ]
        },
        {
          "id": "t31-p2-g2",
          "questionRange": { "start": 19, "end": 23 },
          "type": "summary_completion",
          "title": "Questions 19–23: Summary Completion",
          "instructions": "Complete the summary using the list of words, A–I, below.\nWrite the correct letter, A–I, in boxes 19–23 on your answer sheet.",
          "sharedOptions": [
            { "key": "A", "text": "consequences" },
            { "key": "B", "text": "crimes" },
            { "key": "C", "text": "false beliefs" },
            { "key": "D", "text": "motives" },
            { "key": "E", "text": "justice" },
            { "key": "F", "text": "accuracy" },
            { "key": "G", "text": "acting" },
            { "key": "H", "text": "research" },
            { "key": "I", "text": "ratings" }
          ],
          "allowReuseOptions": false,
          "structuredTemplate": {
            "heading": "The television series based on Ekman’s work",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "A new TV series based on Ekman’s work features a hero named Lightman, who detects lies. Initially, Ekman was unenthusiastic about the TV project because he feared the possibility of encouraging viewers {{q:19}}. For example, he was worried that one day the programme could result in {{q:20}} not being carried out. Ultimately, though, he has given the show his blessing because he is not aware of any other comparable programme based on a single person’s {{q:21}}. The {{q:22}} of the show’s producer have been another pleasant surprise and, considering the genre of the programme, Ekman is happy with the show’s overall {{q:23}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 19,
              "prompt": "encouraging viewers ___",
              "acceptedAnswers": ["C"]
            },
            {
              "number": 20,
              "prompt": "result in ___ not being carried out",
              "acceptedAnswers": ["E"]
            },
            {
              "number": 21,
              "prompt": "based on a single person’s ___",
              "acceptedAnswers": ["H"]
            },
            {
              "number": 22,
              "prompt": "The ___ of the show’s producer",
              "acceptedAnswers": ["D"]
            },
            {
              "number": 23,
              "prompt": "happy with the show’s overall ___",
              "acceptedAnswers": ["F"]
            }
          ]
        },
        {
          "id": "t31-p2-g3",
          "questionRange": { "start": 24, "end": 27 },
          "type": "true_false_not_given",
          "title": "Questions 24–27: True / False / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 2?\nWrite:\nTRUE — if the statement is true\nFALSE — if the statement is false\nNOT GIVEN — if the information is not given in the passage",
          "questions": [
            {
              "number": 24,
              "prompt": "Ekman regrets the lies he told as a child.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 25,
              "prompt": "People who are good at lying tend to be good at detecting lies.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 26,
              "prompt": "Ekman has worked with poker players to help them lie more convincingly.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 27,
              "prompt": "Ekman is more interested in the types of lies with serious consequences.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            }
          ]
        }
      ]
    },
    {
      "id": "t31-p3",
      "partNumber": 3,
      "title": "Science and Filmmaking",
      "rubric": "You should spend about 20 minutes on Questions 28–41, which are based on Reading Passage 3.",
      "paragraphs": [
        {
          "id": "t31-p3-p1",
          "text": "Academics are now working more with filmmakers who are impressed by the results of their research in computer-generated imagery (CGI). Every year the film academy in the USA celebrates the outstanding achievements of the year in a ceremony known as the Oscars. An increasingly important component of the ceremony is the presentation of the Scientific and Technical awards. In 2004 a notable event took place: the academic world met the cinematographic world when researchers from Stanford University in the USA were awarded an Oscar. These researchers, led by Steve Marschner, were from the field of Computer Graphics at Stanford. They were part of a growing cohort of computer scientists that has become fundamental to moviemaking."
        },
        {
          "id": "t31-p3-p2",
          "text": "Films have shown that it is possible to use CGI to make actors look younger, older, weaker or stronger than they actually are in a surprisingly realistic manner. At least, it is possible if the altered actors are not filmed too closely. This is because the difficulty of recreating the textures of both skin and fabric means that the effect is less convincing when seen close up. The work of Marschner and his colleagues has greatly improved the accurate and realistic modeling of both skin and fabric. They recognized that one of the difficulties of creating lifelike characters in the computer world is that, in CGI, the characters' skin is opaque (two-dimensional) whereas real skin is in fact translucent (three-dimensional), that is to say, it is semi-transparent."
        },
        {
          "id": "t31-p3-p3",
          "text": "Marschner and his colleagues received the Oscar for their work in successfully producing a CGI model that simulates translucency; this is when light penetrates skin and then scatters below the skin's surface before re-emerging. This is called subsurface scattering, and the mathematics for the model goes back many decades to the time when it was used in astrophysics. Because human skin is naturally translucent, it was necessary to be able to create this artificially in order to simulate the soft appearance of real skin. Previous CGI models, which assumed that skin was entirely opaque, resulted in characters with a plastic appearance."
        },
        {
          "id": "t31-p3-p4",
          "text": "The scientists' new model of CGI was so important in bringing digital characters to life that, within two years of their original research paper, all the major special-effects studios had incorporated it into their digital rendering systems. However, despite their award, the scientists, with admirable tenacity, continued their search for perfection, as they still did not feel that they had yet satisfactorily recreated the subtle ways light is reflected. To do this, they began to look in detail at the way skins and fabrics reflect light differently according to their make-up: the exact arrangement of fibers in fabric and the network of fibers in skin. Marschner and his team tried to do this by using computerized tomography, which is most familiar as a medical technique for examining people's internal organs. Like classical radiology, it uses X-rays, but because the image is constructed inside a computer using exposures taken from many different positions, rather than a single exposure on photographic film, it can capture fine details that are invisible in classical radiography."
        },
        {
          "id": "t31-p3-p5",
          "text": "Unfortunately, the scientists understood that at this point in time they could not use computerized tomography on skin, because a very high-intensity X-ray is needed to show the kind of detail they wanted and this would be very dangerous for human skin. They have, however, had some success with fabric. Using this new method of imaging, they are able to accurately record the three-dimensional structure of all the fibers in a number of small pieces of fabric. These same pieces of fabric, through the use of CGI, can then be patched together to form an entire garment inside a computer, in the same way that a small group of actors can be made to look like hundreds of people gathered together. A garment created through CGI is therefore made up of pieces of fabric whose internal structure has been pre-recorded. This means that the way light is reflected by the garment can be calculated far more realistically than if the scientists just made a computer model of what they thought the interior of the fabric looked like."
        },
        {
          "id": "t31-p3-p6",
          "text": "Cinematography will benefit from this because, although it may take some years to be able to use computerized tomographic imaging of skin, for the moment the movement of a virtual cloak or the lifting of a computerized hat should look far more realistic. In the meantime, according to Marschner's colleague Kavita Bala, the technology might have an application in online retailing. At the moment, people buying clothes over the internet have only a standard photograph to help them choose their purchases. It is hoped that if online shoppers can view items which have been presented through the use of computerized tomography graphics, they will have a much better understanding of what the material the item is made of is really like."
        },
        {
          "id": "t31-p3-p7",
          "text": "Marschner is now working on the way light is scattered from individual hairs. He says, 'I feel lucky to be working in this niche. I'm a visual person and to be able to spend my time scrutinizing the world around me, trying to understand why it looks the way it does, is very rewarding'."
        }
      ],
      "questionGroups": [
        {
          "id": "t31-p3-g1",
          "questionRange": { "start": 28, "end": 33 },
          "type": "multiple_choice_single",
          "title": "Questions 28–33: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 28,
              "prompt": "What is the writer's main point in the first paragraph?",
              "options": [
                { "key": "A", "text": "Computer scientists are rarely represented at the Oscars." },
                { "key": "B", "text": "Film-industry awards hold little interest for computer scientists." },
                { "key": "C", "text": "The USA rewards film actors more than computer scientists." },
                { "key": "D", "text": "Computer scientists are becoming a vital part of the film industry." }
              ],
              "acceptedAnswers": ["D"]
            },
            {
              "number": 29,
              "prompt": "When describing the way computer-generated imagery changes actors' appearance, what does the writer suggest?",
              "options": [
                { "key": "A", "text": "CGI looks best from a distance." },
                { "key": "B", "text": "CGI interferes with actors' facial expressions." },
                { "key": "C", "text": "Audiences expect too much of CGI." },
                { "key": "D", "text": "The scientists had hoped for more convincing results." }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 30,
              "prompt": "What does the writer suggest about the scientists' attitude to their work in the fourth paragraph?",
              "options": [
                { "key": "A", "text": "They were motivated to get as near to reality as possible." },
                { "key": "B", "text": "They were interested in gaining recognition for their work." },
                { "key": "C", "text": "They thought it could have medical applications." },
                { "key": "D", "text": "They hoped to receive further funding for their research." }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 31,
              "prompt": "What are we told about computerised tomography?",
              "options": [
                { "key": "A", "text": "It has only recently been used by doctors." },
                { "key": "B", "text": "It is similar to X-rays in the way it works." },
                { "key": "C", "text": "Filmmakers have used it for many years for special lighting effects." },
                { "key": "D", "text": "It can be administered using traditional radiography machines." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 32,
              "prompt": "Which of these advantages does the writer attribute to the current use of computerised tomography?",
              "options": [
                { "key": "A", "text": "It is most effective when used to create images of skin." },
                { "key": "B", "text": "It can make a few people seem like a crowd." },
                { "key": "C", "text": "It allows clothes designers to create new designs." },
                { "key": "D", "text": "It is practical because of the time it takes." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 33,
              "prompt": "The writer mentions Kavita Bala in order to",
              "options": [
                { "key": "A", "text": "comment on the success of CGI in commercial contexts." },
                { "key": "B", "text": "highlight the link between CGI and photography." },
                { "key": "C", "text": "show that Marschner's team are uncertain about the future of CGI." },
                { "key": "D", "text": "demonstrate a use for CGI outside the film industry." }
              ],
              "acceptedAnswers": ["D"]
            }
          ]
        },
        {
          "id": "t31-p3-g2",
          "questionRange": { "start": 34, "end": 37 },
          "type": "yes_no_not_given",
          "title": "Questions 34–37: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the views of the writer in Reading Passage 3?\nIn boxes 34–37 on your answer sheet, write:\nYES — if the statement agrees with the views of the writer\nNO — if the statement contradicts the views of the writer\nNOT GIVEN — if it is impossible to say what the writer thinks about this",
          "questions": [
            {
              "number": 34,
              "prompt": "It used to be unusual for university researchers to receive a cinematography award.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["YES"]
            },
            {
              "number": 35,
              "prompt": "CGI is popular among ageing actors.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 36,
              "prompt": "The scientists' success in generating images of complete CGI garments has won them many awards.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 37,
              "prompt": "It will be a long time before computerised tomographic imaging of fabric is used by filmmakers.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NO"]
            }
          ]
        },
        {
          "id": "t31-p3-g3",
          "questionRange": { "start": 38, "end": 41 },
          "type": "summary_completion",
          "title": "Questions 38–41: Summary Completion",
          "instructions": "Complete the summary using the list of words, A–I, below.",
          "sharedOptions": [
            { "key": "A", "text": "light" },
            { "key": "B", "text": "transparency" },
            { "key": "C", "text": "age" },
            { "key": "D", "text": "use" },
            { "key": "E", "text": "astrophysics" },
            { "key": "F", "text": "mathematics" },
            { "key": "G", "text": "improvement" },
            { "key": "H", "text": "colour" },
            { "key": "I", "text": "translucency" }
          ],
          "allowReuseOptions": false,
          "structuredTemplate": {
            "heading": "The work of Marschner and his colleagues",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "For many years, CGI characters did not appear entirely lifelike as their skin appeared plastic. Marschner and his colleagues were the first to apply an understanding of how {{q:38}} interacts with human skin. Their CGI model is based on a novel application of principles of {{q:39}} which had previously been applied in other scientific research. The importance of CGI to the film industry has led to the {{q:40}} of Marschner's model by special-effects studios. Marschner's model has led to the {{q:41}} of cinematography."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 38,
              "prompt": "how ___ interacts with human skin",
              "acceptedAnswers": ["A"]
            },
            {
              "number": 39,
              "prompt": "principles of ___ which had previously been applied in other scientific research",
              "acceptedAnswers": ["E"]
            },
            {
              "number": 40,
              "prompt": "led to the ___ of Marschner's model by special-effects studios",
              "acceptedAnswers": ["D"]
            },
            {
              "number": 41,
              "prompt": "Marschner's model has led to the ___ of cinematography",
              "acceptedAnswers": ["G"]
            }
          ]
        }
      ]
    }
  ],
  "createdAt": "2026-12-24T04:55:00.000Z",
  "updatedAt": "2026-12-24T04:55:00.000Z"
};
