import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_18: ReadingTest = {
  "id": "ielts-reading-test-18",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 18",
  "sourceLabel": "Batch 3 PDFs (Effect and Cause, Early Approaches to Organisational Design, Charles Darwin in the Office)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t18-passage-1",
      "partNumber": 1,
      "title": "Effect and Cause",
      "subtitle": "A chance finding by a Swiss research team explains an event that happened centuries ago around Lake Geneva",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t18-p1-a",
          "label": "A",
          "text": "In the sixth century Gregory of Tours, a chronicler of the Germanic people known as the Rhone River spills into Lake Geneva. He wrote of a big rockfall in the year 563 AD in the vicinity of a place called Tauredunum. The debris plunged into the river, and a great mass of water overwhelmed with a sudden and violent flood all that was demolished, and several people inside the city walls of Geneva were killed. Historians and scientists have long believed that Gregory and another chronicler, Marius of Avenches, who told a similar tale, were describing a tsunami that raced across the lake. But there has not been any direct evidence of it until now."
        },
        {
          "id": "t18-p1-b",
          "label": "B",
          "text": "Researchers at the University of Geneva now say they have found that evidence, in the form of a large deposit of sediment in the middle of the lake. In a study published in the journal Nature Geoscience, they also propose the sequence of events that caused the deadly surge. The researchers think that large boulder crashed down onto soft sediments which had accumulated at the river mouth because of the slowing of the river's flow when it enters the lake. These sediments formed an underwater delta that had several canyon-like channels. When the falling rocks hit the delta, they destabilized the sediments and caused the canyons to collapse. It was this collapse that created the tsunami. The sediments from this collapse would have been propelled towards the lake's centre."
        },
        {
          "id": "t18-p1-c",
          "label": "C",
          "text": "Guy Simpson, a lecturer in the University of Geneva's Department of Geology and Paleontology, says the thick layer of sediment, which has the same curved shape as a lens, lies more than 305 metres down in the deepest part of the lake, and was found largely by chance. Katrina Kremer, a University of Geneva doctoral student and the study's lead author, had been conducting seismic soundings searching for thin sediment layers that might be evidence of major floods that had taken place in pre-historic times, long before the event described by Gregory of Tours. 'But we came across this enormous deposit,' Simpson says. 'We didn't know straight away that it was the deposit that caused the [sixth-century] tsunami. But it was a jumbled mess of sediment. It was quite obvious that it was deposited rapidly.'"
        },
        {
          "id": "t18-p1-d",
          "label": "D",
          "text": "The researchers then took samples of the sediments and used carbon-dating techniques on remains of leaves and other organic matter they found to determine when the deposit formed. This narrowed the range to a period between the late fourth century and the early seventh century. Other than the rockfall, there is no record of any special event during that period, Simpson says."
        },
        {
          "id": "t18-p1-e",
          "label": "E",
          "text": "The researchers estimated that the deposit, which is at least 9.6 kilometres long by 4.8 kilometres wide, and averages about five metres thick, contains more than 248 million cubic metres of material. They ran multiple computer simulations showing that the collapse of that much sediment at the mouth of the Rhone would have caused a tsunami with an estimated height of 7.9 metres at Geneva - where it would have arrived in about 70 minutes. The rockfall itself may have been set off by a major earthquake, as some scientists have speculated. Lake tsunamis, although unusual, are not unknown, says Richard Schweickert, an Emeritus Professor of Geology at the University of Nevada in Reno, in the United States. He cites evidence that the collapse of part of the shoreline of Lake Tahoe in northern California within the past 20,000 years caused a tsunami with wave heights of about 30 metres. There are two faults under the lake that could have caused an earthquake, he says and that the collapse of the Rhone delta sediments, as calculated by the Swiss researchers, would certainly be capable of moving a large amount of material into the lake. He suggests that the findings could be corroborated by careful mapping of the shoreline to look for unusual deposits or erosion left behind by the giant waves."
        },
        {
          "id": "t18-p1-f",
          "label": "F",
          "text": "Simpson says the Rhone delta sediments might collapse again, perhaps from an earthquake or even their own weight. In the sixth century, Geneva was a small community, mostly behind walls on a hill, whereas today it is home to international organisations and about 200,000 people, many living in low-lying areas near the water, Testing the stability of nearby slopes, and creating more detailed models of how a tsunami could affect Geneva today, would provide a more accurate assessment of whether or not this is something the lakeside city should be concerned about."
        },
        {
          "id": "t18-p1-g",
          "label": "G",
          "text": "Most tsunamis occur in oceans and are generated by earthquakes. However, the study is a reminder that even a landlocked nation like Switzerland is not immune to catastrophic waves."
        }
      ],
      "questionGroups": [
        {
          "id": "t18-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 7
          },
          "type": "true_false_not_given",
          "title": "Questions 1–7: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? In boxes 1–7 on your answer sheet, write: TRUE — if the statement agrees with the information. FALSE — if the statement contradicts the information. NOT GIVEN — if there is no information on this.",
          "questions": [
            {
              "number": 1,
              "prompt": "According to Gregory of Tours, the landslide that caused the flood happened near Tauredunum.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 2,
              "prompt": "The city of Geneva was undamaged by the tsunami that Gregory described.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 3,
              "prompt": "The work of Marius of Avenches supported the idea that there was a tsunami.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 4,
              "prompt": "The rocks that fell into the delta were very hard and dense.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 5,
              "prompt": "Richard Schweickert has published studies on lake tsunamis that have occurred in other countries.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 6,
              "prompt": "The shoreline of Lake Tahoe has remained unchanged for 20,000 years.",
              "acceptedAnswers": [
                "FALSE"
              ]
            },
            {
              "number": 7,
              "prompt": "Parts of the population of Geneva now live closer to the lake than was the case in the sixth century.",
              "acceptedAnswers": [
                "TRUE"
              ]
            }
          ]
        },
        {
          "id": "t18-p1-g2",
          "questionRange": {
            "start": 8,
            "end": 13
          },
          "type": "flow_chart_completion",
          "title": "Questions 8–13: Flow-Chart Completion",
          "instructions": "Complete the flow-chart below. Write ONE WORD AND/OR A NUMBER from the text for each answer. Write your answers in boxes 8–13 on your answer sheet.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": true,
            "instructionText": "ONE WORD AND/OR A NUMBER"
          },
          "structuredTemplate": {
            "heading": "The Evidence for a Tsunami in Lake Geneva",
            "layout": "flow_chart",
            "blocks": [
              {
                "lines": [
                  "Katrina Kremer was looking for indications of prehistoric {{q:8}} that had occurred before the sixth-century event.",
                  "Instead, her research team found a large lens-shaped deposit.",
                  "Researchers extracted samples from the deposit and dated organic material such as {{q:9}}.",
                  "Carbon dating confirmed that the deposit was present in the lake by the beginning of the {{q:10}} century.",
                  "The volume of the deposit was then {{q:11}} by the scientists.",
                  "The researchers established the approximate {{q:12}} and speed of the tsunami through extensive computer modelling.",
                  "A likely cause of the rockfall was a significant {{q:13}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 8,
              "prompt": "Katrina Kremer was looking for indications of prehistoric ___ that had occurred before the sixth-century event.",
              "acceptedAnswers": [
                "floods"
              ]
            },
            {
              "number": 9,
              "prompt": "Researchers extracted samples from the deposit and dated organic material such as ___.",
              "acceptedAnswers": [
                "leaves"
              ]
            },
            {
              "number": 10,
              "prompt": "Carbon dating confirmed that the deposit was present in the lake by the beginning of the ___ century.",
              "acceptedAnswers": [
                "seventh",
                "7th"
              ]
            },
            {
              "number": 11,
              "prompt": "The volume of the deposit was then ___ by the scientists.",
              "acceptedAnswers": [
                "estimated"
              ]
            },
            {
              "number": 12,
              "prompt": "The researchers established the approximate ___ and speed of the tsunami through extensive computer modelling.",
              "acceptedAnswers": [
                "height"
              ]
            },
            {
              "number": 13,
              "prompt": "A likely cause of the rockfall was a significant ___.",
              "acceptedAnswers": [
                "earthquake"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t18-passage-2",
      "partNumber": 2,
      "title": "Early Approaches to Organisational Design",
      "subtitle": "A review of the classical and neoclassical theories of organisational structures",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t18-p2-a",
          "label": "A",
          "text": "Determining the \"best\" type of organisational structure for a particular situation has long been an important task for managers in all types of organisations. All structures have advantages and disadvantages and managers can judge the challenge of developing the most appropriate design for changing circumstances."
        },
        {
          "id": "t18-p2-b",
          "label": "B",
          "text": "The Classical Approach: Early management writers attempted to approach organisational design using a set of principles that would make an organisational structure perform efficiently in most situations, independent of external conditions and internal objectives. The sociologist Max Weber and management writers Frederick Taylor and Henri Fayol were major contributors to this so-called classical approach. They believed that the most efficient organisations had a large formal and hierarchical structure called a 'bureaucracy'. Members of the organisation were guided by a sense of duty to the organisation and by a set of rational rules and regulations. According to Weber, such organisations were characterised by the specialisation of tasks, appointment by merit, and an impersonal climate."
        },
        {
          "id": "t18-p2-c",
          "label": "C",
          "text": "Today, the word \"bureaucracy\" sometimes has negative connotations. Early management writers, however, commended bureaucracy as an organisational design for its rationality, rules for decision-making, clear chain of command, and promotion of people based on ability and experience, rather than favouritism or whim. Weber also believed that clearly specified authority and responsibility would ensure everyone to evaluate and reward."
        },
        {
          "id": "t18-p2-d",
          "label": "D",
          "text": "Weber, Taylor and Fayol developed their theories when organisations that resembled this bureaucratic model were more modern and efficient. It became evident, however, that some of the major advantages of the bureaucratic structure could become disadvantages if the theory were applied dogmatically. For example, the safeguards against favouritism could rigidly imposed by adhering excessively to rules, resulting in both managers and subordinates becoming depersonalised."
        },
        {
          "id": "t18-p2-e",
          "label": "E",
          "text": "The classical approach has been criticised from two major perspectives. First, the theory may not have a basis in reality. Have organisations like those described by Weber and others ever existed? Second, it claims that organisations designed and managed according to bureaucratic principles enjoy the predicted benefits. But critics argue that the world no longer fits the assumptions in Weber's model (if it ever did), and so a bureaucracy might not yield beneficial results."
        },
        {
          "id": "t18-p2-f",
          "label": "F",
          "text": "Early human relations researchers and behavioural scientists attempted to deal with the major inadequacy of the classical bureaucratic model: neglect of the human element. They argued that an industrial organisation has two objectives: economic effectiveness and employee satisfaction. They also wrote that the bureaucratic structure could be improved by permitting more subordinate participation in decision-making. Because these researchers tried to improve, and not reject the classical model, they are sometimes called neoclassical theorists and include Douglas McGregor, Chris Argyris and Rensis Likert."
        },
        {
          "id": "t18-p2-g",
          "label": "G",
          "text": "The Neoclassical Approach: McGregor believed that the vertical division of labour that characterised bureaucratic organisations was derived from negative and false assumptions about workers which he called 'Theory X'. Managers assume lower-level employees lack ambition and need orders to work effectively. The rigid formal hierarchy is designed to maintain managers' power over subordinates. Decision-making takes place at upper levels of management while the decisions are carried out by people at lower levels. McGregor argued that organisations based on 'Theory X' assumptions use their members' potential. Theory Y assumes that most people find work satisfying, commit themselves willingly to organisational goals and seek responsibility. Members have more independence than in bureaucratic organisations and lower-level participation in decision-making is encouraged."
        },
        {
          "id": "t18-p2-h",
          "label": "H",
          "text": "Argyris was concerned that managers in bureaucratic organisations had near-total responsibility for controlling their subordinates' work. He argued that managerial domination makes subordinates passive and dependent, and decreases their sense of responsibility and self-control. Argyris argued for an alternative organisational design that acknowledged human needs and feelings, and increased workers' satisfaction. Like McGregor, he favoured giving subordinates more independence and encouraged decision-making power to create a 'more informal organisational culture'."
        },
        {
          "id": "t18-p2-i",
          "label": "I",
          "text": "Likert shared the perspectives of McGregor and Argyris. In his research, he found that managers who encouraged their subordinates could motivate them more than traditional authoritarian managers. Likert based much of model on four possible systems on these findings. In System 1 power and authority are distributed strictly according to the classical management subordinate relationship; a manager gives orders to lower-level members. In System 4 organisations, by contrast, there is extensive participation in decision-making and problem-solving groups. Some individuals in each group also belong to other work groups to ensure communication between them. System 4 represents Likert's view of an ideal organisation."
        },
        {
          "id": "t18-p2-j",
          "label": "J",
          "text": "Criticisms of the Neoclassical Approach: The neoclassical approach to organisational design compensates for limitations in the traditional classical model, but it has also been criticised. First, the neoclassicists share the classical assumption that there is one best way to design an organisation. They overlook environmental, technological, and other variables that might affect an organisation's design, and overemphasise psychological and behavioural variables. Second, Theory X and Y oversimplify human motivation and neglect individual differences. Not everyone is motivated by the nonmonetary aspects of work, nor is all work satisfying. Finally, the coordination of work groups to achieve organisational goals may be more difficult than the neoclassicists suggest, particularly when the objectives of lower-level employees are not consistent with those of upper-level managers."
        }
      ],
      "questionGroups": [
        {
          "id": "t18-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 15
          },
          "type": "multiple_choice_multi",
          "title": "Questions 14–15: Choose TWO Letters",
          "instructions": "Choose TWO letters, A–E. Write the correct letters in boxes 14 and 15 on your answer sheet.",
          "maxSelections": 2,
          "sharedOptions": [
            {
              "key": "A",
              "text": "A marked ranking order for employees"
            },
            {
              "key": "B",
              "text": "Giving importance to everyone's work"
            },
            {
              "key": "C",
              "text": "The advancement of older workers"
            },
            {
              "key": "D",
              "text": "A neutral working environment"
            },
            {
              "key": "E",
              "text": "Increased benefits for workers"
            }
          ],
          "questions": [
            {
              "number": 14,
              "prompt": "According to the writer, which TWO of the following are characteristics of the classical approach to organisational design? (1 of 2)",
              "acceptedAnswers": [
                "A",
                "D"
              ]
            },
            {
              "number": 15,
              "prompt": "According to the writer, which TWO of the following are characteristics of the classical approach to organisational design? (2 of 2)",
              "acceptedAnswers": [
                "A",
                "D"
              ]
            }
          ]
        },
        {
          "id": "t18-p2-g2",
          "questionRange": {
            "start": 16,
            "end": 17
          },
          "type": "multiple_choice_multi",
          "title": "Questions 16–17: Choose TWO Letters",
          "instructions": "Choose TWO letters, A–E. Write the correct letters in boxes 16 and 17 on your answer sheet.",
          "maxSelections": 2,
          "sharedOptions": [
            {
              "key": "A",
              "text": "Too many guidelines are proposed."
            },
            {
              "key": "B",
              "text": "Certain practices become negative if they are implemented too strictly."
            },
            {
              "key": "C",
              "text": "Managers and workers are unable to co-operate with each other."
            },
            {
              "key": "D",
              "text": "The administrative standards are unsuited to some work environments."
            },
            {
              "key": "E",
              "text": "Positive outcomes that were expected in the past would be unlikely today."
            }
          ],
          "questions": [
            {
              "number": 16,
              "prompt": "According to the writer, which TWO of the following are criticisms of the classical approach to organisational design? (1 of 2)",
              "acceptedAnswers": [
                "B",
                "E"
              ]
            },
            {
              "number": 17,
              "prompt": "According to the writer, which TWO of the following are criticisms of the classical approach to organisational design? (2 of 2)",
              "acceptedAnswers": [
                "B",
                "E"
              ]
            }
          ]
        },
        {
          "id": "t18-p2-g3",
          "questionRange": {
            "start": 18,
            "end": 19
          },
          "type": "multiple_choice_multi",
          "title": "Questions 18–19: Choose TWO Letters",
          "instructions": "Choose TWO letters, A–E. Write the correct letters in boxes 18 and 19 on your answer sheet.",
          "maxSelections": 2,
          "sharedOptions": [
            {
              "key": "A",
              "text": "To ensure workers are treated as individual people"
            },
            {
              "key": "B",
              "text": "To create a formal atmosphere in the workplace"
            },
            {
              "key": "C",
              "text": "To change the methods of production"
            },
            {
              "key": "D",
              "text": "To allow workers a greater say in what happens in the workplace"
            },
            {
              "key": "E",
              "text": "To standardise the procedures for promotion of workers"
            }
          ],
          "questions": [
            {
              "number": 18,
              "prompt": "According to the writer, which TWO of the following are aims of the neoclassical approach to organisational design? (1 of 2)",
              "acceptedAnswers": [
                "A",
                "D"
              ]
            },
            {
              "number": 19,
              "prompt": "According to the writer, which TWO of the following are aims of the neoclassical approach to organisational design? (2 of 2)",
              "acceptedAnswers": [
                "A",
                "D"
              ]
            }
          ]
        },
        {
          "id": "t18-p2-g4",
          "questionRange": {
            "start": 20,
            "end": 21
          },
          "type": "multiple_choice_multi",
          "title": "Questions 20–21: Choose TWO Letters",
          "instructions": "Choose TWO letters, A–E. Write the correct letters in boxes 20 and 21 on your answer sheet.",
          "maxSelections": 2,
          "sharedOptions": [
            {
              "key": "A",
              "text": "It suggests that workers are involved in too many decisions."
            },
            {
              "key": "B",
              "text": "The effects of some psychological factors are given more importance."
            },
            {
              "key": "C",
              "text": "The effects of the workplace surroundings are ignored."
            },
            {
              "key": "D",
              "text": "It exaggerates the success of the organisations that use this approach."
            },
            {
              "key": "E",
              "text": "It assumes that all people work for enjoyment rather than financial gain."
            }
          ],
          "questions": [
            {
              "number": 20,
              "prompt": "According to the writer, which TWO of the following are criticisms of the neoclassical approach to organisational design? (1 of 2)",
              "acceptedAnswers": [
                "C",
                "E"
              ]
            },
            {
              "number": 21,
              "prompt": "According to the writer, which TWO of the following are criticisms of the neoclassical approach to organisational design? (2 of 2)",
              "acceptedAnswers": [
                "C",
                "E"
              ]
            }
          ]
        },
        {
          "id": "t18-p2-g5",
          "questionRange": {
            "start": 22,
            "end": 26
          },
          "type": "matching_features",
          "title": "Questions 22–26: Matching People",
          "instructions": "Look at the following statements and the list of people below. Match each statement with the correct person, A–D. Write the correct letter, A–D, in boxes 22–26 on your answer sheet. NB: You may use any letter more than once.",
          "allowReuseOptions": true,
          "sharedOptions": [
            {
              "key": "A",
              "text": "Max Weber"
            },
            {
              "key": "B",
              "text": "Douglas McGregor"
            },
            {
              "key": "C",
              "text": "Chris Argyris"
            },
            {
              "key": "D",
              "text": "Rensis Likert"
            }
          ],
          "questions": [
            {
              "number": 22,
              "prompt": "The classical approach relied upon managers having incorrect views about workers.",
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 23,
              "prompt": "In the best organisational model, there is shared decision-making and interaction between teams at work.",
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 24,
              "prompt": "In an efficient organisation, workers develop expertise in particular areas.",
              "acceptedAnswers": [
                "A"
              ]
            },
            {
              "number": 25,
              "prompt": "An organisation must take into account the emotional demands of people.",
              "acceptedAnswers": [
                "C"
              ]
            },
            {
              "number": 26,
              "prompt": "The classical approach allowed workers' skills to be assessed in a straightforward way.",
              "acceptedAnswers": [
                "A"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t18-passage-3",
      "partNumber": 3,
      "title": "Charles Darwin in the office",
      "subtitle": "How evolutionary psychology is changing the way we understand workplace behaviour",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t18-p3-a",
          "label": "A",
          "text": "Charles Darwin, the brilliant naturalist and creator of the theory of evolution, is not normally associated with the modern business world. Nevertheless, Darwinian evolutionary theory is the foundation of a new wave of ideas about human behaviour in general and particularly the way people behave in the workplace; these ideas have given rise to the field of evolutionary psychology. Evolutionary psychology revolves around the notion that our brains, like our bodies, have an inherited evolutionary design that has scarcely changed for 10,000 years. As respected evolutionary psychology experts Leda Cosmides and John Tooby comment, our modern skulls house a Stone Age mind. The US biologist Edward O Wilson sees evolutionary psychology as being a discipline which is based on both socio-biology, which is the study of the biological basis of social behaviour, and psychology, which is the systematic study of human behaviour."
        },
        {
          "id": "t18-p3-b",
          "label": "B",
          "text": "Nigel Nicholson, an organisational psychologist from the London Business School, is a strong supporter of evolutionary psychology and on this subject has published Managing the Human Animal. His book takes the reader on a journey from the Stone Age plains of the savannah to the modern office, and includes a discussion of Darwinism and behavioural psychology together with a dissection of dysfunctional organisational behaviour. It is an effective approach explaining why people behave as they do, particularly at work. Evolutionary psychology is increasingly being cited in management circles, where managers are trying to understand puzzling aspects of human behaviour and by doing so improve the workplace. Nicholson believes that evolutionary psychology can help managers understand what goes wrong in organisational life and what they can do about it."
        },
        {
          "id": "t18-p3-c",
          "label": "C",
          "text": "Nicholson maintains that evolutionary psychology dismisses the long-held assumption that our minds are like blank pages just waiting for culture and experience to write on them and shape our nature. He points out that sophisticated research shows the brain actually houses a store of knowledge when we are born, and now genetic research is establishing there are certain genes that account for abilities, tastes and tendencies. The stored knowledge in the human brain has not changed much since the Stone Age. As Tooby and Cosmides stress, there have not been enough generations for a brain that is well adapted to our post-industrial life to evolve through natural selection."
        },
        {
          "id": "t18-p3-d",
          "label": "D",
          "text": "The evolutionary psychology version of human nature revolves around some key elements which we have inherited from our hunter-gatherer minds. One key element is emotion. Emotion was originally essential to keep early man alive and safe from predators. Emotion was, and continues to be our radar, guiding us throughout today's techno-defined business world. Despite this, the business world emphasises rational not emotional behaviour, and does not admit the importance of emotion. We still use the emotional part of our minds to make sense of other people's behaviour and to create an impression, so we can often be taken in by appearances. This mental predisposition actually works best in small communities (the tribe), not in much larger environments filled with people we barely know (the modern workplace). Our minds naturally try to re-create our ancestral communities with networks of no more than 150 people, where there are clear hierarchies and leaders. As a consequence, it takes very little to trigger people's innate distrust of others because our safety in antiquity depended on supporting our near family and friends whom we valued more than other people."
        },
        {
          "id": "t18-p3-e",
          "label": "E",
          "text": "So what advice does Nicholson have for the corporate world? He thinks that by knowing the reasons for people's behaviour it is possible to mould corporate environments into places that have more chance of working efficiently and being pleasant places to work in. Nicholson admits that not everybody in the business world agrees with his belief in the effectiveness of evolutionary psychology in the workplace. One group that resist the theory of evolutionary psychology is young MBA graduates who are just beginning their careers and feel that evolutionary psychology will make their lives at work more difficult. Older and wiser executives point out that they still tend to cling to the idea of a magic formula to bring people into line with corporate strategy. But that is back-to-front thinking according to Nicholson, who contends that we should be reinventing our business structures, not our fundamental human nature."
        },
        {
          "id": "t18-p3-f",
          "label": "F",
          "text": "At the end of his book, Nicholson gives his forecast of what will and will not change in the business world. He believes that most people will still prefer more traditional forms of work and throughout their lives will continue to aim at lifelong status advancement. He also maintains that the line between work and home will be less defined, but that people will prefer traditional working patterns if working from home leaves them isolated from their work community. He doubts that the high-tech ideas of virtual companies will ever be very successful because people will still want to meet each other face-to-face. Nicholson describes his ideal organisation in the future: it would be decentralised, with small sub-units; the staff would be from diverse backgrounds and be allowed a high degree of self-determination. New endeavours and creativity would replace systems and rationality. Nicholson acknowledges that there is a long way to go in terms of the translation of his ideas of evolutionary psychology into practical propositions, but he is confident more and more people will come round to his way of thinking."
        }
      ],
      "questionGroups": [
        {
          "id": "t18-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 31
          },
          "type": "multiple_choice_single",
          "title": "Questions 27–31: Multiple Choice",
          "instructions": "Choose the correct answer, A, B, C or D.",
          "questions": [
            {
              "number": 27,
              "prompt": "The writer's purpose in the first paragraph is to",
              "options": [
                {
                  "key": "A",
                  "text": "oppose the views of Charles Darwin."
                },
                {
                  "key": "B",
                  "text": "compare experts' opinions of Darwin's theory."
                },
                {
                  "key": "C",
                  "text": "explain the theory of evolutionary psychology."
                },
                {
                  "key": "D",
                  "text": "name experts in the field of evolutionary psychology."
                }
              ],
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 28,
              "prompt": "In the third paragraph, which view about evolutionary psychology matches Nicholson's opinion?",
              "options": [
                {
                  "key": "A",
                  "text": "Our characters determine our career choices."
                },
                {
                  "key": "B",
                  "text": "We begin life without any preconceived notions."
                },
                {
                  "key": "C",
                  "text": "Our interests and skills depend on our environment."
                },
                {
                  "key": "D",
                  "text": "We inherit ideas and characteristics from our ancestors."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 29,
              "prompt": "The writer discusses the key element of emotion in order to",
              "options": [
                {
                  "key": "A",
                  "text": "criticise primitive survival strategies."
                },
                {
                  "key": "B",
                  "text": "explain attitudes and actions at work."
                },
                {
                  "key": "C",
                  "text": "demonstrate the slowness of evolution."
                },
                {
                  "key": "D",
                  "text": "suggest companies today are poorly structured."
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            },
            {
              "number": 30,
              "prompt": "Which of the following does Nicholson predict will happen in the business world?",
              "options": [
                {
                  "key": "A",
                  "text": "Companies will remain in city centres."
                },
                {
                  "key": "B",
                  "text": "Promotion will no longer motivate people."
                },
                {
                  "key": "C",
                  "text": "Employees will be less independent than they are now."
                },
                {
                  "key": "D",
                  "text": "Social interaction will remain important to workers."
                }
              ],
              "acceptedAnswers": [
                "D"
              ]
            },
            {
              "number": 31,
              "prompt": "Which of the following is the most suitable title for Reading Passage 3?",
              "options": [
                {
                  "key": "A",
                  "text": "How Successful Companies Manage Change"
                },
                {
                  "key": "B",
                  "text": "Understanding the Origins of Workplace Behaviour"
                },
                {
                  "key": "C",
                  "text": "Darwin's Theories Rejected by Modern Management"
                },
                {
                  "key": "D",
                  "text": "Why Post-Industrial Organisations Need to Evolve More Quickly"
                }
              ],
              "acceptedAnswers": [
                "B"
              ]
            }
          ]
        },
        {
          "id": "t18-p3-g2",
          "questionRange": {
            "start": 32,
            "end": 35
          },
          "type": "yes_no_not_given",
          "title": "Questions 32–35: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the views of the writer? Choose YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "questions": [
            {
              "number": 32,
              "prompt": "Nicholson makes a persuasive argument in his book.",
              "acceptedAnswers": [
                "YES"
              ]
            },
            {
              "number": 33,
              "prompt": "Tooby and Cosmides believe that natural selection through the generations has prepared the human brain for modern office life.",
              "acceptedAnswers": [
                "NO"
              ]
            },
            {
              "number": 34,
              "prompt": "Our reliance on technology causes emotional problems in the workplace.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 35,
              "prompt": "People today are more trusting than they used to be.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            }
          ]
        },
        {
          "id": "t18-p3-g3",
          "questionRange": {
            "start": 36,
            "end": 40
          },
          "type": "summary_completion",
          "title": "Questions 36–40: Summary Completion",
          "instructions": "Complete the summary below. Choose the correct answer from the list of words and write the correct answer in the spaces 36–40.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "corporate environments"
            },
            {
              "key": "B",
              "text": "young MBA graduates"
            },
            {
              "key": "C",
              "text": "magic formula"
            },
            {
              "key": "D",
              "text": "back-to-front thinking"
            },
            {
              "key": "E",
              "text": "human nature"
            },
            {
              "key": "F",
              "text": "workplace relationships"
            },
            {
              "key": "G",
              "text": "organisational behaviour"
            },
            {
              "key": "H",
              "text": "business strategy"
            }
          ],
          "structuredTemplate": {
            "heading": "Nicholson's Advice to the Corporate World",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Nicholson believes that if we know why people act the way they do, we can change {{q:36}} so employees will work more efficiently. Nicholson's ideas are unwelcome to {{q:37}}, but some executives are more open to what evolutionary psychology says. However, these executives still believe that there is a {{q:38}} that will make employees act according to the company's practices. According to Nicholson, these senior executives are engaging in {{q:39}}, and we should not try to change {{q:40}} but instead we should change our business structures."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 36,
              "prompt": "We can change ___ so employees will work more efficiently.",
              "acceptedAnswers": [
                "business environments",
                "corporate environments",
                "A"
              ]
            },
            {
              "number": 37,
              "prompt": "Nicholson's ideas are unwelcome to ___.",
              "acceptedAnswers": [
                "MBA graduates",
                "young MBA graduates",
                "B"
              ]
            },
            {
              "number": 38,
              "prompt": "These executives still believe that there is a ___ that will make employees act according to the company's practices.",
              "acceptedAnswers": [
                "magic formula",
                "C"
              ]
            },
            {
              "number": 39,
              "prompt": "These senior executives are engaging in ___.",
              "acceptedAnswers": [
                "back-to-front thinking",
                "D"
              ]
            },
            {
              "number": 40,
              "prompt": "We should not try to change ___ but instead we should change our business structures.",
              "acceptedAnswers": [
                "human nature",
                "E"
              ]
            }
          ]
        }
      ]
    }
  ]
};
