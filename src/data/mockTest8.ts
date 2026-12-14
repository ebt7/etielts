import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_8: ReadingTest = {
  "id": "ielts-reading-test-8",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 8",
  "sourceLabel": "newpassages.pdf (Reading Test 2 - Incomplete Source)",
  "status": "published",
  "durationMinutes": 40,
  "totalQuestions": 26,
  "createdAt": "2026-12-13T23:45:00.000Z",
  "updatedAt": "2026-12-13T23:45:00.000Z",
  "passages": [
    {
      "id": "t8-passage-1",
      "partNumber": 1,
      "title": "Dirty River But Clean Water: The Ecological Function of Wetlands",
      "subtitle": "Source note: In the supplied PDF, this test contains only Reading Passage 1 and Reading Passage 2. Some question numbers/answers are missing from the original extraction.",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
      "paragraphs": [
        {
          "id": "t8-p1-1",
          "text": "The term 'wetland' conjures up images of muddy swamps or unproductive marshland, yet these unique ecosystems are, in fact, biological powerhouses that provide essential ecological services, not least of which is natural water purification. Wetlands, which include swamps, marshes, bogs, and estuaries, act as nature's kidneys, filtering out pollutants and improving water quality before the water flows into rivers, lakes, or aquifers. This cleansing capability is a complex biological and chemical process that makes wetlands a vital component of the global hydrological cycle. The filtering mechanism begins with the physical process of sedimentation. As water slows upon entering a wetland—a result of the dense vegetation and shallow gradient—suspended particles, silt, and heavy solids drop out of the water column and settle on the bed. These sedimented materials often carry contaminants, such as heavy metals and phosphates, which are thus removed from the water flowing past. This physical trapping is enhanced by the specialized root systems of wetland plants, which create a fine, intricate net that further captures floating debris and fine particulates that would otherwise remain suspended."
        },
        {
          "id": "t8-p1-2",
          "text": "Beyond simple filtration, chemical and biological processes contribute significantly to the purification. Nitrogen, a major pollutant derived primarily from agricultural runoff and sewage, is tackled by microorganisms living in the anaerobic (oxygen-free) sediments. Through a process called denitrification, specialized bacteria convert nitrate (a common form of nitrogen pollutant) into nitrogen gas, which is then safely released into the atmosphere. Similarly, certain wetland plants, known as hyperaccumulators, possess the remarkable ability to absorb heavy metals, like lead and cadmium, directly into their tissues, storing them away from the surrounding water."
        },
        {
          "id": "t8-p1-3",
          "text": "The efficiency of a wetland as a purification system is directly related to its size, the speed at which water moves through it, and the biodiversity it supports. For example, a slow-moving, heavily vegetated marsh can remove over 90% of certain pollutants, effectively transforming water considered unfit for human consumption into something approaching potable standards. Historically, many large cities were built near wetlands and intentionally channeled their wastewater into them, unknowingly harnessing this natural purification service. Today, environmental engineers are actively constructing and restoring artificial wetlands specifically to manage storm water runoff and treat municipal and industrial effluents in a cost-effective and ecologically sound manner."
        },
        {
          "id": "t8-p1-4",
          "text": "Despite their immense value, wetlands remain one of the most threatened ecosystems globally. Drainage for agriculture, industrial development, and urban sprawl has resulted in the destruction of vast areas. This loss not only reduces biodiversity but also compromises the water quality of entire regions, forcing governments to invest billions in expensive, man-made treatment plants to replace the free services once provided by nature. Conservation efforts are therefore focused not just on protecting existing wetlands, but on recognizing them as essential green infrastructure necessary for the health and sustainability of human populations."
        }
      ],
      "questionGroups": [
        {
          "id": "t8-p1-g1",
          "questionRange": {
            "start": 1,
            "end": 6
          },
          "type": "true_false_not_given",
          "title": "Questions 1–6: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given? Write TRUE, FALSE, or NOT GIVEN. (Note: Answer key 1–6 not supplied in the source PDF.)",
          "questions": [
            {
              "number": 1,
              "prompt": "Wetlands are generally regarded by the public as useless areas of land.",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            },
            {
              "number": 2,
              "prompt": "The cleaning capacity of a wetland is dependent on several interconnected biological and chemical activities.",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            },
            {
              "number": 3,
              "prompt": "Sedimentation is the initial stage of the water purification process in a wetland.",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            },
            {
              "number": 4,
              "prompt": "The roots of wetland plants can extract only heavy metals from the water.",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            },
            {
              "number": 5,
              "prompt": "The process of denitrification results in the removal of oxygen from the surrounding water.",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            },
            {
              "number": 6,
              "prompt": "(Question 6 is not present in the supplied PDF.)",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not supplied in the source PDF."
            }
          ]
        },
        {
          "id": "t8-p1-g2",
          "questionRange": {
            "start": 7,
            "end": 13
          },
          "type": "sentence_completion",
          "title": "Questions 7–13: Sentence Completion",
          "instructions": "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "Sentence Completion",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "7. Wetlands are often called {{q:7}} because they naturally cleanse the water system.",
                  "8. The physical slowing down of water as it enters a wetland causes {{q:8}} to drop out of the water column and collect at the bottom.",
                  "9. The highly complex {{q:9}} of plants help to capture debris and particulates that are too small to settle naturally.",
                  "10. Pollutants that originate from agricultural activities and sewage contain high levels of {{q:10}}.",
                  "11. Specific bacteria use {{q:11}} to convert the common nitrogen pollutant into an atmospheric gas.",
                  "12. Plants classified as {{q:12}} are capable of absorbing heavy metals directly into their body structure.",
                  "13. The destruction of wetlands has forced governments to spend large sums of money on expensive {{q:13}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 7,
              "prompt": "Wetlands are often called ______ because they naturally cleanse the water system.",
              "acceptedAnswers": [
                "nature's kidneys"
              ]
            },
            {
              "number": 8,
              "prompt": "The physical slowing down of water as it enters a wetland causes ______ to drop out of the water column and collect at the bottom.",
              "acceptedAnswers": [
                "heavy solids"
              ]
            },
            {
              "number": 9,
              "prompt": "The highly complex ______ of plants help to capture debris and particulates that are too small to settle naturally.",
              "acceptedAnswers": [
                "root systems"
              ]
            },
            {
              "number": 10,
              "prompt": "Pollutants that originate from agricultural activities and sewage contain high levels of ______.",
              "acceptedAnswers": [
                "nitrogen"
              ]
            },
            {
              "number": 11,
              "prompt": "Specific bacteria use ______ to convert the common nitrogen pollutant into an atmospheric gas.",
              "acceptedAnswers": [
                "denitrification"
              ]
            },
            {
              "number": 12,
              "prompt": "Plants classified as ______ are capable of absorbing heavy metals directly into their body structure.",
              "acceptedAnswers": [
                "hyperaccumulators"
              ]
            },
            {
              "number": 13,
              "prompt": "The destruction of wetlands has forced governments to spend large sums of money on expensive ______.",
              "acceptedAnswers": [
                "treatment plants"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "t8-passage-2",
      "partNumber": 2,
      "title": "The Hidden Engine of Productivity: Understanding Workplace Flow",
      "rubric": "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
      "paragraphs": [
        {
          "id": "t8-p2-A",
          "label": "A",
          "text": "Productivity in the modern workplace is not merely a function of time spent or tasks completed; it is profoundly influenced by a psychological state known as Flow. Coined by psychologist Mihaly Csikszentmihalyi, Flow describes a mental state where an individual performing an activity is fully immersed in a feeling of energized focus, full involvement, and enjoyment in the process of the activity. During Flow, people often report a sense of being \"in the zone,\" experiencing a loss of self-consciousness, and perceiving time as altered—it either speeds up or slows down dramatically. This state is the hidden engine that drives truly exceptional performance, not just in professional work but across creative and athletic pursuits as well."
        },
        {
          "id": "t8-p2-B",
          "label": "B",
          "text": "The key to accessing Flow lies in a delicate balance between the difficulty of the task and the individual's skill level. If the challenge exceeds the skill, the result is anxiety and frustration; the task is abandoned or poorly executed. Conversely, if the skill level far surpasses the challenge, the result is boredom and distraction, leading to diminished performance. Flow occurs when the challenge is high, but the individual feels their skills are adequate to meet it. This is often described as operating at the edge of competence, constantly pushing one's abilities without crossing the threshold into panic. Furthermore, Flow requires clear goals and immediate feedback, allowing the individual to continuously adjust their approach in real-time."
        },
        {
          "id": "t8-p2-C",
          "label": "C",
          "text": "For managers seeking to cultivate Flow in their teams, the physical workspace is a critical variable. Modern office design, with its emphasis on open-plan layouts and constant, immediate digital communication, often acts as a significant impediment. Interruptions, whether from colleagues or digital notifications, shatter the concentration required to achieve the necessary deep immersion. Researchers have shown that it can take up to 25 minutes to regain the level of focus lost due to a single, brief distraction. Therefore, creating dedicated, distraction-free zones—or implementing strict \"focus time\" protocols—is essential for promoting the psychological safety and concentration needed for employees to enter the productive state."
        },
        {
          "id": "t8-p2-D",
          "label": "D",
          "text": "The cognitive benefits of regularly entering a Flow state extend beyond immediate productivity. Repeatedly engaging in tasks that require high focus and high skill acquisition—the very tasks that trigger Flow—contributes significantly to long-term cognitive development. By continually pushing against the edges of their competence, individuals effectively upgrade their own skills, thereby widening the range of activities that can trigger Flow in the future. In essence, the psychological mechanism that drives enjoyment and engagement is simultaneously a powerful engine for self-improvement, leading to increased professional capability and greater job satisfaction over time."
        },
        {
          "id": "t8-p2-E",
          "label": "E",
          "text": "The economic implications for businesses that intentionally structure their work environments and tasks to facilitate Flow are substantial. Studies have estimated that a worker in a state of Flow can be up to five times more productive than a worker operating in a state of apathy or anxiety. When scaled across an entire organization, this translates into enormous gains in output quality, innovation, and efficiency. However, achieving this is not a one-time fix. It requires continuous monitoring of task assignments and skill levels, necessitating a dynamic management approach that values deep work and minimizes fragmentation of attention, acknowledging Flow as a strategic asset rather than a lucky accident."
        }
      ],
      "questionGroups": [
        {
          "id": "t8-p2-g1",
          "questionRange": {
            "start": 14,
            "end": 20
          },
          "type": "matching_headings",
          "title": "Questions 14–20: Matching Headings",
          "instructions": "The reading passage has five sections, A–E. Choose the correct heading for each section from the list of headings below. Write the correct number, i–ix. (Source note: The PDF labels this “Questions 14–20” but only five sections A–E are present; the answer key gives 14–18 only.)",
          "sharedOptions": [
            {
              "key": "i",
              "text": "The Critical Role of Management in Achieving Flow"
            },
            {
              "key": "ii",
              "text": "The Definition and Psychological Impact of Flow"
            },
            {
              "key": "iii",
              "text": "Why Open-Plan Offices are Inherently Flawed"
            },
            {
              "key": "iv",
              "text": "The Consequences of Skill and Challenge Mismatch"
            },
            {
              "key": "v",
              "text": "How Physical Environments Disrupt Concentration"
            },
            {
              "key": "vi",
              "text": "Flow as an Engine for Long-Term Skill Advancement"
            },
            {
              "key": "vii",
              "text": "Economic Advantages for Organizations"
            },
            {
              "key": "viii",
              "text": "Methods for Measuring Employee Satisfaction"
            },
            {
              "key": "ix",
              "text": "Comparing Flow to other Psychological States"
            }
          ],
          "questions": [
            {
              "number": 14,
              "prompt": "Section A",
              "acceptedAnswers": [
                "ii"
              ]
            },
            {
              "number": 15,
              "prompt": "Section B",
              "acceptedAnswers": [
                "iv"
              ]
            },
            {
              "number": 16,
              "prompt": "Section C",
              "acceptedAnswers": [
                "v"
              ]
            },
            {
              "number": 17,
              "prompt": "Section D",
              "acceptedAnswers": [
                "vi"
              ]
            },
            {
              "number": 18,
              "prompt": "Section E",
              "acceptedAnswers": [
                "vii"
              ]
            },
            {
              "number": 19,
              "prompt": "(not present in source key)",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not present in source key."
            },
            {
              "number": 20,
              "prompt": "(not present in source key)",
              "acceptedAnswers": [],
              "answerKeyMissingInSource": true,
              "explanation": "Not present in source key."
            }
          ]
        },
        {
          "id": "t8-p2-g2",
          "questionRange": {
            "start": 21,
            "end": 26
          },
          "type": "short_answer",
          "title": "Questions 21–26: Short Answer",
          "instructions": "Answer the questions below using NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": true,
            "instructionText": "NO MORE THAN TWO WORDS AND/OR A NUMBER"
          },
          "questions": [
            {
              "number": 21,
              "prompt": "What emotion is the result of a task's challenge being too high for an individual's skill level?",
              "acceptedAnswers": [
                "anxiety"
              ]
            },
            {
              "number": 22,
              "prompt": "What specific condition must be present alongside clear goals to maintain the state of Flow?",
              "acceptedAnswers": [
                "immediate feedback"
              ]
            },
            {
              "number": 23,
              "prompt": "What kind of office design is given as an example of one that hinders concentration?",
              "acceptedAnswers": [
                "open-plan layouts"
              ]
            },
            {
              "number": 24,
              "prompt": "How long, in minutes, can it take for an employee to regain focus after a small interruption?",
              "acceptedAnswers": [
                "25 minutes"
              ]
            },
            {
              "number": 25,
              "prompt": "What is the term for the kind of work that managers must prioritize to encourage the Flow state?",
              "acceptedAnswers": [
                "deep work"
              ]
            },
            {
              "number": 26,
              "prompt": "A worker in a Flow state can be up to how many times more productive than one who is anxious?",
              "acceptedAnswers": [
                "five"
              ]
            }
          ]
        }
      ]
    }
  ]
};
