import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_26: ReadingTest = {
  "id": "ielts-reading-test-26",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 26",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 26",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "passages": [
    {
      "id": "t26-p1",
      "partNumber": 1,
      "title": "Mystery Drawing",
      "subtitle": "Is the drawing of a young Milanese girl really by the famous artist Leonardo da Vinci?",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t26-p1-p1",
          "text": "On January 30, 1998, an art auction was held in New York City. One drawing depicted a pretty girl, but it attracted little attention. The catalogue listed the work as a German drawing executed in ink and coloured chalk, dating back to the early 19th century, with a style borrowed from the much earlier Renaissance period. A New York dealer, Kate Ganz, purchased the picture for $21,850. The price had barely changed almost ten years later when a Canadian collector, Peter Silverman, bought it. Silverman thought the drawing might actually date from the Renaissance. Ganz herself had mentioned Leonardo da Vinci as an influence on the artist. Silverman wondered whether it might be the work of Leonardo himself, but discovering an authentic Da Vinci is truly rare. At the time of Silverman's purchase, it had been more than 75 years since the last authentication of one of the artist's paintings. No major work of this kind by Da Vinci had ever been recorded, and no copies were known to exist. If this image was an authentic Leonardo, where had it been hidden for 500 years?"
        },
        {
          "id": "t26-p1-p2",
          "text": "Silverman emailed a digital image of the drawing to Martin Kemp, a professor of art history at Oxford University and a renowned Leonardo scholar. Kemp immediately flew to Zurich, where Silverman kept the drawing in a bank vault. Kemp was excited and began his own investigation. He was assisted by Pascal Cotte of Lumière Technology in Paris, who used high-resolution multispectral scans that allowed Kemp to study the drawing's different layers. The more Kemp examined it, the more evidence of Leonardo's hand he believed he could see: the beautiful tones of the colours, the precise lines, and the distinctive strokes in the shaded areas, which resembled Leonardo's work. The girl's expression appeared self-confident but thoughtful. She seemed to be someone growing up too quickly and conveyed Leonardo's belief that a portrait should reveal the “motion of the mind”."
        },
        {
          "id": "t26-p1-p3",
          "text": "Kemp also needed proof that the portrait had been made during Leonardo's lifetime (1452–1519) and that its historical details fitted the artist's biography. Material analysis strongly suggested that the artist had used calfskin, which was normal for the period, and this was then carbon-dated. Its origin was placed somewhere between 1440 and 1650. Costume research then revealed that the girl belonged specifically to the Milanese court of the 1490s, when elaborately bound hairstyles were fashionable. Leonardo lived in Milan during this period and accepted commissions to paint portraits of people at the royal court. Stitch marks on the edge of the portrait suggested that it had come from a book, possibly one of the commemorative volumes, common at the time, that marked a royal marriage."
        },
        {
          "id": "t26-p1-p4",
          "text": "Kemp's detective work led him to a name: Bianca Sforza. The daughter of the Duke of Milan, she married Galeazzo Sanseverino, commander of the Milanese troops and a patron of Leonardo, in 1496. Tragically, she died a few months later. In 2010, Kemp and Cotte published their findings in a book. Several prominent Leonardo scholars agreed with their conclusions, while others remained sceptical. The possibility that the drawing was a high-quality forgery was raised. Doubts centred on the drawing's sudden, almost miraculous appearance. Where had it come from? Kemp did not know. Then, quite unexpectedly, a message arrived from David Wright, a professor of art history at the University of South Florida. Having followed the very public dispute, Wright suggested to Kemp, whom he had never met, that the answer might lie in the National Library of Poland in Warsaw, inside a book called the Sforziad. Wright, an expert on Renaissance iconography, described it as a commemorative volume produced for Bianca Sforza's marriage—a suitable occasion for a portrait by Leonardo."
        },
        {
          "id": "t26-p1-p5",
          "text": "Kemp and Cotte travelled to Warsaw. Cotte's macrophotography revealed that a page had been removed from the exact place in the Sforziad where a portrait would have been inserted. The crucial moment came when they placed a copy of Bianca's portrait into the open book. It fitted perfectly. For Kemp, this was proof: a portrait by Leonardo had been inserted into a book and later placed on a shelf. According to Wright, the volume reached Poland in the early 1500s, when a member of the Sforza family married into Polish royalty. The page was removed, possibly when the book was rebound in the 17th or 18th century. The trail becomes unclear at this point. What is known is that the drawing was eventually acquired by an Italian man who specialised in art restoration, and his widow later put it up for auction."
        },
        {
          "id": "t26-p1-p6",
          "text": "These are exciting times for admirers of Leonardo. Recently, London's National Gallery exhibited Leonardo's painting of Jesus Christ holding a globe, a work that had been lost for centuries. In Florence, researchers searching for Leonardo's Battle of Anghiari, last seen in the mid-1500s, are using technology to investigate whether the painting might be hidden behind a wall in the Palazzo Vecchio. However, the issue has not yet been resolved. Authenticating a centuries-old artwork is rarely an objective process. Ego, personal taste and fear of legal disputes all influence the judgement. To achieve broader agreement, Kemp sent his latest findings to a number of leading specialists, almost all of whom declined to comment. Kemp acknowledges that agreement “will take time”, but says he has strong confidence in the research they have conducted. One thing is certain: if the day comes when Bianca Sforza's face hangs in a museum as an authentic Leonardo, everyone will stare."
        }
      ],
      "questionGroups": [
        {
          "id": "t26-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 7
          },
          "type": "note_completion",
          "title": "Questions 1–7: Note Completion",
          "instructions": "Complete the notes below.\nChoose ONE WORD AND/OR A NUMBER from the passage for each answer. Write your answers in boxes 1–7 on your answer sheet.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": true,
            "instructionText": "ONE WORD AND/OR A NUMBER"
          },
          "structuredTemplate": {
            "heading": "The Drawing’s Discovery and Early Research",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "Art dealer Kate Ganz bought a drawing of a girl made using chalk and ink. Ganz later sold the drawing to art collector Peter Silverman."
                ]
              },
              {
                "subheading": "Silverman suspected that the portrait was by Leonardo da Vinci but knew that:",
                "lines": [
                  "• No new Da Vinci work had been authenticated for over {{q:1}} years.",
                  "• No {{q:2}} of the portrait were believed to exist."
                ]
              },
              {
                "subheading": "Martin Kemp believed that the drawing might be by Da Vinci because of:",
                "lines": [
                  "• The lines and colours.",
                  "• The {{q:3}} used in the drawing's darker shaded areas.",
                  "• The {{q:4}} on the girl's face."
                ]
              },
              {
                "subheading": "Evidence that the drawing had been produced during Da Vinci's lifetime came from:",
                "lines": [
                  "• The age of the {{q:5}} used as the material.",
                  "• The style of the girl's clothing and {{q:6}}.",
                  "• The type of {{q:7}} from which the drawing had been taken."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 1,
              "prompt": "No new Da Vinci work had been authenticated for over ___ years.",
              "acceptedAnswers": [
                "75"
              ]
            },
            {
              "number": 2,
              "prompt": "No ___ of the portrait were believed to exist.",
              "acceptedAnswers": [
                "copies"
              ]
            },
            {
              "number": 3,
              "prompt": "The ___ used in the drawing's darker shaded areas.",
              "acceptedAnswers": [
                "strokes"
              ]
            },
            {
              "number": 4,
              "prompt": "The ___ on the girl's face.",
              "acceptedAnswers": [
                "expression"
              ]
            },
            {
              "number": 5,
              "prompt": "The age of the ___ used as the material.",
              "acceptedAnswers": [
                "calfskin"
              ]
            },
            {
              "number": 6,
              "prompt": "The style of the girl's clothing and ___.",
              "acceptedAnswers": [
                "hairstyles"
              ]
            },
            {
              "number": 7,
              "prompt": "The type of ___ from which the drawing had been taken.",
              "acceptedAnswers": [
                "book"
              ]
            }
          ]
        },
        {
          "id": "t26-p1-g2",
          "questionRange": {
            "start": 8,
            "end": 13
          },
          "type": "true_false_not_given",
          "title": "Questions 8–13: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1?\nTRUE if the statement agrees with the information.\nFALSE if the statement contradicts the information.\nNOT GIVEN if there is no information on this.",
          "questions": [
            {
              "number": 8,
              "prompt": "In 2010, there were mixed reactions to Kemp and Cotte's research on the drawing.",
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
              "number": 9,
              "prompt": "Kemp contacted Professor David Wright for his advice on the drawing.",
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
              "number": 10,
              "prompt": "An Italian art restorer attempted to restore the colour to the drawing.",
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
              "number": 11,
              "prompt": "Research has revealed the location of Da Vinci's painting Battle of Anghiari.",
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
              "number": 12,
              "prompt": "Most Da Vinci experts refused to respond to Kemp's findings.",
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
              "number": 13,
              "prompt": "Kemp now doubts whether the drawing was really done by Da Vinci.",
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
            }
          ]
        }
      ]
    },
    {
      "id": "t26-p2",
      "partNumber": 2,
      "title": "Nanotechnology: the science of the very small",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.",
      "paragraphs": [
        {
          "id": "t26-p2-p1",
          "text": "Nanoscience and nanotechnology have become very fashionable in recent times. Their prominence has inspired science fiction and raised a lot of hope and hype about the possibilities. But what exactly is nanotechnology? Most definitions agree that it is the manufacture of structures that measure up to 100 nanometres (nm). The diameter of an atom is typically one or three tenths of a nanometre while that of the human hair is around 1,000,000 nm. Essentially, we are now able to build new structures from atoms and molecules as if we were using the bricks of a children's construction toy.",
          "label": "A"
        },
        {
          "id": "t26-p2-p2",
          "text": "Most of the electronic consumer goods that we use today contain components that measure less than 100 nm. The lasers in our CD and DVD players make use of the properties of semiconductor layers that are just a few atoms in thickness, so we clearly are in the nanotechnology age. There are many other everyday items that we take for granted that have nanoparticles in them. One of these is sunscreen. In the 1990s, there were safety issues with many of the sunscreen products available, so scientists at Oxford University set about finding a solution. The product they developed uses nanoparticles of titanium dioxide that are doped with the element manganese. This reduces the hazard of potentially skin-damaging agents known as free radicals, the product is almost transparent to the eye when spread on the skin, and it is effective for much longer than many of the traditional preparations. In this case, we see an example of nanotechonology a solution to an existing problem rather than opening up new product areas.",
          "label": "B"
        },
        {
          "id": "t26-p2-p3",
          "text": "The technique of using nanotechnology to adapt existing products can also be applied to garments, upholstery, paint and plastics, to improve their longevity. Bearing this in mind, it is interesting to ask whether nanotechnology can help with some of the world's major current issues. The recent growth in climate change awareness calls a range of things into question. Can we use energy more effectively? Can we reduce the carbon dioxide in the atmosphere? Can we use and purify water more effectively? Can healthcare be improved? Nanotechnology may very well provide the solutions. There are few times in history when the application of science to improving the human condition has been so apparent.",
          "label": "C"
        },
        {
          "id": "t26-p2-p4",
          "text": "We are already making new types of solar cells and batteries by using our new-found ability to manipulate matter at the atomic and molecular scale. If we can capture some of the huge quantities of energy that arrive at the Earth's surface from the Sun, and store it effectively, we can reduce the need for fossil fuel-based power stations. We are already using nanoparticles and nanoporous materials to capture harmful greenhouse gases, and we may possibly convert some of them back into fuel. There are, however, many technical problems involved, and it will be another decade or so before some of these ideas are deployed.",
          "label": "D"
        },
        {
          "id": "t26-p2-p5",
          "text": "Water purification is increasingly challenging and many believe that water, which we take for granted, is going to become more valuable than oil. Currently we do not use water efficiently, and many industrial and food processes leave contamination in water that is potentially toxic and difficult to remove. Nanofiltration may provide the solution to these problems, and may also offer new routes to the desalination of brackish water and groundwater in some parts of the world.",
          "label": "E"
        },
        {
          "id": "t26-p2-p6",
          "text": "Food production and processing are becoming more important as the world's population increases. There are concerns that potentially harmful nano-products might enter the body via the gut. Such concerns are being addressed, but it is even more important to ask questions about how nanotechnology might increase the nutritious yield of food and be adapted to help preserve and package food. There is already evidence to show that it might also be helpful in the primary production of raw food materials, by way of better delivery of pesticides in the field and better extraction of protein and carbohydrates.",
          "label": "F"
        },
        {
          "id": "t26-p2-p7",
          "text": "Healthcare is an area where the application of nanotechnology is already exceeding the expectations of ten years ago. It is happening across several fronts: better appreciation of what the 'natural' nanoparticles circulating in body fluid do; better methods of delivering drugs to the body via nanoparticles that target the diseased body part; improvements to the diagnostic imaging techniques of ultrasound, magnetic resonance imaging and X-ray computerized tomography. We are now at the threshold of a new sub ject, ‘theranostics’, whereby nanoparticles will first deliver the diagnostic information to the clinician and then, using the same particle, deliver a form of therapy.",
          "label": "G"
        },
        {
          "id": "t26-p2-p8",
          "text": "Nanotechnology is a life-changing technology, making the quality of life better, enabling us to make use of our resources more effectively, thereby protecting our environment, and creating new business opportunities. There are many other examples in the world of 'new materials' that also make use of nanotechnology. The possibilities may well be limitless.",
          "label": "H"
        }
      ],
      "questionGroups": [
        {
          "id": "t26-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 16
          },
          "type": "summary_completion",
          "title": "Questions 14–16: Summary Completion",
          "instructions": "Complete the summary below. Write ONE WORD ONLY from the text for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Nanotechnology",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "In the same way that a child may use {{q:14}}, scientists are now able to create new structures by combining the smallest particles known to man. We can fully appreciate the microscopic scale of this work by comparing the exact {{q:15}} of one atom with that of a single human hair.",
                  "A lot of today’s electronic consumer goods, such as lasers, have components that are microscopic in size. They are not only products relying on nanotechnology. For example, a long-lasting {{q:16}} widely available today, relies on minute nanoparticles for its effectiveness. This was developed in the 1990s as a result of concerns about the safety of existing products."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 14,
              "prompt": "In the same way that a child may use ___",
              "acceptedAnswers": [
                "bricks"
              ]
            },
            {
              "number": 15,
              "prompt": "comparing the exact ___ of one atom with that of a single human hair",
              "acceptedAnswers": [
                "diameter"
              ]
            },
            {
              "number": 16,
              "prompt": "a long-lasting ___ widely available today",
              "acceptedAnswers": [
                "sunscreen"
              ]
            }
          ]
        },
        {
          "id": "t26-p2-g2",
          "questionRange": {
            "start": 17,
            "end": 22
          },
          "type": "matching_information",
          "title": "Questions 17–22: Matching Information",
          "instructions": "Reading passage 2 has eight sections, A–H. Which paragraph contains the following information?\nNB You may use any letter more than once.",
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
            },
            {
              "key": "H",
              "text": "Paragraph H"
            }
          ],
          "allowReuseOptions": true,
          "questions": [
            {
              "number": 17,
              "prompt": "a comparison between two of the world’s vital natural resources.",
              "acceptedAnswers": [
                "E"
              ]
            },
            {
              "number": 18,
              "prompt": "a mention of how nanotechnology could be dangerous for humans.",
              "acceptedAnswers": [
                "F"
              ]
            },
            {
              "number": 19,
              "prompt": "a claim that nanotechnology has influenced modern authors.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 20,
              "prompt": "a reference to the fact that nanotechnology has achieved more than was anticipated a decade.",
              "acceptedAnswers": [
                "G"
              ]
            },
            {
              "number": 21,
              "prompt": "a suggestion that nanotechnology could provide financial as well as ecological benefits.",
              "acceptedAnswers": [
                "H"
              ]
            },
            {
              "number": 22,
              "prompt": "an acknowledgement that more time is required to realise some of nanotechnology’s potential.",
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        },
        {
          "id": "t26-p2-g3",
          "questionRange": {
            "start": 23,
            "end": 24
          },
          "type": "multiple_choice_multi",
          "title": "Questions 23–24: Choose TWO Letters",
          "instructions": "Choose TWO correct answers. Which TWO of the following statements does the writer make about nanotechnology and energy, resources?",
          "maxSelections": 2,
          "questions": [
            {
              "number": 23,
              "prompt": "Which TWO statements does the writer make about nanotechnology and energy, resources? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Nanotechnology means that solar energy will replace fossil fuel energy."
                },
                {
                  "key": "B",
                  "text": "We have made solar batteries for the first time by applying nanotechnology."
                },
                {
                  "key": "C",
                  "text": "Further research is needed to turn nanotechnology into practical energy solutions."
                },
                {
                  "key": "D",
                  "text": "Nanotechnology is being used to remove dangerous gases from the atmosphere."
                },
                {
                  "key": "E",
                  "text": "Nanotechnology has helped create cheaper sources of energy."
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 24,
              "prompt": "Which TWO statements does the writer make about nanotechnology and energy, resources? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "Nanotechnology means that solar energy will replace fossil fuel energy."
                },
                {
                  "key": "B",
                  "text": "We have made solar batteries for the first time by applying nanotechnology."
                },
                {
                  "key": "C",
                  "text": "Further research is needed to turn nanotechnology into practical energy solutions."
                },
                {
                  "key": "D",
                  "text": "Nanotechnology is being used to remove dangerous gases from the atmosphere."
                },
                {
                  "key": "E",
                  "text": "Nanotechnology has helped create cheaper sources of energy."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        },
        {
          "id": "t26-p2-g4",
          "questionRange": {
            "start": 25,
            "end": 26
          },
          "type": "multiple_choice_multi",
          "title": "Questions 25–26: Choose TWO Letters",
          "instructions": "Choose TWO correct answers. In which TWO ways does the writer think nanotechnology could improve food production?",
          "maxSelections": 2,
          "questions": [
            {
              "number": 25,
              "prompt": "In which TWO ways could nanotechnology improve food production? (Choice 1 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "by enabling crops to grow faster"
                },
                {
                  "key": "B",
                  "text": "by keeping food fresh for longer"
                },
                {
                  "key": "C",
                  "text": "by making food tastier"
                },
                {
                  "key": "D",
                  "text": "by protecting food from insects better"
                },
                {
                  "key": "E",
                  "text": "by increasing the variety of food"
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 26,
              "prompt": "In which TWO ways could nanotechnology improve food production? (Choice 2 of 2)",
              "options": [
                {
                  "key": "A",
                  "text": "by enabling crops to grow faster"
                },
                {
                  "key": "B",
                  "text": "by keeping food fresh for longer"
                },
                {
                  "key": "C",
                  "text": "by making food tastier"
                },
                {
                  "key": "D",
                  "text": "by protecting food from insects better"
                },
                {
                  "key": "E",
                  "text": "by increasing the variety of food"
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
      "id": "t26-p3",
      "partNumber": 3,
      "title": "Practical Learning in the Classroom",
      "subtitle": "A teacher describes a case study involving middle school students and traditional earthen architecture",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
      "paragraphs": [
        {
          "id": "t26-p3-p1",
          "text": "The way we think about architecture in schools has come a long way. Once, studying architecture in the art class meant learning to appreciate great buildings art-history style, through slide presentations. In recent years, though, the American Institute of Architects has fostered the idea that the process of architectural design, not just the appreciation of architecture, is a beneficial aspect of the art curriculum (Sandler, 1989)."
        },
        {
          "id": "t26-p3-p2",
          "text": "The value of architectural design is that it is the concrete training ground for a broadly applicable creative process. Architectural training can help people design structures to meet needs. It can help teachers design lessons to meet needs, help representatives design laws to meet needs, or help farmers design crop rotations to meet needs. Furthermore, it provides hands-on experiences that reinforce learning in various other subjects, from math to social studies."
        },
        {
          "id": "t26-p3-p3",
          "text": "In the ongoing dialogue about architecture in the middle school art curriculum, many believe students should actually build the structures they design in their courses. Although the technology and expertise required of modern architecture can prohibit students from actually realizing their designs, traditional architectural materials and methods remain quite accessible to the art classroom. Traditional architectural materials, such as earth, clay and straw, are cheap, easy to work with and readily available. Further, when students participate in the construction or preservation of a traditional earthen structure in their local community, they engage in a form of experiential learning and they are motivated to invest in the project. This is evident in a case study of an adobe* conservation project with middle school students in the town of Zuni, New Mexico, in the Southwestern United States."
        },
        {
          "id": "t26-p3-p4",
          "text": "Traditional architecture reaches back to preindustrial America, when local resources and cultures produced structures in styles unique to each region. In New Mexico, examples of hand-built earthen structures still abound. The region has seen some decline in traditional architecture as industrialization has brought new building codes and materials; however, the traditional, non-industrial home, either preserved from earlier generations or newly built, remains in use. Traditional building materials and the land that supplies them are so accessible that handcrafting a house still remains feasible."
        },
        {
          "id": "t26-p3-p5",
          "text": "Thus, with no technical expertise and little cost, middle school students can participate in the construction or preservation of a traditional earthen structure. During the project, a student will get to know the materials, understand the chemistry, solve problems, work with classmates, and exercise muscles. The student can apply knowledge of design principles and the creative process while participating in a cooperative effort. But most significantly, this type of project-based activity motivates students to invest intellectually and emotionally in the outcome."
        },
        {
          "id": "t26-p3-p6",
          "text": "The town of Zuni, where I taught art, was surrounded by adobe construction, new and old. Behind our main high school building there was a one-room adobe structure which was once used for teaching. Now it served as a place where old furniture could be kept. I sent my class home with the oral history assignment to ask their family, friends, and neighbors questions to find out about that building. From their research we compiled a sketchy history: it began as a kindergarten classroom; it later became an art classroom; now it was full of broken desks. The building's design kept it relatively warm in the winter, even without heating, due to its broad south face, and it stayed cool in the summer due to its spacious, ventilated attic and massive earthen walls. Because of this, my students agreed it was worth preserving and were enthusiastic about helping. Preservationist Shalie Gasper arrived in the fall to help with an assessment of the building's needs. She recommended replacing the stucco** that encased the original adobe walls with a traditional mud plaster. She showed us where to find local supplies of sand and clay soil for the plaster mix. We began work on the stucco removal in late fall. The next spring the students were ready to replaster. To teach the traditional skills, Gasper and other local specialists joined us. They gave my class three full mornings of intensive workshops on history and preservation as well as mud-plastering technique, and the building got a new coat of traditional mud plaster."
        },
        {
          "id": "t26-p3-p7",
          "text": "* stucco: fine plaster used for coating wall surfaces"
        },
        {
          "id": "t26-p3-p8",
          "text": "Small design-and-build projects such as this can be seen through to the finish when working with earth in the art curriculum. A simple landscape feature such as a wall, entryway, or arch can draw students into important aspects of design that involve the structure's interaction with people, the surrounding landscape, and natural elements. The same project may provide an opportunity to focus on the chemistry of soil or the structural dynamics of construction. Design goals might guide students to involve traditional forms, consider formal aspects, or integrate math skills of measuring and estimating."
        },
        {
          "id": "t26-p3-p9",
          "text": "During our traditional architecture unit, the students realized that something old and almost forgotten is valuable and worth preserving. Many others in the community and around the country share this renewal of interest in traditional earthen technologies. It is the connection to a cultural heritage that interests some; the quality of living within massive, natural walls that attracts others; or for others, the sustainability of the process and the minimal energy spent in construction. The value of adobe in general is becoming more and more known, but little has been said about its value in the art curriculum until now. This experiment in adobe conservation with middle school students convinced me that traditional architecture deserves a place in the regular curriculum."
        }
      ],
      "questionGroups": [
        {
          "id": "t26-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 31
          },
          "type": "multiple_choice_single",
          "title": "Questions 27–31: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.\nWrite the correct letter in boxes 27–31 on your answer sheet.",
          "questions": [
            {
              "number": 27,
              "prompt": "What education initiative does the American Institute of Architects currently promote?",
              "options": [
                {
                  "key": "A",
                  "text": "multimedia presentation of information in classrooms"
                },
                {
                  "key": "B",
                  "text": "the study of monumental buildings throughout history"
                },
                {
                  "key": "C",
                  "text": "the practice of designing architectural structures"
                },
                {
                  "key": "D",
                  "text": "processes to add more art classes in schools"
                }
              ],
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 28,
              "prompt": "In the third paragraph, what problem with teaching architecture on art courses does the writer note?",
              "options": [
                {
                  "key": "A",
                  "text": "Technology-based courses are unavailable."
                },
                {
                  "key": "B",
                  "text": "Students cannot always construct their designs."
                },
                {
                  "key": "C",
                  "text": "The curriculum is too traditional."
                },
                {
                  "key": "D",
                  "text": "Students lack motivation."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 29,
              "prompt": "What is the greatest benefit for students that the writer sees in a traditional architecture project?",
              "options": [
                {
                  "key": "A",
                  "text": "personal connection to the end result"
                },
                {
                  "key": "B",
                  "text": "participation in a cooperative project"
                },
                {
                  "key": "C",
                  "text": "building of problem-solving skills"
                },
                {
                  "key": "D",
                  "text": "conservation of a traditional building"
                }
              ],
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 30,
              "prompt": "What is the purpose of the eighth paragraph?",
              "options": [
                {
                  "key": "A",
                  "text": "to explain why it is important that projects be small"
                },
                {
                  "key": "B",
                  "text": "to outline the multiple skills involved in one project"
                },
                {
                  "key": "C",
                  "text": "to discuss strategies for connecting content areas"
                },
                {
                  "key": "D",
                  "text": "to propose suggestions for traditional earth projects"
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 31,
              "prompt": "What does the writer say about traditional building and the general population?",
              "options": [
                {
                  "key": "A",
                  "text": "Earthen architecture is becoming a profitable business."
                },
                {
                  "key": "B",
                  "text": "Earthen architecture is less feasible in some areas of the country."
                },
                {
                  "key": "C",
                  "text": "Interest in earthen architecture varies from region to region."
                },
                {
                  "key": "D",
                  "text": "People are attracted to earthen architecture for different reasons."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            }
          ]
        },
        {
          "id": "t26-p3-g2",
          "questionRange": {
            "start": 32,
            "end": 36
          },
          "type": "summary_completion",
          "title": "Questions 32–36: Summary Completion (Word Bank)",
          "instructions": "Complete the summary using the list of words, A–H, below.\nWrite the correct letter, A–H, in boxes 32–36 on your answer sheet.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "experts"
            },
            {
              "key": "B",
              "text": "location"
            },
            {
              "key": "C",
              "text": "design"
            },
            {
              "key": "D",
              "text": "storage"
            },
            {
              "key": "E",
              "text": "students"
            },
            {
              "key": "F",
              "text": "resources"
            },
            {
              "key": "G",
              "text": "training"
            },
            {
              "key": "H",
              "text": "businesses"
            }
          ],
          "structuredTemplate": {
            "heading": "The Zuni earthen architecture project",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "The students in Zuni chose to renovate an old building which was being used for {{q:32}}. They came to an agreement that the building was worthy of rehabilitation based on its functional {{q:33}}. At the beginning of the project, students were given the task to discover the history of the building through interviews with local residents. Through the course of the project, they learned where to locate {{q:34}} for the project. They also worked closely with a number of {{q:35}} on each step of the project. During the project, students were also given {{q:36}} to build useful skills."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 32,
              "prompt": "an old building which was being used for ___",
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 33,
              "prompt": "worthy of rehabilitation based on its functional ___",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 34,
              "prompt": "they learned where to locate ___ for the project",
              "acceptedAnswers": [
                "F"
              ]
            },
            {
              "number": 35,
              "prompt": "worked closely with a number of ___ on each step of the project",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 36,
              "prompt": "students were also given ___ to build useful skills",
              "acceptedAnswers": [
                "G"
              ]
            }
          ]
        },
        {
          "id": "t26-p3-g3",
          "questionRange": {
            "start": 37,
            "end": 40
          },
          "type": "yes_no_not_given",
          "title": "Questions 37–40: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 3?\nIn boxes 37–40 on your answer sheet, write\nYES if the statement agrees with the claims of the writer\nNO if the statement contradicts with the claims of the writer\nNOT GIVEN if it is impossible to say what the writer thinks about this",
          "questions": [
            {
              "number": 37,
              "prompt": "The price of materials is one drawback to using traditional architecture.",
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
              "number": 38,
              "prompt": "Earthen structures can easily be built in all regions of the U.S.",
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
              "number": 39,
              "prompt": "Working with a traditional earthen structure can have physical benefits.",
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
              "number": 40,
              "prompt": "A traditional architecture curriculum is best suited to middle school level students.",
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
            }
          ]
        }
      ]
    }
  ],
  "createdAt": "2026-12-23T11:00:00.000Z",
  "updatedAt": "2026-12-23T11:00:00.000Z"
};
