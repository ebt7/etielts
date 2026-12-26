import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_13: ReadingTest = {
  "id": "ielts-reading-test-13",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 13",
  "sourceLabel": "Batch 2 PDFs (Australia's Airborne Dentists, Bird Migration, Ancient Rome)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t13-passage-1",
      "partNumber": 1,
      "title": "Australia's Airborne Dentists",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t13-p1-a",
          "label": "A",
          "text": "Australians living or travelling in rural and remote areas can face particular difficulties when they need medical care. Hundreds of kilometres from major cities and many hours by road from the closest hospital or clinic, some rural Australians do not have easy access to doctors, nurses and dentists."
        },
        {
          "id": "t13-p1-b",
          "label": "B",
          "text": "Organisations such as the Royal Flying Doctor Service (RFDS) have been established to bring health services to outback Australian communities. The RFDS provides free medical care to people who live, work or travel in remote and regional parts of Australia. This non-profit organisation is the oldest and largest airborne health service of its kind in the world, and since 1928 it has used small aircraft to send doctors and nurses to some of Australia’s most far-away communities."
        },
        {
          "id": "t13-p1-c",
          "label": "C",
          "text": "In recent years, the RFDS has also started to fly dentists to regional Australia. As well as offering mobile dental clinics, the RFDS offers a range of preventative and educational services. Looking after the teeth of people in remote areas presents special challenges. These include providing care to disparate communities with no established dental facilities, and dealing with higher incidences of other diseases which are linked to, or caused by poor dental health."
        },
        {
          "id": "t13-p1-d",
          "label": "D",
          "text": "People in remote areas have very infrequent visits by health staff. RFDS dentists might only visit a community once every few months, or sometimes once per year. Because of infrequent dentist visits, patients in these areas often need to put up with their dental problems before they can get treatment. Consequently, people in remote areas are more likely to have tooth decay (the blackening and deterioration of teeth) and develop gum and other mouth diseases."
        },
        {
          "id": "t13-p1-e",
          "label": "E",
          "text": "In some locations that the RFDS visits, there are no suitable dental facilities, so dentists have to bring everything with them. This includes drills, dentists’ chairs, portable X-ray machines, and computers for keeping track of patients’ treatments. Equipment can weigh up to 100 kilograms, and since the small planes that transport dentists have limited space, dentists cannot always bring everything that they need."
        },
        {
          "id": "t13-p1-f",
          "label": "F",
          "text": "While dentists in town or city centres can specialise in certain types of treatment, RFDS dentists need to be ‘all- rounders’. They need to be able to do all kinds of dental procedures, as they don’t have the ability to refer patients to more specialised dentists. Even with their broad experience, there are some services that are particularly challenging for RFDS dentists. For example, dentures (or artificial teeth) can be very difficult to provide, as they need to be the right shape and size for the patient, and this requires many visits over a long period of time. As a result, it is not practical to make dentures available."
        },
        {
          "id": "t13-p1-g",
          "label": "G",
          "text": "Some chronic illnesses are more common in remote communities than in the rest of Australia. These illnesses can in turn lead to a lowered resistance to infection, including gum and other oral infections. As a result, people in outback Australian communities are more likely to experience oral health problems than city folk, and this poses extra challenges for both the dentists and the doctors of the RFDS."
        },
        {
          "id": "t13-p1-h",
          "label": "H",
          "text": "Because there aren’t a lot of dental services in remote areas, people living in these areas also receive less education about good dental hygiene than their city counterparts do. Australians in very remote communities might not be aware of things that people in cities take for granted, such as the importance of daily tooth brushing. Also, basic dental hygiene items such as toothpaste and toothbrushes can be more expensive in outback areas. Many people are on low incomes, meaning they have extra difficulty affording these products. If this is the case, the RFDS supplies these."
        },
        {
          "id": "t13-p1-i",
          "label": "I",
          "text": "As well as treating patients, RFDS dentists try to focus on preventative oral health and educate their patients on good oral hygiene, such as tooth brushing and flossing. The RFDS also provides mouthguards for young sports players. Playing contact sports, such as rugby league or Australian rules football, can damage young people’s teeth, so mouthguards provide protection which prevents accidental injuries."
        },
        {
          "id": "t13-p1-j",
          "label": "J",
          "text": "Adding fluoride to water supplies has been proven to reduce the incidence of tooth decay in many parts of the world. City dwellers in Australia use water supplies that have been fluoridated, and their rates of tooth decay are lower because of this. In remote areas, it is not practical to fluoridate drinking water supplies, and so people living in these areas are more subject to tooth decay. As a result, it is particularly important that people living in areas without fluoridated water pay special attention to regular brushing of their teeth with fluoridated toothpaste."
        },
        {
          "id": "t13-p1-k",
          "label": "K",
          "text": "Despite many challenges, the RFDS continues to offer much needed dental and medical support. Its presence in isolated communities greatly improves the quality of dental health, and supports important oral hygiene and health initiatives."
        }
      ],
      "questionGroups": [
        {
          "id": "t13-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 7
          },
          "type": "true_false_not_given",
          "title": "Questions 1–7: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 1,
              "prompt": "Many of the RFDS doctors work as volunteers.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 2,
              "prompt": "RFDS dentists make trips to outback communities each month.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 3,
              "prompt": "RFDS dentists are accompanied on their journeys to remote areas by a dental nurse.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 4,
              "prompt": "RFDS dentists must provide a wide range of dental services.",
              "acceptedAnswers": [
                "TRUE"
              ]
            },
            {
              "number": 5,
              "prompt": "Rural dental patients are more informed about oral hygiene than urban patients.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 6,
              "prompt": "RFDS dentists educate patients about good eating habits.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 7,
              "prompt": "Urban Australians generally have better teeth because their water is treated.",
              "acceptedAnswers": [
                "TRUE"
              ]
            }
          ]
        },
        {
          "id": "t13-p1-g2",
          "questionRange": {
            "start": 8,
            "end": 13
          },
          "type": "note_completion",
          "title": "Questions 8–13: Note Completion",
          "instructions": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Challenges faced by RFDS dentists",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "Need to bring equipment including {{q:8}} for records.",
                  "Aircraft used to carry equipment have restricted {{q:9}} space.",
                  "Problems offering some services, e.g. fitting {{q:10}}.",
                  "People in remote areas are more likely to have infection in their mouth."
                ]
              },
              {
                "subheading": "Products supplied by RFDS dentists (If necessary, RFDS provides:)",
                "lines": [
                  "{{q:11}} and {{q:12}} for regular use.",
                  "{{q:13}} to protect the teeth of sports players."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 8,
              "prompt": "Need to bring equipment including ___ for records.",
              "acceptedAnswers": [
                "computers"
              ]
            },
            {
              "number": 9,
              "prompt": "Aircraft used to carry equipment have restricted ___ space.",
              "acceptedAnswers": [
                "limited"
              ]
            },
            {
              "number": 10,
              "prompt": "Problems offering some services, e.g. fitting ___.",
              "acceptedAnswers": [
                "dentures"
              ]
            },
            {
              "number": 11,
              "prompt": "___ for regular use.",
              "acceptedAnswers": [
                "toothpaste"
              ]
            },
            {
              "number": 12,
              "prompt": "___ for regular use.",
              "acceptedAnswers": [
                "toothbrushes"
              ]
            },
            {
              "number": 13,
              "prompt": "___ to protect the teeth of sports players.",
              "acceptedAnswers": [
                "mouthguards"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t13-passage-2",
      "partNumber": 2,
      "title": "Bird Migration",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t13-p2-a",
          "label": "A",
          "text": "Birds have many unique design features that enable them to perform such amazing feats of endurance. They are equipped with lightweight, hollow bones, intricately designed feathers providing both lift and thrust for rapid flight, navigation systems superior to any that man has developed, and an ingenious heat conserving design that, among other things, concentrates all blood circulation beneath layers of warm, waterproof plumage, leaving them fit to face life in the harshest of climates. Their respiratory systems have to perform efficiently during sustained flights at altitude, so they have a system of extracting oxygen from their lungs that far exceeds that of any other animal. During the later stages of the summer breeding season, when food is plentiful, their bodies can accumulate considerable layers of fat, to provide sufficient energy for their long migratory flights."
        },
        {
          "id": "t13-p2-b",
          "label": "B",
          "text": "The fundamental reason that birds migrate is to find adequate food during the winter months when it is in short supply. This particularly applies to birds that breed in the temperate and Arctic rons of the Northern Hemisphere, where food is abundant during the short growing season. Many species can tolerate cold temperatures if food is plentiful, but when food is not available, they must migrate. However, intriguing questions remain."
        },
        {
          "id": "t13-p2-c",
          "label": "C",
          "text": "One puzzling fact is that many birds journey much further than would be necessary just to find food and good weather. Nobody knows, for instance, why British swallows, which could presumably survive equally well if they spent the winter in equatorial Africa, instead of flying several thousands of miles further to their preferred winter home in South Africa's Cape Province. Another mystery involves the huge migrations performed by arctic terns and mudflat-feeding shorebirds that breed close to the Polar Regions. In general, the further north a migrant species breeds, the further south it spends the winter. For arctic terns, this necessitates an annual round trip of 25,000 miles. Yet, en route to their final destination in far-flung southern latitudes, all these individuals overfly other areas of seemingly suitable habitat spanning two hemispheres. While we may not fully understand birds' reasons for going to particular places, we can marvel at their feats."
        },
        {
          "id": "t13-p2-d",
          "label": "D",
          "text": "One of the greatest mysteries is how young birds know how to find the traditional wintering areas without parental guidance. Very few adults migrate with juveniles in tow, and youngsters may even have little or no inkling of their parents' appearance. A familiar example is that of the cuckoo, which lays its eggs in another species' nest and never reencounters its young. It is mind-boggling to consider that, once raised by its host species, the young cuckoo makes its way to ancestral wintering grounds in the tropics before returning single-handedly to northern Europe the next season to seek out a mate among its kind. The obvious implication is that it inherits from its parents an inbuilt route map and direction-finding capability, as well as a mental image of what another cuckoo looks like. Yet nobody has the slightest idea as to how this is possible."
        },
        {
          "id": "t13-p2-e",
          "label": "E",
          "text": "Mounting evidence has confirmed that birds use the positions of the sun and stars to obtain compass directions. They also seem to be able to detect the earth's magnetic field, probably due to having minute crystals of magnetite in the region of their brains. However, accurate navigation also requires an awareness of position and time, especially when lost. Experiments have shown that after being taken thousands of miles over an unfamiliar land mass, birds are still capable of returning rapidly to nest sites. Such phenomenal powers are the product of computing several sophisticated cues, including an inborn map of the night sky and the pull of the earth's magnetic field. How the birds use their 'instruments' remains unknown, but one thing is clear: they see the world with a superior sensory perception to ours. Most small birds migrate at night and take their direction from the position of the setting sun. However, as well as seeing the sun go down, they also seem to see the plane of polarized light caused by it, which calibrates their compass. Traveling at night provides other benefits. Daytime predators are avoided and the danger of dehydration due to flying for long periods in warm, sunlit skies is reduced. Furthermore, at night, the air is generally cool and less turbulent and so conducive to sustained, stable flight."
        },
        {
          "id": "t13-p2-f",
          "label": "F",
          "text": "Nevertheless, all journeys involve considerable risk, and part of the skill in arriving safely is setting off at the right time. This means accurate weather forecasting and utilizing favorable winds. Birds are adept at both, and, in laboratory tests, some have been shown to detect the minute difference in barometric pressure between the floor and ceiling of a room. Often birds react to weather changes before there is any visible sign of them. Lapwings, which feed on grassland, flee west from the Netherlands to the British Isles, France, and Spain at the onset of a cold snap. When the ground surface freezes, the birds could starve. Yet they return to Holland ahead of a thaw, their arrival linked to a pressure change presaging an improvement in the weather."
        },
        {
          "id": "t13-p2-g",
          "label": "G",
          "text": "In one instance a Welsh Manx shearwater carried to America and released was back in its burrow on Skokholm Island, off the Pembrokeshire coast, one day before a letter announcing its release! Conversely, each autumn a small number of North American birds are blown across the Atlantic by fast-moving westerly tailwinds. Not only do they arrive safely in Europe, but, based on ringing evidence, some make it back to North America the following spring, after probably spending the winter with European migrants in sunny African climes."
        }
      ],
      "questionGroups": [
        {
          "id": "t13-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 20
          },
          "type": "matching_headings",
          "title": "Questions 14–20: Matching Headings",
          "instructions": "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          "sharedOptions": [
            {
              "key": "i",
              "text": "The best moment to migrate"
            },
            {
              "key": "ii",
              "text": "The unexplained rejection of closer feeding ground"
            },
            {
              "key": "iii",
              "text": "The influence of weather on the migration route"
            },
            {
              "key": "iv",
              "text": "Physical characteristics that allow birds to migrate"
            },
            {
              "key": "v",
              "text": "The main reason why birds migrate"
            },
            {
              "key": "vi",
              "text": "The best wintering grounds for birds"
            },
            {
              "key": "vii",
              "text": "Research findings on how birds migrate"
            },
            {
              "key": "viii",
              "text": "Successful migration despite the problem of wind"
            },
            {
              "key": "ix",
              "text": "The contrast between long-distance migration and short-distance migration"
            },
            {
              "key": "x",
              "text": "Mysterious migration despite lack of teaching"
            }
          ],
          "questions": [
            {
              "number": 14,
              "prompt": "Paragraph A",
              "acceptedAnswers": [
                "iv"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 15,
              "prompt": "Paragraph B",
              "acceptedAnswers": [
                "v"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 16,
              "prompt": "Paragraph C",
              "acceptedAnswers": [
                "ii"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 17,
              "prompt": "Paragraph D",
              "acceptedAnswers": [
                "x"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 18,
              "prompt": "Paragraph E",
              "acceptedAnswers": [
                "vii"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 19,
              "prompt": "Paragraph F",
              "acceptedAnswers": [
                "i"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 20,
              "prompt": "Paragraph G",
              "acceptedAnswers": [
                "viii"
              ],
              "evidenceParagraph": "G"
            }
          ]
        },
        {
          "id": "t13-p2-g2",
          "questionRange": {
            "start": 21,
            "end": 22
          },
          "type": "multiple_choice_multi",
          "title": "Questions 21–22: Choose TWO Letters",
          "instructions": "Choose TWO letters, A–E.",
          "maxSelections": 2,
          "questions": [
            {
              "number": 21,
              "prompt": "Which TWO of the following statements are true about bird migration? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Birds often fly further than they need to."
                },
                {
                  "key": "B",
                  "text": "Birds travelling in family groups are safe."
                },
                {
                  "key": "C",
                  "text": "Birds flying at night need less water."
                },
                {
                  "key": "D",
                  "text": "Birds have much sharper eyesight than humans."
                },
                {
                  "key": "E",
                  "text": "Only shorebirds are resistant to strong winds."
                }
              ],
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 22,
              "prompt": "Which TWO of the following statements are true about bird migration? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Birds often fly further than they need to."
                },
                {
                  "key": "B",
                  "text": "Birds travelling in family groups are safe."
                },
                {
                  "key": "C",
                  "text": "Birds flying at night need less water."
                },
                {
                  "key": "D",
                  "text": "Birds have much sharper eyesight than humans."
                },
                {
                  "key": "E",
                  "text": "Only shorebirds are resistant to strong winds."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            }
          ]
        },
        {
          "id": "t13-p2-g3",
          "questionRange": {
            "start": 23,
            "end": 26
          },
          "type": "sentence_completion",
          "title": "Questions 23–26: Sentence Completion",
          "instructions": "Complete the sentences below. Choose NO MORE THAN ONE WORD OR A NUMBER from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": true,
            "instructionText": "ONE WORD OR A NUMBER"
          },
          "questions": [
            {
              "number": 23,
              "prompt": "It is a great mystery that young birds like cuckoos can find their wintering grounds without ___ assistance.",
              "acceptedAnswers": [
                "parental"
              ]
            },
            {
              "number": 24,
              "prompt": "Evidence shows birds can tell ___ like a compass by observing the sun and the stars.",
              "acceptedAnswers": [
                "directions"
              ]
            },
            {
              "number": 25,
              "prompt": "One advantage for birds flying at night is that they can avoid contact with ___.",
              "acceptedAnswers": [
                "predators"
              ]
            },
            {
              "number": 26,
              "prompt": "Laboratory tests show that birds can detect weather without ___ signs.",
              "acceptedAnswers": [
                "visible"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t13-passage-3",
      "partNumber": 3,
      "title": "Ancient Rome",
      "subtitle": "Archaeologists Are Trying to Understand More About the Early History of the City",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t13-p3-a",
          "label": "A",
          "text": "From ancient times to the present, historians have asked the question: How and why did an ordinary little town in central Italy grow so much bigger than any other in the ancient Mediterranean and come to control such a huge empire? During the first century BCE, Roman writers themselves began systematically to study the earlier centuries of their city and their empire. Yet these historians had little more direct evidence of the earliest phases of Rome's history than modern writers have, and in some ways perhaps not as much, as there were no surviving documents or archives. Their 'histories' about the foundation of ancient Rome tell us a good deal about how the Romans saw their city, their values, and their failings. However, they tell us very little indeed about what they claim to inform us about: that is, what earliest Rome was actually like. One fact is obvious. Rome was already a very old city by 63 BCE, the birth date of its first emperor. But how exactly are we to access reliable information about the origins of Rome?"
        },
        {
          "id": "t13-p3-b",
          "label": "B",
          "text": "One way of doing this is by turning away from the histories of Roman writers and seeking out clues in the Latin language, or in later Roman institutions that might point back to features of earliest Rome. Much more tangible, however, is the evidence of archaeology. Dig down deep in the city of Rome, below the visible ancient monuments, and a few traces of a much earlier settlement or settlements remain. Beneath the Forum itself (an ancient marketplace at the centre of the city) lie the remains of an early cemetery, which caused tremendous excitement when they were first unearthed at the start of the 20th century. Cemeteries imply the existence of a community, and traces of that are presumably to be found in the groups of huts whose faint outlines have been detected under various parts of the later city, including on the Palatine (the centremost of the seven hills on which Rome is built). We have little idea of the nature of these huts beyond their construction in wood, clay, and thatch, and still less of the lifestyle they supported. But we can fill in some of the gaps if we look just outside Rome. One of the best preserved and most carefully excavated of these early structures was found at Fidenae, a few miles north of the city, in the 1980s. It is a rectangular building, some six by five metres, made of wood and rammed earth — a construction method still utilised up to the present day — with a simple porch around it, formed by the overhanging roof. Inside was a central hearth, some large pottery storage jars, and traces of predictable foodstuffs and domestic animals."
        },
        {
          "id": "t13-p3-c",
          "label": "C",
          "text": "There are vivid glimpses of human and other life here; the question is, what do those glimpses add up to? The archaeological remains certainly demonstrate that there is a long and rich prehistory behind the ancient Rome we can still see, but quite how long that prehistory is is another matter."
        },
        {
          "id": "t13-p3-d",
          "label": "D",
          "text": "Part of the problem is the conditions of excavation in the city itself. The site of Rome has been so intensively built on for centuries that we find these traces of early occupation only in spots that happen not to have been disturbed. The foundations dug in the first and second centuries CE for the vast marble temples of the forum obliterated much of what then lay beneath the surface; the cellars of grand Renaissance houses cut through even more ancient remains in other parts of the city. So we have tiny snapshots, never the big picture. This is archaeology at its most difficult, and — although new fragments of evidence emerge all the time — its interpretation, and reinterpretation is almost always contested and often controversial. For example, there is an ongoing debate about whether the small pieces of wattle and daub found in excavations in the Forum in the mid-20th century indicate that there was an early hut settlement there too, or whether they were inadvertently introduced as part of the rubble used a few centuries later to provide a new raised surface for the area. It has to be said that this place, though fine for a cemetery, would have been rather damp and marshy for a village."
        },
        {
          "id": "t13-p3-e",
          "label": "E",
          "text": "Precise dating is even more contentious. It cannot be stressed enough that there is no certain independent date for any of the archaeological material from earliest Rome or the area around, and that arguments still rage about the age of almost every major find. It has taken decades of work over the past century or so — using such diagnostics as the existence of wheel-made pottery (assumed to be later than handmade), the occasional presence on graves of Greek ceramics (whose dating is better, but still not perfectly understood) and careful comparison from site to site — to produce a rough chronological scheme covering the period from around 1000 to 600 BCE."
        },
        {
          "id": "t13-p3-f",
          "label": "F",
          "text": "On that basis, the earliest burials in Rome would have been around 1000 BCE, and the earliest known settlements around 750–700 BCE. But even these dates are far from certain. Recent scientific methods — including radiocarbon dating, which calculates the age of any organic material — have suggested that they are all too 'young', by as much as a hundred years. The building at Fidenae, for example, was dated around the middle of the eighth century BCE according to traditional archaeological criteria, but that is pushed back to around the end of the ninth century BCE if we follow radiocarbon analysis. If anything, Rome appears to be getting older."
        }
      ],
      "questionGroups": [
        {
          "id": "t13-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 32
          },
          "type": "yes_no_not_given",
          "title": "Questions 27–32: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES, NO, or NOT GIVEN.",
          "questions": [
            {
              "number": 27,
              "prompt": "Historians have expressed little curiosity about the rise of the Roman Empire.",
              "acceptedAnswers": [
                "NO"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 28,
              "prompt": "Accounts from the first century BCE of Rome's origins may be less reliable than 21st-century accounts.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 29,
              "prompt": "Most Roman historians viewed their ancient capital in an unrealistically positive light.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 30,
              "prompt": "The accounts by early Roman historians about the founding of Rome provide a full description of life at that time.",
              "acceptedAnswers": [
                "NO"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 31,
              "prompt": "It is certain that the city of Rome was in existence long before 63 BCE.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 32,
              "prompt": "Some people oppose archaeological excavations in Rome because they can damage the ancient monuments.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            }
          ]
        },
        {
          "id": "t13-p3-g2",
          "questionRange": {
            "start": 33,
            "end": 36
          },
          "type": "multiple_choice_single",
          "title": "Questions 33–36: Multiple Choice",
          "instructions": "Choose the correct answer, A, B, C or D.",
          "questions": [
            {
              "number": 33,
              "prompt": "According to the writer, why were the archaeological remains found at Fidenae important?",
              "options": [
                {
                  "key": "A",
                  "text": "They shed some light on the way of life of ancient Romans."
                },
                {
                  "key": "B",
                  "text": "They were the first evidence of an ancient Roman settlement in the area."
                },
                {
                  "key": "C",
                  "text": "They overturned common assumptions about the diet of ancient Romans."
                },
                {
                  "key": "D",
                  "text": "They showed how sophisticated domestic Roman architecture could be."
                }
              ],
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 34,
              "prompt": "What did Rome's marble temples and Renaissance houses have in common?",
              "options": [
                {
                  "key": "A",
                  "text": "They were the most enduring buildings of their respective eras."
                },
                {
                  "key": "B",
                  "text": "They were evidence of Rome's enormous wealth."
                },
                {
                  "key": "C",
                  "text": "They were built on previously unoccupied sites."
                },
                {
                  "key": "D",
                  "text": "Their construction destroyed evidence of earlier buildings."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 35,
              "prompt": "What does the writer say in the fifth paragraph about the dating of excavated remains?",
              "options": [
                {
                  "key": "A",
                  "text": "Only the age of a proportion of remains can be agreed upon."
                },
                {
                  "key": "B",
                  "text": "Only an approximate sequence of eras can be established."
                },
                {
                  "key": "C",
                  "text": "Serious attempts at dating began only a few decades ago."
                },
                {
                  "key": "D",
                  "text": "More thorough investigations will result in reliable dates."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 36,
              "prompt": "In the final paragraph, the writer makes the point that",
              "options": [
                {
                  "key": "A",
                  "text": "traditional archaeological methods of dating have been discredited."
                },
                {
                  "key": "B",
                  "text": "many archaeologists are reluctant to abandon traditional methods of dating."
                },
                {
                  "key": "C",
                  "text": "radiocarbon dating is more accurate than archaeological methods."
                },
                {
                  "key": "D",
                  "text": "the findings of traditional archaeology and radiocarbon dating differ."
                }
              ],
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "F"
            }
          ]
        },
        {
          "id": "t13-p3-g3",
          "questionRange": {
            "start": 37,
            "end": 40
          },
          "type": "matching_sentence_endings",
          "title": "Questions 37–40: Matching Sentence Endings",
          "instructions": "Complete each sentence with the correct ending, A–F.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "composed of organic materials which are in use in the 21st century."
            },
            {
              "key": "B",
              "text": "referred to in popular legends about the origins of Rome."
            },
            {
              "key": "C",
              "text": "constructed on the site of an earlier burial ground."
            },
            {
              "key": "D",
              "text": "used to determine the relative dates of various Roman artefacts."
            },
            {
              "key": "E",
              "text": "chosen as the area for the greatest number of archaeological excavations."
            },
            {
              "key": "F",
              "text": "expected to shed some light on what Rome was originally like."
            }
          ],
          "questions": [
            {
              "number": 37,
              "prompt": "The Latin language can be ___",
              "acceptedAnswers": [
                "F"
              ]
            },
            {
              "number": 38,
              "prompt": "The Roman Forum was ___",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 39,
              "prompt": "The recently discovered building at Fidenae was ___",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 40,
              "prompt": "Ancient Greek pottery is sometimes ___",
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        }
      ]
    }
  ]
};
