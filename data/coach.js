// Questions are original. Research summaries describe their own samples, not site users.
window.coachUnits = {
  "listen": {
    "title": "更正后的信息与填空词数",
    "problem": "听见 Room 14 就急着填，容易错过后面改成的 40。即使听对了，题目已印着 Room 时再抄一遍，也可能超过字数限制。",
    "steps": [
      "先读空格前后的词，标出要找的是日期、地点还是数量。",
      "听到 sorry、actually 或 instead 时，核对说话人改了什么，没改的内容要保留。",
      "按空格要求只写缺少的部分，再核对词数、数字和拼写。"
    ],
    "source": "IELTS 学术类听力题型说明",
    "url": "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening",
    "finding": "官方说明要求按题目指定的数量选择答案，填空超过词数限制会失分，带连字符的词按一个词计算。",
    "check": [
      {
        "q": "报到通知说 “Meet in Room 14. Sorry, I mean Room 40. We start at 10.” 请在 Room ____ 中只填更正后的房间号。",
        "options": [
          "14",
          "40",
          "10"
        ],
        "answer": 1,
        "why": "I mean 引出更正后的房间号 40。10 是开始时间。空格前已有 Room，只填数字。"
      },
      {
        "q": "讲座通知说 “We moved from Lake Hall to Green Hall. The time is still two.” 新地点栏 Venue ____ 限两个英文单词。怎么填？",
        "options": [
          "Lake Hall",
          "two",
          "Green Hall"
        ],
        "answer": 2,
        "why": "from 后面是原地点，to 后面是新地点。still two 表示时间没有变。Green Hall 正好两个词。"
      },
      {
        "q": "听到 “Bring a student card. Actually, a library card will do as well.” 表格写着 A student card or a ____，限两个词。选哪项？",
        "options": [
          "library card",
          "a library card",
          "student card"
        ],
        "answer": 0,
        "why": "as well 表示两种卡均可。or 之后要补另一种卡，冠词 a 已印好，重复写会超出两个词。"
      }
    ]
  },
  "read": {
    "title": "同一句里的多个角色，谁做了什么？",
    "problem": "原文说老师提议建花园、学生负责设计。题目问谁设计，看到老师和花园一起出现就选老师，会把提议者当成设计者。",
    "steps": [
      "用题干中的专名或具体动作定位，先别拿选项去找原词。",
      "遮住选项，圈出目标动作，说出是谁在什么时候做的。",
      "再看选项，接受意思相同的改写，排除只和原文撞词的干扰项。"
    ],
    "source": "IELTS 阅读干扰项指南",
    "url": "https://ielts.org/news-and-insights/how-to-avoid-distractors-in-the-ielts-reading-test",
    "finding": "IELTS 用阅读选择题示例说明干扰项可能复现原文词语，建议先用题干定位、读懂原句，再比较选项。",
    "check": [
      {
        "q": "“The council paid for the garden. Local students designed it, and a builder laid the paths.” Who drew up the plan for the garden?",
        "options": [
          "Local students",
          "A builder",
          "The council"
        ],
        "answer": 0,
        "why": "drew up the plan 改写了 designed。市议会负责资金，施工人员铺路。"
      },
      {
        "q": "“A photographer lent the museum her pictures. A curator selected ten for the show, which a journalist reviewed.” Who chose the exhibits?",
        "options": [
          "The photographer",
          "The curator",
          "The journalist"
        ],
        "answer": 1,
        "why": "chose 对应 selected。摄影师提供照片，策展人挑选展品，记者评论展览。"
      },
      {
        "q": "“The dean announced the award proposed by the student union. A panel of lecturers picked the winner.” Who proposed the award?",
        "options": [
          "The dean",
          "A panel of lecturers",
          "The student union"
        ],
        "answer": 2,
        "why": "proposed by 后面是提议者。学生会提议设奖，院长负责宣布，教师小组负责评选。"
      }
    ]
  },
  "speak": {
    "title": "答到问题上，再补一个细节",
    "problem": "问 Do you cook often? 只说 Yes，听者不知道你多久做一次。转去介绍最爱的餐馆，又会偏离问题。",
    "steps": [
      "先辨认对方在问频率、经历、偏好还是原因。",
      "第一句正面回答，第二句补一个真实例子或理由。",
      "换成自己的经历再说一遍，录音后听听每句是否都在回答同一个问题。"
    ],
    "source": "IDP IELTS 口语备考建议",
    "url": "https://ielts.idp.com/prepare/article-7-mistakes-ielts-speaking-test",
    "finding": "IDP 提醒考生避免背稿、跑题和只答 yes 或 no，建议按实际问题自然展开。这类建议没有规定统一句数。",
    "check": [
      {
        "q": "考官问 “How often do you cook?” 哪个回答既说明频率，又补充了相关细节？",
        "options": [
          "I like cooking. My favourite dish is soup.",
          "I cook in the kitchen next to my room.",
          "About twice a week. I usually make enough for lunch the next day."
        ],
        "answer": 2,
        "why": "twice a week 明确回答频率，下一句补充做饭习惯。另两项分别在谈喜好和地点。"
      },
      {
        "q": "“Do you prefer studying alone or with friends?” 选出说明偏好并给出理由的一项。",
        "options": [
          "I prefer working alone because I can read at my own pace.",
          "My friends study in the library. It closes at nine.",
          "Both options are popular at my university."
        ],
        "answer": 0,
        "why": "先用 I prefer 交代选择，再用 because 补充自己的理由。也可以偏好结伴学习，只要解释清楚。"
      },
      {
        "q": "“Has the way you travel to class changed?” 选出最能体现前后变化的回答。",
        "options": [
          "The bus usually arrives at half past eight.",
          "I used to take the bus, but since moving closer I’ve walked to class.",
          "Some students live a long way from campus."
        ],
        "answer": 1,
        "why": "used to 提出过去的方式，since moving closer 后面交代搬近以后的变化。题目问的是你的出行方式。"
      }
    ]
  },
  "write": {
    "title": "写作观点缺少支撑",
    "problem": "写了 Longer library hours are useful，再加一句 They are very helpful，只是把有用换了个说法。读者仍不知道谁能受益、为什么。",
    "steps": [
      "先把题目改写成一个问题，写一句直接回应它的观点。",
      "补一句解释原因，再举一个与原因吻合的具体例子。",
      "读一遍整段，删去重复观点或只和话题沾边的句子。"
    ],
    "source": "IELTS 写作评分说明",
    "url": "https://ielts.org/take-a-test/preparation-resources/writing-test-resources",
    "finding": "Task 2 的任务回应考查回答是否完整、立场是否清楚、主要观点是否相关且得到展开和支持。",
    "check": [
      {
        "q": "观点为 “The library should stay open later because some students work in the evening.” 哪句最适合作为下一句的例子？",
        "options": [
          "The library is a very important university building.",
          "A student whose shift ends at nine could still use the reference room until ten.",
          "Many students enjoy reading books about work."
        ],
        "answer": 1,
        "why": "例子说明了晚班学生九点下班后仍能使用资料室到十点，直接解释了延长开放时间的好处。"
      },
      {
        "q": "观点为 “A free shuttle could make classes easier to attend for students on a tight budget.” 哪一句最能解释原因？",
        "options": [
          "A shuttle is a bus that travels along a fixed route.",
          "Many cities have introduced new bus routes this year.",
          "Students who struggle to afford the daily fare could travel to campus without paying."
        ],
        "answer": 2,
        "why": "论点的关键是预算有限，免车费才直接消除了这部分学生上课的经济障碍。"
      },
      {
        "q": "段落主张 “Small seminars give more students a chance to speak.” 哪个例子最能支持这一点？",
        "options": [
          "In a group of six, each student can present an idea during a ten-minute discussion.",
          "The seminar reading list includes six short articles.",
          "Some students say that speaking in public makes them nervous."
        ],
        "answer": 0,
        "why": "小组人数、讨论时间和每人的发言机会共同支撑观点。另两句只有数字或主题词重合。"
      }
    ]
  },
  "extra": {
    "title": "新闻里的相关性和因果关系",
    "problem": "A study linked sleep to higher marks 表示发现关联。把它改成 More sleep raises marks 就增加了因果结论，还需要额外证据。",
    "steps": [
      "圈出 linked to、associated with、may 或 caused，先判断作者把话说到哪一步。",
      "看证据来自观察、问卷还是有对照的实验，核对研究对象和观察时长。",
      "试着找另一个解释，再选没有扩大证据范围的表述。"
    ],
    "source": "Adams 等 · 新闻标题理解实验",
    "url": "https://doi.org/10.1037/xap0000100",
    "finding": "四项新闻标题理解实验中，参与者对“可能导致”和“与……相关”的因果强度判断未能稳定区分。研究对象并非专门的雅思考生。",
    "check": [
      {
        "q": "“A survey found that students who used an AI tutor more often also had higher exam scores.” 哪个标题最忠实于这项调查？",
        "options": [
          "AI tutors improve every student’s score",
          "High marks make students use AI more",
          "Frequent AI tutor use linked to higher scores"
        ],
        "answer": 2,
        "why": "调查发现两个现象同时出现。更积极的学生也可能更常练习，不能据此确定谁导致谁。"
      },
      {
        "q": "报道说 “Among the students surveyed, longer screen time was associated with less sleep.” 研究仅记录了两者的时长。哪项仍需要额外的因果证据？",
        "options": [
          "Reducing screen time will make students sleep longer.",
          "Students with more screen time tended to sleep less.",
          "The study reported a link between screen time and sleep."
        ],
        "answer": 0,
        "why": "题目问还需证据的说法。减少屏幕时间就会睡得更久，预测了干预后的效果，单靠相关记录无法证实。"
      },
      {
        "q": "“Students chose whether to join a writing club. Members submitted more essays than non-members.” 有人认为入会让学生写得更多。哪个问题能检验两组在入会前是否已有差异？",
        "options": [
          "Was the club’s logo blue or green?",
          "Were members already writing more before they joined?",
          "Did the report use the word essays?"
        ],
        "answer": 1,
        "why": "学生自愿加入，入会前可能已有差异。比较原先的写作量，能检验本来就写得多的人更愿意加入这一解释。"
      }
    ]
  },
  "talk": {
    "title": "向教授提出具体而礼貌的请求",
    "problem": "只写 I have a problem，老师不知道你需要什么。改成 Give me two more days 又像在替对方作决定。",
    "steps": [
      "第一次联系时用合适的称呼，说明你是哪门课的学生。",
      "简述必要背景，说清希望对方做什么、涉及哪份作业或哪天。",
      "用疑问句给对方留出选择空间，表达感谢，并遵守课程要求。"
    ],
    "source": "斯坦福大学学业指导中心",
    "url": "https://advising.stanford.edu/current-students/advising-student-handbook/email-faculty",
    "finding": "该校给学生的邮件指南建议初次联系教授时保持专业，简要说明情况并明确提出请求。具体称呼和处理方式取决于双方关系与课程规定。",
    "check": [
      {
        "q": "你已在邮件中说明生病的情况，想把论文截止日延到周五。哪句话既具体又给教授留出决定空间？",
        "options": [
          "Would it be possible to submit my paper on Friday?",
          "I’ve decided to submit my paper on Friday.",
          "I hope you understand my situation."
        ],
        "answer": 0,
        "why": "Would it be possible 提出可商量的请求，周五说明了目标日期。自行宣布延期或只表示希望被理解，都没有完成这一步。"
      },
      {
        "q": "第一次给 BIO 101 的教授写信，想约时间讨论上次实验的反馈。哪个主题行同时说明课程、议题和请求？",
        "options": [
          "A question about something important",
          "Meeting request about BIO 101 lab feedback",
          "Please read this as soon as possible"
        ],
        "answer": 1,
        "why": "BIO 101 指明课程，lab feedback 说明议题，Meeting request 表示希望约时间。模糊标题或单纯催促都缺少这些信息。"
      },
      {
        "q": "教授约你周一见面，但你那时有课。哪句回复既说明冲突又礼貌地提出替代时间？",
        "options": [
          "Monday won’t work. Change it to Tuesday.",
          "Thanks for getting back to me. I’ll check my calendar.",
          "Thank you. I have class then. Would Tuesday afternoon work for you?"
        ],
        "answer": 2,
        "why": "先表示感谢，解释已有课程冲突，再询问周二下午是否方便。这让对方可以接受或另提时间。"
      }
    ]
  },
  "daily": {
    "title": "记住名词，也要记搭配动词",
    "problem": "中文说“做研究”和“取得进步”，英语里常说 do research 和 make progress。把同一个动词套进所有短语，意思可能能猜到，表达却不自然。",
    "steps": [
      "看到新名词时，连同例句里常用的动词一起记。",
      "遮住动词读完整句，再回想能表达原意的搭配。",
      "把同一搭配用到新的校园场景中，例如把研究主题从交通换成睡眠。"
    ],
    "source": "Hou 与 Pramoolsook · 学习者作文语料",
    "url": "https://so05.tci-thaijo.org/index.php/sjss/article/view/23028",
    "finding": "研究者以美国当代英语语料库为参照，分析凯里学院 50 名非英语专业学生的 100 篇作文，样本中以动词为中心的搭配错误最多。",
    "check": [
      {
        "q": "填写学习周记，想表达“我的发音正在进步”。I’m ____ progress with my pronunciation.",
        "options": [
          "doing",
          "making",
          "taking"
        ],
        "answer": 1,
        "why": "make progress 表示取得进步。现在进行时里 make 变成 making，progress 在这里不可数。"
      },
      {
        "q": "实验课上，老师要大家“研究校园交通”。This term we’ll ____ research on campus transport.",
        "options": [
          "make",
          "take",
          "do"
        ],
        "answer": 2,
        "why": "do research on 表示对某个课题开展研究。较正式的场合也可以说 conduct research on。"
      },
      {
        "q": "跟同学约好发言顺序，想说“我会在讨论时记笔记”。I’ll ____ notes during the discussion.",
        "options": [
          "take",
          "do",
          "give"
        ],
        "answer": 0,
        "why": "take notes 表示记笔记。give someone notes 可以表示把笔记给别人，动作不同。"
      }
    ]
  },
  "grammar": {
    "title": "先看时间，再选动词形式",
    "problem": "I have joined the club last week 把明确结束的过去时间和现在完成时放在一起。要表达上周加入，用 I joined the club last week。",
    "steps": [
      "先找时间线索，分清固定习惯、过去某次发生的事和持续至今的状态。",
      "习惯用一般现在时，已结束的过去事件用一般过去时。表示从过去持续到现在的状态时，可以用现在完成时。",
      "回头看主语，核对一般现在时的第三人称单数或 have 和 has，再检查过去式和过去分词。"
    ],
    "source": "IELTS 语法备考指导",
    "url": "https://ielts.org/news-and-insights/how-to-increase-your-ielts-grammar-score-from-band-4-to-band-5",
    "finding": "IELTS 针对语法表现从 4 分向 5 分提升的指导，把主谓一致和现在、过去、现在完成时的选择列为练习方向。",
    "check": [
      {
        "q": "上周五已经完成了报告。I ____ my report last Friday.",
        "options": [
          "have finished",
          "finish",
          "finished"
        ],
        "answer": 2,
        "why": "last Friday 指已结束的过去时间，用一般过去时 finished。"
      },
      {
        "q": "室友每周一都有固定安排。My roommate ____ the campus bus every Monday.",
        "options": [
          "takes",
          "take",
          "taking"
        ],
        "answer": 0,
        "why": "every Monday 表示习惯。单数主语 my roommate 搭配 takes。taking 单独使用缺少谓语中的助动词。"
      },
      {
        "q": "她九月起就是社团成员，现在仍然是。She ____ a member of the club since September.",
        "options": [
          "was",
          "has been",
          "is"
        ],
        "answer": 1,
        "why": "since September 给出过去的起点，状态持续到现在。主语 she 用 has，be 的过去分词是 been。"
      }
    ]
  },
  "ipa": {
    "title": "连贯语流里，哪些小词会轻读？",
    "problem": "只记住 can 的强读 /kæn/，听到 I can swim 中很短的 /kən/ 时，可能漏掉这个词。自然语流里，有些小词会随着句子重点改变读法。",
    "steps": [
      "先找说话人最想强调的新信息，给重点词画线。",
      "把句子连起来读，非重读的 can、to 等词可以读得短而轻。",
      "换成简短回答或刻意纠正对方，再听同一个词何时变得突出。"
    ],
    "source": "British Council · TeachingEnglish",
    "url": "https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/connected-speech-part-1",
    "finding": "英国文化教育协会的教师指导用助动词等例子说明，非重读词可能弱读，在句末或特意强调时也可用强读形式。",
    "check": [
      {
        "q": "“I can SWIM.” 说话人平静地介绍自己会游泳，重点是 swim。can 常怎样读？",
        "options": [
          "轻而短的 /kən/",
          "特意拉长并重读 /kæn/",
          "把 can 换成 can’t"
        ],
        "answer": 0,
        "why": "这里想介绍会哪项运动，can 通常弱读。/kən/ 仍表示能、会，不表示否定。"
      },
      {
        "q": "朋友问 “Can you drive?” 你简短肯定地回答 “Yes, I can.” 句末的 can 通常怎么读？",
        "options": [
          "完全省掉这个词",
          "只发一个 /k/",
          "用较完整的 /kæn/"
        ],
        "answer": 2,
        "why": "这里 can 代替后面省略的 drive，位于句尾并承载肯定信息，通常用完整读音。"
      },
      {
        "q": "对方误以为你要从波士顿出发。你回答 “I’m going TO Boston, not FROM Boston.” 为什么要突出 to？",
        "options": [
          "因为所有介词都必须重读",
          "因为要纠正出发地和目的地的关系",
          "因为城市名前的词都必须轻读"
        ],
        "answer": 1,
        "why": "这里直接对比 to 和 from，普通介词承担了纠正方向的任务，因此可以重读。重读位置会随表达意图变化。"
      }
    ]
  }
};
