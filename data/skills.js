// Original practice. Names, studies and figures below are fictional.
// Format references: https://ielts.org/take-a-test/test-types/ielts-academic-test
(() => {
  const quiz = (q, options, answer, why) => ({ q, options, answer, why });
  const fact = (q, answer, why) => quiz(q, ["True", "False", "Not given"], answer, why);
  const view = (q, answer, why) => quiz(q, ["Yes", "No", "Not given"], answer, why);

  window.drills = {
    listen: [
      {
        title: "初次见面",
        text: "Hi, I'm Anna. I'm from Boston. I study music. This is my friend Max. He studies art. We live in Green Hall.",
        gloss: "I'm 是 I am 的缩写。I'm from 表示“我来自”，I study 表示“我学……”。听到 he 时，注意说的是谁。",
        questions: [
          quiz("Which subject does Anna say she studies?", ["Art", "Music", "English"], 1, "Anna 介绍自己时说 I study music。后面 He studies art 中的 he 指 Max。"),
          quiz("Where does Anna say she lives?", ["Green Hall", "West Hall", "Hill Hall"], 0, "Anna 说 We live in Green Hall。we 包括说话人 Anna，live in 表示“住在”。")
        ]
      },
      {
        title: "图书馆的开放时间",
        text: "Welcome to the library. We open at eight in the morning from Monday to Friday. On Saturday, we open at ten. We're closed on Sunday. Please bring your student card to borrow books.",
        gloss: "听时间先分工作日与周末。open at 后跟时刻，closed 表示不开放。borrow books 意为“借书”。",
        questions: [
          quiz("According to the recording, what time does the library open on Saturday?", ["At eight", "At nine", "At ten"], 2, "录音中说 On Saturday, we open at ten。八点开门只适用于周一至周五。"),
          quiz("What does the speaker ask you to bring to borrow books?", ["A student card", "A photo", "A bank card"], 0, "听到 bring 后，留意要带的物品 student card（学生证）。")
        ]
      },
      {
        title: "去摄影社怎么走",
        text: "Hi, Sam. Here's how to find the photo club. Start at the main gate and walk past the gym. Turn left at the bookstore. The studio is the second door on your right. Our meeting starts at six, but come ten minutes early. You can use my camera.",
        gloss: "walk past 表示“走过”，turn left at 表示“在……处左转”。试着一边听一边在纸上画路线。",
        questions: [
          quiz("Where should Sam turn left?", ["At the gym", "At the bookstore", "At the main gate"], 1, "经过体育馆之后才到书店。转弯的标志是 bookstore。"),
          quiz("When should Sam arrive?", ["5:50", "6:00", "6:10"], 0, "会议六点开始，ten minutes early 表示提前十分钟到。")
        ]
      },
      {
        title: "宿舍报修留言",
        text: "Hello, this is Jordan from Oak Hall. I'm calling about a broken window in room three fourteen. Sorry, that's my old room. I'm in three forty now. The window opens, but I can't close it all the way. I'm usually in class on Tuesday mornings. This week, though, my class is online, so I can let you in any time before noon.",
        gloss: "留意 sorry 后的更正。区分 fourteen 的结尾 /n/ 和 forty 的结尾 /i/。let you in 意为“让你进来”。",
        questions: [
          quiz("What is Jordan’s current room number?", ["304", "314", "340"], 2, "Sorry 后面说明 314 是以前的房间。I’m in three forty now 明确指出现在住在 340 室。"),
          quiz("Which problem with the window does Jordan describe?", ["It will not open.", "It will not shut completely.", "The glass is missing."], 1, "can't close it all the way 与 will not shut completely 同义，指关不严。"),
          quiz("When does Jordan offer access for the repair this week?", ["Before noon", "Between noon and two", "After six in the evening"], 0, "Jordan 说 any time before noon，明确提出中午十二点以前都可以。")
        ]
      },
      {
        title: "小组汇报分工",
        text: "Thanks for sending the slides, Lee. I thought we could open with that long list of dates, but our tutor suggested a personal story instead. Could you tell us about your first bus ride here? Then I'll explain the changes in ticket prices. Nina has already drawn a map, so she can use it to show which neighborhoods lost their bus stops. Let's save the survey results for the written report. We only have eight minutes to speak.",
        gloss: "先列出 Lee、说话人和 Nina，再把任务填到人名下。save something for 表示“把某事留到……再做”。",
        questions: [
          quiz("How should Lee start the presentation?", ["By listing dates", "By describing a trip", "By comparing fares"], 1, "导师建议以个人经历开场，Lee 被请来讲第一次乘车。"),
          quiz("What does the speaker suggest Nina show on her map?", ["Which neighborhoods lost bus stops", "How much tickets cost", "How people answered the survey"], 0, "说话人建议 Nina 用地图标出哪些街区失去了公交站，票价变化由说话人介绍。"),
          quiz("Why will the survey be left out of the talk?", ["Some replies are missing.", "The tutor dislikes it.", "Speaking time is limited."], 2, "调查结果将放进书面报告，因为口头汇报只有八分钟。")
        ]
      },
      {
        title: "自行车租借数据",
        text: "Last fall, the bike desk made two hundred loans in September. In October, that figure climbed to three hundred, even though the number of bikes stayed the same. How did we manage that? We cut the maximum loan period from a day to four hours. A single bike could go out several times a day. By November, loans had dropped to a hundred and eighty. Several students blamed the cold. However, we also closed for repairs for ten days, so it's hard to say how much the weather mattered.",
        gloss: "loans 在这里指借出次数。记录每月数字，再区分已确认的变化和未经证实的推测。by November 表示到十一月时。",
        questions: [
          quiz("How many loans were made in October?", ["180", "200", "300"], 2, "十月的 that figure 回指租借次数，climbed to 表示升至 300。"),
          quiz("Which change does the speaker credit for the rise in October loans?", ["A larger fleet", "A shorter maximum loan period", "A lower rental fee"], 1, "说话人用 How did we manage that? 引出原因。最长借用时间从一天缩短为四小时，同一辆车一天能借出多次。"),
          quiz("Why is the effect of cold weather on bike loans unclear?", ["The desk also closed for repairs.", "October was colder than November.", "The records were lost."], 0, "除了天气变冷，租借处还因维修关闭了十天。两件事都可能影响借出次数。")
        ]
      },
      {
        title: "展览讲解员培训",
        text: "When you take visitors into the first gallery, resist the temptation to read out the label. Give everyone a moment to look at the painting in silence. Then ask which detail caught their eye. A child once pointed out a tiny reflection in a shop window that I had missed for years. That's the kind of exchange we're after. If the gallery is crowded, you can move to the courtyard and use a large print. We keep one behind the reception desk. Please return it there after the tour, even if another group is due.",
        gloss: "caught their eye 表示“吸引了他们的注意”。听懂例子前后的句子，判断说话人用这个故事说明什么。",
        questions: [
          quiz("What should visitors do first?", ["Study the painting quietly", "Read the label aloud", "Describe the artist"], 0, "先留出安静观察的时间，再邀请大家分享细节。"),
          quiz("Why does the trainer mention a child?", ["To set an age limit", "To show what visitors can contribute", "To introduce a safety rule"], 1, "孩子发现了讲解员忽略的细节，说明参观者也能带来新发现。"),
          quiz("Where should guides leave the print after a tour?", ["In the courtyard", "In the first gallery", "At reception"], 2, "return it there 中的 there 指前一句的 reception desk。")
        ]
      },
      {
        title: "食堂剩餐调查",
        text: "A quick update on our dining hall project. We originally planned to weigh everything the kitchen threw away. In the end, we focused on food left on diners' plates, because the kitchen already kept records of unused ingredients. For the first week, the staff served a standard portion of rice. In the second, diners could ask for a small serving and come back for more at no charge. The total weight of leftover rice fell by a third. Before we celebrate, though, remember that fewer people ate in the hall during the second week. Our next step is to work out the weight of rice wasted per meal.",
        gloss: "区分总量和平均值。fell by a third 意为减少了三分之一，per meal 指每餐。in the end 后面才是实际执行的方案。",
        questions: [
          quiz("What did the project team focus on weighing?", ["Ingredients in storage", "Food left on diners’ plates", "Meals before serving"], 1, "In the end 后交代了实际测量对象，即就餐者盘中吃剩的食物。厨房已有未用食材的数据。"),
          quiz("What option did diners have in week two?", ["Paying less for rice", "Bringing their own rice", "Getting a free second helping"], 2, "come back for more at no charge 表示可以免费添饭。"),
          quiz("What will the group do next?", ["Adjust for the number of meals", "Change the menu", "Question kitchen staff"], 0, "第二周就餐人数更少，需用总量除以餐数来比较每餐浪费量。")
        ]
      },
      {
        title: "记笔记与延迟测试",
        text: "Imagine you're comparing two ways of taking notes. One group copies key sentences, while the other writes questions about the lecture. In our first trial, we let students choose their method. The question writers did better on a test a week later. But several of them had studied the topic in high school. So, in our second trial, we tested everyone's prior knowledge and paired students with similar scores. Within each pair, a coin toss determined who would write questions. This time, the two groups performed equally well immediately after the lecture. A week later, the question writers had a small advantage on questions requiring an explanation, but none on questions asking for dates. It would be premature to recommend one method for every course.",
        gloss: "听清 first trial 和 second trial 对照实验的差别。prior knowledge 指先备知识。分别记下即时测试和一周后测试的表现。",
        questions: [
          quiz("What concern does the speaker raise about the first comparison?", ["The groups heard different lectures.", "No test was given.", "Some question writers had studied the topic before."], 2, "有些写问题的学生在高中学过该主题。已有知识可能影响测试成绩，第一轮没有控制这个因素。"),
          quiz("How were students paired in the second trial?", ["By similar scores on a test of prior knowledge", "By their preferred method", "By school year"], 0, "第二轮先测学生已有的知识，把得分相近的人配成一对，再抛硬币分配方法。"),
          quiz("On which task did the question writers have an advantage in the second trial?", ["Recalling dates a week later", "Explaining ideas a week later", "Taking the test immediately after the lecture"], 1, "即时测试两组表现相同。一周后，写问题的小组只在需要解释的题目上略占优势。")
        ]
      },
      {
        title: "给旧照片建立档案",
        text: "To see why our archive takes so long to build, follow a single photograph through the system. When a box arrives, we record the order of its contents before removing anything. Two apparently unrelated pictures may be linked by a handwritten note tucked between them. We then assign each photograph a number and scan both sides, even if the back appears blank. Faint pencil marks sometimes emerge when the contrast is adjusted. The public sees a smaller copy online, while we retain the original scan for future research. Visitors can suggest names for unidentified faces. These suggestions go into a separate file until a second source supports them. Last month, for example, a school register confirmed that a girl in a class portrait was the head teacher's daughter.",
        gloss: "听流程时把动词按顺序串起来。retain 指保留，confirm 指证实。注意同一张照片的研究版本和公开版本有何差别。",
        questions: [
          quiz("Why record the sequence of items in a box?", ["To preserve clues about their relationship", "To estimate the total scanning time", "To sort them by size"], 0, "夹在照片之间的字条可能揭示联系，改变顺序会丢失线索。"),
          quiz("What is made available online?", ["The paper original", "A reduced version of the scan", "Only the back of each picture"], 1, "a smaller copy 对应 reduced version，原始扫描件另行保存。"),
          quiz("When can a proposed identity be treated as confirmed?", ["When a visitor supplies a name", "After a month has passed", "When other evidence supports it"], 2, "建议要等第二个来源印证，校方名册就是其中一例。")
        ]
      },
      {
        title: "实习项目的隐形门槛",
        text: "Our careers office noticed that relatively few students who lived off campus were applying for museum internships. The obvious explanation seemed to be the journey. Yet when we interviewed students, most said the museum was closer to home than the university was. The real difficulty, they told us, was the requirement to attend five mornings a week. Several had paid jobs with shifts that changed every Monday. The museum agreed to try a different arrangement. Interns could complete the same number of hours over two full days and choose those days a week in advance. Applications from commuters doubled that term. Was flexibility responsible? Possibly. The museum had also begun covering travel expenses for the first time. To separate the two effects, we plan to compare departments that offer identical travel allowances but different scheduling options. We will also track how many interns finish the placement.",
        gloss: "比较最初解释、访谈发现和后续验证。commuters 是通勤者，allowances 指补贴。听到 possibly 后，留意还存在什么解释。",
        questions: [
          quiz("Which requirement did the students identify as the main difficulty?", ["Living near the museum", "Attending five mornings a week", "Having previous museum experience"], 1, "受访者明确指出每周五个上午都要到岗是主要困难。部分学生还有排班不固定的工作。"),
          quiz("What remained unchanged during the trial?", ["The total hours required", "Travel funding", "The number of days on site"], 0, "实习生可把相同的总时数集中在两天完成。"),
          quiz("What will the next comparison hold constant?", ["How many students apply", "Which days interns work", "The amount of travel support"], 2, "不同部门提供相同交通补贴，以便单独观察排班选择的影响。")
        ]
      },
      {
        title: "用门禁记录衡量需求",
        text: "Suppose a university wants to decide whether to keep its library open after midnight. Its first piece of evidence is a set of entry records. At a glance, the case for closing early looks strong. In a typical week, fewer than twenty people enter the building between midnight and two. What the records fail to reveal is how many students are still inside. When we counted occupied seats shortly after midnight, we found over a hundred readers, most of whom had arrived before ten. We then tried to establish whether these readers had somewhere else to work. An online poll attracted hundreds of responses, overwhelmingly in favor of longer hours. The difficulty was that a student campaign for late opening had circulated the link among its supporters. To reach a wider range of users, we approached every tenth person leaving the building at different times of day. Even that method has a blind spot. Students who have stopped coming because the current hours are inconvenient have no chance of being selected. Our final recommendation was to include a question in a survey sent to the entire student body.",
        gloss: "先判断每组数据回答了什么问题。entry 指进入，occupied seats 指实际有人坐的座位。blind spot 比喻调查遗漏的人群。",
        questions: [
          quiz("What did counting seats reveal?", ["Entries were recorded twice.", "Most readers came in after midnight.", "Many earlier arrivals stayed late."], 2, "凌晨在馆人数远高于新入馆人数，很多人十点前就来了。"),
          quiz("Why might the poll overstate support for longer hours?", ["Campaigners shared the link among their supporters.", "Responses were limited to staff.", "The poll ran only at night."], 0, "倡议延长开放时间的团体在支持者中转发链接，这可能让支持者在样本中占比偏高。"),
          quiz("Who had no chance of being selected for the exit interviews?", ["Occasional daytime visitors", "Students who stopped visiting because of the opening hours", "Visitors without internet access"], 1, "只在出口采访，因开放时间不合适而不再来馆的学生就没有被抽到的机会。")
        ]
      }
    ],
    speak: [
      {
        title: "用三句话介绍自己",
        prompt: "What is your name? Where are you from? What do you like doing?",
        target: 15,
        tip: "把自己的信息放进三个句型。I'm …（我是……），I'm from …（我来自……），I like …（我喜欢……）。先逐句读，再连起来说。",
        sample: "Hi, I'm Lin. I'm from Chengdu, a city in China. I like taking photos of my friends and my dog.",
        check: ["说了姓名、家乡和一项爱好", "在每句话结束时稍作停顿", "说清了 I'm 和 I 的区别"]
      },
      {
        title: "我的学习时间",
        prompt: "When do you usually study English? What do you do then?",
        target: 20,
        tip: "用 I usually … 说习惯。试着把动作按顺序分成两步，先说 first，再说 then。",
        sample: "I usually study English after dinner. First, I listen to a short story on my phone. Then I read it out loud. I do this for about twenty minutes every evening.",
        check: ["交代了学习时间", "用了两个具体动词描述学习过程", "把 usually 放在实义动词前"]
      },
      {
        title: "想加入的社团",
        prompt: "Which club would you like to join at college? Why?",
        target: 25,
        tip: "I'd like to join … 可以表达愿望。用 because 接一个原因，再补充一个想和社友一起做的活动。",
        sample: "I'd like to join a photography club because I love taking pictures, but I don't know much about light. I'd like to go on a walk with other students and see how they take photos of the same street.",
        check: ["说明了想加入哪个社团", "解释了一个与自己有关的理由", "说清了想参加的具体活动"]
      },
      {
        title: "理想的宿舍",
        prompt: "Would you prefer to live alone or share a room at university? Tell me why and describe one possible difficulty.",
        target: 30,
        tip: "先用 I'd prefer to … 表态，再用一件日常小事解释。用 One problem is … 引出一个可能的困难。",
        sample: "I'd prefer to share a room, especially in my first year. I'm a bit shy, and having someone to go to breakfast with would make the first few weeks easier. One problem is that I get up very early. I'd probably need a quiet alarm so I wouldn't wake my roommate.",
        check: ["开头直接说了自己的选择", "用日常情景说明理由", "提到了这种选择可能带来的困难"]
      },
      {
        title: "一次团队合作",
        prompt: "Tell me about a time you worked in a team. What did you do, and how did the project turn out?",
        target: 40,
        tip: "先想三个关键词，如 concert、posters、tickets。把背景压缩到一句，给自己的行动和结果多留时间。",
        sample: "Last spring, three classmates and I put on a small concert to raise money for our school band. I was in charge of selling tickets. At first I put posters up around school, but hardly anyone stopped to read them. So I asked the band to play one song in the lunch hall. People came over to listen, and by the end of lunch we'd sold nearly all the tickets.",
        check: ["说清了团队目标和个人职责", "用过去时描述了主要行动", "用一个细节说明了结果"]
      },
      {
        title: "通勤方式的变化",
        prompt: "How did you travel to school as a child? How do you get around now? What made you change?",
        target: 45,
        tip: "用 I used to … 对照 These days I …。比较两种交通方式时，用一次真实体验说明转变的原因。",
        sample: "I used to walk to school with my grandfather. It took us about ten minutes, unless we stopped at the bakery, which we often did. These days I get around by bike. My classes are spread across two campuses, and there's a riverside path that connects them. I tried taking the bus for the first month, but I had to change buses downtown. On a bike I can leave after breakfast and still get to my first class on time.",
        check: ["过去和现在各举了一例", "解释了为何改变出行方式", "在时间转换处有自然停顿"]
      },
      {
        title: "一件难忘的展品",
        prompt: "Describe something you saw in a museum or at an exhibition. Say where you saw it, what it looked like, who was with you and why you remember it.",
        target: 60,
        tip: "练习口语 Part 2。准备一分钟，只记地点、物件、人物和感受的关键词。忘了物件名称时，可以先描述它的形状和用途。",
        sample: "A few months ago, my cousin took me to a small transport museum near the station. There was an old wooden ticket machine by the door. It was about the size of a shoe box, with a brass handle on one side and little black numbers along the top.\n\nMy cousin knew exactly what it was because our grandmother used to work on a bus. Apparently she carried one of these machines around all day. A volunteer let us turn the handle, and a tiny pink ticket came out. I still have it in my wallet. Whenever I see it, I try to imagine my grandmother doing that hundreds of times a day on a moving bus.",
        check: ["覆盖了题目中的四个提示", "用大小、颜色或材质描述物件", "结尾解释了它对自己的意义"]
      },
      {
        title: "改变一个小习惯",
        prompt: "Describe a habit you changed to waste less. Explain what you used to do, what made you change, how you did it and whether the change lasted.",
        target: 75,
        tip: "用一次意外发现作为故事转折。试试 I hadn't realized … until …（直到……我才发现……），再讲自己尝试的改法。",
        sample: "I used to buy a big bag of vegetables every Sunday. It felt like a healthy way to start the week, but I hadn't realized how much I was wasting until I moved out of my apartment last summer. There were three bags of carrots at the back of the fridge, all half full.\n\nIn the new place I started taking a photo of the fridge before I went shopping. The first few times, I still bought too much because I had no idea how many evenings I'd be home. So now I check my calendar as well. If I'm eating out twice, I plan for just five dinners.\n\nI've kept it up for six months. I still forget the photo occasionally, but I can't remember the last time I had to throw away a carrot.",
        check: ["用具体事件交代了转折", "说明了新习惯是怎样逐步形成的", "用现在完成时表达了持续至今的变化"]
      },
      {
        title: "课堂讨论的价值",
        prompt: "Practice three linked discussion questions. What can a discussion offer that a lecture cannot? Why might students stay silent? How could a teacher encourage participation?",
        target: 90,
        tip: "分三轮回答，每轮约 30 秒。每次先给判断，再补充原因或课堂实例。录音回听时检查三次开头是否过于相似。",
        sample: "In a discussion you get to hear how someone else understood the same material. In a history class, for example, two students might read the same letter and come away with very different views of the writer. Having to explain why you disagree makes you go back and examine the wording.\n\nAs for staying silent, I think timing has a lot to do with it. Some people need a moment to put a question into words, particularly if they're studying in a second language. By the time they're ready, the conversation has moved on.\n\nOne thing teachers can do is give everyone a minute to jot down an idea before anyone speaks. I'd then let students compare notes in pairs. If your partner finds your idea interesting, you're probably more willing to share it with the whole room. That said, I'd still give people the option of handing in a written question at the end.",
        check: ["分别回答了价值、障碍与办法", "用实例支撑了一个抽象观点", "提出的办法回应了前面提到的障碍"]
      },
      {
        title: "一张家庭照片",
        prompt: "Describe a photograph that matters to you. Say who took it, when and where it was taken, what it shows and why you would like to keep it.",
        target: 100,
        tip: "从照片中心说到背景，再跳出画面讲它的故事。描述画面可以用一般现在时，讲拍照当天的事时换成过去时。",
        sample: "The photo I'd save first is a fairly ordinary picture of our kitchen. My dad took it on a winter morning just before we moved out of our old house. I was about eight. In the middle of the picture I'm standing on a chair, trying to roll out some dough. You can see flour absolutely everywhere, including in my hair.\n\nWhat I like best is a detail in the background. There's a strip of paper taped to the wall beside the door, with little marks on it. My mother used to measure my height there every birthday. On moving day we meant to take the paper with us, but someone had already painted over it by the time we went back.\n\nFor years I thought we'd lost that record. Then, one evening, I was looking through Dad's photos on a bigger screen and noticed the marks. We could even read a couple of the dates. I've had the picture printed, and it hangs beside the door in my kitchen now.",
        check: ["交代了摄影者、时间与地点", "准确切换了画面描述与往事叙述的时态", "通过一个具体细节讲出了保留照片的原因"]
      },
      {
        title: "谁应该为实习买单",
        prompt: "Discuss these questions in turn. What can interns learn outside a classroom? Should every internship be paid? What could small organizations do if they cannot afford a full-time intern?",
        target: 110,
        tip: "模拟 Part 3 追问，按题依次回答。先用一个例子说明价值，再对报酬表态，最后处理小机构经费有限的例外。",
        sample: "One thing an internship can teach you is how to deal with a task that changes halfway through. In class, you generally know the deadline and what the teacher expects. At a newspaper, a story you spent all morning researching might get dropped at lunchtime. You have to work out what you can still use and explain the change to your editor.\n\nI do think interns should be paid for productive work. Take two students who are equally keen to work at that newspaper. If one has to earn enough to cover the rent, an unpaid summer position is effectively closed to them. Over time that could affect whose experiences get represented in the paper.\n\nFor a small organization, I'd look first at the size of the job. Could it offer one paid day a week for a specific project, like organizing a photo collection? Another option would be to share the cost with a local college. If neither is possible, I'd suggest inviting students in for an afternoon to watch how the team works. That would give them a taste of the profession without asking them to do weeks of work for free.",
        check: ["三个问题各有清晰的第一句回答", "通过比较说明了无薪实习的影响", "提出了可操作的替代安排并解释理由"]
      },
      {
        title: "一处值得改善的公共空间",
        prompt: "Describe a public place you would improve. Explain where it is, who uses it, what problem you have noticed and how your proposed change would help.",
        target: 120,
        tip: "按 Part 2 练习，准备一分钟再连续说一至两分钟。用具体见闻引出建议，结尾补一句如何判断改善是否有效。",
        sample: "There's a small public library across the street from the bus station in my neighborhood. It used to be a furniture store, so it's basically one very large room with high windows. In the mornings it's popular with people who work from home. Later in the day, quite a few schoolchildren come in to wait for their parents.\n\nI noticed the problem last winter when I was studying there for an exam. A couple of children were trying to solve a math problem together, and every few minutes someone would ask them to keep their voices down. In the end they took their books outside. It was freezing, and I remember thinking that they had just as much right to be comfortable as I did.\n\nWhat I'd like to do is turn the old storage room near the entrance into a group study space. It already has a window and a door, so the library could try it out with a few spare tables before spending money on new furniture. In the mornings, when there are fewer children around, people could use it for online meetings.\n\nAfter a month I'd ask the staff how often they still had to remind people to be quiet. I'd also talk to the children. If they were still sitting outside, we'd clearly have more work to do.",
        check: ["在两分钟内覆盖了全部提示", "用亲眼所见的场景解释了问题", "提出的改变兼顾不同使用者，并说明了预期效果"]
      }
    ],
    read: [
      {
        title: "读懂新生欢迎卡",
        text: "Welcome to Lake College! My name is Ben. I am your student guide. Meet me at the red door at nine. I have a map for you.",
        gloss: "student guide 是学生向导。两个 at 分别接地点和时间。Meet me … 表示“来……和我见面”。",
        questions: [
          quiz("Who is Ben?", ["A teacher", "A guide", "A doctor", "A driver"], 1, "Ben 自我介绍时说 I am your student guide。"),
          quiz("What does Ben have for you?", ["A bag", "A book", "A key", "A map"], 3, "I have a map for you 表示“我给你准备了一张地图”。")
        ]
      },
      {
        title: "课表里的时间线索",
        text: "Mia has an English class on Monday and Wednesday. It starts at ten and ends at eleven. After class, she eats lunch with Jo.\n\nOn Friday, Mia works in a café. She starts work at eight. Jo comes in for tea at nine.",
        gloss: "先圈出星期，再确定动作是谁做的。on 后接某天，at 后接具体钟点。it 在第一段代指 English class。",
        questions: [
          quiz("What does Mia do at ten on Wednesday?", ["She has English class.", "She buys tea.", "She starts work.", "She eats lunch."], 0, "周三和周一都有英语课，开课时间是十点。"),
          quiz("Who visits the café at nine on Friday?", ["Mia", "An English teacher", "Jo", "Mia's sister"], 2, "Jo 九点来喝茶，Mia 八点就开始上班了。")
        ]
      },
      {
        title: "报名周末社团",
        text: "The campus walking club meets by the lake every Saturday at ten. Our short walk takes one hour. The long walk takes three hours and ends at a farm.\n\nNew members must join the short walk first. Bring water and wear comfortable shoes. Both walks are free, but you need to put your name on the list by Thursday.",
        gloss: "must 表示必须，by Thursday 表示最迟周四。判断信息题中，True 是原文支持，False 是原文反驳，Not given 是信息不足。",
        questions: [
          fact("New members can choose the long walk for their first trip.", 1, "must join the short walk first 明确规定首次参加短途路线。"),
          fact("The club provides lunch at the farm for people on the long walk.", 2, "文章只说长途路线在农场结束，没有交代午餐安排。"),
          fact("There is no charge for either walk.", 0, "Both walks are free 表示两条路线都免费。")
        ]
      },
      {
        title: "合租公告中的条件",
        text: "A room is available in our house from August 15. The rent is $650 a month. That covers water and electricity. The three people in the house share a separate internet bill of $60 a month equally.\n\nThe campus bus stops outside our door on weekdays. On weekends the nearest stop is at the grocery store, a ten-minute walk away. If you want to see the room, send a message with two times that work for you. One of us will show you around.",
        gloss: "covers 在这里表示费用包含某项服务。separate 表示单独计算。先找总费用和分摊人数，再判断每个人实际要付多少。",
        questions: [
          quiz("How much does each person pay for internet per month?", ["$60", "$30", "$20", "$15"], 2, "每月网费共 60 美元，三人平摊，每人 20 美元。"),
          quiz("Where is the nearest campus bus stop on Sunday?", ["Outside the house", "At the grocery store", "By the library", "At the post office"], 1, "周日属于周末，公告注明周末最近的车站在杂货店，步行约十分钟。"),
          quiz("What should you include in a message asking to see the room?", ["A rent payment", "A campus map", "A copy of a bill", "Two possible viewing times"], 3, "two times that work for you 指两个你方便看房的时间。")
        ]
      },
      {
        title: "小组项目的署名规则",
        text: "Every team in the design course submits a single poster. The poster must carry the names of all team members, including anyone who worked on the research but did not draw or write on the poster itself.\n\nEach student also submits a short account of one decision the group made. Students can discuss the decision together, but they must write their accounts independently. Two people may describe the same event from different points of view.\n\nThe instructor uses these accounts to decide which questions to ask at the end of the poster session. The accounts receive written comments, although they do not count toward the final grade.",
        gloss: "account 在这里是“叙述”。注意 every team 和 each student 对应不同要求。允许讨论与独立写作可以同时成立。",
        questions: [
          fact("A student whose only contribution was research must be named on the poster.", 0, "including anyone who worked on the research 明确包含只负责调查的人。"),
          fact("Each student is required to describe a different event.", 1, "原文允许两个人从不同角度写同一件事。"),
          fact("The instructor sends comments within one week.", 2, "只说明会收到书面反馈，没有说明何时发出。")
        ]
      },
      {
        title: "自行车站的空位难题",
        text: "A. On a typical morning, students at Harbor College struggled to find a shared bike outside their residence halls. At the same time, students arriving at the science building often had nowhere to return one. The college owned more bikes than it had the previous year, yet complaints continued.\n\nB. Staff mapped the first three hours of each weekday. The most popular routes ran downhill from the dorms to the science building. In the afternoon many students took a bus back up the hill. By evening, rows of unused bikes stood outside the laboratories.\n\nC. For a month the college offered a credit toward the next ride to anyone returning a bike to a hilltop station after lunch. Morning complaints fell, although staff still had to move some bikes by truck on Friday nights.",
        gloss: "给段落找标题时，先用自己的话概括每段。credit toward the next ride 是下次骑行可以抵扣的金额。",
        questions: [
          quiz("Which heading best fits paragraph B?", ["Buying a larger fleet", "Reasons for an uneven distribution", "A new bus timetable", "The cost of vehicle repairs"], 1, "B 段解释了骑车下坡、乘车上坡为何导致车辆分布不均。"),
          quiz("Which action qualified a rider for a credit?", ["Taking a morning bus", "Leaving a bike at a lab", "Cycling to class before lunch", "Returning a bike to a hilltop station after lunch"], 3, "要同时满足午饭后和归还至山顶站两个条件。"),
          fact("The trial removed the need to transport bikes by truck.", 1, "still had to 表示试行后仍要用卡车转运一部分车。")
        ]
      },
      {
        title: "博物馆里的两套说明牌",
        text: "A city museum asked two teams to write labels for the same set of tools. One team began each label with a date, the name of the maker and a list of materials. The other opened with a question about everyday life. Beside a wooden box, for example, visitors were asked how they would keep milk cool without electricity. Both versions contained the same historical facts.\n\nThe museum displayed the two sets on alternate weekends. Observers noted how long visitors remained by each case and whether they spoke to a companion. People spent roughly the same amount of time in front of either version. Conversations, however, were more frequent when the label opened with a question.\n\nThe museum had hoped to find out whether visitors remembered more after their visit. Its original plan included a short telephone interview a week later, but too few people agreed to leave a number. The director therefore described the project as a study of behavior in the gallery.",
        gloss: "观察研究的原始目标和最终能回答的问题是否一致。alternate weekends 表示周末交替轮换，roughly 表示大约。",
        questions: [
          quiz("How did the two sets of labels differ?", ["In the accuracy of their dates", "In the tools selected", "In how they introduced each object", "In the historical facts included"], 2, "两组展品和史实相同，区别在于开头列资料还是提问题。"),
          quiz("What did observers notice when labels began with a question?", ["More frequent conversations", "Much longer visits to each case", "More weekend visitors", "Fewer family groups"], 0, "以问题开头的说明牌旁，参观者交谈更频繁。两组的停留时间大致相同。"),
          quiz("Why was the scope of the study narrowed?", ["The objects were moved.", "The labels were damaged.", "The director opposed interviews.", "Too few visitors offered contact details."], 3, "愿意留下电话号码的人太少，无法按原计划研究一周后的记忆。")
        ]
      },
      {
        title: "可重复使用的餐盒",
        text: "The student union gave every first-year student a reusable lunch box in September. By December, the dining hall had bought 40 percent fewer paper containers than it had during the previous autumn. A newsletter credited the giveaway with preventing thousands of items of waste.\n\nThat conclusion deserves a second look. Purchases tell us what entered the storeroom. To estimate how many containers left it, we also need to know how many were on the shelves at the start and end of each term. Last year, for instance, the manager placed a large order in August to take advantage of a discount. Some of that stock was still available in September.\n\nEven an accurate count of paper containers handed out would leave a question unanswered. A new seating area opened in October, making it easier to eat indoors from a washable plate. Some students who previously ordered food to take away may have changed where they ate. The next report should separate meals eaten in the hall from those carried away and record the type of container used for each.",
        gloss: "判断作者观点时，Yes 表示作者赞同，No 表示作者反对，Not given 表示作者没有表态。区分简报的主张与作者自己的推理。",
        questions: [
          view("The writer considers the fall in purchases sufficient proof of the giveaway's success.", 1, "作者质疑简报结论，指出采购量不足以说明实际使用量。"),
          view("Stock levels at the beginning and end of each term should be considered.", 0, "第二段明确提出需要掌握期初和期末库存。"),
          view("The writer believes the new seating area was too expensive.", 2, "作者讨论座位如何影响用餐地点，没有评判建设成本。")
        ]
      },
      {
        title: "复习中的熟悉感",
        text: "A. At the end of a study session, the most familiar page in a textbook can feel like the one a student knows best. A group of tutors at Elm College wanted to see whether this impression would survive a change of setting. They devised an exercise using a fictional transport network, so that no participant could draw on knowledge of a real city.\n\nB. Each student learned two routes of equal length. For one route, the student examined a map for six minutes. For the other, the student spent three minutes studying a map and three minutes drawing the route from memory. The tutors varied which route was assigned to each method. Before leaving, participants predicted which journey they would find easier the following day. Most chose the route they had viewed for six uninterrupted minutes.\n\nC. The next morning, students were given blank maps with only the starting points marked. They reproduced more correct turns on the routes they had previously drawn. When asked to recognize street names on a list, however, they performed equally well for both routes.\n\nD. The tutors noted a feature of the exercise that complicated the interpretation of these findings. Reconstructing a route during the study session was remarkably similar to the first task on the final test. To explore whether the advantage extended to a different activity, they proposed asking a new group to give spoken directions to a partner.",
        gloss: "先找到预测，再核对实际测试。reproduce 是凭记忆重现，recognize 是从给出的选项里认出。注意最后一段中哪些实验尚在提议阶段。",
        questions: [
          quiz("Why did the tutors invent a transport network?", ["To allow for local road closures", "To remove a possible advantage from prior knowledge", "To shorten one route", "To avoid asking students to draw"], 1, "A 段说虚构城市可以排除熟悉真实城市带来的优势。"),
          quiz("How did the results compare with most students' predictions?", ["Both tests favored continuous viewing.", "Both tests favored drawing.", "Only street recognition favored continuous viewing.", "Drawing helped with turns despite students favoring continuous viewing."], 3, "学生预测连续看图更有利，但画过图的路线转弯正确率更高，街名识别两者相当。"),
          quiz("What issue would the proposed speaking task investigate?", ["Whether the benefit transfers to another type of task", "Whether partners prefer longer routes", "How much time drawing takes", "How many students know the city"], 0, "D 段指出练习与测试很相似，换成口头指路可以检验优势是否能迁移。")
        ]
      },
      {
        title: "谁能为历史照片命名",
        text: "When the North Street Archive put its first collection of photographs online, it invited the public to identify the people in them. The results looked impressive. Within a month, volunteers had attached names to nearly half the faces in the collection. An exhibition catalogue was already in preparation when two families claimed the same woman as a relative and supplied different names.\n\nOne family pointed to a handwritten caption on the back of a print. The other sent a newspaper clipping bearing what appeared to be an identical photograph. Further investigation revealed that the newspaper had printed the picture twice, publishing a correction the second time. The clipping came from the first edition. A copy of the correction settled this particular dispute in favor of the handwritten caption.\n\nThe episode led the archive to revise its procedures. Volunteers are now asked to describe how they arrived at an identification. The archive displays this explanation alongside the proposed name, with a record of subsequent amendments. A reader can therefore distinguish a name supplied by someone who attended the event from one copied from a later publication. Where accounts conflict, both remain visible until the disagreement can be resolved.\n\nPublishing uncertainty has a cost. A teacher looking for a short, unambiguous caption for a classroom slide may have to read several accounts. Yet those competing accounts can be a resource in their own right. A history class can trace a claim back to its source, examine why it once appeared convincing and consider what additional evidence might alter the conclusion.",
        gloss: "留意指代和证据的先后顺序。caption 是图片说明，clipping 是剪报，amendment 是修订。最后一段先承认不便，再解释教学价值。",
        questions: [
          quiz("What resolved the disagreement between the families?", ["A new photograph", "An interview with the woman", "A correction in a later edition", "A date on the original print"], 2, "第二次刊登时的更正解决了争议，支持照片背后的手写说明。"),
          fact("The archive now removes all disputed names while investigations continue.", 1, "both remain visible 明确表示争议解决前两种说法都会保留。"),
          quiz("What educational value does the writer see in conflicting accounts?", ["They allow students to evaluate the basis of a claim.", "They make slide preparation quicker.", "They reduce the need for historical sources.", "They establish that family memories are always reliable."], 0, "结尾强调追溯来源、审视一项说法为何可信以及何种证据会改变结论。")
        ]
      },
      {
        title: "如何衡量实习的回报",
        text: "A. A university brochure reports that graduates who completed an internship found their first job six weeks sooner, on average, than classmates who did not. The statement may describe the experience of the graduates surveyed quite accurately. The difficulty arises when a prospective student reads it as a prediction of how much sooner a placement will help that particular student find work.\n\nB. Consider the process of obtaining a placement. Candidates may have to prepare a portfolio, approach employers and respond to questions at an interview. A student who has already mastered these skills may be more likely to secure an internship and, later, a permanent job. If the comparison ignores this possibility, it may attribute to the placement an advantage that existed before the placement began.\n\nC. A faculty adviser suggested following applicants to a particularly popular summer program. The employer screened candidates against published requirements. Places were then distributed by lottery among those who qualified. Comparing successful and unsuccessful participants in this draw would avoid giving the most polished applicants an automatic advantage. The conclusions would still apply most directly to students who met the initial requirements and chose to apply.\n\nD. There is also a question of what counts as a desirable outcome. A chemistry student might discover during a placement that routine laboratory work holds little appeal and decide to pursue a teaching qualification. Such a graduate might take longer to enter paid employment while having gained something of considerable value. A follow-up interview about how career plans developed could reveal changes that a single employment date would conceal.",
        gloss: "区分数据描述和因果推断。portfolio 是作品集，by lottery 是通过抽签。想想抽签能解决哪些差异，以及获得申请资格的人能代表谁。",
        questions: [
          quiz("What concern about the internship comparison is raised in paragraph B?", ["Graduates may have forgotten when they started work.", "Employers may have withdrawn placements.", "Students may prefer permanent jobs.", "Existing skills could help students get both an internship and a job."], 3, "求职能力同时影响获得实习和找到正式工作，可能造成原有优势被误算为实习效果。"),
          quiz("Which group would the suggested comparison represent most directly?", ["All graduates nationwide", "Eligible students who applied", "Employers offering places", "Students who failed the initial screening"], 1, "C 段末句限定了适用范围，指主动申请且符合条件的学生。"),
          quiz("What is the purpose of the chemistry example?", ["To challenge the value of paid work", "To compare two training costs", "To illustrate a benefit missed by a measure of speed", "To recommend teaching to all science students"], 2, "化学专业学生借实习明确了自己的方向，这种收益无法用多快找到工作来体现。")
        ]
      },
      {
        title: "给图书馆的安静定价",
        text: "A university considering how to divide its library budget faces a deceptively simple question. Which spaces are most valuable to students? At Westbridge, the committee responsible for a renovation calculated the cost of maintaining each room and divided that figure by the number of visits recorded at its door. A room attracting a steady stream of visitors appeared economical. By this measure, a quiet reading room on the top floor was the most expensive space in the building.\n\nBefore approving a proposal to turn it into a café, the committee agreed to a second calculation. For one week, observers recorded the number of occupied seats at regular intervals. Combining these observations gave them an estimate of the total hours students spent in each room. The quiet room, where a visitor might stay for an entire afternoon, now appeared considerably cheaper per hour of use than the entrance lounge, where students often paused for a few minutes between classes.\n\nIt would be tempting to declare the second calculation superior and move on. Yet a brief visit may serve an important purpose. A commuter who needs to print an assignment before catching a train may gain little from spending another hour in the building. Indeed, a shorter visit could indicate that the service works particularly well. Rewarding every room for keeping people there longer would give the staff responsible for printing a peculiar incentive.\n\nThere is a further difficulty with basing decisions entirely on present use. Students who rely on quiet space may stay away when they expect every seat to be occupied. A count taken inside the room can establish that it is full. It tells us little about the number of people who considered using it and went elsewhere. Conversely, an almost empty room can be worth maintaining if it accommodates a need that arises infrequently and cannot easily be met elsewhere.\n\nThe committee should begin by stating what each space is meant to achieve. For the printing area, it could then measure how often students complete a job within five minutes. For the quiet room, it could ask students seeking a seat whether they found one. Costs would still matter, but a comparison would at least relate expenditure to the service students hoped to obtain.",
        gloss: "练习定位作者立场。先区分“每次到访成本”和“每使用一小时成本”，再找作者对两种指标的保留意见。incentive 指影响行为的激励因素。",
        questions: [
          view("The writer thinks that maximizing the duration of every library visit would improve all services.", 1, "打印服务越快完成可能越好，作者据此反对所有空间都追求长时间停留。"),
          view("The writer believes a rarely used room may still deserve funding.", 0, "第四段末句认为某些需求虽然少见，但难以在别处满足，因而仍有保留价值。"),
          view("The writer regards the proposed café as more expensive to operate than the entrance lounge.", 2, "文中没有比较咖啡馆与入口休息区的运营成本，也没有给出作者对此的判断。")
        ]
      }
    ],
    write: [
      {
        title: "给新同学的自我介绍",
        prompt: "Write three sentences for a new classmate. Give your name, say where you are from and mention one thing you like.",
        target: 15,
        tip: "用 My name is …、I am from … 和 I like … 各写一句。英文句首、姓名和地名都要大写。",
        sample: "My name is Mei. I am from Shanghai. I like reading stories about animals and drawing pictures.",
        check: ["每句话都有主语和动词", "姓名、地名和 I 使用了大写", "三句话结尾都有英文句号"]
      },
      {
        title: "我的一天",
        prompt: "Describe a typical weekday. Include a morning activity, an afternoon activity and one thing you do in the evening.",
        target: 25,
        tip: "用一般现在时描述习惯。具体时间前用 at，上午、下午和晚上可写 in the morning、in the afternoon、in the evening。",
        sample: "I get up at seven and walk to school in the morning. In the afternoon, I play tennis with my friends. I read a book in the evening.",
        check: ["写到了早中晚三个时段", "动词使用一般现在时", "检查了 at 和 in 后的时间表达"]
      },
      {
        title: "邀请同学一起参加活动",
        prompt: "Invite a classmate to a campus event. Say when and where to meet, what you will do and what your classmate should bring.",
        target: 35,
        tip: "先用 Would you like to …? 发出邀请。补上时间、地点和活动安排，最后用 Please bring … 提醒对方。",
        sample: "Hi Alex,\n\nWould you like to join the photo walk on Saturday? Let's meet at the library entrance at ten. We will take pictures of the old buildings by the river. Please bring a camera or a phone.\n\nMei",
        check: ["邀请句末使用了问号", "说明了见面的时间和具体地点", "写清了活动和需要携带的物品"]
      },
      {
        title: "询问校外住房",
        prompt: "A room is advertised near your college. Write to the owner. Say when you want to move in, ask about two costs and suggest a time to view the room.",
        target: 45,
        tip: "这是留学生活短写。Could you tell me …? 后的间接问句用陈述语序，如 how much the rent is。最后提出一个看房时间。",
        sample: "Dear Ms Green,\n\nI saw your notice about the room near Lake College. I would like to move in on August 20. Could you tell me how much the monthly rent is and whether it includes electricity? Would it be possible to see the room this Friday afternoon?\n\nBest wishes,\nLin",
        check: ["说明了计划入住日期", "礼貌询问了两项费用", "提出了具体看房时间，并检查了间接问句语序"]
      },
      {
        title: "写出有例子的观点段",
        prompt: "Which helps you learn more, working alone or working with a group? Write one paragraph. State your choice and use a specific experience to explain it.",
        target: 60,
        tip: "第一句只写一个中心观点。接着描述一次经历，最后用一句话说明这次经历怎样支持观点。",
        sample: "I learn more when I work with a group because other people notice gaps in my explanations. Last week, I showed two classmates how to solve a math problem. One asked why I had chosen a particular formula. I could use it, but I could not explain my choice. Finding an answer to her question helped me understand when the formula actually applies.",
        check: ["开头明确选择了个人或小组学习", "例子中有具体动作和结果", "最后一句说明了例子与观点的关系"]
      },
      {
        title: "用数字比较出行方式",
        prompt: "Write a short comparison of these fictional survey results. Main way of getting to campus in 2020 and 2025 respectively — bus 50% and 35%, bicycle 20% and 40%, walking 30% and 25%. Highlight the biggest change and the most popular choice in each year.",
        target: 80,
        tip: "这是图表写作分段练习。先列出两年的第一名，再比较变化幅度。由 20% 升到 40% 表示增加 20 个百分点，英语用 percentage points。",
        sample: "The survey shows a shift from bus travel to cycling between 2020 and 2025. In 2020, half of the students took the bus, making it the most common way to get to campus. Five years later, cycling ranked first. Its share doubled from 20% to 40%, the largest change among the three options. Over the same period, the proportion traveling by bus fell by 15 percentage points to 35%. Walking also became less common, dropping from 30% to 25%. By the end of the period, walking had replaced cycling as the least popular option.",
        check: ["分别指出了两个年份最普遍的方式", "用准确数字说明了变化最大的项目", "正确区分了百分比和百分点，没有猜测原因"]
      },
      {
        title: "给两种展览方式作比较",
        prompt: "Some museums offer guided tours. Others let visitors explore on their own. Compare the two approaches and explain which you would recommend for a group of first-year art students.",
        target: 100,
        tip: "围绕同一参观目标比较两种方法。写完各自优点后，联系大一艺术生的具体需要给出选择。",
        sample: "A guided tour can help new art students notice details they might otherwise miss. For example, a guide could point out how a painter used light to draw attention to a small figure in a crowded scene. The students could then look for the same technique in another painting.\n\nExploring independently gives visitors time to develop their own interests. Someone interested in color could spend half an hour studying a single landscape. For a first visit, however, I would recommend a guided tour. New students may find it easier to explore on their own once they have learned a few useful questions to ask about a painting.",
        check: ["说明了两种参观方式各自的优点", "至少使用了一个具体的展品例子", "推荐意见针对大一学生，并给出了理由"]
      },
      {
        title: "从食物浪费写到解决方案",
        prompt: "A university dining hall throws away a large amount of cooked food each evening. Explain one likely cause, propose a practical solution and describe how staff could check whether it works.",
        target: 125,
        tip: "写两个相连的段落。第一段把原因讲清楚，第二段的措施应直接应对这一原因。最后给出可衡量的效果指标。",
        sample: "One likely cause of waste is the difficulty of predicting demand late in the day. If staff prepare the same amount of food every evening, a popular event elsewhere on campus may leave the kitchen with dozens of extra meals. By closing time, there may be nobody left to buy them.\n\nThe dining hall could invite students to reserve dinner through the campus app before noon. Staff could use the bookings to plan the main batch and prepare smaller quantities later for students who arrive without a reservation. To test the system, the manager could weigh the cooked food left in the kitchen each night for a month before and after the change. Comparing waste per meal sold would help account for differences in attendance. Staff should also record how often dishes sell out early.",
        check: ["原因与剩餐产生的过程相连", "措施说明了谁在何时做什么", "提出了可比较的指标，同时考虑了供应不足的风险"]
      },
      {
        title: "Task 1 · 自习时间分配",
        prompt: "The table gives the average hours per week that students at a fictional college spent studying independently in three locations. Summarize the main features and compare the figures where relevant. Write at least 150 words.\n\nYear | Library | Home | Study center\n2015 | 8 | 5 | 2\n2020 | 6 | 7 | 2\n2025 | 5 | 8 | 5",
        target: 150,
        tip: "建议用 20 分钟。先说明指标、单位和年份，再概述主要趋势。可以把图书馆和家里放在一段对照，最后单独写自习中心和总时长。",
        sample: "The table compares the average amount of time students at one college spent on independent study each week in the library, at home and in a study center in three different years.\n\nOverall, home replaced the library as the main location for independent study. The combined weekly total for all three locations remained unchanged over the first five years and then rose in the second half of the period.\n\nIn 2015, students spent eight hours a week in the library, three hours more than they spent at home. By 2020, the position had reversed, with seven hours of study at home compared with six in the library. In 2025, the figures for these two locations were the exact reverse of those recorded in 2015.\n\nTime spent in the study center stayed at two hours per week in both 2015 and 2020. It then increased to five hours in 2025, matching the figure for the library. This rise accounted for the entire increase in total weekly study time from 15 to 18 hours.",
        check: ["有独立概述，指出了主要学习地点的变化", "比较时同时交代了年份、数字与小时单位", "仅依据表中信息写作，正文达到 150 词"]
      },
      {
        title: "Task 1 · 照片数字化流程",
        prompt: "The flow chart outlines how a community archive makes donated photographs available online. Describe the process in your own words, including what happens if a scan fails inspection. Write at least 150 words.\n\nReceive photographs → Assign each a unique number → Scan front and back → Check image quality\nFail → Adjust scanner settings → Repeat scanning and inspection\nPass → Save full-size files → Add dates and locations supplied by donor → Create smaller copies → Publish copies online\nAfter approval, paper originals go into numbered storage boxes.",
        target: 165,
        tip: "建议用 20 分钟。考试题要求至少 150 词，本次练习目标是 165 词。概述起点、终点和返工分支，再按顺序叙述。无需解释图中没有给出的原因。",
        sample: "The diagram illustrates the procedure a community archive follows to produce an online collection from photographs donated by members of the public.\n\nOverall, each photograph is identified individually before it is scanned. A quality check determines whether the scanning stage has to be repeated. By the end of the process, the archive has stored the original photographs and published small digital copies.\n\nOn arrival at the archive, every photograph is given a unique number. Both sides of the photograph are then scanned, and the resulting images are inspected. If the images fail to meet the required standard, the scanner settings are adjusted. The photograph is scanned again and the new images undergo the same inspection. This cycle continues until the images are approved.\n\nFollowing approval, the paper photographs are placed in numbered storage boxes. The full-size digital files are saved, and information about dates and locations is added using details provided by the donor. Finally, smaller versions of the images are produced. These copies are the versions made available to the public on the archive's website.",
        check: ["概述了流程的起点、产出和质检环节", "清楚说明了未通过质检时如何返回上一步", "区分了纸质原件、完整文件和公开副本的去向"]
      },
      {
        title: "Task 2 · 大学是否应强制实习",
        prompt: "Some people think every university student should complete a work placement before graduating. Others believe students should be free to choose whether to do one. Discuss both views and give your own opinion. Support your answer with reasons and examples. Write at least 250 words.",
        target: 250,
        tip: "建议用 40 分钟。审题时圈出 every 和 free to choose。分别解释两方最有力的理由，再用具体情形说明自己的判断。",
        sample: "A period of work experience can help students decide how to use their qualifications. While there are good reasons to include placements in some degree programs, I believe most students should be able to choose how they gain practical experience.\n\nSupporters of a compulsory placement argue that every graduate should have the opportunity to test classroom knowledge in a workplace. An engineering student may be able to design a bridge on paper, for example, yet have little idea how a construction team responds when materials arrive late. Working alongside experienced staff gives students a chance to observe such decisions and ask questions. A requirement can also encourage universities to find positions for students who have no professional contacts of their own.\n\nThose who favor a choice point out that students arrive at university with very different responsibilities. A student who already manages a local shop while studying business may have considerable experience of supervising staff and dealing with customers. Leaving that job to complete a short placement elsewhere could mean losing income and gaining few new skills. For this student, investigating a problem at the shop under a lecturer's supervision might be a more useful exercise.\n\nIn my view, universities should identify the practical skills a course is intended to develop and offer several ways to demonstrate them. Where students must perform particular tasks under professional supervision, as in classroom teaching, a placement is a reasonable condition of graduation. In other subjects, a workplace project or an assessment of existing experience could meet the same objective. This approach would preserve the educational value of practical work while giving students a meaningful choice.",
        check: ["讨论了强制与自主选择两方理由", "自己的立场前后一致，并说明了适用条件", "每个主要理由都有解释或实例，正文达到 250 词"]
      },
      {
        title: "Task 2 · 校园空间如何分配",
        prompt: "Universities with limited budgets should put all available funding for new study spaces into rooms for group work, even if this means providing no additional quiet areas. To what extent do you agree or disagree? Explain your position with reasons and examples. Write at least 250 words.",
        target: 260,
        tip: "建议用 40 分钟。考试题要求至少 250 词，本次练习目标是 260 词。注意 all 和 new，题目讨论的是新增空间的经费。可以承认小组空间的价值，再判断是否应投入全部资金。",
        sample: "Group assignments have created a demand for places where students can talk without disturbing others. I support investing in such rooms, but I disagree with committing the entire budget for new study spaces to them. A university should consider which students have the fewest alternatives when a suitable seat is unavailable.\n\nThere is a strong case for providing dedicated rooms for collaboration. A team preparing a presentation needs to rehearse aloud, check the timing and agree on changes to the slides. Doing this in an open library can disrupt dozens of nearby readers. A single enclosed room could serve several teams in one afternoon while making the surrounding space more useful to everyone else. Where groups currently have nowhere to meet, building a few such rooms should be a priority.\n\nHowever, access to a quiet desk can determine whether some students are able to study at all. Consider a commuter who shares a bedroom with two younger children and has a long break between lectures. The hours spent on campus may be the only time available for reading a difficult article without interruption. If the silent section is already full by midmorning, spending every additional dollar on group rooms leaves that student with the same problem.\n\nBefore allocating funds, I would ask universities to record unsuccessful room bookings and survey students who leave the library without finding a suitable desk. The results could guide the division of space. Some enclosed rooms could even be reserved for quiet individual work during examination periods, when demand may change.\n\nIn short, collaboration deserves investment, but the balance should reflect how well existing facilities meet different needs. An exclusive commitment to group work would prevent universities from responding to clear shortages of quiet space.",
        check: ["明确回应了是否把全部新增经费给小组空间", "至少有一个充分展开的理由和具体情境", "检查了段落衔接、主谓一致与拼写，正文达到 250 词"]
      }
    ]
  };
})();
