import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_30: ReadingTest = {
  "id": "ielts-reading-test-30",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 30",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 30",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 41,
  "passages": [
    {
      "id": "t30-p1",
      "partNumber": 1,
      "title": "The Development of Plastics",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t30-p1-p1",
          "text": "When rubber was first commercially produced in Europe during the nineteenth century, it rapidly became a very important commodity, particularly in the fields of transportation and electricity. However, during the twentieth century, a number of new synthetic materials, called plastics, superseded natural rubber in all but a few applications."
        },
        {
          "id": "t30-p1-p2",
          "text": "Rubber is a polymer—a compound containing large molecules that are formed by the bonding of many smaller, simpler units, repeated over and over again. The same bonding principle—polymerization—underlies the creation of a huge range of plastics by the chemical industry."
        },
        {
          "id": "t30-p1-p3",
          "text": "The first plastic was developed as a result of a competition in the USA. In the 1860s, $10,000 was offered to anybody who could replace ivory—supplies of which were declining—with something equally good as a material for making billiard balls. The prize was won by John Wesley Hyatt with a material called celluloid. Celluloid was made by dissolving cellulose, a carbohydrate derived from plants, in a solution of camphor dissolved in ethanol. This new material rapidly found uses in the manufacture of products such as knife handles, detachable collars and cuffs, spectacle frames, and photographic film. Without celluloid, the film industry could never have got off the ground at the end of the 19th century."
        },
        {
          "id": "t30-p1-p4",
          "text": "Celluloid can be repeatedly softened and reshaped by heat and is known as a thermoplastic. In 1907, Leo Baekeland, a Belgian chemist working in the USA, invented a different kind of plastic by causing phenol and formaldehyde to react together. Baekeland called the material Bakelite, and it was the first of the thermosets—plastics that can be cast and moulded while hot, but cannot be softened by heat and reshaped once they have set. Bakelite was a good insulator and was resistant to water, acids, and moderate heat. With these properties, it was soon being used in the manufacture of switches, household items such as knife handles, and electrical components for cars."
        },
        {
          "id": "t30-p1-p5",
          "text": "Soon chemists began looking for other small molecules that could be strung together to make polymers. In the 1930s, British chemists discovered that the gas ethylene would polymerize under heat and pressure to form a thermoplastic they called polythene. Polypropylene followed in the 1950s. Both were used to make bottles, pipes, and plastic bags. A small change in the starting material—replacing a hydrogen atom in ethylene with a chlorine atom—produced PVC (polyvinyl chloride), a hard, fireproof plastic suitable for drains and gutters. And by adding certain chemicals, a soft form of PVC could be produced, suitable as a substitute for rubber in items such as waterproof clothing. A closely related plastic was Teflon, or PTFE (polytetrafluoroethylene). This had a very low coefficient of friction, making it ideal for bearings, rollers, and non-stick frying pans. Polystyrene, developed during the 1930s in Germany, was a clear, glass-like material used in food containers, domestic appliances, and toys. Expanded polystyrene—a white, rigid foam—was widely used in packaging and insulation. Polyurethanes, also developed in Germany, found uses as adhesives, coatings, and—in the form of rigid foams—as insulation materials. They are all produced from chemicals derived from crude oil, which contains exactly the same elements—carbon and hydrogen—as many plastics."
        },
        {
          "id": "t30-p1-p6",
          "text": "The first of the man-made fibres, nylon, was also created in the 1930s. Its inventor was a chemist called Wallace Carothers, who worked for the Du Pont company in the USA. He found that under the right conditions, two chemicals—hexamethylenediamine and adipic acid—would form a polymer that could be pumped out through holes and then stretched to form long, glossy threads that could be woven like silk. Its first use was to make parachutes for the US armed forces in World War II. In the post-war years, nylon completely replaced silk in the manufacture of stockings. Subsequently, many other synthetic fibres joined nylon, including Orion, Acrilan, and Terylene. Today, most garments are made of a blend of natural fibres, such as cotton and wool, and man-made fibres that make fabrics easier to look after."
        },
        {
          "id": "t30-p1-p7",
          "text": "The great strength of plastic is its indestructibility. However, this quality is also something of a drawback: beaches all over the world, even on the remotest islands, are littered with plastic bottles that nothing can destroy. Nor is it very easy to recycle plastics, as different types of plastic are often used in the same items and call for different treatments. Plastics can be made biodegradable by incorporating into their structure a material such as starch, which is attacked by bacteria and causes the plastic to fall apart. Other materials can be incorporated that gradually decay in sunlight—although bottles made of such materials have to be stored in the dark, to ensure that they do not disintegrate before they have been used."
        }
      ],
      "questionGroups": [
        {
          "id": "t30-p1-g1",
          "questionRange": { "start": 1, "end": 7 },
          "type": "note_completion",
          "title": "Questions 1–7: Table Completion",
          "instructions": "Complete the table below.\nChoose NO MORE THAN THREE WORDS from the passage for each answer.\nWrite your answers in boxes 1–7 on your answer sheet.",
          "wordLimit": {
            "maxWords": 3,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN THREE WORDS"
          },
          "structuredTemplate": {
            "heading": "Summary of Plastics (Name | Date of invention | Original region | Property | Common use)",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "Celluloid",
                "lines": [
                  "Date of invention: 1860s | Original region: US",
                  "Property: {{q:1}}",
                  "Common use: {{q:2}}"
                ]
              },
              {
                "subheading": "Bakelite",
                "lines": [
                  "Date of invention: 1907 | Original region: US",
                  "Property: Can be cast and moulded but cannot be softened by heat",
                  "Common use: {{q:3}}"
                ]
              },
              {
                "subheading": "Polythene",
                "lines": [
                  "Date of invention: 1930s | Original region: {{q:4}}",
                  "Property: — | Common use: Bottles"
                ]
              },
              {
                "subheading": "Rigid PVC",
                "lines": [
                  "Date of invention: — | Original region: —",
                  "Property: {{q:5}} | Common use: —"
                ]
              },
              {
                "subheading": "Polystyrene",
                "lines": [
                  "Date of invention: 1930s | Original region: Germany",
                  "Property: {{q:6}} | Common use: Food containers"
                ]
              },
              {
                "subheading": "Polyurethanes",
                "lines": [
                  "Date of invention: — | Original region: Germany",
                  "Property: {{q:7}} foams",
                  "Common use: Adhesives, coatings and insulation"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 1,
              "prompt": "Celluloid — Property: ___",
              "acceptedAnswers": ["softened and reshaped"]
            },
            {
              "number": 2,
              "prompt": "Celluloid — Common use: ___",
              "acceptedAnswers": ["photographic film"]
            },
            {
              "number": 3,
              "prompt": "Bakelite — Common use: ___",
              "acceptedAnswers": ["switches"]
            },
            {
              "number": 4,
              "prompt": "Polythene — Original region: ___",
              "acceptedAnswers": ["Britain", "UK", "Britain / UK"]
            },
            {
              "number": 5,
              "prompt": "Rigid PVC — Property: ___",
              "acceptedAnswers": ["fireproof"]
            },
            {
              "number": 6,
              "prompt": "Polystyrene — Property: ___",
              "acceptedAnswers": ["clear and glass-like", "clear, glass-like"]
            },
            {
              "number": 7,
              "prompt": "Polyurethanes — Property: ___ foams",
              "acceptedAnswers": ["rigid"]
            }
          ]
        },
        {
          "id": "t30-p1-g2",
          "questionRange": { "start": 8, "end": 13 },
          "type": "true_false_not_given",
          "title": "Questions 8–13: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 8–13 on your answer sheet, write:\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this",
          "questions": [
            {
              "number": 8,
              "prompt": "The chemical structure of plastic is very different from that of rubber.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 9,
              "prompt": "John Wesley was a famous chemist.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 10,
              "prompt": "Celluloid and Bakelite react to heat in the same way.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 11,
              "prompt": "The mix of different varieties of plastic can make recycling more difficult.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 12,
              "prompt": "Adding starch into plastic can make plastic more durable.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 13,
              "prompt": "Some plastic containers have to be preserved in special conditions.",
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
      "id": "t30-p2",
      "partNumber": 2,
      "title": "Termite Mounds",
      "subtitle": "Could the vast towers of mud constructed by insects in sub-Saharan Africa hold the key to our energy-efficient building of the future?",
      "rubric": "You should spend about 20 minutes on Questions 14–27, which are based on Reading Passage 2.",
      "paragraphs": [
        {
          "id": "t30-p2-p1",
          "label": "A",
          "text": "To most of us, termites are destructive insects which can cause damage on a devastating scale. But according to Dr Rupert Soar of Loughborough University’s School of Mechanical and Manufacturing Engineering, these pests may serve a useful purpose for us after all. His multi-disciplinary team of British and American engineers and biologists have set out to investigate the giant mounds built by termites in Namibia, in sub-Saharan Africa, as part of the most extensive study of these structures ever taken."
        },
        {
          "id": "t30-p2-p2",
          "label": "B",
          "text": "Termite mounds are impressive for their size alone; typically they are three metres high, and some as tall as eight metres by found. They also reach far into the earth, where the insects ‘mine’ their building materials, carefully selecting each grain of sand they use. The termite's nest is contained in the central cavity of the mound, safely protected from the harsh environment outside. The mound itself is formed of an intricate lattice of tunnels, which spilt into smaller and smaller tunnels, much like a person’s blood vessels."
        },
        {
          "id": "t30-p2-p3",
          "label": "C",
          "text": "This complex system of tunnels draws in air from the outside, capturing wind energy to drive it through the mound. It also serves to expel spent respiratory gases from the nest to prevent the termites from suffocating, so ensuring them a continuous provision of fresh, breathable air. So detailed is the design that the nest stays within three degrees of a constant temperature, despite variations on the outside of up to 50°C, from blistering heat in the daytime to below freezing on the coldest nights. The mound also automatically regulates moisture in the air, by means of best its underground ‘cellar’, and evaporation from the top of the mound. Some colonies even had ‘chimneys’ at a height of 20m to control moisture less in the hottest regions of sub-Saharan Africa."
        },
        {
          "id": "t30-p2-p4",
          "label": "D",
          "text": "Furthermore, the termites have evolved in such a way as to outsource some of their biological functions. Part of their digestive process in camera out by a fungus, which they ‘farm’ inside the mound. This fungus, which is found nowhere else on earth, thrives in the constant and optimum environment of the mound. The termites feed the fungus with slightly chewed wood pulp, which the fungus then breaks down into a digestible sugary food to provide the insects with energy, and cellulose which they use for building. And, although the termites must generate waste, none ever leaves the structure, indicating that there is also some kind of internal waste-recycling system."
        },
        {
          "id": "t30-p2-p5",
          "label": "E",
          "text": "Scientists are so excited by the mounds that they have labelled them a ‘super organism’ because, in Soar’s word. “They dance on the edge of what we would perceive to cool down, or if you’re too cold you need to thrive: that’s called homeostasis. What the termites have done is to move homeostatic function away from their body, into the structure in which they live. ‘As more information comes to light about the unique features of termite mounds, we may ultimately need to redefine our understanding of what constitutes a ‘living’ organism."
        },
        {
          "id": "t30-p2-p6",
          "label": "F",
          "text": "To reveal the structure of the mounds, Soar’s team begins by filling and covering their plaster of Paris, a chalky white paste based on the mineral gypsum, which becomes rock-solid when dry. The researcher's team carves the plaster of Paris into half-millimatre-thick slices, and photograph them sequentially. Once the pictures are digitally scanned, computer technology is able to recreate complex three-dimensional images of the mounds. These models have enabled the team to map termite architecture at a level of detail never before attained."
        },
        {
          "id": "t30-p2-p7",
          "label": "G",
          "text": "Soar hopes that the models will explain how termite mounds create a self-regulating living environment which manages to respond to changing internal and external conditions without drawing on any outside source of power. If they do, the findings could be invaluable in informing future architectural design, and could inspire buildings that are self-sufficient, environmentally, and cheap to run. ‘As we approach a world of climate change, we need temperatures to rise, he explains, there will not be enough fuel to drive air conditioners around the world. It is hoped, says Soar, ‘ that the findings will provide clues that aid the ultimate development of new kinds of human habitats, suitable for a variety of arid, hostile environments not only on the earth but maybe one day on the moon and beyond.’"
        }
      ],
      "questionGroups": [
        {
          "id": "t30-p2-g1",
          "questionRange": { "start": 14, "end": 20 },
          "type": "matching_headings",
          "title": "Questions 14–20: Matching Headings",
          "instructions": "Reading Passage 2 has seven paragraphs A–G. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, i–ix, in boxes 14–20 on your answer sheet.",
          "sharedOptions": [
            { "key": "i", "text": "methods used to investigate termite mound formation" },
            { "key": "ii", "text": "challenging our assumptions about the nature of life" },
            { "key": "iii", "text": "reconsidering the termite’s reputation" },
            { "key": "iv", "text": "principal functions of the termite mound" },
            { "key": "v", "text": "distribution of termite mounds in sub-Saharan Africa" },
            { "key": "vi", "text": "some potential benefits of understanding termite architecture" },
            { "key": "vii", "text": "the astonishing physical dimensions of the termite mound" },
            { "key": "viii", "text": "termite mounds under threat from global climate change" },
            { "key": "ix", "text": "a mutually beneficial relationship" }
          ],
          "allowReuseOptions": false,
          "questions": [
            { "number": 14, "prompt": "Paragraph A", "evidenceParagraph": "A", "acceptedAnswers": ["iii"] },
            { "number": 15, "prompt": "Paragraph B", "evidenceParagraph": "B", "acceptedAnswers": ["vii"] },
            { "number": 16, "prompt": "Paragraph C", "evidenceParagraph": "C", "acceptedAnswers": ["iv"] },
            { "number": 17, "prompt": "Paragraph D", "evidenceParagraph": "D", "acceptedAnswers": ["ix"] },
            { "number": 18, "prompt": "Paragraph E", "evidenceParagraph": "E", "acceptedAnswers": ["ii"] },
            { "number": 19, "prompt": "Paragraph F", "evidenceParagraph": "F", "acceptedAnswers": ["i"] },
            { "number": 20, "prompt": "Paragraph G", "evidenceParagraph": "G", "acceptedAnswers": ["vi"] }
          ]
        },
        {
          "id": "t30-p2-g2",
          "questionRange": { "start": 21, "end": 24 },
          "type": "note_completion",
          "title": "Questions 21–24: Diagram / Note Completion",
          "instructions": "Label the diagram below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 21–24 on your answer sheet.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Inside a Termite Mound (Innermost chamber containing termites' nest)",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "network of {{q:21}} helps to give the termites a constant {{q:22}} supply and to maintain a limited temperature range",
                  "cellar to aid control of {{q:23}} levels in mound",
                  "top of the mound permits {{q:24}}"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 21,
              "prompt": "network of ___ helps to give the termites a constant supply",
              "acceptedAnswers": ["tunnels"]
            },
            {
              "number": 22,
              "prompt": "constant ___ supply and to maintain a limited temperature range",
              "acceptedAnswers": ["air"]
            },
            {
              "number": 23,
              "prompt": "cellar to aid control of ___ levels in mound",
              "acceptedAnswers": ["moisture"]
            },
            {
              "number": 24,
              "prompt": "top of the mound permits ___",
              "acceptedAnswers": ["evaporation"]
            }
          ]
        },
        {
          "id": "t30-p2-g3",
          "questionRange": { "start": 25, "end": 27 },
          "type": "yes_no_not_given",
          "title": "Questions 25–27: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 2? In boxes 25–27 on your sheet, write:\nYES if the statement agrees with the claims of the writer\nNO if the statement contradicts with the claims of the writer\nNOT GIVEN if it is impossible to say what the writer thinks about this",
          "questions": [
            {
              "number": 25,
              "prompt": "The termite mound appears to process its refuse material internally.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["YES"]
            },
            {
              "number": 26,
              "prompt": "Dr Soar’s reconstruction involves scanning a single photograph of a complete mound into a computer.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NO"]
            },
            {
              "number": 27,
              "prompt": "New information about termite architecture could help people deal with future energy crises.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["YES"]
            }
          ]
        }
      ]
    },
    {
      "id": "t30-p3",
      "partNumber": 3,
      "title": "Robert Louis Stevenson",
      "rubric": "You should spend about 20 minutes on Questions 28–41, which are based on Reading Passage 3.",
      "paragraphs": [
        {
          "id": "t30-p3-p1",
          "text": "A Scottish novelist, poet, essayist, and travel writer, Robert Louis Stevenson was born at 8 Howard Place, Edinburgh, Scotland, on 13 November 1850. It has been more than 100 years since his death. Stevenson was a writer who caused conflicting opinions about his works. On one hand, he was often highly praised for his expert prose and style by many English-language critics. On the other hand, others criticised the religious themes in his works, often misunderstanding Stevenson’s own religious beliefs. Since his death a century before, critics and biographers have disagreed on the legacy of Stevenson’s writing. Two biographers, KF and CP, wrote a biography about Stevenson with a clear focus. They chose not to criticise aspects of Stevenson’s personal life. Instead, they focused on his writing, and gave high praise to his writing style and skill."
        },
        {
          "id": "t30-p3-p2",
          "text": "The literary pendulum has swung these days. Different critics have different opinions towards Robert Louis Stevenson’s works. Though today, Stevenson is one of the most translated authors in the world, his works have sustained a wide variety of negative criticism throughout his life. It was like a complete reversal of polarity—from highly positive to slightly less positive to clearly negative; after being highly praised as a great writer, he became an example of an author with corrupt ethics and lack of moral. Many literary critics passed his works off as children’s stories or horror stories, and thought to have little social value in an educational setting. Stevenson’s works were often excluded from literature curriculum because of its controversial nature. These debates remain, and many critics still assert that despite his skill, his literary works still lack moral value."
        },
        {
          "id": "t30-p3-p3",
          "text": "One of the main reasons why Stevenson’s literary works attracted so much criticism was due to the genre of his writing. Stevenson mainly wrote adventure stories, which was part of a popular and entertaining writing fad at the time. Many of us believe adventure stories are exciting, offers engaging characters, action, and mystery but ultimately can’t teach moral principles. The plot points are one-dimensional and rarely offer a deeper moral meaning, instead focusing on exciting and shocking plot twists and thrilling events. His works were even criticised by fellow authors. Though Stevenson’s works have deeply influenced Oscar Wilde, Wilde often joked that Stevenson would have written better works if he wasn’t born in Scotland. Other authors came to Stevenson’s defence, including Galsworthy who claimed that Stevenson is a greater writer than Thomas Hardy."
        },
        {
          "id": "t30-p3-p4",
          "text": "Despite Wilde’s criticism, Stevenson’s Scottish identity was an integral part of his written works. Although Stevenson’s works were not popular in Scotland when he was alive, many modern Scottish literary critics claim that Sir Walter Scott and Robert Louis Stevenson are the most influential writers in the history of Scotland. While many critics exalt Sir Walter Scott as a literary genius because of his technical ability, others argue that Stevenson deserves the same recognition for his natural ability to capture stories and characters in words. Many of Scott’s works were taken more seriously as literature for their depth due to their tragic themes, but fans of Stevenson praise his unique style of story-telling and capture of human nature. Stevenson’s works, unlike other British authors, captured the unique day to day life of average Scottish people. Many literary critics point to this as a flaw of his works. According to the critics, truly important literature should transcend local culture and stories. However, many critics praise the local taste of his literature. To this day, Stevenson’s works provide valuable insight to life in Scotland during the 19th century."
        },
        {
          "id": "t30-p3-p5",
          "text": "Despite much debate of Stevenson’s writing topics, his writing was not the only source of attention for critics. Stevenson’s personal life often attracted a lot of attention from his fans and critics alike. Some even argue that his personal life eventually outshone his writing. Stevenson had been plagued with health problems his whole life, and often had to live in much warmer climates than the cold, dreary weather of Scotland in order to recover. So he took his family to a south pacific island Samoa, which was a controversial decision at that time. However, Stevenson did not regret the decision. The sea air and thrill of adventure complimented the themes of his writing, and for a time restored his health. From there, Stevenson gained a love of travelling, and for nearly three years he wandered the eastern and central Pacific. Much of his works reflected this love of travel and adventure that Stevenson experienced in the Pacific islands. It was as a result of this biographical attention that the feeling grew that interest in Stevenson’s life had taken the place of interest in his works. Whether critics focus on his writing subjects, his religious beliefs, or his eccentric lifestyle of travel and adventure, people from the past and present have different opinions about Stevenson as an author. Today, he remains a controversial yet widely popular figure in Western literature."
        }
      ],
      "questionGroups": [
        {
          "id": "t30-p3-g1",
          "questionRange": { "start": 28, "end": 32 },
          "type": "multiple_choice_single",
          "title": "Questions 28–32: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.\nWrite the correct letter in boxes 28–32 on your answer sheet.",
          "questions": [
            {
              "number": 28,
              "prompt": "Stevenson’s biographers KF and CP",
              "options": [
                { "key": "A", "text": "underestimated the role of family played in Stevenson’s life." },
                { "key": "B", "text": "overestimated the writer’s works in the literature history." },
                { "key": "C", "text": "exaggerated Stevenson’s religious belief in his works." },
                { "key": "D", "text": "elevated Stevenson’s role as a writer." }
              ],
              "acceptedAnswers": ["D"]
            },
            {
              "number": 29,
              "prompt": "The main point of the second paragraph is",
              "options": [
                { "key": "A", "text": "the public give a more fair criticism to Stevenson’s works." },
                { "key": "B", "text": "recent criticism has been justified." },
                { "key": "C", "text": "the style of Stevenson’s works overweigh his faults in his life." },
                { "key": "D", "text": "Stevenson’s works’ drawback is lack of ethical nature." }
              ],
              "acceptedAnswers": ["D"]
            },
            {
              "number": 30,
              "prompt": "According to the author, adventure stories",
              "options": [
                { "key": "A", "text": "do not provide plot twists well." },
                { "key": "B", "text": "cannot be used by writers to show moral values." },
                { "key": "C", "text": "are more fashionable art form." },
                { "key": "D", "text": "can be found in other’s works but not in Stevenson’s." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 31,
              "prompt": "What does the author say about Stevenson’s works?",
              "options": [
                { "key": "A", "text": "They describe the life of people in Scotland." },
                { "key": "B", "text": "They are commonly regarded as real literature." },
                { "key": "C", "text": "They were popular during Stevenson’s life." },
                { "key": "D", "text": "They transcend the local culture and stories." }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 32,
              "prompt": "The lifestyle of Stevenson",
              "options": [
                { "key": "A", "text": "made his family envy him so much." },
                { "key": "B", "text": "should be responsible for his death." },
                { "key": "C", "text": "gained more attention from the public than his works." },
                { "key": "D", "text": "didn’t well prepare his life in Samoa." }
              ],
              "acceptedAnswers": ["C"]
            }
          ]
        },
        {
          "id": "t30-p3-g2",
          "questionRange": { "start": 33, "end": 36 },
          "type": "true_false_not_given",
          "title": "Questions 33–36: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage 3?\nIn boxes 33–36 on your answer sheet, write:\nTRUE if the statement is true\nFALSE if the statement is false\nNOT GIVEN if the information is not given in the passage",
          "questions": [
            {
              "number": 33,
              "prompt": "Although Oscar Wilde admired Robert Louis Stevenson very much, he believed Stevenson could have written greater works.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 34,
              "prompt": "Robert Louis Stevenson encouraged Oscar Wilde to start writing at first.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 35,
              "prompt": "Galsworthy thought Hardy is greater writer than Stevenson is.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            },
            {
              "number": 36,
              "prompt": "Critics only paid attention to Robert Louis Stevenson’s writing topics.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["FALSE"]
            }
          ]
        },
        {
          "id": "t30-p3-g3",
          "questionRange": { "start": 37, "end": 41 },
          "type": "summary_completion",
          "title": "Questions 37–41: Note / Summary Completion",
          "instructions": "Complete the notes using the list of words, A–I, below.\nWrite the correct letter, A–I, in boxes 37–41 on your answer sheet.",
          "sharedOptions": [
            { "key": "A", "text": "natural ability" },
            { "key": "B", "text": "romance" },
            { "key": "C", "text": "colorful language" },
            { "key": "D", "text": "critical acclaim" },
            { "key": "E", "text": "humor" },
            { "key": "F", "text": "technical control" },
            { "key": "G", "text": "storytelling" },
            { "key": "H", "text": "depth" },
            { "key": "I", "text": "human nature" }
          ],
          "allowReuseOptions": false,
          "structuredTemplate": {
            "heading": "Sir Walter Scott and Robert Louis Stevenson",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "A lot of people believe that Sir Walter Scott and Robert Louis Stevenson are the most influential writer in the history of Scotland, but Sir Walter Scott is more proficient in {{q:37}}, while Stevenson has better {{q:38}}. Scott’s books illustrate {{q:39}} especially in terms of tragedy, but a lot of readers prefer Stevenson’s {{q:40}}. What’s more, Stevenson’s understanding of {{q:41}} made his works have the most unique expression of Scottish people."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 37,
              "prompt": "Sir Walter Scott is more proficient in ___",
              "acceptedAnswers": ["F"]
            },
            {
              "number": 38,
              "prompt": "while Stevenson has better ___",
              "acceptedAnswers": ["A"]
            },
            {
              "number": 39,
              "prompt": "Scott’s books illustrate ___ especially in terms of tragedy",
              "acceptedAnswers": ["H"]
            },
            {
              "number": 40,
              "prompt": "but a lot of readers prefer Stevenson’s ___",
              "acceptedAnswers": ["G"]
            },
            {
              "number": 41,
              "prompt": "Stevenson’s understanding of ___",
              "acceptedAnswers": ["I"]
            }
          ]
        }
      ]
    }
  ],
  "createdAt": "2026-12-24T04:55:00.000Z",
  "updatedAt": "2026-12-24T04:55:00.000Z"
};
