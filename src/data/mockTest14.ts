import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_14: ReadingTest = {
  "id": "ielts-reading-test-14",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 14",
  "sourceLabel": "Batch 2 PDFs (Barcode, Australia's camouflaged creatures, Big Data)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t14-passage-1",
      "partNumber": 1,
      "title": "The History of the Bar Code",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t14-p1-a",
          "label": "A",
          "text": "The first step toward today’s bar codes came in 1948, when Bernard Silver, a graduate student in the USA, overheard a conversation in the halls of Philadelphia’s Drexel Institute of Technology. The president of a food chain was pleading with a professor to undertake research on a method of capturing product information automatically at store checkouts. The professor turned down the request, but Bernard Silver mentioned the conversation to his friend Norman Woodland, a twenty-seven-year-old teacher at Drexel."
        },
        {
          "id": "t14-p1-b",
          "label": "B",
          "text": "The problem fascinated the two friends, and they set about thinking of a solution. Their first idea was to use patterns printed with an ink that would glow under ultraviolet light, and they built a device to test the concept. It worked, but the printing costs were high and the patterns faded over time. Nonetheless, they were convinced they had a workable idea. After several months of work they came up with the linear bar code, using elements from two established technologies: Morse code, in which letters and numbers are coded into a system of dots and dashes, and the method used to record soundtracks in movies. Silver and Woodland patented the idea in 1952, describing their invention as ‘article classification… through the medium of identifying patterns’. But the cost, together with the fact that their scanning equipment was rather unreliable, made the idea a non-starter at that time."
        },
        {
          "id": "t14-p1-c",
          "label": "C",
          "text": "Scanning systems made little progress until the 1970s, when lasers became affordable. Following this, various systems came into use around the world in stores, libraries, factories, and the like, each with its own proprietary code, but there was no standardization. A consortium of grocery manufacturers and retailers therefore set up a committee to look into bar codes, and to standardize what became known formally as the Universal Product Code (UPC). At the heart of the committee’s guidelines were a few basic principles. To make life easier for the cashier, bar codes would have to be readable from almost any angle and at a range of distances. Because they would be reproduced by the million, the labels would have to be cheap and easy to print. And to be affordable, automated checkout systems would have to pay for themselves in two and a half years."
        },
        {
          "id": "t14-p1-d",
          "label": "D",
          "text": "The committee considered more than a dozen versions of bar codes, including one based on multi-colored dots and another using a circular bull's-eye design with lines radiating from a central point. On April 1, 1973, they unanimously agreed on a standardized UPC, a combination of black and white lines and numbers, based on Woodland and Silver's idea but developed by George Laurer at IBM. Alan Haberman, who headed the subcommittee as president of First National Stores, described the bar code as a kind of world language that worked for everyone. He recalls proudly, 'We showed that it could be done on a massive scale, that cooperation... was possible for the common good, and that business didn't need the government to shove them in the right direction.'"
        },
        {
          "id": "t14-p1-e",
          "label": "E",
          "text": "The investment involved in the bar-code revolution was huge. Each of the tens of thousands of grocery outlets in the US had to spend at least $200,000 on new scanning equipment. Chains had to install new data processing centers and retrain their employees. Printers had to develop the new types of ink, plates, and other technology to reproduce the code with the exact tolerances it requires, and manufacturers had to spend millions of dollars a year on the labels."
        },
        {
          "id": "t14-p1-f",
          "label": "F",
          "text": "On June 26, 1974, all the tests were done, all the proposals were complete, all the standards were set, and at a supermarket in Ohio, a single pack of Juicy Fruit chewing gum became the first retail product sold with the help of a bar code scanner. Decades of schemes and billions of dollars in investment now became a practical reality. The bar code on any product could be read and understood in every suitably equipped store. The advantages of the system were not clear immediately, as wholesalers, retailers and customers remained suspicious. Some customers believed bar codes were a form of surveillance. During the early weeks, Business Week magazine ran the headline 'The Supermarket Scanner That Failed'. However, the benefits eventually became apparent. 'It turns out there were massive savings in labor and other areas,' Haberman says. These included checking out items at twice the speed compared to using traditional equipment, which meant shorter lines. And it did not take supermarkets too long to see that, as well as vastly improving customer service, the bar code could hugely reduce the amount of time spent checking inventory."
        },
        {
          "id": "t14-p1-g",
          "label": "G",
          "text": "Now, every day more than 5 billion bar codes are scanned in retail outlets throughout the world. Passengers' luggage is tagged with bar codes by airlines. Staff attach them to babies to ensure the right babies go home from hospitals with the right mothers. Runners in major marathons set off with bar codes on their vests, and librarians rely on them. Tiny bar codes have even been mounted on bees by researchers to track their movements. As for that original pack of Juicy Fruit, it is now, unchewed and unopened, in the Smithsonian Institution National Museum of American History in Washington."
        }
      ],
      "questionGroups": [
        {
          "id": "t14-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 8
          },
          "type": "note_completion",
          "title": "Questions 1–8: Note Completion",
          "instructions": "Complete the notes below. Write ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "History of the Bar Code",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "1948–1952 (Methods of recording information automatically were developed by Silver and Woodland.)",
                "lines": [
                  "First system: used ultraviolet light and a special type of {{q:1}} (problems: expensive and not permanent)",
                  "Second system: based on technology used in Morse code and also on the method used to record soundtracks in {{q:2}} (problems: high {{q:3}} and unreliable scanning equipment)"
                ]
              },
              {
                "subheading": "1970s",
                "lines": [
                  "Availability of cheaper {{q:4}} meant scanning technology spread more widely",
                  "Problem: lack of {{q:5}} in code systems",
                  "April 1973: committee agreed on one Universal Product Code (UPC)",
                  "June 1974: a pack of Juicy Fruit chewing gum was sold using a bar code scanner"
                ]
              },
              {
                "subheading": "Advantages of the bar code system:",
                "lines": [
                  "supermarkets needed to spend less on labour",
                  "the {{q:6}} speed of checkouts increased",
                  "doing inventories became much cheaper"
                ]
              },
              {
                "subheading": "Present day (Users of bar codes include:)",
                "lines": [
                  "retail companies, airlines, staff in hospitals",
                  "participants in {{q:7}}",
                  "scientists studying {{q:8}}"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 1,
              "prompt": "used ultraviolet light and a special type of ___",
              "acceptedAnswers": [
                "ink"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 2,
              "prompt": "the method used to record soundtracks in ___",
              "acceptedAnswers": [
                "movies"
              ]
            },
            {
              "number": 3,
              "prompt": "problems: high ___ and unreliable scanning equipment",
              "acceptedAnswers": [
                "cost"
              ]
            },
            {
              "number": 4,
              "prompt": "Availability of cheaper ___ meant scanning technology spread more widely",
              "acceptedAnswers": [
                "lasers"
              ]
            },
            {
              "number": 5,
              "prompt": "Problem: lack of ___ in code systems",
              "acceptedAnswers": [
                "standardization"
              ]
            },
            {
              "number": 6,
              "prompt": "the ___ speed of checkouts increased",
              "acceptedAnswers": [
                "twice"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 7,
              "prompt": "participants in ___",
              "acceptedAnswers": [
                "marathons"
              ]
            },
            {
              "number": 8,
              "prompt": "scientists studying ___",
              "acceptedAnswers": [
                "bees"
              ]
            }
          ]
        },
        {
          "id": "t14-p1-g2",
          "questionRange": {
            "start": 9,
            "end": 13
          },
          "type": "true_false_not_given",
          "title": "Questions 9–13: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 9,
              "prompt": "Bernard Silver was asked by the president of a food chain to develop a system for capturing product information automatically.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 10,
              "prompt": "The committee established in the 1970s wanted bar codes to be easy to use and inexpensive to produce.",
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 11,
              "prompt": "Alan Haberman believed that government intervention was unnecessary in the development of the bar code system.",
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 12,
              "prompt": "Many grocery outlets could not afford the scanning equipment required for the new system.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 13,
              "prompt": "It took some time for users to recognize the benefits of the new bar code system.",
              "acceptedAnswers": [
                "TRUE"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t14-passage-2",
      "partNumber": 2,
      "title": "Australia's camouflaged creatures",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t14-p2-a",
          "label": "A",
          "text": "Most species use camouflage to some extent. If they are convincing, they survive to pass their genes on to future generations. After generations of natural selection, animals can develop astonishingly complex camouflage techniques, manipulating shape, colour and movement. 'The principle of camouflage is to make it economically unviable for a predator to pursue a particular species of prey,' explains Professor Mark Elgar, of the University of Melbourne. 'Camouflage increases the search time and, as a consequence, the predator will simply target another species, either because it doesn't see the camouflaged individual or it just finds something more obvious to do.'"
        },
        {
          "id": "t14-p2-b",
          "label": "B",
          "text": "The easiest way for an animal to disguise itself is to be invisible in its surroundings. To that end, stick and leaf insects have evolved complex camouflage to hide themselves from predators. Many have the texture of sticks or dry leaves, while others imitate living foliage, even the veins in a leaf. Some insects develop blemishes to match the spots caused by disease. A convincing appearance only works if its owner also acts the part, so during the day the creature using this type of camouflage keeps motionless, or sways like a dead leaf in the breeze. If disturbed, it falls to the ground and stays still. Entomologist Paul Zborowski, who has spent decades photographing inconspicuous creatures, rates the desert insects of Central Australia as the most convincingly disguised creatures he's seen. 'It's an incredibly old habitat so the creatures have had a long time to adapt,' Zborowski explains. Most of them behave like stones and don't move all day, feeding only at night."
        },
        {
          "id": "t14-p2-c",
          "label": "C",
          "text": "A tawny frogmouth sitting motionless on a stump also illustrates the importance of pairing a persuasive costume with behaviour. Professor Gisela Kaplan of the University of New England, in Australia, says the frogmouth's skill at camouflaging is learned behaviour. While adopting a pose may be a reflex of the bird, and can be observed in a hatchling's first week, the ability to choose a backdrop which matches its colouration does not develop for 4–6 months. When the chicks land they are usually highly conspicuous, and their parents try to signal to them to move to a safe location."
        },
        {
          "id": "t14-p2-d",
          "label": "D",
          "text": "Fixed camouflage is only good against a relatively unchanging environment, so some animals, such as the cuttlefish, have evolved an adaptable disguise. They change to match the surroundings, using specialised cells and muscles. On Queensland's reefs, scientists have been studying another ocean dweller that uses colour change, although not to blend into the surroundings. Dr Karen Cheney, from the University of Queensland, says the bluestriped fangblenny alters its colouration to mimic other species of fish, allowing it to travel with them and benefit from safety in numbers. Its most impressive impersonation is of the black-with-neon-blue striped cleaner wrasse, which eats the parasites on larger fish. Not only does the fangblenny benefit from the reduced predation that comes with the wrasse's beneficial relationships with other fish, but the disguise also lets it get closer to prey. It darts out from the safety of the wrasse's cleaning station to nip at unsuspecting fish passing by, but doesn't attack those coming to be cleaned."
        },
        {
          "id": "t14-p2-e",
          "label": "E",
          "text": "The most famous form of mimicry, however, is for defence, not attack. Batesian mimicry refers to animals that gain protection from predators by imitating a dangerous organism, often using conspicuous colours. The nineteenth-century naturalist Henry Bates first suggested this camouflage technique after noticing that several Amazonian butterfly species looked the same. The technique was later called after him. In Australian waters, the harmless harlequin snake eel sports the same black and white bandings as the highly toxic, yellow-lipped sea krait, ensuring no predator will attack. However, the success of Batesian mimicry depends on the ratio of mimics to originals. If a predator encounters too many that are edible, it will just assume none of the animals with those markings are dangerous, explains Martyn Robinson, an educational naturalist with the Australian Museum."
        },
        {
          "id": "t14-p2-f",
          "label": "F",
          "text": "An imitation of a more dangerous creature needn't be exact, just enough to make potential predators hesitate. The hawk moth caterpillar has markings resembling a snake's eyes on its abdomen. When confronted, the caterpillar pulls its head in and the 'eyes' flash open. Whether the potential predator thinks it has seen a snake, or is simply startled is unclear, but the outcome is that the caterpillar lives to see another day."
        },
        {
          "id": "t14-p2-g",
          "label": "G",
          "text": "In Queensland's tablelands, the chameleon gecko has another way of making predators hesitate. Its body is brown, but its tail is banded in black and white. Robinson explains that if attacked, the chameleon gecko will drop off its tail, which will wriggle around on the ground. Many lizards do this, but in the case of the chameleon gecko the tail bones actually rub against one another, so it squeaks. 'The predator is, of course, thoroughly absorbed by this black-and-white-striped, wriggling, squeaking thing on the ground, and the gecko can sneak away,' Robinson says. It's a one-time-only trick: the regrown tail is brown, the same as the gecko's body. Such precise disguise and elaborate trickery illustrate the limitless possibilities of nature. But, as Robinson points out, only the most successful illusionists are here to tell the tale."
        }
      ],
      "questionGroups": [
        {
          "id": "t14-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 18
          },
          "type": "matching_information",
          "title": "Questions 14–18: Matching Information",
          "instructions": "Reading Passage 2 has seven sections, A–G. Which section contains the following information?",
          "allowReuseOptions": true,
          "sharedOptions": [
            {
              "key": "A",
              "text": "Section A"
            },
            {
              "key": "B",
              "text": "Section B"
            },
            {
              "key": "C",
              "text": "Section C"
            },
            {
              "key": "D",
              "text": "Section D"
            },
            {
              "key": "E",
              "text": "Section E"
            },
            {
              "key": "F",
              "text": "Section F"
            },
            {
              "key": "G",
              "text": "Section G"
            }
          ],
          "questions": [
            {
              "number": 14,
              "prompt": "A species that indicates to its young to move to a place where they are less visible.",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 15,
              "prompt": "An instance where sound is used to help an animal escape.",
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 16,
              "prompt": "A feature that can use camouflage to match a range of different backgrounds.",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 17,
              "prompt": "A claim that the majority of animals disguise themselves in some way.",
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 18,
              "prompt": "Examples of animals that use camouflage to look like plants.",
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "B"
            }
          ]
        },
        {
          "id": "t14-p2-g2",
          "questionRange": {
            "start": 19,
            "end": 23
          },
          "type": "matching_features",
          "title": "Questions 19–23: Matching People",
          "instructions": "Look at the following statements (Questions 19–23) and the list of people below. Match each statement with the correct person, A–F.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "Professor Mark Elgar"
            },
            {
              "key": "B",
              "text": "Paul Zborowski"
            },
            {
              "key": "C",
              "text": "Professor Gisela Kaplan"
            },
            {
              "key": "D",
              "text": "Dr Karen Cheney"
            },
            {
              "key": "E",
              "text": "Henry Bates"
            },
            {
              "key": "F",
              "text": "Martyn Robinson"
            }
          ],
          "questions": [
            {
              "number": 19,
              "prompt": "One species has a camouflage tactic that is not present from birth.",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 20,
              "prompt": "Species that live in an ancient environment have become very effective at camouflaging themselves.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 21,
              "prompt": "Part of an animal is left behind to distract predators.",
              "acceptedAnswers": [
                "F"
              ]
            },
            {
              "number": 22,
              "prompt": "If it takes too long to find one kind of prey, animals will look for an alternative source of food.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 23,
              "prompt": "Camouflage can involve copying a threatening type of animal.",
              "acceptedAnswers": [
                "E"
              ]
            }
          ]
        },
        {
          "id": "t14-p2-g3",
          "questionRange": {
            "start": 24,
            "end": 26
          },
          "type": "summary_completion",
          "title": "Questions 24–26: Summary Completion",
          "instructions": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "The bluestriped fangblenny",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Dr Karen Cheney studies the bluestriped fangblenny on {{q:24}} reefs off Queensland’s coast.",
                  "She found that the fangblenny was able to make itself resemble other fish by adjusting its colouration. The fangblenny impersonates the striped cleaner wrasse, a fish that is welcomed by other species as it gets rid of their {{q:25}}.",
                  "The fangblenny can approach its {{q:26}} prey without drawing the attention of predators or disturbing the work of the striped cleaner."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 24,
              "prompt": "on ___ reefs off Queensland’s coast",
              "acceptedAnswers": [
                "Queensland's"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 25,
              "prompt": "gets rid of their ___",
              "acceptedAnswers": [
                "parasites"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 26,
              "prompt": "approach its ___ prey",
              "acceptedAnswers": [
                "prey"
              ],
              "evidenceParagraph": "D"
            }
          ]
        }
      ]
    },
    {
      "id": "t14-passage-3",
      "partNumber": 3,
      "title": "The Rise of Big Data",
      "subtitle": "How It's Changing the Way We Think About the World",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t14-p3-a",
          "label": "A",
          "text": "Big Data marks one of the most remarkable intellectual and technological shifts of the modern era. It does not simply refer to an enormous quantity of information, but rather to a completely new way of thinking about knowledge itself. Unlike the Internet, which connects people and enables communication, Big Data connects data to other data. It transforms scattered fragments of digital information into meaningful patterns, predictions, and insights. Today, nearly every human activity leaves a digital trace: text messages, online purchases, GPS movements, photos, voice commands, and even biometric signals. All of these pieces of information are stored, analyzed, and often combined with other data sources to create a detailed and dynamic picture of the world. Through this process, aspects of life that were once invisible, such as emotions, preferences, or social relationships, have become \"datafied,\" meaning that they can now be measured and studied quantitatively."
        },
        {
          "id": "t14-p3-b",
          "label": "B",
          "text": "This transformation has profound implications for how we understand society. In the past, researchers relied on small samples, surveys, and questionnaires to draw conclusions about human behavior. These methods were slow, expensive, and often inaccurate. With Big Data, it is possible to analyze entire populations in real time. For example, Google can track the spread of influenza by monitoring search terms related to flu symptoms, providing results that are faster and sometimes more accurate than those collected by public health agencies. Similarly, credit card companies can detect fraud within seconds by comparing a transaction against millions of others to identify patterns that deviate from the norm. In the realm of urban planning, data from mobile phones and GPS devices can reveal how people move through cities, helping planners design more efficient transport systems."
        },
        {
          "id": "t14-p3-c",
          "label": "C",
          "text": "However, the rise of Big Data also raises significant ethical and philosophical questions. One of the most pressing concerns is privacy. In a world where every action is recorded and stored, the concept of personal privacy becomes increasingly difficult to maintain. Data that seems anonymous can often be re-identified when combined with other datasets. Researchers have demonstrated that it is possible to identify individuals from anonymized data using just a few data points, such as their age, gender, and zip code. This has led to fears of surveillance, manipulation, and discrimination. Companies and governments now possess more information about individuals than at any other time in history, and the potential for misuse is enormous."
        },
        {
          "id": "t14-p3-d",
          "label": "D",
          "text": "Another concern is the issue of bias. Big Data is often assumed to be objective because it is based on numbers rather than human judgment. However, the data itself is shaped by human choices: what to collect, how to categorize it, and which questions to ask. If these choices reflect existing prejudices, the resulting analysis will simply reproduce those prejudices at a larger scale. For example, predictive policing algorithms that analyze crime data may reinforce racial profiling if the original data reflects biased policing practices. Similarly, hiring algorithms trained on historical data may discriminate against women or minorities if past hiring decisions were biased. The idea that data speaks for itself is a myth; data always speaks through the lens of those who collect and interpret it."
        },
        {
          "id": "t14-p3-e",
          "label": "E",
          "text": "The rise of Big Data also challenges traditional notions of causality. For centuries, science has sought to understand the world by identifying cause-and-effect relationships. Big Data, by contrast, often focuses on correlation. It can tell us that two things are related, but not why. This shift from \"why\" to \"what\" has practical benefits. Businesses can use correlations to predict consumer behavior without understanding the underlying reasons. However, it also has limitations. Correlations can be spurious, leading to false conclusions. Without an understanding of causation, interventions based on correlations may fail or even backfire. The challenge for the future is to combine the power of Big Data with the rigor of traditional scientific methods."
        },
        {
          "id": "t14-p3-f",
          "label": "F",
          "text": "Despite these challenges, the potential benefits of Big Data are immense. In medicine, researchers are using data from electronic health records, genetic sequencing, and wearable devices to develop personalized treatments tailored to individual patients. In education, data from online learning platforms can help identify which teaching methods are most effective for different types of students. In environmental science, satellite data and sensor networks are improving our ability to monitor deforestation, track wildlife populations, and predict natural disasters. The list of applications grows longer every day."
        },
        {
          "id": "t14-p3-g",
          "label": "G",
          "text": "Ultimately, the rise of Big Data represents a fundamental shift in how we understand and interact with the world. It offers unprecedented opportunities to solve complex problems, but it also demands that we think carefully about the values we want to preserve. Privacy, fairness, transparency, and accountability are not technical issues; they are social and political ones. As Big Data becomes ever more pervasive, the decisions we make today about how to collect, analyze, and use data will shape the world for generations to come. The future will belong not just to those who can harness the power of data, but to those who can do so wisely and ethically."
        }
      ],
      "questionGroups": [
        {
          "id": "t14-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 31
          },
          "type": "multiple_choice_single",
          "title": "Questions 27–31: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C, or D.",
          "questions": [
            {
              "number": 27,
              "prompt": "What does the passage suggest is the main difference between the Internet and Big Data?",
              "options": [
                {
                  "key": "A",
                  "text": "The Internet is older and more established than Big Data."
                },
                {
                  "key": "B",
                  "text": "The Internet connects people, while Big Data connects data to other data."
                },
                {
                  "key": "C",
                  "text": "The Internet is used for communication, while Big Data is used for storage."
                },
                {
                  "key": "D",
                  "text": "The Internet is global, while Big Data is limited to specific applications."
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 28,
              "prompt": "According to the passage, what makes it possible to track the spread of influenza using Google?",
              "options": [
                {
                  "key": "A",
                  "text": "Surveys collected by public health agencies"
                },
                {
                  "key": "B",
                  "text": "Monitoring search terms related to flu symptoms"
                },
                {
                  "key": "C",
                  "text": "Analyzing GPS movements of infected individuals"
                },
                {
                  "key": "D",
                  "text": "Combining data from credit card transactions"
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 29,
              "prompt": "What concern about privacy is raised in the passage?",
              "options": [
                {
                  "key": "A",
                  "text": "Data that seems anonymous can often be re-identified."
                },
                {
                  "key": "B",
                  "text": "Governments have stopped collecting personal information."
                },
                {
                  "key": "C",
                  "text": "Companies no longer store data about individuals."
                },
                {
                  "key": "D",
                  "text": "Privacy laws have made data analysis impossible."
                }
              ],
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 30,
              "prompt": "Why does the passage argue that Big Data is not necessarily objective?",
              "options": [
                {
                  "key": "A",
                  "text": "Because numbers are always unreliable."
                },
                {
                  "key": "B",
                  "text": "Because human choices shape what data is collected and how it is interpreted."
                },
                {
                  "key": "C",
                  "text": "Because computers make frequent errors in analysis."
                },
                {
                  "key": "D",
                  "text": "Because statistical methods are inherently biased."
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 31,
              "prompt": "What limitation of focusing on correlation rather than causation is mentioned?",
              "options": [
                {
                  "key": "A",
                  "text": "Correlations are always accurate and reliable."
                },
                {
                  "key": "B",
                  "text": "Correlations can be spurious and lead to false conclusions."
                },
                {
                  "key": "C",
                  "text": "Correlations are too difficult for computers to calculate."
                },
                {
                  "key": "D",
                  "text": "Correlations require understanding of underlying reasons."
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "E"
            }
          ]
        },
        {
          "id": "t14-p3-g2",
          "questionRange": {
            "start": 32,
            "end": 36
          },
          "type": "summary_completion",
          "title": "Questions 32–36: Summary Completion",
          "instructions": "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "Summary",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Big Data has transformed how we understand society by allowing researchers to analyze entire {{q:32}} in real time, rather than relying on small samples. Credit card companies use Big Data to detect {{q:33}} within seconds by comparing transactions against millions of others. In urban planning, data from mobile phones and GPS devices helps planners design more efficient {{q:34}}. However, concerns about privacy arise because data that seems anonymous can often be {{q:35}} when combined with other datasets. Another issue is that algorithms trained on historical data may reproduce existing {{q:36}}, such as racial profiling in policing or discrimination in hiring."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 32,
              "prompt": "analyze entire ___ in real time",
              "acceptedAnswers": [
                "populations"
              ]
            },
            {
              "number": 33,
              "prompt": "detect ___ within seconds",
              "acceptedAnswers": [
                "fraud"
              ]
            },
            {
              "number": 34,
              "prompt": "design more efficient ___",
              "acceptedAnswers": [
                "transport systems"
              ]
            },
            {
              "number": 35,
              "prompt": "can often be ___ when combined with other datasets",
              "acceptedAnswers": [
                "re-identified"
              ]
            },
            {
              "number": 36,
              "prompt": "reproduce existing ___",
              "acceptedAnswers": [
                "prejudices"
              ]
            }
          ]
        },
        {
          "id": "t14-p3-g3",
          "questionRange": {
            "start": 37,
            "end": 40
          },
          "type": "yes_no_not_given",
          "title": "Questions 37–40: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer? Write YES, NO, or NOT GIVEN.",
          "questions": [
            {
              "number": 37,
              "prompt": "Predictive policing algorithms are always fair and unbiased.",
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 38,
              "prompt": "Understanding causation is less important than identifying correlations.",
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 39,
              "prompt": "In medicine, Big Data is helping to develop treatments tailored to individual patients.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 40,
              "prompt": "The decisions made today about data use will have long-term consequences for future generations.",
              "acceptedAnswers": [
                "YES"
              ]
            }
          ]
        }
      ]
    }
  ]
};
