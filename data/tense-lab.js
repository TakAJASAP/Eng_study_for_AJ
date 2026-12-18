// Extension lessons follow data/grammar.js. Each answer index starts at zero.
(() => {
  const s = (en, zh) => ({ en, zh });
  const q = (q, options, answer, why) => ({ q, options, answer, why });
  const b = (verb, answer, tense, why, also = []) => ({ verb, answer, also, tense, why });

  window.tensePlus = [
    {
      compare: '先问自己，这件事是平时的规律，还是眼下的临时情况？说固定习惯选一般现在时，说临时变化常选现在进行时。判断主语单复数时，先找主语的中心词。',
      pair: [
        s('Sam takes the bus to class.', '萨姆平时乘公交车上课。这是他的习惯。'),
        s('Sam is taking the bus to class this week.', '萨姆这周乘公交车上课。下周可能就改了。')
      ],
      questions: [
        q('Our library ___ at eight every weekday.', ['opens', 'open', 'opening'], 0, 'library 是单数，固定开放时间用一般现在时，open 加 -s。'),
        q('My classmates ___ from different cities.', ['is', 'comes', 'come'], 2, 'classmates 是复数，用 come from 表示来自某地。'),
        q('How often ___ your tutor check your work?', ['do', 'does', 'is'], 1, '问经常做的事，单数主语 your tutor 搭配 does。check 保持原形。'),
        q('The list of courses ___ on the website now.', ['are', 'do', 'is'], 2, '主语中心词是单数 list。of courses 只说明这是什么清单。'),
        q('辨析 · 表达归属关系。This key ___ to the physics lab.', ['belongs', 'is belonging', 'belong'], 0, 'belong to 表示归属，通常用一般现在时。主语 This key 是单数，用 belongs。'),
        q('纠错 · 改正 She doesn’t likes tea. 这句话。She doesn’t ___ tea.', ['likes', 'like', 'liked'], 1, 'doesn’t 里的 does 已经体现第三人称单数，like 不再加 -s。')
      ]
    },
    {
      compare: '现在进行时既能描述眼前的动作，也能描述这段时间的临时活动。动词含义也会影响选择，have 表示“拥有”时通常用一般现在时，表示“吃饭、开会”时可以用进行时。',
      pair: [
        s('I have lunch at noon.', '我通常中午吃饭。这里说的是作息。'),
        s('I am having lunch now.', '我现在正在吃饭。这里说的是眼前的动作。')
      ],
      questions: [
        q('Look! A student ___ across the lawn.', ['are running', 'is running', 'running'], 1, 'a student 是单数，先用 is。run 变为 running 时要双写 n。'),
        q('I ___ a short break right now.', ['am taking', 'am take', 'taking'], 0, 'I 用 am。take 去掉词尾不发音的 e 再加 -ing。'),
        q('___ the two printers working at the moment?', ['Is', 'Do', 'Are'], 2, '主语 printers 是复数。把 are 放在句首，后面保留 working。'),
        q('Please keep quiet. We ___ a podcast right now.', ['was recording', 'are recording', 'is recording'], 1, '请保持安静，是因为此刻正在录音。we 搭配 are recording。'),
        q('辨析 · 说明眼下的临时住处。My room is under repair, so I ___ with Mia at the moment.', ['stayed', 'was staying', 'am staying'], 2, '房间现在还在修，at the moment 说明眼下正借住在米娅家，用 am staying。'),
        q('纠错 · 改正 I am knowing the answer. 这句话。I ___ the answer.', ['know', 'am know', 'knows'], 0, 'know 描述知道某事这个状态，通常用一般现在时。即使说此刻知道，也不用进行时。')
      ]
    },
    {
      compare: '说一件事发生在过去的哪一天，选一般过去时。若只关心到现在为止有没有这段经历，常用现在完成时。注意 went、saw 是过去式，gone、seen 是过去分词。',
      pair: [
        s('I visited Chicago last summer.', '我去年夏天去过芝加哥。时间已经明确。'),
        s('I have visited Chicago twice.', '我去过芝加哥两次。算的是截至现在的次数。')
      ],
      questions: [
        q('Last night, I ___ an email to my tutor.', ['send', 'have sent', 'sent'], 2, 'last night 是明确的过去时间。send 的过去式为 sent。'),
        q('The café ___ closed when we arrived yesterday.', ['were', 'was', 'is'], 1, '主语 café 是单数，描述昨天到达时的状态，用 was。'),
        q('Where did you ___ your student card yesterday?', ['find', 'found', 'finding'], 0, 'did 后面接原形 find。过去式 found 用于肯定陈述句。'),
        q('In 2019, the university ___ a new science building.', ['has built', 'built', 'builds'], 1, '2019 年已经结束，具体年份和完成事件搭配一般过去时。build 的过去式为 built。'),
        q('辨析 · 只统计上个学期。I ___ three essays last semester.', ['have written', 'have been writing', 'wrote'], 2, 'last semester 把统计范围限定在已经过去的学期。write 的过去式是 wrote。'),
        q('纠错 · 改正 They didn’t went home. 这句话。They didn’t ___ home.', ['go', 'gone', 'going'], 0, '否定中的 did 已经表示过去，后面接 go。gone 要和相应的助动词配合。')
      ]
    },
    {
      compare: 'will 常表达临时决定、主动提议和预测。be going to 常用于已有打算，或根据眼前迹象判断将来。在 if、when 引导的条件或时间从句中，通常用一般现在时表示将来。',
      pair: [
        s('The phone is ringing. I’ll answer it.', '电话响了，我来接。听到铃声才作决定。'),
        s('I’m going to call the office after lunch.', '我打算午饭后给办公室打电话。已经有了计划。')
      ],
      questions: [
        q('I think you ___ enjoy the workshop tomorrow.', ['will', 'will be', 'were'], 0, '对明天的活动作预测，will 后面直接用动词原形 enjoy。'),
        q('Will the new gym ___ free for students?', ['is', 'be', 'being'], 1, 'will 提到句首后，be 仍要用原形。free 在这里表示免费。'),
        q('I promise I ___ share your draft with anyone during tomorrow’s meeting.', ['am not', 'did not', 'won’t'], 2, '会议在明天，承诺的是将来的行为。用 will not，缩写为 won’t。did not 只能否定过去的动作。'),
        q('The box looks heavy. I ___ carry it for you.', ['am', 'have', 'will'], 2, '看到箱子很重，当场主动提出帮忙，可以说 I will carry it。'),
        q('辨析 · If it ___ tomorrow, we will move the event indoors.', ['rains', 'will rain', 'rained'], 0, '这里的 if 表示将来可能出现的天气条件。从句用一般现在时 rains，主句用 will move。'),
        q('纠错 · 改正 She will calls me. 这句话。She will ___ me.', ['calling', 'call', 'called'], 1, 'will 后面用原形。主语是 she 也不能把 call 改成 calls。')
      ]
    },
    {
      compare: '说到目前为止的成果，先找累计数量或仍然存在的影响。若关心一个动作持续了多久，常用完成进行时。know、own 等状态动词表示延续时，一般用现在完成时。',
      pair: [
        s('I have read the article.', '我读完了这篇文章。现在可以讨论全文了。'),
        s('I have been reading the article.', '我一直在读这篇文章。是否读完还不确定。')
      ],
      questions: [
        q('So far, the professor ___ answered five questions.', ['have', 'is', 'has'], 2, 'professor 为单数，截至目前回答了五个问题，用 has answered。'),
        q('We have never ___ this software before.', ['used', 'use', 'using'], 0, 'have never 后面需要过去分词。use 的过去分词是 used。'),
        q('___ either of you ever studied abroad?', ['Has been', 'Has', 'Does'], 1, '正式书面语中 either of you 视为单数。Has 放到句首，studied 保持过去分词形式。'),
        q('I ___ my best friend since we were children, and we still meet every week.', ['knew', 'have known', 'have been knowing'], 1, '从童年一直认识到现在。know 表示持续状态，通常用 have known。'),
        q('辨析 · 截至现在的成果。Our lab ___ exactly six papers so far this year.', ['has published', 'had published', 'will have published'], 0, 'six papers 是已完成的数量，so far this year 把统计终点放在现在。'),
        q('纠错 · 改正 I have saw the film. 这句话。I have ___ the film.', ['see', 'seeing', 'seen'], 2, 'see 的过去式是 saw，过去分词是 seen。have 之后要用过去分词。')
      ]
    },
    {
      compare: '讲过去的故事时，过去进行时把听者带到某一刻，呈现当时进行中的背景。一般过去时则把事件作为一个整体交代。when 之后的动作也可以有长有短，要结合事情的先后判断。',
      pair: [
        s('When the guests arrived, I was making coffee.', '客人到达时，我正在煮咖啡。他们到达前我就开始了。'),
        s('When the guests arrived, I made coffee.', '客人到了，我就煮了咖啡。先到达，再开始煮咖啡。')
      ],
      questions: [
        q('At six yesterday evening, Lee ___ still working.', ['were', 'was', 'is'], 1, '昨天傍晚六点是过去的时刻，单数主语 Lee 配 was。'),
        q('While we ___ lunch yesterday, the lights went out.', ['was eating', 'are eating', 'were eating'], 2, '停电时午饭正在进行。主语 we 用 were eating。'),
        q('Why were you ___ my notes aloud in class yesterday?', ['reading', 'are reading', 'reads'], 0, '你是朗读者，my notes 是朗读的内容。were 已放在主语前，主动进行的动作要用 reading。'),
        q('The lecturer ___ not speaking when the microphone failed yesterday.', ['was', 'did', 'has'], 0, '描述麦克风出故障那一刻的情况，过去进行时的否定为 was not speaking。'),
        q('辨析 · 强调铃响时实验还在进行。We ___ the equipment when the bell rang.', ['have tested', 'were testing', 'will test'], 1, '铃响是过去发生的短动作。实验当时还在进行，背景用 were testing。'),
        q('纠错 · 改正 The students was waiting. 这句话。The students ___ waiting outside at noon yesterday.', ['is', 'are', 'were'], 2, '过去进行时要兼顾时间和主语，复数 students 在过去搭配 were。')
      ]
    },
    {
      compare: '先把两个过去事件按时间排好。站在后发生的事件回看，先完成的事可以用 had 加过去分词。若只是按顺序讲述，不必把每个动作都改成过去完成时。',
      pair: [
        s('When I arrived, the speaker had left.', '我到达时，发言人已经走了。离开在先。'),
        s('When I arrived, the speaker left.', '我到达时，发言人离开了。叙述的是我到达当时发生的动作。')
      ],
      questions: [
        q('By noon yesterday, I ___ already checked every room.', ['had', 'have', 'am'], 0, '昨天中午是过去的截止点，检查在那之前已经完成。'),
        q('She realised that she had ___ her keys at home.', ['leave', 'left', 'leaving'], 1, '钥匙先落在家里，之后才意识到。leave 的过去分词为 left。'),
        q('___ they met before the conference began last May?', ['Do', 'Have', 'Had'], 2, '问去年五月会议之前的经历，把 Had 移到主语前面。'),
        q('At eight yesterday morning, the students could not enter because the guard ___ unlocked the gate yet.', ['has not', 'had not', 'did not'], 1, '当时学生进不去，因为截至那时大门还没开。had not 后接 unlocked。'),
        q('辨析 · 强调到站前车就开走了。When I reached the station, the bus ___.', ['left', 'was leaving', 'had already left'], 2, 'had already left 清楚表达先离开再到站。was leaving 表示到站时车正在离开。'),
        q('纠错 · 改正 I had forgot my password. 这句话。I had ___ my password.', ['forgotten', 'forget', 'forgetting'], 0, 'forget 的常用变化是 forget、forgot、forgotten。had 后选过去分词 forgotten。')
      ]
    },
    {
      compare: '现在进行时只说眼下正在做什么。现在完成进行时还把起点推到过去，强调活动持续至今，或刚停下且影响仍在。for 说明多长时间，since 说明从何时开始。',
      pair: [
        s('I am waiting for the bus.', '我在等公交车。这里只说此刻的情况。'),
        s('I have been waiting for the bus for an hour.', '我已经等了一小时公交车了。说明从过去持续到现在的时长。')
      ],
      questions: [
        q('We ___ been rehearsing since breakfast and are still on stage.', ['has', 'are', 'have'], 2, '从早餐后一直排练到现在。复数主语 we 配 have been rehearsing。'),
        q('She has been ___ for a part-time job all week.', ['looking', 'look', 'looked'], 0, 'has been 后接 looking，表示整周都在做这件事。'),
        q('How long ___ Daniel been learning Japanese?', ['have', 'has', 'is'], 1, '主语 Daniel 是第三人称单数，提问时将 has 放在主语前。'),
        q('I have been working on this draft ___ last Tuesday.', ['for', 'during', 'since'], 2, 'last Tuesday 是起点，前面用 since。for 后接 a week 这样的时长。'),
        q('辨析 · 强调一直在写，还没写完。I ___ this essay for an hour now, and I am still on the first paragraph.', ['wrote', 'have been writing', 'will write'], 1, '一个小时前开始写，现在还在第一段。have been writing 突出持续中的过程。'),
        q('纠错 · 改正 We have studying all day. 这句话。We have ___ studying all day.', ['been', 'be', 'being'], 0, '现在完成进行时的 have 和 studying 之间要放 be 的过去分词 been。')
      ]
    },
    {
      compare: '把将来的某一刻想成一张照片。照片中正在发生的动作适合用将来进行时。若只是承诺会做某件事，will 加原形就够了。will be 后接形容词时也可能只是一般将来时。',
      pair: [
        s('I will start the test at nine.', '我九点会开始考试。说的是开始这一刻。'),
        s('I will be taking the test at nine.', '九点时我会在考试。那时考试正在进行。')
      ],
      questions: [
        q('At this time tomorrow, we will ___ flying over the Atlantic.', ['been', 'be', 'being'], 1, 'will 后接 be 的原形，再用 flying 描述那个时间正在发生的事。'),
        q('She will be ___ a seminar at noon tomorrow.', ['leading', 'lead', 'led'], 0, '她届时在主持研讨会，主动进行的动作要用 leading。'),
        q('___ you be working in the lab this evening?', ['Do', 'Are', 'Will'], 2, '询问今晚是否在实验室工作，Will 放在主语前，保留 be working。'),
        q('I ___ be checking my phone during tomorrow’s interview.', ['did not', 'won’t', 'am not'], 1, '明天的面试期间不会查看手机。won’t 之后接 be checking。'),
        q('辨析 · 飞行从九点持续到十二点。At ten tomorrow, we ___ to Denver.', ['will be flying', 'had flown', 'flew'], 0, '十点位于飞行途中，强调那时正在飞。到十二点才会落地。'),
        q('纠错 · 改正 Will she be work tonight? 这句话。Will she be ___ tonight?', ['work', 'works', 'working'], 2, '询问届时正在做的事，用 Will + 主语 + be + 动词-ing。')
      ]
    },
    {
      compare: '将来进行时看将来某一刻正在做什么，将来完成时看到了那个时点已经完成了什么。注意 by 表示不晚于某时，until 往往强调某个动作持续到某时。',
      pair: [
        s('At six, I will be writing my report.', '六点时我会在写报告。报告还在撰写中。'),
        s('By six, I will have written my report.', '到六点时我就写完报告了。关注完成结果。')
      ],
      questions: [
        q('By next Monday, we will ___ finished the survey.', ['have', 'has', 'having'], 0, 'will 后接原形 have，再用过去分词 finished。'),
        q('By next year, he will have ___ three novels.', ['write', 'wrote', 'written'], 2, 'write 的过去分词是 written，配合 will have 表达累计完成的数量。'),
        q('Will they have ___ a decision by Friday?', ['make', 'made', 'making'], 1, '把 Will 移到句首后，have 后面仍要接过去分词 made。'),
        q('By the time the new term ___ next month, I will have moved in.', ['starts', 'will start', 'started'], 0, 'by the time 引导的时间从句常用一般现在时指将来。主语 term 是单数。'),
        q('辨析 · 请表达“到八点前已读完全书”。By eight tonight, I ___ the whole book.', ['will be reading', 'was reading', 'will have read'], 2, 'will have read 强调整本书已读完。will be reading 只说明那时正在读。'),
        q('纠错 · 改正 She will has graduated. 这句话。She will ___ graduated by then.', ['has', 'have', 'had'], 1, 'will 后的 have 不随主语变化。毕业是到那时已经发生的动作。')
      ]
    },
    {
      compare: '过去进行时呈现过去某一刻的画面。过去完成进行时从那个时点往前追溯，交代活动持续了多久，或说明当时为何会出现某种结果。',
      pair: [
        s('When I arrived, Jo was running.', '我到时，乔正在跑步。关注当时的动作。'),
        s('When I arrived, Jo had been running for an hour.', '我到时，乔已经跑了一小时。关注到那时为止的时长。')
      ],
      questions: [
        q('By midnight last night, we ___ been travelling for twelve hours.', ['have', 'were', 'had'], 2, '昨晚午夜是过去的参照点。到那时已连续赶路十二小时，选 had。'),
        q('Before the lights went out, he had been ___ a film.', ['watch', 'watching', 'watched'], 1, '主语 he 在看电影，had been 后接主动的 -ing 形式 watching。'),
        q('How long ___ they been training before last year’s final?', ['had', 'have', 'were'], 0, '决赛发生在去年，问的是更早开始的训练持续了多久，选 had。'),
        q('I was tired on the day of my exam last year because I ___ been sleeping well in the week before it.', ['was not', 'had not', 'have not'], 1, '考试在去年，当时很累，原因是考前一周没睡好。过去完成进行时把 not 放在 had 后。'),
        q('辨析 · 强调停电前他一直在写，仍未写完。He ___ the report for two hours when the power failed.', ['had been writing', 'has written', 'will be writing'], 0, '停电是过去的参照点。此前写了两个小时，重点在过程，用 had been writing。'),
        q('纠错 · 改正 We had being waiting. 这句话。We had ___ waiting for ages when the doors opened.', ['be', 'being', 'been'], 2, 'had 后用 be 的过去分词 been，再接 waiting，交代开门前一直在等。')
      ]
    },
    {
      compare: '将来完成时强调到那时的结果或数量。将来完成进行时把焦点放在活动持续了多久。live、work 等动词有时两种形式都自然。know 表示认识某人时通常选完成时。',
      pair: [
        s('By June, we will have recorded ten episodes.', '到六月我们就录完十期了。重点是完成的数量。'),
        s('By June, we will have been recording for ten weeks.', '到六月我们就连续录制十周了。重点是持续的时长。')
      ],
      questions: [
        q('By April, I will ___ been studying here for a year.', ['has', 'have', 'had'], 1, 'will 后接原形 have，构成 will have been studying。'),
        q('By this time tomorrow, they will have been ___ for hours.', ['drive', 'drove', 'driving'], 2, 'drive 去掉词尾 e 加 -ing，表示到明天这个时候已经连续开车好几个小时。'),
        q('How long ___ you have been working here by June?', ['will', 'are', 'did'], 0, '问将来某时累计的时长，把 will 提到主语前，后面保留 have been working。'),
        q('By next May, she will have been teaching here ___ five years.', ['since', 'for', 'at'], 1, 'five years 表示一段时间，前面用 for。since 需要接起点。'),
        q('辨析 · 到明年五月我们就认识十年了。By next May, we ___ each other for ten years.', ['will have been knowing', 'will be knowing', 'will have known'], 2, '即使有 for ten years，know 表示认识的状态时仍通常用完成时 will have known。'),
        q('纠错 · 改正 They will have being working. 这句话。They will have ___ working for a week by Friday.', ['been', 'be', 'being'], 0, '从 will 开始逐层检查。will 后用 have，have 后用 been，been 后用 working。')
      ]
    }
  ];

  // Original fictional passages. Placeholders map to blanks in reading order.
  window.mixed = [
    {
      title: '宿舍里的第一天', en: 'My First Day in the Dorm',
      tip: '读新生发给家人的消息。先讲昨天发生的两件事，再用现在的视角介绍室友的家乡、日常习惯和眼下的动作。',
      text: 'Yesterday I {1} in Boston and {2} my roommate, Maya. She {3} from Seattle. She usually {4} breakfast at seven. Right now, she {5} me how to use the coffee machine, and I {6} notes. There are so many buttons!',
      blanks: [
        b('arrive', 'arrived', '一般过去时', 'Yesterday 把抵达的时间放在昨天。arrive 以 e 结尾，直接加 d。'),
        b('meet', 'met', '一般过去时', '和 arrived 并列，昨天我还见到了室友。meet 的过去式是 met。'),
        b('be', 'is', '一般现在时', '介绍室友来自哪里，这个情况现在依然成立。She 配 is。'),
        b('eat', 'eats', '一般现在时', 'usually 表示习惯，主语 She 为第三人称单数，eat 加 -s。'),
        b('show', 'is showing', '现在进行时', 'Right now 提醒你，室友正在演示咖啡机的用法。'),
        b('take', 'am taking', '现在进行时', '我和室友同时在做不同的事。I 后用 am，take 去掉 e 再加 -ing。')
      ]
    },
    {
      title: '食堂里的小误会', en: 'A Mix-Up at Lunch',
      tip: '先写平时的习惯，再回顾昨天的午餐。最后两句分别表达承诺和取餐条件。',
      text: 'I usually {1} soup for lunch. Yesterday I {2} a sandwich instead. The cashier {3} me a number, but I forgot to listen for it. My sandwich got cold. Right now, I {4} near the counter with my eyes on the screen. I promise I {5} attention next time. I will pick up my food as soon as my number {6} on the screen.',
      blanks: [
        b('order', 'order', '一般现在时', '说的是平时点餐的习惯。主语 I 后面用 order 原形。'),
        b('choose', 'chose', '一般过去时', 'Yesterday 指昨天那顿午饭，choose 的过去式是 chose。'),
        b('give', 'gave', '一般过去时', '按点餐顺序讲述时用 gave。若站在忘记听号的时刻回顾之前拿号的事，也可以用 had given。', ['had given']),
        b('stand', 'am standing', '现在进行时', 'Right now 表示现在这一刻，我正站在柜台旁。'),
        b('pay', 'will pay', '一般将来时', 'I promise 引出对下一次的承诺。will 后用原形 pay，pay attention 表示留意。', ['am going to pay', 'will be paying']),
        b('appear', 'appears', '一般现在时', 'as soon as 引导将来时间从句，通常用一般现在时。主语 my number 是单数。', ['has appeared'])
      ]
    },
    {
      title: '错过校车之后', en: 'The Bus I Missed',
      tip: '从校车日常发车时间读起，在昨晚的几个动作里找出两件同时发生的事。',
      text: 'The last campus bus normally {1} at ten. Last night, while I {2} to the stop, my phone {3} twice. I stopped to answer it and {4} the bus. Now I {5} why my friends leave early. Tonight I {6} an alarm before I start studying.',
      blanks: [
        b('leave', 'leaves', '一般现在时', 'normally 说明固定时刻，单数主语 bus 配 leaves。'),
        b('walk', 'was walking', '过去进行时', '电话响起时我正在走路，while 引出当时的背景。用 walked 也可以把这段路程看成一个整体。', ['walked']),
        b('ring', 'rang', '一般过去时', 'twice 说明电话响了两声，是昨晚发生的具体事件。ring 的过去式是 rang。'),
        b('miss', 'missed', '一般过去时', '错过校车是停下接电话之后的结果，与 stopped 并列。'),
        b('understand', 'understand', '一般现在时', 'Now 把叙述带回现在。understand 表示理解这种状态，通常不使用进行时。'),
        b('set', 'will set', '一般将来时', '今晚学习前设闹钟，是根据昨晚的经历作出的决定。有明确计划时也可以用 be going to。', ['am going to set', 'am setting', 'will be setting'])
      ]
    },
    {
      title: '一本找不到的书', en: 'The Missing Book',
      tip: '按顺序交代周五的借书和回家经历，区分截至目前的搜索结果与室友此刻的动作。最后一句是对明天的承诺。',
      text: 'Last Friday, I {1} a book from the library. I {2} it home on the bus that afternoon. Now the book is missing. So far, I {3} every shelf in my room exactly once, but my bag is still a mess. My roommate {4} through it right now. She knows I {5} this book right now for a class that starts in five minutes. I promise I {6} the library tomorrow if we cannot find it.',
      blanks: [
        b('borrow', 'borrowed', '一般过去时', 'Last Friday 是明确的过去日期，borrow 直接加 -ed。'),
        b('take', 'took', '一般过去时', '那天下午在借书之后，我乘车把书带回了家。take 的过去式是 took。'),
        b('check', 'have checked', '现在完成时', 'So far 指截至此刻，exactly once 说明每个书架恰好查完一次，强调完成次数。'),
        b('look', 'is looking', '现在进行时', 'right now 表明室友正在翻找书包。look through 表示仔细查看。'),
        b('need', 'need', '一般现在时', 'right now 明确表示现在就需要这本书。need 是状态动词，主语 I 配原形。'),
        b('call', 'will call', '一般将来时', 'I promise 引出明天的承诺。if 从句给出打电话的条件。', ['am going to call', 'will be calling', 'am calling'])
      ]
    },
    {
      title: '两分钟口语练习', en: 'Two Minutes at a Time',
      tip: '分清持续练习与录音总数。第 6 空描述眼前正在录音的动作，第 7 空表达对回放效果的期待。',
      text: 'I {1} an English conversation club six weeks ago. Since then, I {2} a two-minute talk every morning, and I still do it. So far, I {3} exactly forty recordings. Yesterday, while I {4} to my first attempt, my tutor {5} a long pause after every sentence. My phone is on, and I {6} a new version right now. I hope it {7} more natural when I play it back.',
      blanks: [
        b('join', 'joined', '一般过去时', 'six weeks ago 交代了入社的具体时间，用 joined。'),
        b('practise', 'have been practising', '现在完成进行时', '从加入社团到今天，每天持续练习。也可用现在完成时概括这段习惯。', ['have practised', 'have been practicing', 'have practiced']),
        b('make', 'have made', '现在完成时', '截至现在恰好录了四十段，强调已完成的次数。make 的过去分词是 made。'),
        b('listen', 'was listening', '过去进行时', '导师注意到停顿时，我正在听第一段录音。while 也可以接一般过去时叙述整个过程。', ['listened']),
        b('notice', 'noticed', '一般过去时', '导师注意到停顿是在昨天，属于过去的一个发现。'),
        b('record', 'am recording', '现在进行时', '手机已经打开，right now 说明录制新版本的动作就在眼前进行。'),
        b('sound', 'will sound', '一般将来时', '录音还在进行，will sound 表达对回放效果的期待。hope 后常用一般现在时表示将来。', ['sounds', 'is going to sound'])
      ]
    },
    {
      title: '面试链接去哪了', en: 'The Interview Link',
      tip: '回忆昨天的线上面试。先找出发邮件、开电脑和发现问题的先后顺序。最后一句描述此刻链接的状态。',
      text: 'Yesterday, I {1} my laptop ten minutes before my interview. By then, the coordinator {2} a new link, but I was still using the old one. While I {3} for someone to let me in, a classmate {4} me. She asked whether I {5} the latest email. I checked my inbox and joined just in time. My second interview is tomorrow. Since yesterday, I {6} the new link twice. It {7} perfectly at the moment.',
      blanks: [
        b('open', 'opened', '一般过去时', '昨天面试前打开电脑，叙述过去事件用 opened。'),
        b('send', 'had sent', '过去完成时', 'By then 指我打开电脑时。新链接在此之前就发出了，需回看更早的动作。'),
        b('wait', 'was waiting', '过去进行时', '同学联系我时，我还在等候进入会议室。用 waited 也能概括这段等待。', ['waited']),
        b('text', 'texted', '一般过去时', '等待期间收到同学的短信，是故事中往前推进的一件事。'),
        b('see', 'had seen', '过去完成时', '同学问的是我在她发短信之前是否看过邮件，had seen 清晰交代先后。口语也可直接用 saw。', ['saw']),
        b('test', 'have tested', '现在完成时', 'Since yesterday 把昨天和现在连起来，twice 统计测试次数。'),
        b('work', 'works', '一般现在时', '这里说新链接现在可以正常使用。is working 更强调眼下运行正常。', ['is working'])
      ]
    },
    {
      title: 'AI 给出的参考文献', en: 'A Citation Worth Checking',
      tip: '查证一条 AI 给出的文献。第 2 空回顾核对前的看法，第 5 空从当时看到现在，第 7 空表示打勾的前提。',
      text: 'Last month, an AI tool {1} a journal article for my essay. Until I checked the source, I {2} that every citation in its answers was real. While I {3} the library catalogue, I {4} that the journal title was wrong. Since then, I {5} every reference against a publisher’s website. My checklist now {6} a box for the article title. I will tick it only after I {7} the title myself.',
      blanks: [
        b('suggest', 'suggested', '一般过去时', 'Last month 标出过去的一次推荐，suggest 后加 -ed。'),
        b('assume', 'had assumed', '过去完成时', 'Until I checked 让叙述回到核实来源前一直持有的想法。一般过去时也能概括之前的看法。', ['assumed', 'had been assuming']),
        b('search', 'was searching', '过去进行时', '查目录是发现错误时正在进行的活动。也可以把查询视为一段完整活动。', ['searched']),
        b('discover', 'discovered', '一般过去时', '查目录过程中发现错误，这一发现发生在上个月。'),
        b('check', 'have checked', '现在完成时', 'Since then 表示从那以后到现在。every reference 突出逐条核对的范围，也可强调持续形成的习惯。', ['have been checking']),
        b('include', 'includes', '一般现在时', '当前清单里有这一项。主语 checklist 是单数，用 includes。'),
        b('verify', 'verify', '一般现在时', 'after 引导将来时间从句时常用一般现在时。have verified 可以突出完成查证后才打勾。', ['have verified'])
      ]
    },
    {
      title: '迎新日志愿者', en: 'The Welcome Desk',
      tip: '现在是迎新日前一天。第 3 空按固定时间表表述，第 4 空描写明天十点正在做的事，最后一句是预测。',
      text: 'I {1} as a volunteer last week. Since then, our two organisers {2} three training sessions. The welcome desk {3} at eight tomorrow according to the timetable. My shift runs from eight to noon, so at ten I {4} visitors to their classrooms. Please call me after my shift {5}. Right now, my partner and I {6} name tags. We expect that every visitor {7} one at the door tomorrow.',
      blanks: [
        b('register', 'registered', '一般过去时', 'last week 说明报名发生在已经过去的一周。'),
        b('hold', 'have held', '现在完成时', '自报名起已举办三次培训。主语是两位组织者，用 have held。'),
        b('open', 'opens', '一般现在时', '按时间表开门，可以用一般现在时表示将来。预测或强调已安排的活动时也有其他说法。', ['will open', 'is opening', 'is going to open', 'will be opening']),
        b('guide', 'will be guiding', '将来进行时', '十点在八点到十二点的班次之中，重点是那时正在带路。若强调计划，也可用其他将来表达。', ['am guiding', 'will guide', 'am going to guide', 'am going to be guiding']),
        b('end', 'ends', '一般现在时', 'after 引导的时间从句说将来，主语 shift 为单数，用 ends。', ['has ended']),
        b('print', 'are printing', '现在进行时', 'Right now 表示此刻。my partner and I 相当于 we，因此用 are printing。'),
        b('receive', 'will receive', '一般将来时', 'expect 引出明天到门口领名牌的预期。也可以把这件事说成已经安排好的流程。', ['will be receiving', 'is going to receive', 'receives'])
      ]
    },
    {
      title: '河边的温度记录', en: 'A Gap in the River Data',
      tip: '第 2 空回看停机前的连续运行时间。第 6 空统计截至今天的读数，第 7 空预测下周五届时已收集的数据。',
      text: 'Our field course began in May. Last Friday, a sensor near the river {1} sending readings. At that point, it {2} continuously for six weeks. While my partner {3} the battery, I {4} the backup file and found a two-hour gap. We now know that a storm {5} the cable the night before the failure. We fixed it before lunch. Since the repair, the sensor {6} exactly 240 readings. We expect that by next Friday we {7} a complete week of new data. Our instructor will review it as soon as she {8} from the field.',
      blanks: [
        b('stop', 'stopped', '一般过去时', 'Last Friday 是已过去的具体时间。stop 的过去式要双写 p。'),
        b('run', 'had been running', '过去完成进行时', '到停机时为止连续运行了六周。用 had run 也能概括这段已存在的运行记录。', ['had run']),
        b('replace', 'was replacing', '过去进行时', '更换电池与我打开文件同时发生。while 可配进行时，也可把换电池看成完整活动。', ['replaced']),
        b('open', 'opened', '一般过去时', '打开文件，接着发现数据缺口。两个动作按顺序叙述，用 opened 和 found。'),
        b('damage', 'had damaged', '过去完成时', '电缆在故障前一晚已经受损。明确的时间说明也允许用一般过去时直接交代。', ['damaged']),
        b('send', 'has sent', '现在完成时', 'Since the repair 表示从修好到现在。240 是已发送的确切数量，单数 sensor 配 has sent。'),
        b('collect', 'will have collected', '将来完成时', '到下周五预计已有整整一周的数据，强调截止点前的累计结果。直接陈述计划时也可用一般将来时。', ['will collect', 'are going to collect', 'are going to have collected']),
        b('return', 'returns', '一般现在时', 'as soon as 引导将来时间从句，she 配 returns。若强调回来以后，也可以用 has returned。', ['has returned'])
      ]
    },
    {
      title: '自动字幕的盲点', en: 'When Captions Miss a Word',
      tip: '第 1 空概括一次已完成的试验。最后两空分别描写演示中途正在做的事，以及演示结束时已完成的事。',
      text: 'Last January, our class {1} an automatic captioning tool for the first time. Before the first trial, we {2} ten short lectures to use as test material. During the trial, while a speaker {3} a technical term, the screen suddenly {4} a completely different word. Ever since that trial, we {5} the same clips every Friday, and the work is still in progress. So far, we {6} exactly 23 errors. This time next Monday, halfway through our live demonstration, we {7} the original and corrected captions side by side. By the end of that session, the audience {8} all ten clips.',
      blanks: [
        b('test', 'tested', '一般过去时', '一月的试验已经发生，是后文提到的那次早期试验。'),
        b('record', 'had recorded', '过去完成时', '先录制十段材料，再做第一次试验。before 已经交代先后，也能用 recorded。', ['recorded']),
        b('explain', 'was explaining', '过去进行时', '说话人正在解释术语，屏幕突然出现错误字幕。也可用 explained 概括解释的过程。', ['explained']),
        b('display', 'displayed', '一般过去时', 'suddenly 强调一次突然发生的事件，和前面的背景形成对照。'),
        b('review', 'have been reviewing', '现在完成进行时', '从试验后每周五反复检查，至今仍在进行。也可以用完成时概括这项惯例。', ['have reviewed']),
        b('identify', 'have identified', '现在完成时', '截至目前确认了 23 个错误，强调明确成果。identify 变过去分词时把 y 改成 i 再加 -ed。'),
        b('compare', 'will be comparing', '将来进行时', '下周一的演示进行到一半时，我们正对比两个版本。其他将来表达可以突出计划。', ['will compare', 'are comparing', 'are going to compare', 'are going to be comparing']),
        b('see', 'will have seen', '将来完成时', '到演示结束时观众将看完十段视频。see 的过去分词是 seen。', ['will see', 'is going to see', 'are going to see', 'is going to have seen', 'are going to have seen'])
      ]
    },
    {
      title: '奖学金申请倒计时', en: 'The Scholarship Deadline',
      tip: '第 1 空描写电脑卡住那一刻正在做的事，第 3 空回看此前的投入。最后一空从明天的截止时间回望累计时长。',
      text: 'It is Thursday afternoon. At this time last week, I {1} the final section of my scholarship essay when my laptop {2}. I panicked because I {3} on the same paragraph for over an hour. Fortunately, my writing app {4} a copy just seconds before the crash. Since that day, I {5} a second copy after every change. My mentor is still reading the draft. She says she {6} her comments tonight. By the time the portal {7} tomorrow at six, I {8} on this application for exactly two months, counting from the day I started.',
      blanks: [
        b('revise', 'was revising', '过去进行时', '上周这个时候我正在修改文章，电脑死机突然打断了修改。', ['had been revising']),
        b('freeze', 'froze', '一般过去时', '电脑突然卡住，推动叙述向前。freeze 的过去式是 froze，过去分词才是 frozen。'),
        b('work', 'had been working', '过去完成进行时', '慌张发生在当时，之前我一直在改同一段。had worked 也能交代已经投入的时间。', ['had worked']),
        b('save', 'had saved', '过去完成时', '电脑崩溃前几秒已经存了副本。before 把先后顺序说清楚，saved 也可接受。', ['saved']),
        b('keep', 'have kept', '现在完成时', '从那天到现在，每次修改都留一份备份。强调持续反复的做法时也可以用完成进行时。', ['have been keeping']),
        b('send', 'will send', '一般将来时', '导师还在读稿，今晚才会发回意见。已有安排时可以用现在进行时或 be going to。', ['will be sending', 'is going to send', 'is sending']),
        b('close', 'closes', '一般现在时', 'by the time 引导将来时间从句，单数 portal 搭配 closes。', ['has closed']),
        b('work', 'will have been working', '将来完成进行时', '从明天六点向前看，两个月是投入的时长。will have worked 也可以概括累计投入的时间。', ['will have worked', 'am going to have been working'])
      ]
    },
    {
      title: '研究海报背后的一年', en: 'A Year Behind One Poster',
      tip: '读学术海报讲稿。第 1 空和第 8 空都强调持续时长，但参照点一前一后。第 7 空想象明天展示中途的场景。',
      text: 'Our project asks whether AI feedback helps students revise essays. By the time we recruited our first volunteers in March, we {1} on the scoring guide for eight weeks and were still refining it. During the first session, while two reviewers {2} the same essay, one of them {3} a scoring error. We traced it to a rule that we {4} the previous evening. Since then, both reviewers {5} every essay independently, a process that continues today. So far, they {6} exactly 120 pairs of scores. At noon tomorrow, halfway through our poster session, we {7} the results with visitors. By next March, we {8} feedback for a full year, and our second year of data collection will begin.',
      blanks: [
        b('work', 'had been working', '过去完成进行时', '招到志愿者时，已花八周打磨这份标准，且仍在修改。had been working 突出持续的过程，had worked 也能概括已投入的时间。', ['had worked']),
        b('score', 'were scoring', '过去进行时', 'two reviewers 是复数。他们都在评分时，其中一人发现了错误。也能将评分作为完整活动叙述。', ['scored']),
        b('notice', 'noticed', '一般过去时', '发现错误是那次活动中的具体事件，和背景中的 were scoring 对照。'),
        b('change', 'had changed', '过去完成时', '规则在发现问题的前一晚已修改。the previous evening 确定先后后，一般过去时也成立。', ['changed']),
        b('assess', 'have been assessing', '现在完成进行时', '从那以后两人一直各自阅卷。也可用 have assessed 突出每一篇都已分别评过。', ['have assessed']),
        b('produce', 'have produced', '现在完成时', 'So far 和准确数量说明这里强调已经产出的分数对。'),
        b('discuss', 'will be discussing', '将来进行时', '明天中午处在海报展示中途，届时讨论正在进行。也可以从既定安排的角度说这件事。', ['will discuss', 'are discussing', 'are going to discuss', 'are going to be discussing']),
        b('collect', 'will have been collecting', '将来完成进行时', '站在明年三月回看第一年的持续收集过程，第二年还会继续。用将来完成时也能概括第一年的工作。', ['will have collected', 'are going to have been collecting', 'are going to have collected'])
      ]
    }
  ];
})();
