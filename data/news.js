// Original study passages and exercises based on linked coverage. Dates refer to publication dates.
window.newTopics = [
  {
    "channel": "AI",
    "title": "AI 学习时，内存花在哪？",
    "en": "How Much Memory Does AI Need?",
    "category": "科技",
    "date": "2026-12-17",
    "source": "MIT News",
    "url": "https://news.mit.edu/2026/to-adapt-ai-model-to-small-device-keep-training-notes-concise-1217",
    "text": "A student who writes down every word of a lecture can fill a notebook in an hour. A tiny computer can run into a similar problem when it learns. Researchers at MIT and Harvard studied what happens when an AI model adapts to new data. Even a small adjustment can take up a lot of memory because the computer keeps a record of calculations along the way. The team developed a method that saves a shorter version of those records. In tests, the method reduced memory use. One possible application is a watch that studies patterns in a few minutes of heart rate data. Whether that idea works well on a real wrist is a separate question.",
    "zh": "一堂课上，逐字记录的学生可能一小时就写满一本笔记。小型计算机在学习时也会遇到类似问题。麻省理工和哈佛的研究人员考察了 AI 模型适应新数据的过程。即使调整幅度很小，也可能占用大量内存，因为计算机会保留运算过程中的记录。团队开发了一种方法，只保存这些记录的精简版。测试表明，这种方法能减少内存用量。它将来或许能让手表分析几分钟内的心率变化。戴在手上实际效果如何，还有待检验。",
    "words": [
      {
        "en": "run into a problem",
        "zh": "遇到难题",
        "example": "We ran into a problem when the file grew too large."
      },
      {
        "en": "adapt to",
        "zh": "适应",
        "example": "It took me a month to adapt to lectures in English."
      },
      {
        "en": "take up",
        "zh": "占用",
        "example": "Those videos take up most of the space on my phone."
      },
      {
        "en": "keep a record of",
        "zh": "记录并保存",
        "example": "I keep a record of the words I often confuse."
      }
    ],
    "prompt": "What would you like a small device to do without connecting to the internet?",
    "sample": "I would like my watch to recognise the words I mispronounce during a walk. I often practise English outdoors, where my internet connection is poor. A short list of sounds to review later would be more useful to me than a full recording.",
    "questions": [
      {
        "q": "What does the new method store?",
        "options": [
          "Every word from a lecture",
          "A shorter record of calculations",
          "Only the final heart rate"
        ],
        "answer": 1,
        "why": "第四句交代了内存的去向，下一句的 a shorter version 指运算记录的精简版。"
      },
      {
        "q": "Why does the writer say the watch’s performance on a real wrist is a separate question?",
        "options": [
          "To identify the brand used in the trials",
          "To suggest that the tests failed",
          "To separate a possible use from a proven result"
        ],
        "answer": 2,
        "why": "One possible application 表明手表只是设想，已得到验证的是内存用量下降。"
      }
    ]
  },
  {
    "channel": "AI",
    "title": "洪水预报为什么需要本地数据",
    "en": "Why River Forecasts Need Local Data",
    "category": "环境",
    "date": "2026-12-16",
    "source": "世界气象组织",
    "url": "https://wmo.int/media/news/wmogoogle-flood-forecasting-pilot-shows-ai-potential-and-limitation",
    "text": "How much can a computer learn about a river it has rarely seen? A project involving the World Meteorological Organization and Google put an AI forecasting system to the test in four countries. One promising use was in areas where few instruments measure the flow of rivers. The model also made better predictions when researchers added records from national agencies to its training data. In Czechia, however, local systems performed better at making short-term forecasts. They could draw on fresh measurements of river flow. The contrast helps explain why a country might use a global model to fill gaps in its coverage while continuing to invest in its own network of instruments.",
    "zh": "对于一条观测记录有限的河流，计算机能了解多少？世界气象组织和谷歌参与的一项合作，在四个国家测试了 AI 预报系统。河流流量测量设备稀少的地区是很有潜力的应用场景。研究人员把各国机构的记录加入训练数据后，模型的预测也更加准确。不过，在捷克，当地系统做短期预报的效果更好，因为它们能利用最新的河流流量测量结果。这个差异有助于解释为什么一个国家会在使用全球模型填补观测空白的同时，继续投资建设自己的观测网络。",
    "words": [
      {
        "en": "put something to the test",
        "zh": "检验某事物的表现",
        "example": "A week of heavy rain put our new roof to the test."
      },
      {
        "en": "make predictions",
        "zh": "作出预测",
        "example": "We used last year’s sales figures to make predictions."
      },
      {
        "en": "draw on",
        "zh": "利用，借助",
        "example": "The speaker drew on her experience as a teacher."
      },
      {
        "en": "fill gaps in",
        "zh": "填补……中的空白",
        "example": "These interviews fill gaps in the written record."
      }
    ],
    "prompt": "How should cities decide whether to invest in new technology or improve existing equipment?",
    "sample": "I would first map the places where the current service is weakest. A town with reliable instruments might benefit from better software, while a nearby village may need its first measuring station. A local trial could help both places spend their money wisely.",
    "questions": [
      {
        "q": "Where does the passage report that local systems made better short-term forecasts than the AI model?",
        "options": [
          "In Czechia",
          "In all four countries",
          "Only in areas without instruments"
        ],
        "answer": 0,
        "why": "文章明确提到在捷克，当地系统做短期预报表现更好。文中没有给出其他三个国家的同类比较结果。"
      },
      {
        "q": "Which approach uses both the wider coverage of the AI model and the benefits of fresh local data?",
        "options": [
          "Close local stations after buying software.",
          "Combine a wider model with local measurements.",
          "Use only data from distant rivers."
        ],
        "answer": 1,
        "why": "全球模型有助于补足观测空白，本地观测又能改善预报，因此两者可以配合使用。"
      }
    ]
  },
  {
    "channel": "AI",
    "title": "谁来测试 AI 给孩子的回答？",
    "en": "Who Should Test a Chatbot’s Advice?",
    "category": "数字生活",
    "date": "2026-12-16",
    "source": "UNICEF",
    "url": "https://www.unicef.org/digitalimpact/blog/unicef-developing-global-criteria-evaluate-how-safely-ai-chatbots-respond-children",
    "text": "A teenager may tell a chatbot something they have never said to an adult. How can a developer tell whether the reply is appropriate? UNICEF is working on a set of criteria for judging responses to children who describe a worrying experience. One issue is when a chatbot should encourage a child to seek support from someone they trust. More than thirty specialists are advising the project. Young people from thirteen countries will also help design realistic situations for the tests. Their role matters because adults may phrase a question quite differently from a teenager. The project will give teams a way to examine individual replies. It has no plans to publish a league table of chatbots.",
    "zh": "青少年可能会把从未对成年人说过的事告诉聊天机器人。开发者怎样判断回复是否合适？联合国儿童基金会正在制定一套标准，用来评估聊天机器人如何回应讲述烦心事的孩子。其中一个问题是，机器人应该在什么时候鼓励孩子向信任的人求助。三十多名专家在为项目提供建议。来自十三个国家的年轻人也将参与设计贴近现实的测试情境。这很重要，因为成年人和青少年提问的方式可能很不一样。这个项目将帮助团队逐条检查回复，没有发布聊天机器人排行榜的计划。",
    "words": [
      {
        "en": "a set of criteria",
        "zh": "一套评判标准",
        "example": "The judges agreed on a set of criteria for the contest."
      },
      {
        "en": "seek support",
        "zh": "寻求支持",
        "example": "Students can seek support from a tutor."
      },
      {
        "en": "phrase a question",
        "zh": "斟酌问题的措辞",
        "example": "Try to phrase the question in your own words."
      },
      {
        "en": "a league table",
        "zh": "排行榜",
        "example": "The newspaper published a league table of universities."
      }
    ],
    "prompt": "Should young people help design the digital services they use?",
    "sample": "Yes. Adults may know which features are technically possible, but teenagers know how their friends actually use an app. I would invite students to comment on sample conversations and ask the designers to explain which changes they made afterwards.",
    "questions": [
      {
        "q": "What will the young advisers help create?",
        "options": [
          "A list of adult volunteers",
          "A ranking of digital products",
          "Realistic situations for tests"
        ],
        "answer": 2,
        "why": "Young people 后面的 help design realistic situations 直接说明了年轻顾问的工作。"
      },
      {
        "q": "What might a test written entirely by adults miss?",
        "options": [
          "The expressions teenagers naturally use",
          "The number of countries in the project",
          "The names of the developers"
        ],
        "answer": 0,
        "why": "文中提到成年人可能用很不一样的方式提问。只让成年人出题，可能无法覆盖青少年日常使用的说法。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "谁该为公共媒体买单？",
    "en": "Who Should Pay for Public Broadcasting?",
    "category": "公共媒体",
    "date": "2026-12-16",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=Te-oBWWv9Qc",
    "supportingSource": "英国政府新闻稿",
    "supportingUrl": "https://www.gov.uk/government/news/first-cut-to-licence-fee-in-history-brings-price-down-for-millions-of-households",
    "text": "Two flatmates share a kitchen but have very different viewing habits. One watches the news every evening. The other listens to radio dramas while cooking and rarely turns on the television. Should their household pay the same as a family that watches programmes all day? BBC News has covered a British government proposal to change how the broadcaster is funded. Under the plan, a standard annual charge of £150 would apply to households, with a cheaper option for some people. The details of who would qualify for the lower rate were still open to discussion when the plan was announced. The debate raises an interesting question about how we value a service that people use in different ways.",
    "zh": "两位室友共用厨房，看节目的习惯却很不一样。一位每天晚上看新闻，另一位做饭时听广播剧，很少打开电视。他们这一户是否应该和整天看电视的家庭付同样的费用？BBC News 报道了英国政府改变 BBC 资金来源的提议。按此计划，各户的标准年费为 150 英镑，部分人可以选择较低的费率。计划公布时，哪些人符合优惠条件仍在讨论中。这场争论提出了一个有趣的问题。面对人们使用方式各异的公共服务，我们该如何衡量它的价值？",
    "words": [
      {
        "en": "viewing habits",
        "zh": "观看习惯",
        "example": "Streaming services have changed my viewing habits."
      },
      {
        "en": "an annual charge",
        "zh": "每年收取的费用",
        "example": "The club has an annual charge of twenty pounds."
      },
      {
        "en": "qualify for",
        "zh": "符合……的条件",
        "example": "Part-time students may qualify for a discount."
      },
      {
        "en": "open to discussion",
        "zh": "尚可讨论",
        "example": "The venue is fixed, but the start time is open to discussion."
      }
    ],
    "prompt": "Should public services be funded by everyone or only by the people who use them?",
    "sample": "I think everyone should contribute to services that benefit the wider community. I rarely borrow books, for instance, but I am glad my city has a library where students can study for free. I would support a reduced fee for families on low incomes.",
    "questions": [
      {
        "q": "What was still being discussed when the plan was announced?",
        "options": [
          "Who could pay the reduced rate",
          "Which news programmes to cancel",
          "Whether the fee would be monthly or annual"
        ],
        "answer": 0,
        "why": "文中说 who would qualify 仍在讨论，指哪些人能享受较低费率。"
      },
      {
        "q": "Why are the flatmates introduced?",
        "options": [
          "To compare the cost of two kitchens",
          "To show how differently people use the same service",
          "To suggest that radio drama is losing its audience"
        ],
        "answer": 1,
        "why": "两人分别看新闻和听广播剧，说明公共媒体的使用方式有差异，进而引出如何分担费用。"
      }
    ]
  },
  {
    "channel": "AI",
    "title": "翻译准确，语气就合适吗？",
    "en": "When a Perfect Translation Sounds Odd",
    "category": "跨文化",
    "date": "2026-12-15",
    "source": "Google.org",
    "url": "https://blog.google/company-news/outreach-and-initiatives/google-org/cultureseeds/",
    "text": "Suppose you have to turn down a dinner invitation. Would you give a reason, suggest another date or simply say no? Your answer may depend on who invited you and how people in your community usually express regret. This is one reason why translating an English question into several languages can be a poor way to test an AI assistant. Google.org has announced funding for CultureSEEDS, a project involving ten research institutions. Local experts will design tests that take account of cultural expectations in languages including Japanese, Swahili and Brazilian Portuguese. A useful test might ask whether a reply sounds natural to the person receiving it, even when every word is grammatically correct.",
    "zh": "假设你得谢绝一次晚餐邀请。你会解释原因、另约时间，还是直接拒绝？答案可能取决于谁邀请了你，以及你身边的人通常怎样表达歉意。这也是把英文问题翻成多种语言来测试 AI 助手可能效果不佳的原因之一。Google.org 宣布资助由十家研究机构参与的 CultureSEEDS 项目。当地专家将为日语、斯瓦希里语、巴西葡萄牙语等语言设计考虑当地文化习惯的测试。例如，即使语法完全正确，也可以检验收信人是否觉得这条回复自然得体。",
    "words": [
      {
        "en": "turn down an invitation",
        "zh": "婉拒邀请",
        "example": "I had to turn down an invitation to dinner because of an exam."
      },
      {
        "en": "depend on",
        "zh": "取决于",
        "example": "The right greeting depends on how well you know the other person."
      },
      {
        "en": "express regret",
        "zh": "表示遗憾或歉意",
        "example": "She called to express regret about missing the ceremony."
      },
      {
        "en": "take account of",
        "zh": "把……考虑在内",
        "example": "The new timetable takes account of students who commute."
      }
    ],
    "prompt": "Describe a situation in which a direct translation might sound impolite.",
    "sample": "Imagine asking a professor for an extension. A short message that sounds friendly among classmates could sound demanding in an email to a lecturer. I would explain the situation briefly and ask whether a different deadline might be possible.",
    "questions": [
      {
        "q": "Who will design the culturally informed tests?",
        "options": [
          "Local experts",
          "Dinner guests",
          "English grammar examiners alone"
        ],
        "answer": 0,
        "why": "Local experts will design tests 点明测试设计者。晚餐邀请只是开篇设想。"
      },
      {
        "q": "Why does the passage mention a dinner invitation?",
        "options": [
          "To recommend one way to refuse",
          "To show how context changes an appropriate reply",
          "To explain how to choose a dinner date"
        ],
        "answer": 1,
        "why": "对同一邀请的回复受双方关系、当地习惯影响，例子说明得体与否取决于语境。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "欧洲想用自己的火箭送人上天",
    "en": "A European Rocket for European Astronauts?",
    "category": "太空探索",
    "date": "2026-12-14",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=GA38VaxswrE",
    "text": "An astronaut can train for years and still depend on someone else for a lift. At the time of a BBC News interview in December, the European Space Agency relied on American partners to carry its astronauts into space. The agency’s director general, Josef Aschbacher, said he hoped to see a European astronaut fly on a European rocket within a decade. He spoke ahead of a meeting in Rome where ministers were due to consider the proposal. Building that capability could give Europe more control over launch dates. It would also raise questions about cost. If you were responsible for the budget, how much would the freedom to set your own timetable be worth?",
    "zh": "一名宇航员可能训练多年，出发时仍要搭别人的“便车”。12 月 BBC News 采访时，欧洲航天局依靠美国的合作伙伴把宇航员送入太空。局长约瑟夫·阿施巴赫说，他希望在十年内看到欧洲宇航员乘坐欧洲火箭升空。他发言时，相关部长即将在罗马开会讨论这一提议。拥有这项能力或许能让欧洲更自主地决定发射时间，也会带来成本问题。如果预算由你负责，你愿为自主安排时间付出多少代价？",
    "words": [
      {
        "en": "depend on",
        "zh": "依赖",
        "example": "Many students depend on the campus bus to get to class."
      },
      {
        "en": "within a decade",
        "zh": "在十年内",
        "example": "The town hopes to double its cycling routes within a decade."
      },
      {
        "en": "ahead of",
        "zh": "在……之前",
        "example": "We met ahead of the interview to practise our answers."
      },
      {
        "en": "have control over",
        "zh": "对……有决定权",
        "example": "I like having control over my work schedule."
      }
    ],
    "prompt": "When should countries work together on expensive projects?",
    "sample": "I think cooperation makes sense when several countries need the same equipment. They could share the cost of building it and agree on a timetable in advance. I would still leave some room in the budget for unexpected delays.",
    "questions": [
      {
        "q": "What did the agency’s director general hope to see?",
        "options": [
          "An American rocket built in Rome",
          "A European astronaut travelling on a European rocket",
          "A new training centre in America"
        ],
        "answer": 1,
        "why": "文中重复 European，分别修饰 astronaut 和 rocket。罗马是会议地点。"
      },
      {
        "q": "What can we infer about the plan at the time of the interview?",
        "options": [
          "Ministers had announced the first launch date.",
          "The full cost had already been paid.",
          "The proposed goal still needed discussion."
        ],
        "answer": 2,
        "why": "hoped to 表示愿望，were due to consider 表示即将讨论，不能推断计划已获批准。"
      }
    ]
  },
  {
    "channel": "AI",
    "title": "为什么年度词是 human？",
    "en": "What a Chatbot Never Asks of You",
    "category": "人际沟通",
    "date": "2026-12-11",
    "source": "Stanford Report",
    "url": "https://news.stanford.edu/stories/2026/12/human-word-of-year-value-connection-ai",
    "text": "Your phone lights up. A friend needs help moving a desk across campus. You would rather stay indoors, yet an hour later you are both laughing about the stairs. What did you gain from doing someone a favour? In a Stanford interview about Cambridge Dictionary’s choice of “human” as its word of the year, psychologist Jamil Zaki discussed the value of giving as well as receiving help. A friendly chatbot can listen whenever you want to talk. It is unlikely to ask for a favour in return. That convenience can make it easy to overlook a pleasure of friendship. Sometimes we feel close to people precisely because they need us.",
    "zh": "手机亮了。朋友想请你帮忙把一张桌子搬到校园另一头。你本来更想待在屋里，一小时后，两个人却正聊着搬桌子上楼的经过，笑个不停。帮了别人一个忙，你收获了什么？剑桥词典把 human 选为年度词后，斯坦福大学心理学家贾米尔·扎基在采访中谈到，帮助别人和接受帮助都有价值。一个友好的聊天机器人随时可以听你倾诉，它却很少会反过来请你帮忙。这种便利可能让人忽略友谊中的一种快乐。有时，我们与他人感到亲近，恰恰是因为对方需要我们。",
    "words": [
      {
        "en": "would rather",
        "zh": "宁愿，更愿意",
        "example": "I would rather call my friend than send another text."
      },
      {
        "en": "do someone a favour",
        "zh": "帮某人一个忙",
        "example": "Could you do me a favour and save me a seat?"
      },
      {
        "en": "in return",
        "zh": "作为回报",
        "example": "I helped her with maths, and she taught me French in return."
      },
      {
        "en": "feel close to",
        "zh": "感到与……亲近",
        "example": "I still feel close to my friends from school."
      }
    ],
    "prompt": "Can online conversations help people build lasting friendships?",
    "sample": "They can, especially when friends live in different countries. My closest friend and I exchange voice messages every weekend. What keeps us close is that we both make time to listen, even when one of us has had a difficult week.",
    "questions": [
      {
        "q": "Which dictionary selected “human” as its word of the year?",
        "options": [
          "Oxford",
          "Cambridge",
          "Neither dictionary"
        ],
        "answer": 1,
        "why": "注意来源归属。报道来自斯坦福，评选年度词的是 Cambridge Dictionary。"
      },
      {
        "q": "What does the story about the desk suggest?",
        "options": [
          "Helping someone can strengthen a friendship.",
          "A favour is valuable only if it is repaid.",
          "Students prefer to spend their time indoors."
        ],
        "answer": 0,
        "why": "搬桌子本来有些麻烦，但两人后来一起说笑，说明付出本身也能让人感到亲近。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "澳洲青少年少刷手机了吗？",
    "en": "A Year of Social Media Restrictions",
    "category": "数字生活",
    "date": "2026-12-07",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=jS7M03FUMEk",
    "text": "A year after a new rule takes effect, what would count as success? BBC News spoke to teenagers in Sydney and Brisbane as Australia approached the first anniversary of restrictions on social media accounts for people under sixteen. The companies running the affected platforms were given responsibility for enforcing the rules. Some teenagers were still able to use the apps. Listening to their experiences can help explain how that happens. Measuring the national impact would take a different kind of evidence. A researcher might compare a sample of teenagers’ daily routines before and after the change. It would be worth asking what they did with any time they gained, too.",
    "zh": "一项新规定实施一年后，怎样才算成功？澳大利亚对未满 16 岁人群开设和持有社交媒体账号的限制即将满一年时，BBC News 采访了悉尼和布里斯班的青少年。执行规定的责任在相关平台的运营公司。部分青少年仍能使用这些应用。听他们讲述经历，有助于理解这是怎样发生的。要衡量全国范围的影响，还需要另一类证据。研究人员可以抽取一批青少年，对比政策实施前后的日常活动。如果确实省出了时间，他们用来做什么也值得一问。",
    "words": [
      {
        "en": "take effect",
        "zh": "开始生效",
        "example": "The new library rules take effect on Monday."
      },
      {
        "en": "count as",
        "zh": "被视为，算作",
        "example": "Does an online seminar count as a class?"
      },
      {
        "en": "enforce the rules",
        "zh": "执行规定",
        "example": "Staff need clear instructions to enforce the rules fairly."
      },
      {
        "en": "daily routines",
        "zh": "日常安排",
        "example": "Our daily routines changed when we moved closer to campus."
      }
    ],
    "prompt": "What information would you collect to find out how teenagers spend their free time?",
    "sample": "I would ask volunteers to keep a simple diary for a week. I would include weekends because a Sunday can look very different from a school day. Then I would interview a few students about activities they found particularly enjoyable.",
    "questions": [
      {
        "q": "Who was responsible for enforcing the restrictions on the affected platforms?",
        "options": [
          "Parents in the two cities",
          "The reporters who interviewed teenagers",
          "The companies operating the platforms"
        ],
        "answer": 2,
        "why": "The companies running the affected platforms 是承担执行责任的主体。"
      },
      {
        "q": "Why might interviews in two cities alone give an incomplete picture of the nationwide impact?",
        "options": [
          "They may miss patterns elsewhere in the country.",
          "Teenagers cannot describe their own routines.",
          "The rules only applied in those two cities."
        ],
        "answer": 0,
        "why": "两地访谈能展示具体经历，但要评估全国影响还需覆盖更多人群、有可比性的证据。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "AI 家教能让人独立解题吗？",
    "en": "When Does an AI Tutor Help?",
    "category": "教育",
    "date": "2026-12-05",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=IzIC8go5oKQ",
    "text": "A maths tutor gets you through a difficult problem in five minutes. The next morning, a similar question appears on a test. Can you solve it alone? BBC News explored the role of AI in education in an episode of AI Decoded. The discussion covered how teachers plan lessons and how pupils get individual help with homework. One way to explore the difference between finishing a task and learning a skill is to try a small experiment. Ask a digital tutor for one hint. Close the chat and explain the next step in your own words. A day later, try another problem with different numbers and see which parts you still remember.",
    "zh": "数学家教用五分钟带你做完一道难题。第二天早上，试卷上出现一道类似的题。你能独立解出来吗？BBC News 在一期 AI Decoded 节目中探讨了 AI 在教育中的作用，涉及教师如何备课，以及学生如何获得个别化的作业辅导。想弄清完成任务和掌握技能有何区别，可以做个小实验。让电子家教只给一个提示，然后关闭对话框，用自己的话解释下一步。隔天换一道数字不同的题，看看自己还记得哪些步骤。",
    "words": [
      {
        "en": "get someone through",
        "zh": "帮某人渡过难关",
        "example": "My study group got me through a difficult term."
      },
      {
        "en": "plan lessons",
        "zh": "备课",
        "example": "Our teachers plan lessons together every Friday."
      },
      {
        "en": "ask for a hint",
        "zh": "请求提示",
        "example": "I asked for a hint when I got stuck on the last clue."
      },
      {
        "en": "in your own words",
        "zh": "用自己的话",
        "example": "Describe the main argument in your own words."
      }
    ],
    "prompt": "How would you use an AI tutor when preparing for an English exam?",
    "sample": "I would write a paragraph first and ask the tutor to point out one unclear sentence. Then I would rewrite it myself. The following day I would try to use the same structure in a paragraph about a different topic.",
    "questions": [
      {
        "q": "What should the learner do immediately after getting a hint?",
        "options": [
          "Close the chat and explain the next step",
          "Ask the tutor for the full solution",
          "Change every number in the question"
        ],
        "answer": 0,
        "why": "按实验顺序，拿到一个提示之后应先关掉聊天窗口，自己解释下一步。换题是第二天的安排。"
      },
      {
        "q": "Why does the second problem use different numbers?",
        "options": [
          "To make the answer longer",
          "To test whether the learner can apply the method",
          "To see how quickly the tutor replies"
        ],
        "answer": 1,
        "why": "换掉数字后，学生需要把解法迁移到新题，单靠记住昨天的答案就不够了。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "在铁轨之间铺太阳能板",
    "en": "Solar Panels Between the Rails",
    "category": "清洁能源",
    "date": "2026-12-04",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=BE8X8jPQbMI",
    "text": "Look out of a train window and you may see fields covered in solar panels. In the Swiss town of Buttes, the experiment is taking place under the train itself. BBC News visited a section of railway where a company called Sun-Ways is testing panels that fit between the rails. The trial covers a hundred metres and is scheduled to run for three years. The panels can be removed, a feature that could help engineers reach the track when repairs are needed. Using land that already serves another purpose is an attractive idea. Before expanding the project, a railway operator might want to compare the value of the electricity with the cost of maintaining the panels.",
    "zh": "从火车车窗往外看，你或许会看到铺满太阳能板的田野。在瑞士比特镇，试验场就在火车下方。BBC News 探访了一段铁路，名为 Sun-Ways 的公司正在那里测试能放在两条钢轨之间的太阳能板。试验段长 100 米，计划持续三年。这些板可以拆卸，或许能方便工程人员在需要维修时接触轨道。让已有用途的土地再发挥一种作用很有吸引力。扩大项目之前，铁路运营方可能需要对比发电收益和太阳能板的维护费用。",
    "words": [
      {
        "en": "take place",
        "zh": "发生，举行",
        "example": "The next meeting will take place in the library."
      },
      {
        "en": "a section of",
        "zh": "一段，一部分",
        "example": "A short section of the road is closed for repairs."
      },
      {
        "en": "be scheduled to",
        "zh": "按计划将要",
        "example": "The train is scheduled to leave at noon."
      },
      {
        "en": "serve another purpose",
        "zh": "还有别的用途",
        "example": "The school hall serves another purpose during exams."
      }
    ],
    "prompt": "Where else could cities produce energy without using much extra land?",
    "sample": "I would start with the roofs of bus stations. They cover a large area and already protect passengers from the weather. A small trial could show how much of the station’s lighting bill the panels could cover.",
    "questions": [
      {
        "q": "What distance does the railway trial cover?",
        "options": [
          "Three kilometres",
          "One hundred metres",
          "Three hundred metres"
        ],
        "answer": 1,
        "why": "a hundred metres 是试验段长度，three years 是持续时间，注意区分单位。"
      },
      {
        "q": "Why might removable panels be useful to railway staff?",
        "options": [
          "They would eliminate all repair costs.",
          "They would allow faster trains.",
          "They would make the track easier to reach."
        ],
        "answer": 2,
        "why": "面板可拆卸，工作人员检修时就能接触轨道。文中没有提到车速或完全免除维修费用。"
      }
    ]
  },
  {
    "channel": "BBC",
    "title": "太平洋升温和家乡天气有什么关系？",
    "en": "From Pacific Temperatures to Local Weather",
    "category": "气候",
    "date": "2026-12-03",
    "source": "BBC News · YouTube",
    "url": "https://www.youtube.com/watch?v=jHyMhc2DbtA",
    "text": "A patch of unusually warm seawater may seem far removed from a farmer’s decision about when to plant a crop. Yet temperatures in the tropical Pacific are among the clues scientists use to understand changes in weather patterns around the world. A December report from BBC News examined the strength of the 2026 El Niño event and the regions likely to feel its effects. A global headline can be a useful starting point for readers. To understand what it means for a particular farm, a reader would need more detail. Which season does the forecast cover? How does the expected rainfall compare with the amount that usually falls there at that time of year?",
    "zh": "一片异常温暖的海水，听起来似乎和农民何时播种没什么关系。然而，热带太平洋的温度正是科学家用来了解世界各地天气模式变化的线索之一。BBC News 在 12 月的一篇报道中分析了 2026 年厄尔尼诺事件的强度，以及可能受到影响的地区。全球新闻标题可以作为读者了解情况的起点。想弄懂这对某个农场具体意味着什么，还需要更多信息。预报覆盖的是哪个季节？预计降雨量与当地每年这个时候的正常降雨量相比如何？",
    "words": [
      {
        "en": "far removed from",
        "zh": "与……相去甚远",
        "example": "The quiet campus felt far removed from the busy city centre."
      },
      {
        "en": "weather patterns",
        "zh": "天气模式",
        "example": "The class compared weather patterns in two coastal cities."
      },
      {
        "en": "a starting point",
        "zh": "起点，切入点",
        "example": "This short article is a useful starting point for my essay."
      },
      {
        "en": "compare with",
        "zh": "与……相比",
        "example": "How does this year’s attendance compare with last year’s?"
      }
    ],
    "prompt": "How can the news make a global issue feel relevant to a local audience?",
    "sample": "I would follow one family or business through a season and show how its plans change. A local map and a short interview could make the figures easier to interpret. I would also explain which details remain uncertain.",
    "questions": [
      {
        "q": "Which body of water is central to the report?",
        "options": [
          "The tropical Atlantic",
          "The Indian Ocean",
          "The tropical Pacific"
        ],
        "answer": 2,
        "why": "第二句直接点出 the tropical Pacific，指太平洋的热带海域。"
      },
      {
        "q": "Why ask about rainfall at the same time of year?",
        "options": [
          "To compare the forecast with a relevant local baseline",
          "To identify the warmest ocean in the world",
          "To predict a precise planting date for every farm"
        ],
        "answer": 0,
        "why": "同一地点、同一季节的常年降雨量提供了可比基准，可以判断预报里的变化幅度。"
      }
    ]
  },
  {
    "channel": "AI",
    "title": "查到论文，论点就有依据吗？",
    "en": "Does the Paper Actually Say That?",
    "category": "学术写作",
    "date": "2026-12-01",
    "source": "Google DeepMind",
    "url": "https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",
    "text": "A student writes that extra sleep improves exam scores and cites a real study. The study found that students who slept longer tended to earn higher marks. Has the writer gone too far? The researchers may have observed a relationship without showing that one thing caused the other. This example illustrates a problem in academic writing. A reference can exist and still fail to support a claim. Google DeepMind has described a tool called Citation Checker that looks up publication details and examines the connection between a claim and the paper it cites. A useful habit for students is to open the original paper and underline the exact sentence that supports their wording.",
    "zh": "一名学生写道，多睡觉能提高考试成绩，并引用了一篇真实研究。那篇研究发现，睡得更久的学生往往分数更高。文章的结论是否走得太远了？研究者可能只观察到两件事存在联系，并未证明因果关系。这个假设的例子反映了学术写作中的一个难题。文献确实存在，仍可能无法支持文中的论点。谷歌 DeepMind 介绍了名为 Citation Checker 的工具，它会查找出版信息，并检查论点与所引论文之间的联系。学生可以养成一个习惯，打开论文原文，划出能够直接支持自己措辞的句子。",
    "words": [
      {
        "en": "tend to",
        "zh": "往往会",
        "example": "I tend to remember examples better than definitions."
      },
      {
        "en": "go too far",
        "zh": "超出合理范围",
        "example": "The writer goes too far when she says that every student agrees."
      },
      {
        "en": "support a claim",
        "zh": "支持论点",
        "example": "We need more evidence to support that claim."
      },
      {
        "en": "look up",
        "zh": "查阅，查找",
        "example": "I looked up the author’s other publications."
      }
    ],
    "prompt": "How can universities encourage students to use sources more carefully?",
    "sample": "I would ask students to submit one paragraph with a short note explaining each citation. The note could say what the researchers measured and what remains uncertain. That gives the teacher a chance to correct misunderstandings before a long essay is due.",
    "questions": [
      {
        "q": "What does Citation Checker examine besides publication details?",
        "options": [
          "The price of the journal",
          "The student’s exam score",
          "Whether the paper supports the claim"
        ],
        "answer": 2,
        "why": "工具还会检查论点与被引论文之间的联系，尤其是原文能否支撑论点。"
      },
      {
        "q": "Which sentence best fits the evidence in the opening example?",
        "options": [
          "More sleep guarantees better marks.",
          "Longer sleep was associated with higher marks.",
          "High marks caused students to sleep longer."
        ],
        "answer": 1,
        "why": "题干给出的证据只能说明相关性。was associated with 表示有关联，另外两项都加入了未经证实的因果关系。"
      }
    ]
  }
];
