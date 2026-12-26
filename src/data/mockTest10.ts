import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_10: ReadingTest = {
  "id": "ielts-reading-test-10",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 10",
  "sourceLabel": "Batch 1 PDFs (Humans & Food, Soap, Agatha Christie)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t10-passage-1",
      "partNumber": 1,
      "title": "A Brief History of Humans and Food",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t10-p1-a",
          "label": "A",
          "text": "During the journey from our hunter-gatherer ancestors to the present day, there have been three seismic changes that have impacted the food we eat: the discovery of cooking, the emergence of agriculture, and the invention of methods of preserving food."
        },
        {
          "id": "t10-p1-b",
          "label": "B",
          "text": "The 19th-century scientist Charles Darwin thought that cooking, after language, was the greatest discovery made by man. All of us eat some raw food, such as fruit and vegetables, but the great majority of food we consume is cooked. Cooking can turn plants that are inedible into edible food by destroying toxic chemicals that plants often manufacture to protect themselves against attack by insects or other herbivorous animals. These toxic chemicals are referred to as \"plant secondary compounds\" because they are not directly involved in the plant's normal growth, development, and reproduction, and are produced purely as chemical defenses. They give many of the plants we consume, such as coffee or Brussels sprouts, their bitter taste."
        },
        {
          "id": "t10-p1-c",
          "label": "C",
          "text": "Cooked food is often more digestible because heat breaks down tough cellulose cell walls in plants or tough connective tissue in animals. Chewing raw turnip, a plate of uncooked rice, or a raw leg of lamb is much harder work than eating the cooked equivalent. The energy expended in chewing to break down the tough material is replaced by energy from the fuel used in cooking the food, so the ratio of energy gained to energy expended by the body is greater when food is cooked."
        },
        {
          "id": "t10-p1-d",
          "label": "D",
          "text": "Until the development of agriculture, hunter-gatherers spent up to seven hours a day gathering food. This all began to change around 10,500 years ago with the advent of farming, which led to dramatic changes in human societies. People began to create a variety of new tools to aid survival, and in turn, populations increased in size. These changes led to the possibility of specialization of different tasks within society. Around this time, writing became more sophisticated and allowed people to maintain records of the harvest and taxes. Eventually, formalized structures of government were established as people settled in one area."
        },
        {
          "id": "t10-p1-e",
          "label": "E",
          "text": "The arrival of agriculture meant that, for the first time, our ancestors had more food than they could eat immediately. This, combined with the seasonality of production, led them to discover methods of preserving food: smoking, drying, adding acid by fermentation, or adding salt. These four methods all share one feature in common—they make the food a more hostile environment for bacteria that can cause it to spoil. They also tend to slow down natural chemical reactions in the food that would cause decay."
        },
        {
          "id": "t10-p1-f",
          "label": "F",
          "text": "Although foods today are still preserved in these ancient ways, two more recent methods of preserving food have become more common: canning and freezing. Canning was invented by a Frenchman, Nicholas Appert, in the early 19th century. He sealed food in bottles fabricated from glass and then heated them in boiling water to cook the contents. Appert's method had great advantages over older methods of food preservation: it could be applied to a wide range of foods, and the flavor and texture were similar to freshly cooked products."
        },
        {
          "id": "t10-p1-g",
          "label": "G",
          "text": "His idea was soon copied by an Englishman, Peter Durand. Until this point, containers had been too heavy to be widely used, but Durand produced the first ones which were lightweight and resistant to damage. Two years later, in 1812, two Englishmen, Bryan Donkin and John Hall, started the commercial canning of food, although the real rise in popularity of canning had to wait until the invention of the can opener in 1855. Until then, cans were opened with a chisel and hammer. Canning is an extremely effective way of preserving food: one can containing meat, dating back to 1824, was opened in 1939, and the contents were still in good condition."
        },
        {
          "id": "t10-p1-h",
          "label": "H",
          "text": "In the 21st century, the dominance of canning as a method of food preservation has been overtaken by freezing. Chilling food to keep it fresh is an old idea. The earliest mentions of icehouses, thick-walled buildings, half underground, date back to 1700 BC in northwest Iran. In early 16th-century Italy, water was mixed with chemicals to lower its freezing point to -18 degrees Celsius. Several centuries later, frozen fish and other goods were transported by ship from Australia to England. However, the modern frozen food industry was started in the 1920s by an American, Clarence Birdseye. While on a fishing trip with the Inuit in the Canadian Arctic, Birdseye observed that rapid freezing creates smaller ice crystals and therefore causes less damage to food—a discovery he had not expected. Nevertheless, the major growth in demand for frozen food came with the arrival of freezers in ordinary people’s homes. The advantages of frozen over canned food include the fact that the flavor and consistency are often identical to the fresh product, and freezing can be used to preserve a wide variety of foods."
        }
      ],
      "questionGroups": [
        {
          "id": "t10-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 5
          },
          "type": "true_false_not_given",
          "title": "Questions 1–5: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 1,
              "prompt": "According to Darwin, cooking was the most significant development in human history.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B states Darwin thought cooking, after language, was the greatest discovery."
            },
            {
              "number": 2,
              "prompt": "The process of cooking gets rid of some plant poisons.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B states cooking destroys toxic chemicals plants manufacture to protect themselves."
            },
            {
              "number": 3,
              "prompt": "Eating cooked food is more energy efficient than eating raw food.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "C",
              "explanation": "Paragraph C notes the ratio of energy gained to energy expended by the body is greater when food is cooked."
            },
            {
              "number": 4,
              "prompt": "Clarence Birdseye had previously worked in the Australian food industry.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 5,
              "prompt": "Birdseye's trip with the Inuit confirmed what he already believed about rapid freezing.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "H",
              "explanation": "Paragraph H describes it as \"a discovery he had not expected.\""
            }
          ]
        },
        {
          "id": "t10-p1-g2",
          "questionRange": {
            "start": 6,
            "end": 13
          },
          "type": "note_completion",
          "title": "Questions 6–13: Note Completion",
          "instructions": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "The development of agriculture and food preservation",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "The changes agriculture brought about were:",
                "lines": [
                  "the development of equipment and larger {{q:6}}",
                  "the ability to keep {{q:7}} as writing developed",
                  "the setting up of organised government"
                ]
              },
              {
                "subheading": "Food preservation",
                "lines": [
                  "Early methods of food preservation included smoking, drying, and combining food with acid or {{q:8}}"
                ]
              },
              {
                "subheading": "Canning",
                "lines": [
                  "Nicolas Appert put food into containers made of {{q:9}}",
                  "Appert's method resulted in preserved food that had the same taste and {{q:10}} as fresh food",
                  "Peter Durand introduced cans that had the advantage of being {{q:11}} and hard to break",
                  "In 1855, the metal can opener replaced the {{q:12}} that had been used with a hammer to open cans",
                  "Some food was still found to be edible after more than a hundred years, e.g. an old can of {{q:13}}",
                  "Freezing"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 6,
              "prompt": "the development of equipment and larger ___",
              "acceptedAnswers": [
                "populations"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 7,
              "prompt": "the ability to keep ___ as writing developed",
              "acceptedAnswers": [
                "records"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 8,
              "prompt": "combining food with acid or ___",
              "acceptedAnswers": [
                "salt"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 9,
              "prompt": "Nicolas Appert put food into containers made of ___",
              "acceptedAnswers": [
                "glass"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 10,
              "prompt": "the same taste and ___ as fresh food",
              "acceptedAnswers": [
                "texture"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 11,
              "prompt": "cans that had the advantage of being ___ and hard to break",
              "acceptedAnswers": [
                "light",
                "lightweight"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 12,
              "prompt": "replaced the ___ that had been used with a hammer to open cans",
              "acceptedAnswers": [
                "chisel"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 13,
              "prompt": "an old can of ___",
              "acceptedAnswers": [
                "meat"
              ],
              "evidenceParagraph": "G"
            }
          ]
        }
      ]
    },
    {
      "id": "t10-passage-2",
      "partNumber": 2,
      "title": "Soap",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t10-p2-a",
          "label": "A",
          "text": "One substance everyone uses every day is soap, whether it be for washing our hands using a bar of soap, doing the laundry or washing the floor with detergent. Technically, soaps are ionic compounds from fatty acids and they are used for a variety of cleaning purposes. Soaps allow particles that cannot usually be dissolved in water to be soluble and then be washed away. Although made in a different way, synthetic detergents operate in a similar fashion."
        },
        {
          "id": "t10-p2-b",
          "label": "B",
          "text": "The human skin is under daily attack from various things, such as scorching sun, drying winds, biting cold weather, bacteria and dirt, and so our distant ancestors learned quickly that preserving the health of skin is a way for better and longer life. Popular in different civilisations, the benefits of soap finally managed to appeal to a wide European population in the 17th century, and, since then, the tradition of maintaining high personal hygiene has experienced only constant growth. With its ability to clean people’s clothes and disinfect their surroundings from harmful bacteria and dirt, soaps remain one of the most useful and fundamental hygiene tools that mankind ever created."
        },
        {
          "id": "t10-p2-c",
          "label": "C",
          "text": "The first concrete evidence we have of a soap-like substance is dated around 2800 BC. The first soap makers were Babylonians, Mesopotamians, Egyptians, as well as the ancient Greeks and Romans. All of them made soap by mixing fat, oils and salts. Soap was not made and used for bathing and personal hygiene, but was rather produced for cleaning cooking utensils or goods or was used for medicinal purposes. According to Roman legend, their natural soap was first discovered near a mount called ‘Sapo’, where animals were sacrificed. Rain used to wash the fat from sacrificed animals along with wood ashes into the River Tiber, where the women who were washing clothes in it found the mixture made their washing easier. It is a nice story, but unfortunately there is no such place on record and no evidence for the mythical story."
        },
        {
          "id": "t10-p2-d",
          "label": "D",
          "text": "Soaps today come in three principal forms: bars, powders and liquids. Some liquid products are so viscous that they are gels. Raw materials are chosen according to many criteria, including their human and environmental safety, cost, compatibility with other ingredients, and the desired form and performance characteristics of the finished product. In ancient times, soap was made from animal fats and wood ashes. Today, it is still produced from vegetable or animal fats and alkali. The main sources of fats are beef and mutton tallow, while palm, coconut and palm kernel oils are the principal oils."
        },
        {
          "id": "t10-p2-e",
          "label": "E",
          "text": "In the early beginnings of soap making, it was an exclusive technique used by small groups of soap makers. The demand for early soap was high, but it was very expensive and there was a monopoly on soap production in many areas. Over time, recipes for soap making became more widely known, but soap was still expensive."
        },
        {
          "id": "t10-p2-f",
          "label": "F",
          "text": "Modern soap was made by the batch kettle boiling method until shortly after World War II, when continuous processes were developed. Continuous processes are preferred today, because of their flexibility, speed and economics. The first part of the manufacturing process is to heat the raw materials to remove impurities. This is followed by saponification, which involves adding a powerful alkali to the heated raw materials. This releases the fatty acids (known as ‘neat soap’) that are the basis of the soap and a valuable by-product, glycerine. The glycerine is recovered by chemical treatment, followed by evaporation and refining. Refined glycerine is an important industrial material used in foods, cosmetics, drugs and many other products. The next processing for the soap is vacuum spray drying to convert the neat soap into dry soap pellets. The moisture content of the pellets will be determined by the desired characteristics of the soap bar. In the final processing step, the dry soap pellets pass through a bar soap finishing line. The first unit in the line is a mixer, called an amalgamator, in which the soap pellets are blended together with fragrance, shades and all other ingredients. The mixture is then homogenised and refined through rolling mills and refining plodders to achieve thorough blending and a uniform texture. Finally, the mixture is cut into bar-size units and stamped into its final shape in a soap press."
        },
        {
          "id": "t10-p2-g",
          "label": "G",
          "text": "The history of liquid soaps and gels started only recently, when the technological and chemical advancements of the modern age enabled countless inventors to start experimenting with more complicated recipes. The first appearance of liquid soap happened in the mid 1800’s with the exploits of several inventors. In 1865, William Shepphard patented liquid soap, however, popularity of this product would not arrive until the creation of Palmolive soap in 1898 by B.J. Johnson."
        },
        {
          "id": "t10-p2-h",
          "label": "H",
          "text": "Advancements in modern chemistry enabled the creation of shower gel. The main difference between liquid soaps and shower gels is that gels do not contain saponified oil. They are based mostly on petroleum, have numerous chemical ingredients that help the easier cleaning of skin, lather better in hard water areas, do not leave a residue on the skin and bathtub, and are in a balanced PH state, so that they do not cause skin irritations. Because some shower gels can cause drying up of the skin after use, many manufacturers insert various moisturisers into their recipes. Some use menthol, an ingredient that gives skin a sensation of coldness and freshness."
        }
      ],
      "questionGroups": [
        {
          "id": "t10-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 17
          },
          "type": "true_false_not_given",
          "title": "Questions 14–17: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in the text? Choose TRUE, FALSE, or NOT GIVEN.",
          "questions": [
            {
              "number": 14,
              "prompt": "Current research is working on a way to make soap from discarded bio-rubbish.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ]
            },
            {
              "number": 15,
              "prompt": "Soap has enjoyed widespread popularity in Europe for over a thousand years.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "B",
              "explanation": "Paragraph B states soap appealed to a wide European population in the 17th century."
            },
            {
              "number": 16,
              "prompt": "One similarity of many ancient soaps is that they all used fat as an ingredient.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "C",
              "explanation": "Paragraph C states all ancient makers made soap by mixing fat, oils and salts."
            },
            {
              "number": 17,
              "prompt": "Early soap was an inexpensive product due to an easy availability of ingredients.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "E",
              "explanation": "Paragraph E states early soap was very expensive."
            }
          ]
        },
        {
          "id": "t10-p2-g2",
          "questionRange": {
            "start": 18,
            "end": 23
          },
          "type": "flow_chart_completion",
          "title": "Questions 18–23: Flow-Chart Completion",
          "instructions": "Complete the flow chart below. Write NO MORE THAN TWO WORDS from the text for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "Soap Production",
            "layout": "flow_chart",
            "blocks": [
              {
                "lines": [
                  "{{q:18}} are removed by heating the raw materials."
                ]
              },
              {
                "lines": [
                  "Saponification takes place by adding a strong {{q:19}} – fatty acids and glycerine are the result."
                ]
              },
              {
                "lines": [
                  "Glycerine undergoes treatment, {{q:20}} and refining, and is then sold."
                ]
              },
              {
                "lines": [
                  "The neat soap is converted to pellets using vacuum spray drying – the remaining {{q:21}} depends on the soaps' chosen properties."
                ]
              },
              {
                "lines": [
                  "An amalgamator adds {{q:22}}, colour and additional components."
                ]
              },
              {
                "lines": [
                  "Homogenisation, refining and blending takes place."
                ]
              },
              {
                "lines": [
                  "The finished soap is cut and stamped by a {{q:23}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 18,
              "prompt": "___ are removed by heating the raw materials.",
              "acceptedAnswers": [
                "impurities"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 19,
              "prompt": "Saponification takes place by adding a strong ___",
              "acceptedAnswers": [
                "alkali"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 20,
              "prompt": "Glycerine undergoes treatment, ___ and refining, and is then sold.",
              "acceptedAnswers": [
                "evaporation"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 21,
              "prompt": "the remaining ___ depends on the soaps' chosen properties.",
              "acceptedAnswers": [
                "moisture",
                "moisture content"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 22,
              "prompt": "An amalgamator adds ___, colour and additional components.",
              "acceptedAnswers": [
                "fragrance"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 23,
              "prompt": "The finished soap is cut and stamped by a ___.",
              "acceptedAnswers": [
                "soap press",
                "press"
              ],
              "evidenceParagraph": "F"
            }
          ]
        },
        {
          "id": "t10-p2-g3",
          "questionRange": {
            "start": 24,
            "end": 26
          },
          "type": "sentence_completion",
          "title": "Questions 24–26: Sentence Completion",
          "instructions": "Complete the sentences below. Write NO MORE THAN TWO WORDS from the text for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "questions": [
            {
              "number": 24,
              "prompt": "More complex soap ___ were developed as a result of improvements in technology and chemistry.",
              "acceptedAnswers": [
                "recipes"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 25,
              "prompt": "The absence of a ___ on the skin after washing is one benefit of using a shower gel.",
              "acceptedAnswers": [
                "residue"
              ],
              "evidenceParagraph": "H"
            },
            {
              "number": 26,
              "prompt": "A poor PH balance in soap can cause ___ for users.",
              "acceptedAnswers": [
                "skin irritations",
                "irritations"
              ],
              "evidenceParagraph": "H"
            }
          ]
        }
      ]
    },
    {
      "id": "t10-passage-3",
      "partNumber": 3,
      "title": "Agatha Christie",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t10-p3-a",
          "label": "A",
          "text": "Crime fiction books, in which detectives hunt for the perpetrators of crimes, have been popular with readers for many decades – so popular, in fact, that at a recent London Book Fair sales of the genre overtook general fiction for the first time ever, a development that had been widely anticipated. Commercial success, of course, does not impress everyone and there are those who believe crime fiction should not be held in such high regard. Prominent in this group is Sebastian Franklin, who has argued that most crime fiction books better resemble crossword puzzles than literature. His view is shared by other literary critics. However, increasingly this is a minority opinion as crime fiction becomes recognised around the world as a rich and dynamic literary genre in its own right."
        },
        {
          "id": "t10-p3-b",
          "label": "B",
          "text": "Crime writing really came to prominence in the 1920s and 30s with the books of the British author Agatha Christie, and to a slightly lesser extent the American James M. Cain. Agatha Christie was a prolific writer, publishing more than 60 detective novels over a 50-year period, beginning in 1920. However, the majority of the general public have never picked up one of her books and are more familiar with Christie from the numerous adaptations of her work for films. The colourful locations around the world where Christie set many of her stories were not fictional depictions, but were informed by her extensive travels, on the Orient Express train, to Cairo and the River Nile, and elsewhere. Her memoir, Come, Tell Me How You Live, published in 1946, is a non- fiction account of these real-life travels, so is unique among Christie's publications. Success brought Christie considerable wealth and international fame, though she never lost her appetite for work, continuing writing and publishing until shortly before her death in 1976."
        },
        {
          "id": "t10-p3-c",
          "label": "C",
          "text": "Without doubt there are certain elements that tend to be repeated in Christie's books. The stories generally revolve around a well-off if not aristocratic circle of people, whose privileged lives are thrown into chaos by an unexplained crime. What's more, the location is often a confined space of some sort: a train, an island, a boat, an isolated house or a village. This is quite different, for example, to the world of the fictional detective Sherlock Holmes, who often has as his hunting ground the entire city of London. But the influence of Christie's sheltered, secluded locations has been immense, for they have been used in countless television series ever since."
        },
        {
          "id": "t10-p3-d",
          "label": "D",
          "text": "The writer Michael Utley argues that Christie's characters lack depth and are not convincing people we can believe in. This is not an infrequent complaint, but it is quite untrue. Christie was a perceptive observer of human nature and psychology and she put the traits of people she knew into many of her fictional characters. Part of the reason her appeal has been so widespread is that she wrote about human relationships in a way so many of us can relate to. Her very first book, The Mysterious Affair at Styles, features the amateur detective Hercule Poirot. Poirot and Miss Marple are Christie's two best known and most frequently imitated characters precisely because they are so well drawn and believable. Further evidence of Christie's ability at characterisation was provided by a recent survey. The survey asked readers to identify the villain revealed in the final pages of Christie's sixteenth book, Murder on the Orient Express. Most readers could not recall, because for them the really important aspect of the book had been the interplay between the characters, not the outcome. The truth is that Christie's characters were one of her greatest achievements as a writer."
        },
        {
          "id": "t10-p3-e",
          "label": "E",
          "text": "The books are also action-packed, no less so than today's most popular thrillers. Christie mastered the art of the page-turner: events unfold so quickly and unpredictably that we keep reading to find out what happens next. The most significant consequence is that it is so simple to overlook vital clues. It is worth reading a Christie book a second time just to notice how carefully she hides crucial information about the criminal's identity. It was there all along, but we just fail to see it because she has created such tension and so many exciting distractions."
        },
        {
          "id": "t10-p3-f",
          "label": "F",
          "text": "Attempts to retell Christie's stories in contemporary times have largely been unsuccessful; they work best in their original early twentieth-century settings and cannot accommodate mobile phones, computers and DNA analysis. But that does not mean her influence has come to an end. Indeed, a new generation of global crime writers is emerging in nations as diverse as Brazil, Singapore, South Korea, India and Nigeria, to name but five. And though each new writer adds something of their own, they all employ conventions first established by Christie. If we take just one of her books, The Murder of Roger Ackroyd, we find near perfect examples of conventions that are still used today: tight plotting, clever sub-plots, unexpected twists, perceptive characterisation. Perhaps this is why Christie herself is believed to have ranked The Murder of Roger Ackroyd above all her other work. Certainly, the digital revolution has transformed crime fighting. But a survey of contemporary crime writing shows that Agatha Christie's legacy is more important now than at any time previously, at the very point when crime writing has become the most popular of all book genres."
        }
      ],
      "questionGroups": [
        {
          "id": "t10-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 32
          },
          "type": "yes_no_not_given",
          "title": "Questions 27–32: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
          "questions": [
            {
              "number": 27,
              "prompt": "Sales of crime fiction were surprisingly high at a recent London Book Fair.",
              "acceptedAnswers": [
                "NO"
              ],
              "evidenceParagraph": "A",
              "explanation": "Paragraph A states the development \"had been widely anticipated.\""
            },
            {
              "number": 28,
              "prompt": "Sebastian Franklin believes that crime fiction is less deserving of literary recognition than other forms of literature.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "A",
              "explanation": "Paragraph A states Franklin argued most crime fiction books better resemble crossword puzzles than literature."
            },
            {
              "number": 29,
              "prompt": "Agatha Christie and James M. Cain admired each other's writing.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 30,
              "prompt": "Most people are more familiar with Christie's work through film adaptations than through her books.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 31,
              "prompt": "Christie's descriptions of international locations were based on her own travel experiences.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 32,
              "prompt": "Christie was pleased with the wealth and fame she gained through writing.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "B"
            }
          ]
        },
        {
          "id": "t10-p3-g2",
          "questionRange": {
            "start": 33,
            "end": 36
          },
          "type": "multiple_choice_single",
          "title": "Questions 33–36: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 33,
              "prompt": "What is the writer doing in the third paragraph?",
              "options": [
                {
                  "key": "A",
                  "text": "Discussing one weakness of Christie's style"
                },
                {
                  "key": "B",
                  "text": "Identifying a writer who influenced Christie"
                },
                {
                  "key": "C",
                  "text": "Contrasting different techniques Christie used"
                },
                {
                  "key": "D",
                  "text": "Listing some features of a typical Christie story"
                }
              ],
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 34,
              "prompt": "The writer refers to Michael Utley in order to",
              "options": [
                {
                  "key": "A",
                  "text": "reject a common criticism of Christie's books."
                },
                {
                  "key": "B",
                  "text": "compare two of Christie's better-known books."
                },
                {
                  "key": "C",
                  "text": "explain the conclusion of one of Christie's books."
                },
                {
                  "key": "D",
                  "text": "suggest that each of Christie's books was different."
                }
              ],
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 35,
              "prompt": "What point does the writer make about Christie's writing style in the fifth paragraph?",
              "options": [
                {
                  "key": "A",
                  "text": "Occasionally, the stories do not make sense."
                },
                {
                  "key": "B",
                  "text": "Little happens compared to modern stories."
                },
                {
                  "key": "C",
                  "text": "Important clues can easily be overlooked by readers."
                },
                {
                  "key": "D",
                  "text": "Some unnecessary details are included."
                }
              ],
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 36,
              "prompt": "What does the writer conclude about Christie in the final paragraph?",
              "options": [
                {
                  "key": "A",
                  "text": "Her influence is slowly beginning to decrease."
                },
                {
                  "key": "B",
                  "text": "She is more influential today than ever before."
                },
                {
                  "key": "C",
                  "text": "One book was more influential than the others."
                },
                {
                  "key": "D",
                  "text": "She has only influenced writers in certain countries."
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "F"
            }
          ]
        },
        {
          "id": "t10-p3-g3",
          "questionRange": {
            "start": 37,
            "end": 40
          },
          "type": "matching_sentence_endings",
          "title": "Questions 37–40: Matching Sentence Endings",
          "instructions": "Complete each sentence with the correct ending, A–F, below.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "is an example of a book disliked by many critics."
            },
            {
              "key": "B",
              "text": "has sold more copies than her other books."
            },
            {
              "key": "C",
              "text": "has illustrated the fact that readers often cannot recall the identity of the villain."
            },
            {
              "key": "D",
              "text": "was Christie's own favourite among her books, possibly because of its literary qualities."
            },
            {
              "key": "E",
              "text": "is different from all of her other books."
            },
            {
              "key": "F",
              "text": "introduced one of her most famous and most often imitated characters."
            }
          ],
          "questions": [
            {
              "number": 37,
              "prompt": "Christie's book Come, Tell Me How You Live ...",
              "acceptedAnswers": [
                "E"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 38,
              "prompt": "Christie's first book, The Mysterious Affair at Styles, ...",
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 39,
              "prompt": "Christie's sixteenth book, Murder on the Orient Express, ...",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 40,
              "prompt": "The Murder of Roger Ackroyd, published in 1926, ...",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "F"
            }
          ]
        }
      ]
    }
  ]
};
