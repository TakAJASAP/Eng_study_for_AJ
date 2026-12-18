// A fictional campus story. Each turn continues from the best response above it.
window.adventures = [
  {
    title: "迎新袋里的蓝车票",
    place: "Welcome Desk",
    role: "迎新志愿者米娅",
    mission: "你叫陈临，姓陈（Chen），名临（Lin）。你刚到美国的雪松学院，住在 Cedar Hall。请先报到，再问清去图书馆的路。",
    turns: [
      {
        q: "Welcome! Let's find your name on the list. What's your last name?",
        zh: "欢迎！我们来名单上找找你的名字。你姓什么？",
        options: ["My last name is Lin.", "It's Chen. C-H-E-N.", "My first name is Lin."],
        answer: 1,
        why: "last name 和 family name 都指姓。你的姓是陈（Chen），所以回答 Chen。临（Lin）是你的 given name。姓名顺序会随登记方式变化，不能只看哪个词写在后面。"
      },
      {
        q: "I have two students named Chen. Which hall are you in?",
        zh: "名单上有两位姓陈的同学。你住哪栋宿舍楼？",
        options: ["I'm in Cedar Hall.", "I'm at Cedar College.", "I'm going to the library."],
        answer: 0,
        why: "这里的 hall 指宿舍楼。I'm in Cedar Hall 说明了你的住处，学院名无法帮米娅区分两位学生。"
      },
      {
        q: "Here you are! There's a little blue bus ticket in your welcome bag. The library has a map of the old route.",
        zh: "找到你了！迎新袋里有张蓝色小车票。图书馆里有这条老线路的地图。",
        options: ["How old is the library?", "How much is a bus ticket?", "How do I get to the library?"],
        answer: 2,
        why: "How do I get to …? 用来问路。how old 问年头，how much 在这里问票价。"
      }
    ],
    phrase: "How do I get to the library?",
    meaning: "去图书馆怎么走？",
    transfer: "把目的地换成学生中心 the student center，问一遍路。"
  },
  {
    title: "七点，还是七路",
    place: "College Library",
    role: "图书管理员本",
    mission: "顺着米娅指的路到了图书馆。票面上有猫头鹰和数字 7。找一张 1980 年代的线路图。先不猜是时间还是站号，用开放式问题问清 7 代表什么，再问能否拍照。",
    turns: [
      {
        q: "Looking for a bus map? We have maps from the eighties and a new one for this year.",
        zh: "要找公交图吗？我们有八十年代的地图，还有一张今年的新图。",
        options: ["Could I see the map for this year?", "Could I see a map from 2008?", "Could I see one from the eighties?"],
        answer: 2,
        why: "the eighties 在这里指 1980 年代。one 代替前面提过的 a map，避免重复。"
      },
      {
        q: "Here's a map from 1986. The owl means it's a night bus. What else would you like to know?",
        zh: "这是 1986 年的地图。猫头鹰表示夜班车。你还想知道什么？",
        options: ["What does the seven stand for?", "Does it leave at seven?", "Where is stop seven?"],
        answer: 0,
        why: "What does … stand for? 直接询问符号的含义。后两句已经把 7 猜成了时间或站号。"
      },
      {
        q: "It's the route number. See that line to the lake? The map has to stay here, I'm afraid.",
        zh: "那是线路编号。看到通往湖边的线了吗？很抱歉，地图得留在这里。",
        options: ["Can I check it out overnight?", "May I take a photo of it?", "Do you have a photo of the lake?"],
        answer: 1,
        why: "May I …? 用于礼貌地请求许可。take a photo of it 指拍下地图，check it out 在图书馆指办理外借。"
      }
    ],
    phrase: "What does it stand for?",
    meaning: "它代表什么意思？",
    transfer: "地图上还出现了字母 P。试着询问这个字母代表什么。"
  },
  {
    title: "湖边消失的车站",
    place: "Campus Photo Club",
    role: "摄影社社长佐伊",
    mission: "馆员本允许你拍下地图，原件不能带走。你已将照片存在手机里。你想和摄影社去找旧站牌。周六下午一点你有课，要赶上上午的短途组，确认集合地点和要带的东西。",
    turns: [
      {
        q: "We're walking to the lake on Saturday. The short walk ends at noon. The long one ends at two. Which works for you?",
        zh: "周六我们去湖边。短途组中午十二点结束，长途组两点结束。你适合哪一组？",
        options: ["The short one. I have class at one.", "The long one. I'll be free after one.", "Either one. My class ends at one."],
        answer: 0,
        why: "课在一点开始，十二点结束的短途组才合适。Which works for you? 在问哪个安排对你方便。"
      },
      {
        q: "Great. We'll meet outside the bookstore at nine and walk past the gym at nine fifteen.",
        zh: "好。我们九点在书店外集合，九点十五分经过体育馆。",
        options: ["So, inside the bookstore at nine?", "So, outside the gym at nine?", "So, outside the bookstore at nine?"],
        answer: 2,
        why: "复述时同时核对时间和地点。outside 表示在外面，walk past the gym 说明体育馆只是途中经过的地方。"
      },
      {
        q: "Exactly. A phone is fine for pictures. Could you bring that map so we can find the old stop?",
        zh: "没错。用手机就能拍照。你能带上地图，让我们找找老车站吗？",
        options: ["Sure. I'll borrow the original.", "Sure. I've got a photo of it on my phone.", "Sure. I'll take a photo of the stop."],
        answer: 1,
        why: "上关的地图不能外借，手机里已经有照片。I've got … 表示手头就有；给车站拍照要等找到它之后。"
      }
    ],
    phrase: "Which works for you?",
    meaning: "哪一个安排对你方便？",
    transfer: "给同伴两个集合时间，周六早上九点或十点，再问对方哪个合适。"
  },
  {
    title: "猫头鹰留下的箭头",
    place: "Lakeside Kiosk",
    role: "湖边报亭店主露丝",
    mission: "车站不见了，报亭墙上却有一只铁猫头鹰。问问露丝以前在哪里等车，核对箭头的方向，再征求录音许可。",
    turns: [
      {
        q: "I used to take the number seven home after my shift. Are you looking for the old stop?",
        zh: "我以前下班后常坐七路车回家。你们在找老站点吗？",
        options: ["Yes. Where do you wait for the bus these days?", "Yes. Where did you use to wait for it?", "Yes. Where did you get off near home?"],
        answer: 1,
        why: "调查的是过去上车候车的位置。did 已表示过去，后面接 use to。get off 问的是下车。"
      },
      {
        q: "Just across the road, by the clock. The arrow under that owl used to point straight at it.",
        zh: "就在马路对面那座钟旁边。猫头鹰下面的箭头以前正指着那里。",
        options: ["So the stop was here beside the owl?", "So the clock used to be above the owl?", "So the arrow pointed across the road to the clock?"],
        answer: 2,
        why: "across the road 表示马路对面。复述时保留箭头、马路和钟的相对位置，避免把标记当成站点。"
      },
      {
        q: "That's right. I still remember the driver's song. Would you like to hear it?",
        zh: "对。我还记得司机唱的歌，想听听吗？",
        options: ["I'd love to. Would it be okay if I recorded you?", "I'd love to. Would you mind recording me?", "I'd love to. Could I borrow your recording?"],
        answer: 0,
        why: "Would it be okay if I …? 是征求同意的自然说法。I recorded you 表示我录下你的声音，换成 recording me 就颠倒了对象。"
      }
    ],
    phrase: "Would it be okay if I recorded you?",
    meaning: "我可以录下您说的话吗？",
    transfer: "这次想给报亭拍一张照片。用相同的礼貌句式先征求店主同意。"
  },
  {
    title: "只有八分钟的提案",
    place: "Project Studio",
    role: "项目搭档佐伊",
    mission: "露丝只同意在课堂播放录音。小组要用八分钟提案，争取做校园夜行展。你负责开场和旧地图，组员负责照片。两人发言时间要相等，最后给提问留两分钟。",
    turns: [
      {
        q: "The driver's song is perfect for our class pitch. Should I put it on the public project page as well?",
        zh: "司机的歌很适合课堂提案。我也把它放到公开项目页上吗？",
        options: ["Yes, as long as the clip is short.", "Yes, provided we leave out Ruth's name.", "Let's keep it in class unless Ruth agrees to share it more widely."],
        answer: 2,
        why: "露丝同意的使用范围仅限课堂。unless 意为“除非”，缩短录音或隐去姓名都没有取得更广的分享许可。"
      },
      {
        q: "Good point. I can cover the photos after your opening. Who's going to explain the old map?",
        zh: "说得对。你开场后我可以讲照片。谁负责解释老地图？",
        options: ["I'll take the map right after my introduction, then hand over to you.", "I'll start with your photos, then you can cover the map.", "Could you take the map while I get the photos ready?"],
        answer: 0,
        why: "你负责开场和地图，佐伊讲照片。hand over to someone 指把发言权交给某人。"
      },
      {
        q: "How about three minutes for you and four for me? We've got eight minutes including questions.",
        zh: "你三分钟，我四分钟，怎么样？包括提问在内一共八分钟。",
        options: ["That works. We'll take questions for two minutes after that.", "Could we take three minutes each and leave two for questions?", "Let's split the eight minutes equally between our talks."],
        answer: 1,
        why: "including questions 表示提问也要算进八分钟。两人各讲三分钟，才能给提问留下两分钟。"
      }
    ],
    phrase: "I'll hand over to you.",
    meaning: "接下来交给你来讲。",
    transfer: "设想你刚讲完线路图，用英语把话交给下一位介绍照片的佐伊。"
  },
  {
    title: "末班车后的二十人",
    place: "Transit Office",
    role: "交通协调员迪恩",
    mission: "提案通过了。展览要对照今天的夜间出行。周五你在钟旁看见 20 人，想算出当晚有多少人没能上车，再安排一次可比的观察。",
    turns: [
      {
        q: "Those twenty people by the clock included a few who were just waiting for friends. What do you need to know first?",
        zh: "钟旁的二十人里有几个只是在等朋友。你先得弄清什么？",
        options: ["How many of the twenty intended to catch the bus?", "How many friends arrived by bus that night?", "How many people usually gather by the clock?"],
        answer: 0,
        why: "先确定真正打算乘车的人数。intend to do 指打算做某事，不能把所有在场的人都算成乘客。"
      },
      {
        q: "Sixteen wanted a ride. Twelve got on and the rest were turned away because the bus was full. How will you report that?",
        zh: "十六人想乘车。十二人上去了，其余人因为车满没能上车。你打算怎么写？",
        options: ["Eight of the twenty passengers were left behind.", "Four of the sixteen would-be passengers couldn't board.", "A fifth of those hoping to travel couldn't get on."],
        answer: 1,
        why: "16 人想上车，12 人上了，剩下 4 人，占有乘车意愿者的四分之一。would-be passengers 指想乘车的人。"
      },
      {
        q: "You counted at ten on a Friday night. Which follow-up would give you the closest comparison?",
        zh: "你是在周五晚上十点做的统计。接下来怎么观察，条件才最接近？",
        options: ["Count at the same stop at ten on Monday morning.", "Count at all stops on Friday and combine the numbers.", "Use the same method at this stop at ten next Friday night."],
        answer: 2,
        why: "比较两个周五晚上的情况，应尽量保持站点、时段和计数方式一致。follow-up 在此指后续调查。"
      }
    ],
    phrase: "How many people were left behind?",
    meaning: "有多少人没能跟车走？",
    transfer: "把下一次观察改成 18 人想上车、15 人上了，口头报告剩下的人数和比例。"
  },
  {
    title: "会误导人的展签",
    place: "Campus Museum",
    role: "策展人玛雅",
    mission: "博物馆愿意借出一面展墙。展签必须区分迎新袋里的复制票、1986 年的地图和露丝的个人回忆，还要用一个不暗示答案的开放式问题让访客自行推测。",
    turns: [
      {
        q: "Our first draft says, 'This ticket carried a student home in 1986.' The print shop made your copy in August. What needs changing?",
        zh: "初稿写着“这张票在 1986 年送一名学生回家”。你那张复制票是印刷店八月做的。该改什么？",
        options: ["Call it an original ticket found on a bus in 1986.", "Call it a modern reproduction displayed with a map from 1986.", "Say the ticket and map were both printed in August."],
        answer: 1,
        why: "reproduction 指复制品。1986 年是地图的年份，手中的票是新印的，不能把两个物件的年代混在一起。"
      },
      {
        q: "Ruth has agreed to a printed quote about the stop. So far, she's the only person who's told us where it stood. How should we word it?",
        zh: "露丝同意以文字引用她关于车站的说法。目前只有她告诉过我们车站的位置。该怎么写？",
        options: ["Local residents agree that the stop stood by the clock.", "The 1986 map confirms the precise location of the stop.", "Ruth recalls waiting beside the clock for the number seven."],
        answer: 2,
        why: "Ruth recalls … 明确这是一位受访者的回忆。地图只显示线路，现有材料也不足以声称所有居民一致同意。"
      },
      {
        q: "We've got space for one question. Can we invite visitors to look at the arrow and come up with their own explanation?",
        zh: "还放得下一个问题。能否引导访客观察箭头，提出自己的解释？",
        options: ["What might the arrow under the owl have pointed to?", "Did the arrow under the owl point to the clock?", "How much did a ride on the night bus cost?"],
        answer: 0,
        why: "What might … have pointed to? 请人推测过去的可能情况。开放式问题既指向箭头，也没有先给出猜测答案。"
      }
    ],
    phrase: "What might it have pointed to?",
    meaning: "它当时可能指向什么？",
    transfer: "换成一座旧钟。用 might have 猜测它当时为什么停在十点。"
  },
  {
    title: "食堂里的第十个人",
    place: "Dining Hall",
    role: "调查搭档乔",
    mission: "你们要了解晚餐后学生如何回住处。请改掉暗示答案的问法，按固定序号 10、20、30 依次邀请，拒访只记录、不补位，并说明这批数据适用于谁。",
    turns: [
      {
        q: "My first question is, 'Wouldn't you feel safer with a later bus?' But we need to know how people actually get home. Any suggestions?",
        zh: "我的第一题是“有更晚的公交车，你是不是会觉得更安全？”但我们得了解大家实际上怎么回家。有什么建议？",
        options: ["How did you get home after your last evening meal here?", "How much safer would a late bus make you feel?", "Would you take a bus if the service ran later?"],
        answer: 0,
        why: "问上一次实际经历可以获得出行方式，也没有预设哪种方式更安全。would 在另两项中引向假设的未来选择。"
      },
      {
        q: "We agreed to approach every tenth person leaving. Number ten is in a hurry and says no. What now?",
        zh: "我们约好每十位离开的人里访问第十位。第十位赶时间拒绝了。现在怎么办？",
        options: ["Ask the next person who looks willing to talk.", "Count a refusal and approach number twenty as planned.", "Ask a friend to answer on that person's behalf."],
        answer: 1,
        why: "如实记录拒访并继续既定间隔。approach 在调查语境里表示上前邀请，不等于每位被邀请者都会作答。"
      },
      {
        q: "Thirty people answered at this exit between seven and eight tonight. Eighteen walked home after their previous visit. What can we say?",
        zh: "今晚七八点之间，这个出口有三十人作答。十八人上次用餐后走路回家。我们能怎么说？",
        options: ["Most students at the college walk home after dinner.", "Sixty percent of everyone who left tonight walked home.", "Of the thirty respondents, sixty percent reported walking home last time."],
        answer: 2,
        why: "18 ÷ 30 为 60%。respondents 限定为实际作答者，reported 和 last time 交代了信息来源和出行时间。"
      }
    ],
    phrase: "Of the thirty respondents, …",
    meaning: "在三十名受访者中，……",
    transfer: "换成 40 名受访者中有 10 人骑车，用一个带百分比的句子报告结果。"
  },
  {
    title: "哪张展签更会说话",
    place: "Learning Lab",
    role: "研究导师帕克教授",
    mission: "你们想知道，以问题开头的展签能否让访客一周后记住更多细节。请设计公平的对照，选择测试方式，并谨慎解释结果。",
    turns: [
      {
        q: "One label opens with a question, the other with a date. At the moment only the first has a picture. How would you isolate the effect of the opening?",
        zh: "一张展签以问题开头，另一张以日期开头。目前只有第一张配了图。如何单独考察开头的影响？",
        options: ["Let each visitor choose a label and ask which one they prefer.", "Give the second label a larger picture to balance the question.", "Use the same picture and facts, then randomly assign each visitor one version."],
        answer: 2,
        why: "isolate the effect 指尽量只改变要研究的因素。同图同事实、随机分配，有助于减少配图或读者偏好造成的差异。"
      },
      {
        q: "Good. We can contact both groups once after the visit. Which measure gets closest to our research question?",
        zh: "好。参观后我们能分别联系两组一次。哪项指标最接近研究问题？",
        options: ["Ask how engaging the display felt as they left.", "Give both groups the same factual quiz seven days later.", "Invite both groups to rate the picture a week later."],
        answer: 1,
        why: "研究的是一周后的细节记忆。两组在同样的间隔后回答同一套事实题，才同时匹配时间和测量目标。"
      },
      {
        q: "The question group averaged seven out of ten, the date group six. Only half of each group replied. What belongs in our summary?",
        zh: "问题组平均答对十题中的七题，日期组答对六题。两组都只有一半人回复。摘要该写什么？",
        options: ["Among those who replied, the question group scored a point higher on average.", "Every visitor remembered one extra fact after seeing the question.", "Equal response rates rule out any bias from missing replies."],
        answer: 0,
        why: "均值差一分不代表人人都多答对一题。两组回复率相同，也无法证明未回复者与回复者没有差异。"
      }
    ],
    phrase: "Among those who replied, …",
    meaning: "在作出回复的人当中，……",
    transfer: "把两组平均分改为 8 分和 6 分，限定为实际回复的人，再比较均分。"
  },
  {
    title: "照片背面的两个年份",
    place: "City Archives",
    role: "档案员艾拉",
    mission: "一张旧照片似乎拍到了站牌。背面有两个年份。先分清它们的含义，再找独立证据，判断这张照片能否印证露丝的回忆。",
    turns: [
      {
        q: "The back reads 'received in 1994' in ink and 'summer 1986?' in pencil. How would you enter those dates in our catalog?",
        zh: "照片背面用墨水写了“1994 年收到”，铅笔写了“1986 年夏？”目录里该怎么登记？",
        options: ["Record 1994 as the year it was taken and 1986 as the year it was donated.", "Record 1994 as the receipt year and flag 1986 as a possible date for the image.", "Treat 1986 as confirmed because the printed map dates from that year."],
        answer: 1,
        why: "received 指档案馆收到材料的时间。问号说明拍摄时间未定，flag … as possible 表示标注为一种可能。"
      },
      {
        q: "The campus blog says the stop was by the clock, but it quotes Ruth. Which source could independently support her account?",
        zh: "校园博客说站点在钟旁，但它引用的是露丝。哪项来源可能独立支持她的说法？",
        options: ["A transit department plan from the period marking the stop beside the clock.", "A newspaper summary based entirely on the campus blog.", "A second transcript of our conversation with Ruth."],
        answer: 0,
        why: "independently 要求证据来源独立。博客转述和另一份录音稿都来自同一人，当年的交通部门图纸另有来源。"
      },
      {
        q: "I found that plan. It marks the stop by the clock in 1986. Your photo shows both landmarks, but its date is still uncertain. What's your conclusion?",
        zh: "找到图纸了。图上标明 1986 年车站就在钟旁。照片拍到了这两个地标，但拍摄时间仍不确定。你怎么总结？",
        options: ["The photograph must have been taken in the summer of 1986.", "Without a date for the photograph, we have no evidence for the location.", "The plan supports Ruth's account of the location, although the photo remains undated."],
        answer: 2,
        why: "图纸支持位置判断，无法确定照片的拍摄时间。although 可把已有证据和仍未解决的问题放在一句话里。"
      }
    ],
    phrase: "The evidence supports her account.",
    meaning: "这些证据支持她的说法。",
    transfer: "把主语换成 the photograph，接上 although 从句，说明具体拍摄年份仍然不确定。"
  },
  {
    title: "博物馆的最后一席",
    place: "Museum Interview Room",
    role: "实习面试官山姆",
    mission: "你在申请一份博物馆实习。你曾从站旁 20 人中区分出 16 位乘客，其中 12 位上了车。面试官想了解你的个人贡献、如何应对质疑，以及你能否兑现到岗承诺。周二你有课，周四和周五全天有空。",
    turns: [
      {
        q: "The night bus project clearly involved a team. Could you talk me through one decision you personally made and the difference it made?",
        zh: "夜班车项目显然由团队共同完成。能具体说说你亲自做的一个决定和它带来的影响吗？",
        options: ["I separated people waiting for friends from riders, which brought our count of stranded passengers down from a possible eight to four.", "We all played a part, particularly in gathering figures and presenting our findings to the museum.", "I would probably run a larger survey if we repeated the project next year."],
        answer: 0,
        why: "talk me through 要求具体讲清过程。第一项交代了本人的做法和对结果的影响，其余两项只谈团队或未来设想。"
      },
      {
        q: "Suppose a visitor insists that the photograph was taken in 1985. How would you respond without dismissing a potentially valuable lead?",
        zh: "假设一名访客坚持照片拍于 1985 年。怎么回应，才能避免错过一条可能有价值的线索？",
        options: ["I'd replace the proposed year with 1985 as a courtesy to the visitor.", "I'd explain that the map settles the date and direct them to the next exhibit.", "I'd ask what points to 1985, record the lead and check it against other sources."],
        answer: 2,
        why: "既重视新线索，又在修改结论前核实依据。check it against other sources 是把它与其他资料交叉核对。"
      },
      {
        q: "We require two full days each week, one of which must be Thursday. Can you commit to a fixed schedule?",
        zh: "我们每周需要两个完整工作日，其中一天必须是周四。你能承诺固定排班吗？",
        options: ["I can do Thursday and make up the other day over several evenings.", "I can commit to full days every Thursday and Friday.", "I can guarantee Friday and confirm the other day each Monday."],
        answer: 1,
        why: "two full days 要求两个完整工作日，fixed schedule 还要求固定排班。每周四、周五都能兑现，也符合时间限制。"
      }
    ],
    phrase: "I can commit to …",
    meaning: "我能承诺做到……",
    transfer: "假设改为每周一和周四全天能来，向面试官重新确认固定排班。"
  },
  {
    title: "夜行展的最后一问",
    place: "Student Research Forum",
    role: "答辩主席李教授",
    mission: "你拿到了实习名额。周五实地观察时，4 名乘客因车满未能上车。食堂调查只问了回家的方式。开幕答辩上，请区分历史线索和现代数据，回应对调查范围的质疑，最后向学校提出可检验的夜班车建议。",
    turns: [
      {
        q: "Your exhibition opens with a blue ticket and ends with a chart. Which of your sources actually establishes that a bus on the current route reached capacity?",
        zh: "你们的展览从一张蓝车票开始，以一张图表收尾。哪项资料真正说明了如今的班车曾经满员？",
        options: ["The ticket, because it reflects a long tradition of late travel.", "The dining hall survey, since most of the respondents walked.", "Our Friday observation, when four people were turned away from a full bus."],
        answer: 2,
        why: "一手观察直接记录了满员和未能上车的人数。车票提供历史背景，步行比例本身也解释不了学生为何步行。"
      },
      {
        q: "A colleague argues that one Friday cannot represent an entire semester. How far does that weaken your case?",
        zh: "有位同事认为一个周五不能代表整个学期。这在多大程度上削弱了你的论点？",
        options: ["It limits what we can say about frequency, but the incident itself is documented.", "It prevents us from saying whether anyone was turned away that night.", "It has little bearing on how often the bus fills up because we counted everyone present."],
        answer: 0,
        why: "how far 问影响程度。单次记录可以证明当晚发生过这件事，但不足以估计整学期的发生频率。"
      },
      {
        q: "We can fund a short pilot before deciding on a permanent service. What would you test, and how would you judge whether it worked?",
        zh: "决定是否增设固定班次前，我们能资助一次短期试点。你要测试什么，又怎样判断效果？",
        options: ["Add a late bus and count visitors to the exhibition as a measure of demand.", "Try an extra Friday bus and compare the share unable to board on similar nights with and without it.", "Introduce a permanent nightly service and ask riders whether they remember the old route."],
        answer: 1,
        why: "短期增加周五班次，再比较相近夜晚有无加班车时未能乘车的比例。措施、比较条件和评估指标都与问题直接相关。"
      }
    ],
    phrase: "It limits what we can say about …",
    meaning: "这限制了我们对……所能下的结论。",
    transfer: "做一次 30 秒闭幕陈述。先说那晚发生了什么，再谈证据的局限，最后提出试点和评估办法。"
  }
];
