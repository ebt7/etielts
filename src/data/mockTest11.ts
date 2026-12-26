import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_11: ReadingTest = {
  "id": "ielts-reading-test-11",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 11",
  "sourceLabel": "Batch 1 PDFs (Shadow Puppet Theatre, Waste Disposal, Australian Landscape)",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 40,
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z",
  "passages": [
    {
      "id": "t11-passage-1",
      "partNumber": 1,
      "title": "Shadow Puppet Theatre in Southeast Asia",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t11-p1-a",
          "label": "A",
          "text": "In many cultures today, people view puppets as simply toys for children. In Southeast Asia, however, shadow- puppet theatre and shadow-puppet imagery, which date back some 1,200 years, fulfil many roles—from ceremonial and ritual purposes to entertainment. Performances are usually held at night, and people of all ages and from all walks of life watch as a puppeteer creates shadow-plots by manipulating puppets between a light source and a white cloth screen, while simultaneously conducting the orchestra. The music highlights the action and dramatic moments, accompanies the singing and evokes appropriate moods."
        },
        {
          "id": "t11-p1-b",
          "label": "B",
          "text": "Shadow puppets are flat objects traditionally created from the skin of an animal that has been cleaned, stretched and dried. This usually comes from the skin of a buffalo or cow, but bear, deer and other animals are sometimes used too. The shape of the puppet is first drawn onto the skin and then cut out. Holes are punched all over the puppet to create the appearance and textures of the character's clothes. Finally, these features are painted in, and the puppets are fitted with the rods the puppeteers use to move them. Puppeteers can have 200 or more puppets in their collections. While many of these puppets are generic, playing different roles as necessary, others represent specific characters, some of which have special status. These are treated accordingly, often being separately wrapped in cloth or thread, or kept with offerings such as flowers or money."
        },
        {
          "id": "t11-p1-c",
          "label": "C",
          "text": "Maintaining hierarchy and social organisation, and thus harmony, has always formed part of the conventions of shadow-puppet theatre. This is established through the performance itself, as well as through the stage set-up. For example, puppets are arranged with the honourable characters on the right of the screen, and more negative characters on the left; noble characters are placed close to the screen, and more mundane ones further away and so less clear to the audience. When placed in a travelling case, Thai puppets are traditionally organised with the animals and scenery on the bottom, and the sacred and royal figures on the top. Shadow-puppet theatre thus represents the surrounding universe, presenting its struggles between harmony and chaos in the performance and striving to achieve a balance between them. Individuals and communities still commission shadow-puppet theatre performances, often for major life transitions, such as marriage, as well as to celebrate the harvest and to fulfil vows."
        },
        {
          "id": "t11-p1-d",
          "label": "D",
          "text": "The plays performed today include stories that originated in India and travelled to Southeast Asia via trade routes, as well as locally developed stories based on characters from these narratives. More recently, completely original stories based on local events have emerged, in which the conventional balance between chaos and harmony is not necessarily established during the course of the performance. Stories are primarily performed orally, and puppeteers usually do not use a written script when performing. They rely instead on memorising basic stories, and often improvise during shows, inventing extra material as they go along. Electricity is now widely used to illuminate the screens, replacing candles or oil lamps in many performances. In some instances, electric instruments are played alongside earlier musical forms. While in Java and southern Burma, the theatre has successfully adapted to modern-day needs and interests, in Malaysia public performances have declined dramatically since the 1930s."
        },
        {
          "id": "t11-p1-e",
          "label": "E",
          "text": "Reinterpretations of stories and puppet imagery have resulted in the creation of interesting new forms. Thai puppets from the late 20th century are a particularly interesting example. Some of these present traditional forms, but are made of plastic instead of animal skin. Others obviously reflect the fashion of the era—for example, Thai puppets made of animal skin and with traditional body shapes, yet dressed in 1970s-style flared trousers and high- heeled shoes, are still to be found performing today."
        },
        {
          "id": "t11-p1-f",
          "label": "F",
          "text": "Shadow theatre's popularity in Southeast Asian society has also led to its imagery and characters being adopted outside their original context. For instance, the legendary warrior figure known as Bima, which originated in India as a character in the epic poem Mahabharata, came to be widely revered beyond the world of puppet theatre as a symbol of strength, courage and righteousness over a thousand miles away in Java. Imagery related to the shadow- puppet form of Bima can still be found there on stone reliefs dating to the 1400s."
        },
        {
          "id": "t11-p1-g",
          "label": "G",
          "text": "Shadow-puppet characters and images have also appeared in many other settings. Coins and medallions with shadow-puppet figures on them were once worn in Malaysia and Indonesia as talismans. Today, shadow-puppet- theatre imagery and puppets form such an integral part of local culture that they are often used commercially. In Thailand, famous clown puppets have become part of local identity and are used in advertising campaigns. Mass media has made some puppeteers celebrities, and performances are now broadcast online. The use and reuse of shadow-theatre elements have a long history and continue to the present day."
        }
      ],
      "questionGroups": [
        {
          "id": "t11-p1-g1",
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
              "prompt": "In Southeast Asia, shadow-puppet theatre attracts a wide audience.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 2,
              "prompt": "Audiences can learn something about the character of each shadow puppet from its relative position on the screen.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 3,
              "prompt": "There are certain customs about the correct storage of Thai shadow puppets between performances.",
              "acceptedAnswers": [
                "TRUE"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 4,
              "prompt": "Weddings are an area of growing success for shadow-puppet theatre.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 5,
              "prompt": "Puppet performers follow a fixed storyline during their shows.",
              "acceptedAnswers": [
                "FALSE"
              ],
              "evidenceParagraph": "D"
            }
          ]
        },
        {
          "id": "t11-p1-g2",
          "questionRange": {
            "start": 6,
            "end": 8
          },
          "type": "flow_chart_completion",
          "title": "Questions 6–8: Flow-Chart Completion",
          "instructions": "Complete the flow chart below. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "Making Shadow Puppets",
            "layout": "flow_chart",
            "blocks": [
              {
                "lines": [
                  "1. Prepare the chosen type of animal skin for use."
                ]
              },
              {
                "lines": [
                  "2. Create the puppet's basic {{q:6}} before cutting it out."
                ]
              },
              {
                "lines": [
                  "3. Make a series of {{q:7}} to add detail."
                ]
              },
              {
                "lines": [
                  "4. Paint the shadow puppet."
                ]
              },
              {
                "lines": [
                  "5. Add {{q:8}} to the puppet."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 6,
              "prompt": "Create the puppet's basic ___ before cutting it out.",
              "acceptedAnswers": [
                "shape"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 7,
              "prompt": "Make a series of ___ to add detail.",
              "acceptedAnswers": [
                "holes"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 8,
              "prompt": "Add ___ to the puppet.",
              "acceptedAnswers": [
                "rods"
              ],
              "evidenceParagraph": "B"
            }
          ]
        },
        {
          "id": "t11-p1-g3",
          "questionRange": {
            "start": 9,
            "end": 13
          },
          "type": "note_completion",
          "title": "Questions 9–13: Note Completion",
          "instructions": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "wordLimit": {
            "maxWords": 1,
            "allowNumbers": false,
            "instructionText": "ONE WORD ONLY"
          },
          "structuredTemplate": {
            "heading": "20th-Century Developments in Shadow-Puppet Theatre",
            "layout": "bullet_notes",
            "blocks": [
              {
                "lines": [
                  "Technical changes: {{q:9}} is widely used as a source of light in puppet theatre.",
                  "Regional popularity: Notable decline in audiences in {{q:10}}.",
                  "Costumes: Clear influence of the {{q:11}} of the time.",
                  "Commercial use: Shadow-puppet imagery is used in {{q:12}} in Thailand.",
                  "New media: Puppet theatre can now be watched {{q:13}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 9,
              "prompt": "Technical changes: ___ is widely used as a source of light in puppet theatre.",
              "acceptedAnswers": [
                "electricity"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 10,
              "prompt": "Regional popularity: Notable decline in audiences in ___.",
              "acceptedAnswers": [
                "Malaysia"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 11,
              "prompt": "Costumes: Clear influence of the ___ of the time.",
              "acceptedAnswers": [
                "fashion"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 12,
              "prompt": "Commercial use: Shadow-puppet imagery is used in ___ in Thailand.",
              "acceptedAnswers": [
                "advertising"
              ],
              "evidenceParagraph": "G"
            },
            {
              "number": 13,
              "prompt": "New media: Puppet theatre can now be watched ___.",
              "acceptedAnswers": [
                "online"
              ],
              "evidenceParagraph": "G"
            }
          ]
        }
      ]
    },
    {
      "id": "t11-passage-2",
      "partNumber": 2,
      "title": "Solving the problem of waste disposal",
      "subtitle": "With the amount of rubbish being produced around the world increasing, Mark Rowe asks whether a new generation of incineration plants can help to solve the problem.",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t11-p2-a",
          "label": "A",
          "text": "For many years, burning rubbish has been portrayed as the lazy option when it comes to dealing with the problem of waste disposal, since it sends toxic fumes into the air and appears to support a consumerist, throwaway society. Norway, however, appears to be burning its way through a sizeable chunk of Europe's municipal waste, using the heat created by this process to warm and power homes in many of its cities. Norway isn't alone: Germany, Sweden, Belgium and the Netherlands all burn significant quantities of rubbish, and across Europe there are 420 plants burning municipal waste. With Europe dumping 150 million tonnes of rubbish into landfill every year, there would seem to be limitless supply."
        },
        {
          "id": "t11-p2-b",
          "label": "B",
          "text": "Those who support burning waste say that a new generation of incinerators have made it a more attractive option. Filters and scrubbing mechanisms now capture harmful substances such as mercury, hydrochloric acid and heavy metals. According to Ted Michaels, president of the US-based Energy Recovery Centre, 'There has been constant evolution in combustion engineering and emissions-control technology, and the output from these facilities is now minuscule.' Above all, however, supporters say that incineration is the only way of preventing the long-term impacts of landfill. In ten years' time, says the World Bank, humans will be generating 2.2 billion tonnes of solid waste per year. Advocates see incineration as a practical way to deal swiftly with an immediate problem."
        },
        {
          "id": "t11-p2-c",
          "label": "C",
          "text": "Levels of waste generation vary hugely around the world. 'It's a problem for the developed nations.' says Joergen Fenhann, a senior scientist working with the UN Environment Programme in Denmark. \"The more you develop, the more you produce, buy and throw away.\" But the growth of incineration hasn't been universally welcomed. Lars Haltbrekken, chairman of Friends of the Earth in Norway, is concerned that incineration plants appear to generate demand for their services. \"The problem in Norway,' he explains, 'is that we have built too many waste-burning factories. So we've ended up importing waste from other countries. If you look at this in a very small perspective, it is, of course, better for the climate to burn rubbish from the UK rather than leave it in landfill there,' he continues. 'But in a broader perspective, it's a lazy way of getting rid of waste; you don't stimulate the goals of reducing, reusing and recycling.'"
        },
        {
          "id": "t11-p2-d",
          "label": "D",
          "text": "Incineration is also at odds with EU policy, which promotes a 'recycling hierarchy': ideally, we simply produce less waste in the first place; failing that, we reuse objects more; the next best option is recycling; only then should we consider incineration, while dumping in landfill is the last resort. Dealing with the problem of waste disposal involves tracing the whole process that took the material from its inception to landfill. We used to call this the 'cradle to grave' life cycle; now, the talk is of 'cradle to cradle' and an even more comprehensive concept known as 'zero waste'. The philosophy of cradle to cradle is about designing products that are actually good for the environment at the end of their life,' says Joan Marc Simon, European spokesman for the environmental movement GAIA. 'You design a bottle that contains no toxins, is fully recyclable and requires the minimum amount of energy to be produced.' As Simon points out, however, without the right mechanisms in place, 'nothing guarantees that this bottle will end up being properly collected and treated in the appropriate recycling facility.'"
        },
        {
          "id": "t11-p2-e",
          "label": "E",
          "text": "Tim Burns, policy manager at Keep Britain Tidy, says, 'In the UK alone, people waste 10 billion of food every year. You can argue about composting that, or not buying it in the first place - if you do that then that's money the retailers don't get, so it's not always clear cut.' The implications of zero waste are that we're going to have to take a good long look at those well-stocked supermarket shelves, too. 'Supermarkets keep their shelves stocked even when demand isn't there, which means they have to pay to dispose of a lot of food,' says Burns. 'But that cost is less to them than the cost in brand damage of having empty shelves.'"
        },
        {
          "id": "t11-p2-f",
          "label": "F",
          "text": "Recent history and changes in trends in recycling suggest that we should be prepared for unexpected developments. 'If someone back in the 1980s had suggested what waste would be like now, they would be completely wrong,' says Richard Fisher, a PhD researcher at Cranfield University. 'Consumerism has developed at a pace we never expected. Nobody would have said there would be so much electronic waste. But recycling has grown, too - ten years ago nobody would have predicted today's levels of recycling.' But he points out that the need to reduce waste is still a difficult message to sell to consumers. He suggests that what people are really concerned about is their loved ones and the future they face. 'Perhaps we can align the environmental message to these deep-seated values,' he says. 'We need to look at whether it's business that drives consumers or the other way around. You need government to play a leadership role, whereas countries such as the UK seem to be stepping away from the environment in pursuit of short-term economic goals.'"
        }
      ],
      "questionGroups": [
        {
          "id": "t11-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 19
          },
          "type": "matching_headings",
          "title": "Questions 14–19: Matching Headings",
          "instructions": "Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, i–vii.",
          "sharedOptions": [
            {
              "key": "i",
              "text": "New terminology reflecting changing attitudes to waste disposal"
            },
            {
              "key": "ii",
              "text": "Fundamental changes in behaviour in the past and future"
            },
            {
              "key": "iii",
              "text": "Ways of rewarding the public for recycling"
            },
            {
              "key": "iv",
              "text": "A surprising approach to waste disposal by several countries"
            },
            {
              "key": "v",
              "text": "Difficult choices for individuals and businesses"
            },
            {
              "key": "vi",
              "text": "Arguments against incineration from a country that uses it"
            },
            {
              "key": "vii",
              "text": "A number of justifications for the use of incineration"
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
                "vii"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 16,
              "prompt": "Paragraph C",
              "acceptedAnswers": [
                "vi"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 17,
              "prompt": "Paragraph D",
              "acceptedAnswers": [
                "i"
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
                "ii"
              ],
              "evidenceParagraph": "F"
            }
          ]
        },
        {
          "id": "t11-p2-g2",
          "questionRange": {
            "start": 20,
            "end": 23
          },
          "type": "matching_features",
          "title": "Questions 20–23: Matching Statements to People",
          "instructions": "Look at the following people (Questions 20–23) and the list of statements below. Match each person with the correct statement, A–G.",
          "sharedOptions": [
            {
              "key": "A",
              "text": "Incineration does not encourage responsible attitudes to waste disposal."
            },
            {
              "key": "B",
              "text": "Recycling can sometimes create serious problems for the future."
            },
            {
              "key": "C",
              "text": "Greater consumerism leads to higher levels of waste."
            },
            {
              "key": "D",
              "text": "Proper systems are needed for the recycling of environmentally friendly products."
            },
            {
              "key": "E",
              "text": "Landfill is better for the environment than incineration."
            },
            {
              "key": "F",
              "text": "Incineration of waste is now relatively harmless to the environment."
            },
            {
              "key": "G",
              "text": "Efforts to reduce waste may affect profits for some types of companies."
            }
          ],
          "questions": [
            {
              "number": 20,
              "prompt": "Ted Michaels",
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 21,
              "prompt": "Joergen Fenhann",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 22,
              "prompt": "Joan Marc Simon",
              "acceptedAnswers": [
                "D"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 23,
              "prompt": "Tim Burns",
              "acceptedAnswers": [
                "G"
              ],
              "evidenceParagraph": "E"
            }
          ]
        },
        {
          "id": "t11-p2-g3",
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
            "heading": "What recent history tells us about recycling",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Richard Fisher, a researcher from Cranfield University, points out that the pace of consumerism has increased more quickly than was predicted in the 1980s. There has, for example, been unexpected growth in waste from {{q:24}} products. He suggests that the need to protect the environment should be linked to basic values, and adds that it might be better if consumers had more influence over {{q:25}} and more direction was provided by {{q:26}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 24,
              "prompt": "unexpected growth in waste from ___ products",
              "acceptedAnswers": [
                "electronic"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 25,
              "prompt": "consumers had more influence over ___",
              "acceptedAnswers": [
                "business"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 26,
              "prompt": "more direction was provided by ___",
              "acceptedAnswers": [
                "government"
              ],
              "evidenceParagraph": "F"
            }
          ]
        }
      ]
    },
    {
      "id": "t11-passage-3",
      "partNumber": 3,
      "title": "200 YEARS OF AUSTRALIAN LANDSCAPE AT THE ROYAL ACADEMY IN LONDON",
      "subtitle": "This exhibition promises to chart the evolution of a nation through its art, but not everyone agrees with the reasons behind the choice of artwork.",
      "rubric": "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
      "paragraphs": [
        {
          "id": "t11-p3-a",
          "label": "A",
          "text": "For the casual viewer, the exhibition of landscapes, Australia, selected by the Royal Academy of Art, will be a spectacular guide through Australian art history. Included in the exhibition are a range of artists and styles, dating from the earliest days of colonial art and progressing through expressionism and modernism to the artists of the 20th century, culminating with the current generation of Australian artists. It is hardly surprising, then, that this results in a flexible, wide-ranging notion of landscape."
        },
        {
          "id": "t11-p3-b",
          "label": "B",
          "text": "But this landmark exhibition gives rise to some questions, and perhaps problems, regarding Britain's relationship with its former colony. By choosing a style of painting at which British artists excel, the Academy could be seen as inviting criticism that hints at a telling attitude towards art by comparison. But it is the very theme of landscape painting that makes this a controversial selection. To consider if condescending is perhaps too strong, but for Joanna Mendelssohn, Australian critic and Associate Professor at the University of NSW's College of Fine Arts (COFA), there is a suggestion that British artistic values have directed this exhibition, rather than allowing Australia the freedom to demonstrate its maturity."
        },
        {
          "id": "t11-p3-c",
          "label": "C",
          "text": "What Mendelssohn found surprising about the exhibition was the underlying rules for the selection of works seemed to have been so conservative. Since the landscape is a very strong British artistic theme, it appeared to her that when the British looked to the art of a former colony, there was a tendency for them to think that those colonies would continue to be like the British themselves. In reviewing Australian art, the British insisted on looking at the genre of landscape painting."
        },
        {
          "id": "t11-p3-d",
          "label": "D",
          "text": "Because of colonial ties, it was inevitable during Australian art's formative years that it would reflect Britain's devotion to the beloved landscape before its own character and idiosyncrasies took shape. And while Mendelssohn's concern over the exhibition's conventional selection is valid, the Academy is nevertheless embracing the peculiarities of Australian art from the mid-19th century onward, albeit within the boundaries of landscape. Australia is curated by Kathleen Soriano, director of exhibitions at the Royal Academy. 'Certainly the influence of English, French or German art is much more evident in the early periods, in the early 1800s to mid- 1800s,' she says. 'What I wanted to show was how Australian art develops a real distinctiveness, associated with the landscape and the light.'"
        },
        {
          "id": "t11-p3-e",
          "label": "E",
          "text": "The fusion of 'tradition' of the European kind with something more specifically Australian, and often personal, is crucial to the exhibition and extends particularly to some of the more contemporary artists involved. Sydney-born video artist Shaun Gladwell is a good example of this. Gladwell's most famous piece, which is featured in the exhibition, is Storm Sequence (2000), a video of Gladwell skateboarding on the Bondi seafront as one of Sydney's signature brutal storms lingers offshore. It is his acknowledgement of landscape (or seascape) tradition, coloured by Gladwell's own individualism. 'To exhibit my work in this show might make some sense because I was interested in Turner and the idea of atmosphere affecting vision, something I was really interested in around the time of Storm Sequence. I was thinking about this tradition of Romantic landscape, but I wanted to make it personal,' says Gladwell. But he didn't want to just embark on borrowing imagery from elsewhere. He wanted to bring it to his experience and his world through skateboarding and beach culture. So while it may seem narrow for Britain to reduce Australian art to the genre of landscape, there can be little denying that British landscape painting is still relevant to a current generation of Australian practitioners, however indirectly."
        },
        {
          "id": "t11-p3-f",
          "label": "F",
          "text": "Visitors to the exhibition encounter Australian Aboriginal art first, the idea being that these works warrant a prominent position because they were 'first'. Over the last couple of decades, London has hosted many successful exhibitions of Aboriginal art in smaller spaces, but for Soriano, Australia represents an opportunity to place such art within the context of new relationships to the art of the settlers and white Australia. 'One of the reasons landscape was seen as being the right theme was because Australian art started in and on the landscape,' she says. '[The exhibition] is a beautiful meshing of the two different kinds of art that allowed me to bring them together comfortably and honestly with this theme. It was important for me to present Indigenous art to audiences, and I felt it was most accurate to be seen as part of Australian art history, rather than a separate exhibition of its own.'"
        },
        {
          "id": "t11-p3-g",
          "label": "G",
          "text": "Meanwhile, Australian critic Mendelssohn also points out that London is increasingly less important to today's generation of artists, and this somewhat weakens the ceremony surrounding the exhibition in London. 'China is the most important art market in the world,' she says. 'If you've made it in Shanghai, you've made it. The world has changed. My students in Australia, who come from all over the world, really want to see the Venice Biennale and Art Basel, but they're less interested in going to London. When I was growing up, London was the destination, and then when I was at university, all the smart young things wanted to go to New York,' she added. 'Now they want to go everywhere. There's no such thing as the centre and the periphery like there used to be. It's much more complicated.'"
        }
      ],
      "questionGroups": [
        {
          "id": "t11-p3-g1",
          "questionRange": {
            "start": 27,
            "end": 31
          },
          "type": "yes_no_not_given",
          "title": "Questions 27–31: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
          "questions": [
            {
              "number": 27,
              "prompt": "As expected, the artworks chosen for the exhibition reflect a narrow interpretation of landscape.",
              "acceptedAnswers": [
                "NO"
              ],
              "evidenceParagraph": "A"
            },
            {
              "number": 28,
              "prompt": "The Academy rejected Australian suggestions for the subject of the exhibition.",
              "acceptedAnswers": [
                "NOT GIVEN"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 29,
              "prompt": "The colonial relationship meant that early Australian landscape painting followed the traditions of English landscape painting.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 30,
              "prompt": "The exhibition reflects the fact that Australian art developed its own particular qualities.",
              "acceptedAnswers": [
                "YES"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 31,
              "prompt": "Contemporary Australian artists have generally rejected British landscape traditions.",
              "acceptedAnswers": [
                "NO"
              ],
              "evidenceParagraph": "E"
            }
          ]
        },
        {
          "id": "t11-p3-g2",
          "questionRange": {
            "start": 32,
            "end": 36
          },
          "type": "multiple_choice_single",
          "title": "Questions 32–36: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 32,
              "prompt": "What is the writer's main point in the second paragraph?",
              "options": [
                {
                  "key": "A",
                  "text": "Australian landscape painting derives from the British tradition."
                },
                {
                  "key": "B",
                  "text": "Australian landscape painting is more highly regarded than British."
                },
                {
                  "key": "C",
                  "text": "Britain is still imposing its principles on Australian art."
                },
                {
                  "key": "D",
                  "text": "British art cannot be compared to Australian art."
                }
              ],
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "B"
            },
            {
              "number": 33,
              "prompt": "What does Joanna Mendelssohn find surprising?",
              "options": [
                {
                  "key": "A",
                  "text": "Modern Australian landscape painting has great variety."
                },
                {
                  "key": "B",
                  "text": "The guidelines for the choice of work were very traditional."
                },
                {
                  "key": "C",
                  "text": "Landscape painting remains a popular subject for British artists."
                },
                {
                  "key": "D",
                  "text": "The British find the Australian landscape unsuitable as a subject."
                }
              ],
              "acceptedAnswers": [
                "B"
              ],
              "evidenceParagraph": "C"
            },
            {
              "number": 34,
              "prompt": "Shaun Gladwell's work is included in the exhibition because",
              "options": [
                {
                  "key": "A",
                  "text": "it adopts a subjective approach to depicting the landscape."
                },
                {
                  "key": "B",
                  "text": "skateboarding is an inspiration to many Australian artists."
                },
                {
                  "key": "C",
                  "text": "storms are a significant feature in the Australian landscape."
                },
                {
                  "key": "D",
                  "text": "Bondi is an iconic Australian location."
                }
              ],
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 35,
              "prompt": "What was the reason for Soriano including Aboriginal art in the exhibition?",
              "options": [
                {
                  "key": "A",
                  "text": "It is not well known in London art circles."
                },
                {
                  "key": "B",
                  "text": "Aboriginal landscape painting influenced Australian settlers."
                },
                {
                  "key": "C",
                  "text": "It is part of the Australian artistic tradition and not independent."
                },
                {
                  "key": "D",
                  "text": "Aboriginal art has been displayed in London before."
                }
              ],
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "F"
            },
            {
              "number": 36,
              "prompt": "By referring to China, Mendelssohn is making the point that",
              "options": [
                {
                  "key": "A",
                  "text": "having an exhibition in London is not as important as it used to be."
                },
                {
                  "key": "B",
                  "text": "young artists in Britain are not interested in Australian art."
                },
                {
                  "key": "C",
                  "text": "art from Shanghai is more important than Australian art."
                },
                {
                  "key": "D",
                  "text": "New York is still a preferred destination for young artists."
                }
              ],
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "G"
            }
          ]
        },
        {
          "id": "t11-p3-g3",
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
              "text": "reflects the mood created by the natural environment."
            },
            {
              "key": "B",
              "text": "demonstrates that the dominant art form in Australia is landscape painting."
            },
            {
              "key": "C",
              "text": "demonstrates an understanding of the historical importance of the land."
            },
            {
              "key": "D",
              "text": "showcases a very small number of artists."
            },
            {
              "key": "E",
              "text": "demonstrates a strong European flavour."
            },
            {
              "key": "F",
              "text": "shows an acceptance of the unique qualities of Australian art."
            }
          ],
          "questions": [
            {
              "number": 37,
              "prompt": "In spite of its conservatism, the Royal Academy exhibition...",
              "acceptedAnswers": [
                "F"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 38,
              "prompt": "Australian art of the early to mid-1800s...",
              "acceptedAnswers": [
                "E"
              ],
              "evidenceParagraph": "D"
            },
            {
              "number": 39,
              "prompt": "The modern work by Gladwell chosen for the exhibition...",
              "acceptedAnswers": [
                "A"
              ],
              "evidenceParagraph": "E"
            },
            {
              "number": 40,
              "prompt": "Including Aboriginal art in the exhibition...",
              "acceptedAnswers": [
                "C"
              ],
              "evidenceParagraph": "F"
            }
          ]
        }
      ]
    }
  ]
};
