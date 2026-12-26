import type { ReadingTest } from '../types/ielts';

export const MOCK_TEST_29: ReadingTest = {
  "id": "ielts-reading-test-29",
  "module": "reading",
  "variant": "academic",
  "title": "IELTS Reading Mock Test 29",
  "sourceLabel": "Official CD-IELTS Practice Pack — Test 29",
  "status": "published",
  "durationMinutes": 60,
  "totalQuestions": 41,
  "passages": [
    {
      "id": "t29-p1",
      "partNumber": 1,
      "title": "Why Good Ideas Fail",
      "rubric": "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
      "paragraphs": [
        {
          "id": "t29-p1-p1",
          "text": "As part of a marketing course, two marketing experts comment on a hypothetical case study involving TF, a fiction retail giant specializing in home furnishing. The experts give concrete solutions and advice to assist students."
        },
        {
          "id": "t29-p1-p2",
          "text": "Hypothetical Case Study\nTF became a retail success in the 1970s when it succeeded in spotting homeware trends and meeting the needs of its then trendy young customers. However, by 2004, the TF stores were failing and a rethink was clearly necessary. Tibal Fisher, TF's founder and CEO, decided to change its focus under the new brand name of TF's Nextstage. His aim was to recapture the now ageing customers that had given him his early success and target consumers aged 60+ with devices and gadgets specifically designed to assist them with the problems associated with ageing: mobile phones with screens that were easy to read; kitchen gadgets with comfortable grips; electronic devices that were easy to set and adjust. TF’s market research proved to be very positive, showing strong consumer support for the products."
        },
        {
          "id": "t29-p1-p3",
          "text": "In 2007, the stores were remodelled at a cost of US $40 million and the new brand was launched. Each store was made more comfortable and featured a coffee shop to help increase traffic — Tibal had predicted that if they could get customers into the stores then the products would sell themselves. However, by 2009 it was clear that the idea was a failure and the stores consistently remained empty. Customers complained that the new stores felt like a senior center and reminded them that they were growing old."
        },
        {
          "id": "t29-p1-p4",
          "text": "Feedback from Expert\nExpert 1: Donna Sturgess, Global Head of Innovation, GlaxoSmithKline\nThe team's customer research efforts are a classic case of missing the subconscious associations at work in consumers' minds. Tibal and his executives looked only at surface attitudes. Since those attitudes make up a relatively small part of the total consumer response, the executives are clueless about the reason for the poor sales. It's critical for companies to understand that every customer relates to a brand emotionally, and it’s those emotions that trigger — or block — purchases."
        },
        {
          "id": "t29-p1-p5",
          "text": "That's why we’ve focused on using emotional strategies behind branding for a number of years now. A great example is Alli (pronounced 'ally'), a drug to aid weight loss. The product deals with a highly emotional issue, so in marketing it, we faced the same challenge that the new TF stores are facing: the very thought of buying the product reminds customers that they have problems they feel negatively about. In the case of TF’s Nextstage, the problems are age and infirmity. In the case of Alli, the problems are excessive weight and all its consequences. There's always a risk that consumers' negative feelings will discourage them from starting or staying on a diet. So, after extensive market research, we took a number of steps to inject emotions into the whole process of using the product."
        },
        {
          "id": "t29-p1-p6",
          "text": "First we came up with a name that sounds like a helpful partner. We also aimed to make the container both beautiful and functional — something that didn’t just hold pills but could later be used to store diet guides and recipes. Traditional market research is unlikely to uncover ideas like this, so we use a wide variety of techniques. Even simple techniques such as one-on-one interviews, or ethnographical observation that involves going into people's houses to examine their behaviour, can provide valuable data."
        },
        {
          "id": "t29-p1-p7",
          "text": "Expert 2: Alex Lee, President of OXO International, Maker of OXO Good Grips Household Products\nThis retailer can get back on track by remembering a principle that applies to consumers in general and those aged 60+ in particular: they’re attracted by brands they associate with the type of people they’d like to be — not the type they really are. That's why marketing campaigns for surf gear feature surfers, not the city dwellers who will wear the products while doing their shopping."
        },
        {
          "id": "t29-p1-p8",
          "text": "I was reminded of this principle a few years ago when we wanted to find out how far we could apply our design philosophy of making things easier to use in order to move from our core business, kitchen tools, into other products. We conducted what are known as focus groups, where participants were asked to look at photos of people and pick those they perceived to be users and non-users of our products. Consistently they picked people who looked fit as the sort who would use our products, and people who looked old and boring as the sort who wouldn't. Yet the participants, all owners of our products, looked a lot more like the latter than the former."
        },
        {
          "id": "t29-p1-p9",
          "text": "Although the needs of elderly users and those with deteriorating vision or dexterity are very much taken into consideration when we develop new designs, we try to offer products that appeal to 20- and 30-year-olds. We believe that referring to these products as helping tools would serve only to harm the brand in our customers' eyes. That's why our philosophy of universal design, which involves creating products that are comfortably usable by the largest possible range of people, is never explicitly stated as part of our marketing position."
        },
        {
          "id": "t29-p1-p10",
          "text": "We’ve found that market research does not need to be very sophisticated. For instance, we have conducted simple surveys in the lobby of our building, offering free products in exchange for people's opinions. Some may call this unscientific, but we have uncovered great insights this way. Sometimes the most important signals come from an executive's own instincts. In Tibal Fisher's case, this could have told him what his surveys and focus groups didn't: 60-plus-year-olds won't support a business that expects them to act their age."
        }
      ],
      "questionGroups": [
        {
          "id": "t29-p1-g1",
          "questionRange": { "start": 1, "end": 5 },
          "type": "true_false_not_given",
          "title": "Questions 1–5: True / False / Not Given",
          "instructions": "Do the following statements agree with the information given in Reading Passage?\nIn boxes 1–5 on your answer sheet, write:\n• TRUE — if the statement agrees with the information\n• FALSE — if the statement contradicts the information\n• NOT GIVEN — if there is no information on this",
          "questions": [
            {
              "number": 1,
              "prompt": "The TF Nextstage stores planned to sell products to make life easier for older people.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 2,
              "prompt": "TF’s market research indicated that people liked the products.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["TRUE"]
            },
            {
              "number": 3,
              "prompt": "It cost more than expected to remodel the TF stores.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 4,
              "prompt": "The TF Nextstage coffee shops sold their own brand of food and drink.",
              "options": [
                { "key": "TRUE", "text": "TRUE" },
                { "key": "FALSE", "text": "FALSE" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 5,
              "prompt": "TF Nextstage customers liked the atmosphere in the new stores.",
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
          "id": "t29-p1-g2",
          "questionRange": { "start": 6, "end": 13 },
          "type": "note_completion",
          "title": "Questions 6–13: Note Completion",
          "instructions": "Complete the notes below.\nChoose NO MORE THAN TWO WORDS from the passage for each answer.\nWrite your answers in boxes 6–13 on your answer sheet.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "Feedback from Experts",
            "layout": "bullet_notes",
            "blocks": [
              {
                "subheading": "Donna Sturgess — Problems with customer research",
                "lines": [
                  "TF team limited their research to attitudes that occur at a {{q:6}} level in customers' minds.",
                  "TF didn't consider customers' emotions."
                ]
              },
              {
                "subheading": "How my company dealt with a similar problem",
                "lines": [
                  "Product: Alli",
                  "Use: help people achieve {{q:7}}",
                  "Marketing aim: help customers see the product in a positive way by:",
                  "Giving the product a {{q:8}} that seems helpful and supportive",
                  "Giving the product a reusable {{q:9}}"
                ]
              },
              {
                "subheading": "Market Research",
                "lines": [
                  "Does not need to be complex",
                  "Good information can come from interviews or studying the {{q:10}} of consumers in the home"
                ]
              },
              {
                "subheading": "Alex Lee — Problem",
                "lines": [
                  "Customers are attracted to the ideal, not the reality, e.g. ads for surf gear."
                ]
              },
              {
                "subheading": "How my company dealt with a similar problem",
                "lines": [
                  "We organised {{q:11}} to find out what images customers associate with our products.",
                  "We do not call our products helping tools in our marketing campaigns."
                ]
              },
              {
                "subheading": "Market Research",
                "lines": [
                  "Can be basic, e.g. by doing {{q:12}}",
                  "Company executives should follow their {{q:13}}"
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 6,
              "prompt": "TF team limited their research to attitudes that occur at a ___ level in customers' minds.",
              "acceptedAnswers": ["surface"]
            },
            {
              "number": 7,
              "prompt": "Use: help people achieve ___",
              "acceptedAnswers": ["weight loss"]
            },
            {
              "number": 8,
              "prompt": "Giving the product a ___ that seems helpful and supportive",
              "acceptedAnswers": ["name"]
            },
            {
              "number": 9,
              "prompt": "Giving the product a reusable ___",
              "acceptedAnswers": ["container"]
            },
            {
              "number": 10,
              "prompt": "Good information can come from interviews or studying the ___ of consumers in the home",
              "acceptedAnswers": ["behaviour", "behavior"]
            },
            {
              "number": 11,
              "prompt": "We organised ___ to find out what images customers associate with our products.",
              "acceptedAnswers": ["focus groups"]
            },
            {
              "number": 12,
              "prompt": "Can be basic, e.g. by doing ___",
              "acceptedAnswers": ["simple surveys"]
            },
            {
              "number": 13,
              "prompt": "Company executives should follow their ___",
              "acceptedAnswers": ["instincts"]
            }
          ]
        }
      ]
    },
    {
      "id": "t29-p2",
      "partNumber": 2,
      "title": "Why we love music?",
      "rubric": "You should spend about 20 minutes on Questions 14–27, which are based on Reading Passage 2.",
      "paragraphs": [
        {
          "id": "t29-p2-p1",
          "text": "Why does music make us feel? On the one hand, music is a purely abstract art form, devoid of language or explicit ideas. And yet, even though music says little, it still manages to touch us deeply. When listening to our favorite songs, our body betrays all the symptoms of emotional arousal. The pupils in our eyes dilate, our pulse and blood pressure rise, the electrical conductance of our skin is lowered, and the cerebellum, a brain region associated with bodily movement, becomes strangely active. Blood is even re-directed to the muscles in our legs. In other words, sound stirs us at our biological roots."
        },
        {
          "id": "t29-p2-p2",
          "text": "A recent paper in Nature Neuroscience by a research team in Montreal, Canada, marks an important step in revealing the precise underpinnings of the potent pleasurable stimulus’ that is music. Although the study involves plenty of fancy technology, including functional magnetic resonance imaging (fMRI) and ligand-based positron emission tomography (PET) scanning, the experiment itself was rather straightforward. After screening 217 individuals who responded to advertisements requesting people who experience ‘chills’ to instrumental music, the scientists narrowed down the subject pool to ten. They then asked the subjects to bring in their playlist of favorite songs – virtually every genre was represented, from techno to tango – and played them the music while their brain activity was monitored. Because the scientists were combining methodologies (PET and fMRI), they were able to obtain an impressively exact and detailed portrait of music in the brain. The first thing they discovered is that music triggers the production of dopamine – a chemical with a key role in setting people’s moods – by the neurons (nerve cells) in both the dorsal and ventral regions of the brain. As these two regions have long been linked with the experience of pleasure, this finding isn’t particularly surprising."
        },
        {
          "id": "t29-p2-p3",
          "text": "What is rather more significant is the finding that the dopamine neurons in the caudate – a region of the brain involved in learning stimulus-response associations, and in anticipating food and other ‘reward’ stimuli – were at their most active around 15 seconds before the participants’ favorite moments in the music. The researchers call this the ‘anticipatory phase’ and argue that the purpose of this activity is to help us predict the arrival of our favorite part. The question, of course, is what all these dopamine neurons are up to. Why are they so active in the period preceding the acoustic climax? After all, we typically associate surges of dopamine with pleasure, with the processing of actual rewards. And yet, this cluster of cells is most active when the ‘chills’ have yet to arrive and when the melodic pattern is still unresolved."
        },
        {
          "id": "t29-p2-p4",
          "text": "One way to answer the question is to look at the music and not the neurons. While music can often seem (at least to the outsider) like a labyrinth of intricate patterns, it turns out that the most important part of every song or symphony is when the patterns break down, when the sound becomes unpredictable. If the music is too obvious, it is annoyingly boring, like an alarm clock. Numerous studies, after all, have demonstrated that dopamine neurons quickly adapt to predictable rewards. If we know what’s going to happen next, then we don’t get excited. This is why composers often introduce a keynote at the beginning of a song, spend most of the rest of the piece in the studious avoidance of the pattern, and then finally repeat it only at the end. The longer we are denied the pattern we expect, the greater the emotional release when the pattern returns, safe and sound."
        },
        {
          "id": "t29-p2-p5",
          "text": "To demonstrate this psychological principle, the musicologist Leonard Meyer, in his classic book Emotion and Meaning in Music (1956), analyzed the 5th movement of Beethoven’s String Quartet in C-sharp minor, Op. 131. Meyer wanted to show how music is defined by its flirtation with – but not submission to – our expectations of order. Meyer dissected 50 measures (bars) of the masterpiece, showing how Beethoven begins with the clear statement of a rhythmic and harmonic pattern and then, in an ingenious tonal dance, carefully holds off repeating it. What Beethoven does instead suggests variations of the pattern. He wants to preserve an element of uncertainty in his music, making our brains beg for the one chord he refuses to give us. Beethoven saves that chord for the end."
        },
        {
          "id": "t29-p2-p6",
          "text": "According to Meyer, it is the suspenseful tension of music, arising out of our unfulfilled expectations, that is the source of the music’s feeling. While earlier theories of music focused on the way a sound can refer to the real world of images and experiences – its ‘connotative’ meaning – Meyer argued that the emotions we find in music come from the unfolding events of the music itself. This ‘embodied meaning’ arises from the patterns the symphony invokes and then ignores. It is this uncertainty that triggers the surge of dopamine in the caudate, as we struggle to figure out what will happen next. We can predict some of the notes, but we can’t predict them all, and that is what keeps us listening, waiting expectantly for our reward, for the pattern to be completed."
        }
      ],
      "questionGroups": [
        {
          "id": "t29-p2-g1",
          "questionRange": { "start": 14, "end": 18 },
          "type": "summary_completion",
          "title": "Questions 14–18: Summary Completion",
          "instructions": "Complete the summary below.\nWrite NO MORE THAN TWO WORDS for each answer.",
          "wordLimit": {
            "maxWords": 2,
            "allowNumbers": false,
            "instructionText": "NO MORE THAN TWO WORDS"
          },
          "structuredTemplate": {
            "heading": "The Montreal Study",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Participants, who were recruited for the study through advertisements, had their brain activity monitored while listening to their favorite music. It was noted that the music stimulated the brain’s neurons to release a substance called {{q:14}} in two of the parts of the brain which are associated with feeling {{q:15}}. Researchers also observed that the neurons in the area of the brain called the {{q:16}} were particularly active just before the participants’ favorite moments in the music - the period known as the {{q:17}}. Activity in this part of the brain is associated with the expectation of ‘reward’ stimuli such as {{q:18}}."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 14,
              "prompt": "release a substance called ___",
              "acceptedAnswers": ["dopamine"]
            },
            {
              "number": 15,
              "prompt": "two of the parts of the brain which are associated with feeling ___",
              "acceptedAnswers": ["pleasure"]
            },
            {
              "number": 16,
              "prompt": "the area of the brain called the ___",
              "acceptedAnswers": ["caudate"]
            },
            {
              "number": 17,
              "prompt": "the period known as the ___",
              "acceptedAnswers": ["anticipatory phase"]
            },
            {
              "number": 18,
              "prompt": "expectation of ‘reward’ stimuli such as ___",
              "acceptedAnswers": ["food"]
            }
          ]
        },
        {
          "id": "t29-p2-g2",
          "questionRange": { "start": 19, "end": 23 },
          "type": "multiple_choice_single",
          "title": "Questions 19–23: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.\nWrite your answers in boxes 19–23 on your answer sheet.",
          "questions": [
            {
              "number": 19,
              "prompt": "What point does the writer emphasize in the first paragraph?",
              "options": [
                { "key": "A", "text": "how dramatically our reactions to music can vary" },
                { "key": "B", "text": "how intense our physical responses to music can be" },
                { "key": "C", "text": "how little we know about the way that music affects us" },
                { "key": "D", "text": "how much music can tell us about how our brains operate" }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 20,
              "prompt": "What view of the Montreal study does the writer express in the second paragraph?",
              "options": [
                { "key": "A", "text": "Its aims were innovative." },
                { "key": "B", "text": "The approach was too simplistic." },
                { "key": "C", "text": "It produced some remarkably precise data." },
                { "key": "D", "text": "The technology used was unnecessarily complex." }
              ],
              "acceptedAnswers": ["C"]
            },
            {
              "number": 21,
              "prompt": "What does the writer find interesting about the results of the Montreal study?",
              "options": [
                { "key": "A", "text": "the timing of participants’ neural responses to the music" },
                { "key": "B", "text": "the impact of the music on participants’ emotional state" },
                { "key": "C", "text": "the section of participants’ brains which was activated by the music" },
                { "key": "D", "text": "the type of music which had the strongest effect on participants’ brains" }
              ],
              "acceptedAnswers": ["A"]
            },
            {
              "number": 22,
              "prompt": "Why does the writer refer to Meyer’s work on music and emotion?",
              "options": [
                { "key": "A", "text": "to propose an original theory about the subject" },
                { "key": "B", "text": "to offer support for the findings of the Montreal study" },
                { "key": "C", "text": "to recommend the need for further research into the subject" },
                { "key": "D", "text": "to present a view which opposes that of the Montreal researchers" }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 23,
              "prompt": "According to Leonard Meyer, what causes the listener’s emotional response to music?",
              "options": [
                { "key": "A", "text": "the way that the music evokes poignant memories in the listener" },
                { "key": "B", "text": "the association of certain musical chords with certain feelings" },
                { "key": "C", "text": "the listener’s sympathy with the composer’s intentions" },
                { "key": "D", "text": "the internal structure of the musical composition" }
              ],
              "acceptedAnswers": ["D"]
            }
          ]
        },
        {
          "id": "t29-p2-g3",
          "questionRange": { "start": 24, "end": 27 },
          "type": "matching_sentence_endings",
          "title": "Questions 24–27: Matching Sentence Endings",
          "instructions": "Complete each sentence with the correct ending, A–F, below.\nWrite the correct letter, A–F, in boxes 24–27 on your answer sheet.",
          "sharedOptions": [
            { "key": "A", "text": "our response to music depends on our initial emotional state." },
            { "key": "B", "text": "neuron activity decreases if outcomes become predictable." },
            { "key": "C", "text": "emotive music can bring to mind actual pictures and events." },
            { "key": "D", "text": "experiences on our past can influence our emotional reaction to music." },
            { "key": "E", "text": "emotive music delays giving listeners what they expect to hear." },
            { "key": "F", "text": "neuron activity increases prior to key points in a musical piece." }
          ],
          "allowReuseOptions": false,
          "questions": [
            {
              "number": 24,
              "prompt": "The Montreal researchers discovered that",
              "acceptedAnswers": ["F"]
            },
            {
              "number": 25,
              "prompt": "Many studies have demonstrated that",
              "acceptedAnswers": ["B"]
            },
            {
              "number": 26,
              "prompt": "Meyer’s analysis of Beethoven’s music shows that",
              "acceptedAnswers": ["E"]
            },
            {
              "number": 27,
              "prompt": "Earlier theories of music suggested that",
              "acceptedAnswers": ["C"]
            }
          ]
        }
      ]
    },
    {
      "id": "t29-p3",
      "partNumber": 3,
      "title": "Yawning",
      "subtitle": "How and why we yawn still presents problems for researchers in an area which has only recently been opened up to study",
      "rubric": "You should spend about 20 minutes on Questions 28–41, which are based on Reading Passage 3.",
      "paragraphs": [
        {
          "id": "t29-p3-p1",
          "text": "When Robert R Provine began studying yawning in the 1960s, it was difficult for him to convince research students of the merits of 'yawning science'. Although it may appear quirky to some, Provine's decision to study yawning was a logical extension of his research in developmental neuroscience."
        },
        {
          "id": "t29-p3-p2",
          "text": "The verb 'to yawn' is derived from the Old English ganien or ginian, meaning to gape or open wide. But in addition to gaping jaws, yawning has significant features that are easy to observe and analyse. Provine 'collected' yawns to study by using a variation of the contagion response*. He asked people to 'think about yawning' and, once they began to yawn to depress a button and that would record from the start of the yawn to the exhalation at its end."
        },
        {
          "id": "t29-p3-p3",
          "text": "Provine's early discoveries can be summarized as follows: the yawn is highly stereotyped but not invariant in its duration and form. It is an excellent example of the instinctive 'fixed action pattern' of classical animal-behavior study, or ethology. It is not a reflex (short-duration, rapid, proportional response to a simple stimulus), but, once started, a yawn progresses with the inevitability of a sneeze. The standard yawn runs its course over about six seconds on average, but its duration can range from about three seconds to much longer than the average. There are no half-yawns: this is an example of the typical intensity of fixed action patterns and a reason why you cannot stifle yawns. Just like a cough, yawns can come in bouts with a highly variable inter-yawn interval, which is generally about 68 seconds but rarely more than 70. There is no relation between yawn frequency and duration: producers of short or long yawns do not compensate by yawning more or less often. Furthermore, Provine's hypotheses about the form and function of yawning can be tested by three informative yawn variants which can be used to look at the roles of the nose, the mouth and the jaws."
        },
        {
          "id": "t29-p3-p4",
          "text": "i) The closed nose yawn\nSubjects are asked to pinch their nose closed when they feel themselves start to yawn. Most subjects report being able to perform perfectly normal closed nose yawns. This indicates that the inhalation at the onset of a yawn, and the exhalation at its end, need not involve the nostrils - the mouth provides a sufficient airway."
        },
        {
          "id": "t29-p3-p5",
          "text": "ii) The clenched teeth yawn\nSubjects are asked to clench their teeth when they feel themselves start to yawn but allow themselves to inhale normally through their open lips and clenched teeth. This variant gives one the sensation of being stuck mid-yawn. This shows that gaping of the jaws is an essential component of the fixed action pattern of the yawn, and unless it is accomplished, the program (or pattern) will not run to completion. The yawn is also shown to be more than a deep breath, because, unlike normal breathing, inhalation and exhalation cannot be performed so well through the clenched teeth as through the nose."
        },
        {
          "id": "t29-p3-p6",
          "text": "iii) The nose yawn\nThis variant tests the adequacy of the nasal airway to sustain a yawn. Unlike normal breathing, which can be performed equally well through mouth or nose, yawning is impossible via nasal inhalation alone. As with the clenched teeth yawn, the nose yawn provides the unfulfilling sensation of being stuck in mid-yawn. Exhalation, on the other hand, can be accomplished equally well through nose or mouth. Through this methodology Provine demonstrated that inhalation through the oral airway and the gaping of jaws are necessary for normal yawns. The motor program for yawning will not run to completion without feedback that these parts of the program have been accomplished."
        },
        {
          "id": "t29-p3-p7",
          "text": "But yawning is a powerful, generalized movement that involves much more than airway maneuvers and jaw-gaping. When yawning you also stretch your facial muscles, tilt your head back, narrow or close your eyes, produce tears, salivate, open the Eustachian tubes of your middle ear and perform many other, yet unspecified, cardiovascular and respiratory acts. Perhaps the yawn shares components with other behaviour. For example, is the yawn a kind of 'slow sneeze' or is the sneeze a 'fast yawn'? Both share common respiratory and other features including jaw gaping, eye closing and head tilting."
        },
        {
          "id": "t29-p3-p8",
          "text": "Yawning and stretching share properties and may be performed together as parts of a global motor complex. Studies by J I P deVries et al. in the early 1980s, charting movement in the developing fetus using ultrasound, observed a link between yawning and stretching. The most extraordinary demonstration of the yawn-stretch linkage occurs in many people paralyzed on one side of their body because of brain damage caused by a stroke. The prominent British neurologist Sir Francis Walshe noted in 1923 that when these people yawn, they are startled and mystified to observe that their otherwise paralyzed arm rises and flexes automatically in what neurologists term an 'associated response'. Yawning apparently activates undamaged, unconsciously controlled connections between the brain and the motor system, causing the paralyzed limb to move. It is not known whether the associated response is a positive prognosis for recovery, nor whether yawning is therapeutic for prevention of muscular deterioration."
        },
        {
          "id": "t29-p3-p9",
          "text": "Provine speculated that, in general, yawning may have many functions, and selecting a single function from the available options may be an unrealistic goal. Yawning appears to be associated with a change of behavioral state, switching from one activity to another. Yawning is also a reminder that ancient and unconscious behavior linking us to the animal world lurks beneath the veneer of culture, rationality and language."
        }
      ],
      "questionGroups": [
        {
          "id": "t29-p3-g1",
          "questionRange": { "start": 28, "end": 33 },
          "type": "summary_completion",
          "title": "Questions 28–33: Summary Completion",
          "instructions": "Complete the summary below.\nChoose the correct answer from the list of words A–K below.",
          "sharedOptions": [
            { "key": "A", "text": "68 seconds" },
            { "key": "B", "text": "6 seconds" },
            { "key": "C", "text": "half-yawns" },
            { "key": "D", "text": "longer yawns" },
            { "key": "E", "text": "short yawns" },
            { "key": "F", "text": "a cough" },
            { "key": "G", "text": "a sneeze" },
            { "key": "H", "text": "a fixed action pattern" },
            { "key": "I", "text": "70 seconds" },
            { "key": "J", "text": "more yawns" },
            { "key": "K", "text": "fewer yawns" }
          ],
          "allowReuseOptions": false,
          "structuredTemplate": {
            "heading": "Provine’s early findings on yawns",
            "layout": "prose",
            "blocks": [
              {
                "lines": [
                  "Through his observation of yawns, Provine was able to confirm that {{q:28}} do not exist.",
                  "Just like a {{q:29}}, yawns cannot be interrupted after they have begun.",
                  "This is because yawns occur as a {{q:30}} rather than a stimulus response as was previously thought.",
                  "In measuring the time taken to yawn, Provine found that a typical yawn lasts about {{q:31}}.",
                  "He also found that it is common for people to yawn a number of times in quick succession, with the yawns usually being around {{q:32}} apart.",
                  "When studying whether length and rate were connected, Provine concluded that people who yawn less do not necessarily produce {{q:33}} to make up for this."
                ]
              }
            ]
          },
          "questions": [
            {
              "number": 28,
              "prompt": "Provine was able to confirm that ___ do not exist.",
              "acceptedAnswers": ["C"]
            },
            {
              "number": 29,
              "prompt": "Just like a ___, yawns cannot be interrupted after they have begun.",
              "acceptedAnswers": ["G"]
            },
            {
              "number": 30,
              "prompt": "yawns occur as a ___ rather than a stimulus response",
              "acceptedAnswers": ["H"]
            },
            {
              "number": 31,
              "prompt": "a typical yawn lasts about ___",
              "acceptedAnswers": ["B"]
            },
            {
              "number": 32,
              "prompt": "with the yawns usually being around ___ apart",
              "acceptedAnswers": ["A"]
            },
            {
              "number": 33,
              "prompt": "people who yawn less do not necessarily produce ___ to make up for this",
              "acceptedAnswers": ["J"]
            }
          ]
        },
        {
          "id": "t29-p3-g2",
          "questionRange": { "start": 34, "end": 38 },
          "type": "multiple_choice_single",
          "title": "Questions 34–38: Multiple Choice",
          "instructions": "Choose the correct letter, A, B, C or D.",
          "questions": [
            {
              "number": 34,
              "prompt": "What did Provine conclude from his ‘closed nose yawn’ experiment?",
              "options": [
                { "key": "A", "text": "Ending a yawn requires use of the nostrils." },
                { "key": "B", "text": "You can yawn without breathing through your nose." },
                { "key": "C", "text": "Breathing through the nose produces a silent yawn." },
                { "key": "D", "text": "The role of the nose in yawning needs further investigation." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 35,
              "prompt": "Provine’s ‘clenched teeth yawn’ experiment shows that",
              "options": [
                { "key": "A", "text": "yawning is unconnected with fatigue." },
                { "key": "B", "text": "a yawn is the equivalent of a deep intake of breath." },
                { "key": "C", "text": "you have to be able to open your mouth wide to yawn." },
                { "key": "D", "text": "breathing with the teeth together is as efficient as through the nose." }
              ],
              "acceptedAnswers": ["C"]
            },
            {
              "number": 36,
              "prompt": "The ‘nose yawn’ experiment was used to test whether yawning",
              "options": [
                { "key": "A", "text": "can be stopped after it has started." },
                { "key": "B", "text": "is the result of motor programming." },
                { "key": "C", "text": "involves both inhalation and exhalation." },
                { "key": "D", "text": "can be accomplished only through the nose." }
              ],
              "acceptedAnswers": ["B"]
            },
            {
              "number": 37,
              "prompt": "In people paralyzed on one side because of brain damage",
              "options": [
                { "key": "A", "text": "yawning may involve only one side of the face." },
                { "key": "B", "text": "the yawning response indicates that recovery is likely." },
                { "key": "C", "text": "movement in a paralysed arm is stimulated by yawning." },
                { "key": "D", "text": "yawning can be used as an example to prevent muscle wasting." }
              ],
              "acceptedAnswers": ["C"]
            },
            {
              "number": 38,
              "prompt": "In the last paragraph, the writer concludes that",
              "options": [
                { "key": "A", "text": "yawning is a sign of boredom." },
                { "key": "B", "text": "we yawn in spite of the development of our species." },
                { "key": "C", "text": "yawning is a more passive activity than we imagine." },
                { "key": "D", "text": "we are stimulated to yawn when our brain activity is low." }
              ],
              "acceptedAnswers": ["B"]
            }
          ]
        },
        {
          "id": "t29-p3-g3",
          "questionRange": { "start": 39, "end": 41 },
          "type": "yes_no_not_given",
          "title": "Questions 39–41: Yes / No / Not Given",
          "instructions": "Do the following statements agree with the claims of the writer in Reading Passage 3?\nChoose:\nYES — if the statement agrees with the claims of the writer\nNO — if the statement contradicts the claims of the writer\nNOT GIVEN — if it is impossible to say what the writer thinks about this",
          "questions": [
            {
              "number": 39,
              "prompt": "Research students were initially reluctant to appreciate the value of Provine’s studies.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["YES"]
            },
            {
              "number": 40,
              "prompt": "When foetuses yawn and stretch, they are learning how to control movement.",
              "options": [
                { "key": "YES", "text": "YES" },
                { "key": "NO", "text": "NO" },
                { "key": "NOT GIVEN", "text": "NOT GIVEN" }
              ],
              "acceptedAnswers": ["NOT GIVEN"]
            },
            {
              "number": 41,
              "prompt": "According to Provine, referring to only one function is probably inadequate to explain why people yawn.",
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
    }
  ],
  "createdAt": "2026-12-24T04:55:00.000Z",
  "updatedAt": "2026-12-24T04:55:00.000Z"
};
