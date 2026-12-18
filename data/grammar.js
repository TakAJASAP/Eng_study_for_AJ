// 12 common teaching patterns for time and aspect, in curriculum order.
// https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/perfect-aspect
// https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-continuous
(() => {
  const quiz = (q, options, answer, why) => ({ q, options, answer, why });

  window.tenses = [
    {
      title: '一般现在时', en: 'Present simple',
      form: '主语 + 动词原形或第三人称单数形式',
      note: '说习惯、规律或事实时常用，留意 usually、every day。主语是 he、she、it 或单数名词时，普通动词通常加 -s 或 -es。否定和提问用 do 或 does，后面的动词恢复原形。be 单独变为 am、is 或 are。',
      example: 'My roommate studies English every evening.',
      zh: '我的室友每天晚上学英语。',
      questions: [
        quiz('Mia usually ___ to campus by bus.', ['go', 'goes', 'going'], 1, 'usually 表示习惯。Mia 是第三人称单数，go 要加 -es，变成 goes。'),
        quiz('___ your brother live near the library?', ['Does', 'Do', 'Is'], 0, 'your brother 可以换成 he。用 Does 提问，后面的 live 保持原形。'),
        quiz('I do not ___ coffee before class.', ['drinks', 'drinking', 'drink'], 2, 'do not 已经构成否定，后面直接接动词原形 drink。')
      ]
    },
    {
      title: '现在进行时', en: 'Present continuous',
      form: '主语 + am / is / are + 动词-ing',
      note: '描述此刻正在做的事，或最近暂时进行的活动。常见表达有 right now、at the moment。说“知道”“相信”等状态时，know、believe 通常用一般现在时。',
      example: 'I am preparing for a speaking test this week.',
      zh: '这周我正在准备一场口语考试。',
      questions: [
        quiz('Listen! The students ___ a song right now.', ['is singing', 'sings', 'are singing'], 2, 'Listen! 提醒你留意此刻的声音。students 是复数，选 are singing。'),
        quiz('Why ___ you wearing a coat indoors now?', ['is', 'are', 'do'], 1, '询问眼下正在发生的事，把 are 移到 you 前面，后面保留 wearing。'),
        quiz('Please wait. I ___ recording yet.', ['am not', 'is not', 'do not'], 0, 'I 和 am 搭配。否定时把 not 放在 am 后面，recording 保留 -ing。')
      ]
    },
    {
      title: '一般过去时', en: 'Past simple',
      form: '主语 + 动词过去式',
      note: '叙述过去某个时间发生的事或当时的状态。常见时间有 yesterday、last year、two days ago。规则动词通常加 -ed，不规则形式要单独记。普通动词用 did 提问或否定，be 的过去式是 was、were。',
      example: 'I took my first practice test last Saturday.',
      zh: '上周六我做了第一次模拟测试。',
      questions: [
        quiz('We ___ the museum yesterday.', ['visited', 'visit', 'have visited'], 0, 'yesterday 指已经结束的具体时间，visit 用过去式 visited。'),
        quiz('Did the lecture ___ on time last night?', ['began', 'begun', 'begin'], 2, 'Did 已经标明过去时间，后面用原形 begin。began 是过去式，begun 是过去分词。'),
        quiz('The two study rooms ___ not available last night.', ['are', 'were', 'was'], 1, 'last night 确定过去时间。主语 rooms 是复数，be 的过去式用 were。')
      ]
    },
    {
      title: '一般将来时', en: 'Future simple',
      form: '主语 + will + 动词原形',
      note: '用 will 表达预测、承诺或当场的决定，常与 tomorrow、next week 连用。所有人称都用 will，否定形式是 will not 或 won’t。说已经有的打算，也常用 be going to。',
      example: 'I will send you my notes after class.',
      zh: '下课后我会把笔记发给你。',
      questions: [
        quiz('I think the weather ___ warmer next week.', ['will gets', 'will get', 'got'], 1, '这是对下周的预测。will 后面用动词原形 get，即使主语是单数也不加 -s。'),
        quiz('Will you ___ me with this form tomorrow?', ['helped', 'helping', 'help'], 2, '把 will 放在主语前面提问，you 后仍然用原形 help。'),
        quiz('I promise I ___ forget to call you tomorrow morning.', ['will not', 'was not', 'am not'], 0, '这里在作承诺，否定形式用 will not，后面直接接 forget。')
      ]
    },
    {
      title: '现在完成时', en: 'Present perfect',
      form: '主语 + have / has + 过去分词',
      note: '从现在回看经历、已取得的结果或持续至今的状态，留意 so far、already、yet。he、she、it 用 has。若明确说事情发生在去年或昨天，通常改用一般过去时。',
      example: 'I have completed three practice tests so far.',
      zh: '到目前为止，我已经做完了三套模拟题。',
      questions: [
        quiz('So far, Lena ___ two essays for this course.', ['have written', 'has wrote', 'has written'], 2, 'so far 强调截至现在的成果。Lena 用 has，write 的过去分词是 written。'),
        quiz('Have you ever ___ a class in English?', ['taken', 'took', 'take'], 0, 'Have you ever…? 用来问经历。take 的过去式是 took，过去分词是 taken。'),
        quiz('We ___ received our results yet.', ['has not', 'have not', 'do not'], 1, 'yet 在这里表示“到现在还没有”。主语 we 用 have not，后接过去分词 received。')
      ]
    },
    {
      title: '过去进行时', en: 'Past continuous',
      form: '主语 + was / were + 动词-ing',
      note: '描述过去某一刻正在进行的活动，常见 at eight last night、while。讲故事时，可以用过去进行时交代背景，再用一般过去时说中途发生的事。',
      example: 'I was reading in the library when my phone rang.',
      zh: '电话响时，我正在图书馆看书。',
      questions: [
        quiz('At nine last night, my friends ___ for the exam.', ['are studying', 'were studying', 'was studying'], 1, '昨晚九点是过去的一个时刻。friends 为复数，正在备考用 were studying。'),
        quiz('What ___ you doing when the alarm went off yesterday?', ['were', 'was', 'are'], 0, '昨天警报响起时，你正在做什么？过去进行时中 you 搭配 were，提问时移到 you 前面。'),
        quiz('I ___ not listening when the teacher called my name yesterday.', ['am', 'were', 'was'], 2, '老师昨天点名时，背景动作是“我没在听”。主语 I 在这里用 was，否定为 was not listening。')
      ]
    },
    {
      title: '过去完成时', en: 'Past perfect',
      form: '主语 + had + 过去分词',
      note: '先找一个过去的参照点，再回看此前已经发生的事。常见 by the time、already。若按顺序讲过去的动作，时间关系足够清楚时，也可以连续用一般过去时。',
      example: 'By the time I reached the station, the train had left.',
      zh: '我到车站时，火车已经开走了。',
      questions: [
        quiz('When we got to the hall yesterday, the talk ___ already begun.', ['had', 'has', 'have'], 0, '我们到达是过去的参照点，讲座在此之前就开始了，选 had begun。'),
        quiz('Had you ever ___ snow before you moved to Boston last year?', ['saw', 'see', 'seen'], 2, '问的是去年搬家以前的经历。Had 放在句首，see 仍用过去分词 seen。'),
        quiz('By the time the office closed yesterday, I ___ submitted the form yet.', ['have not', 'had not', 'was not'], 1, '截止点是昨天办公室关门时。当时还没提交，用 had not submitted。')
      ]
    },
    {
      title: '现在完成进行时', en: 'Present perfect continuous',
      form: '主语 + have / has + been + 动词-ing',
      note: '强调从过去一直到现在的过程，也可描述刚结束、仍看得到影响的活动。for 接时长，since 接起点。说“已经完成了几篇”时，更常用现在完成时。',
      example: 'I have been practising my pronunciation for half an hour.',
      zh: '我练发音已经有半个小时了。',
      questions: [
        quiz('She ___ been looking for a flat since Monday and is still looking.', ['have', 'is', 'has'], 2, 'since Monday 给出起点，后半句说明她还在找。主语 she 用 has been looking。'),
        quiz('How long have you been ___ for the bus?', ['wait', 'waiting', 'waited'], 1, '问的是一直等了多久。have been 后接 waiting，表示持续的动作。'),
        quiz('I ___ been sleeping well lately, so I feel tired now.', ['have not', 'has not', 'am not'], 0, '最近持续睡不好，影响到现在。I 搭配 have，否定时把 not 加在 have 之后。')
      ]
    },
    {
      title: '将来进行时', en: 'Future continuous',
      form: '主语 + will + be + 动词-ing',
      note: '把视角移到将来某个时刻，说那时正在进行的活动。常见 this time tomorrow。用 Will you be…? 也可以自然地询问对方届时的安排。',
      example: 'This time tomorrow, I will be flying to Boston.',
      zh: '明天这个时候，我会在飞往波士顿的途中。',
      questions: [
        quiz('At this time tomorrow, I ___ taking my listening test.', ['will be', 'was', 'will have'], 0, '想象明天此刻考试正在进行。taking 前面需要 will be。'),
        quiz('Will you be ___ the study room at noon tomorrow?', ['use', 'using', 'used'], 1, '这是在询问明天中午的安排。Will you be 后面接 using，表示届时是否正在使用。'),
        quiz('At ten tomorrow morning, we ___ be attending the lecture. It has been cancelled.', ['did not', 'are not', 'will not'], 2, '课程已经取消，所以明天十点我们不会在听课。将来进行时的否定式是 will not be attending。')
      ]
    },
    {
      title: '将来完成时', en: 'Future perfect',
      form: '主语 + will + have + 过去分词',
      note: '站在将来的某个时间点，预测到那时已经完成的事情或达到的数量。常见 by Friday、by the time。注意 by the time 引导的时间从句，说将来时通常用一般现在时。',
      example: 'By Friday, I will have finished my application.',
      zh: '到周五时，我就会完成申请。',
      questions: [
        quiz('By next June, she ___ completed all six courses.', ['will has', 'had', 'will have'], 2, 'next June 是将来的参照点。即使主语是 she，will 后也要用原形 have。'),
        quiz('Will you have ___ the report by the time we meet tomorrow?', ['written', 'wrote', 'write'], 0, '问的是明天见面前能否写完报告。will have 后接过去分词 written，时间从句用 meet。'),
        quiz('The books are due next week, so they ___ arrived by tomorrow evening.', ['will not has', 'will not have', 'have not'], 1, '预计下周才到，明晚还没到。用 will not have arrived 表达截至明晚仍未发生的事。')
      ]
    },
    {
      title: '过去完成进行时', en: 'Past perfect continuous',
      form: '主语 + had + been + 动词-ing',
      note: '从过去某一刻回看此前持续的活动，常与 for、since 连用。也可以解释当时的状态，例如跑了很久，所以当时气喘吁吁。若强调已完成的数量，更常用过去完成时。',
      example: 'I had been studying for two hours when my friend called.',
      zh: '朋友打来电话时，我已经连续学了两个小时。',
      questions: [
        quiz('When the bus finally came yesterday, we ___ been waiting for an hour.', ['have', 'had', 'were'], 1, '车昨天到站是过去的参照点，等待在此之前已经持续了一小时，因此用 had been waiting。'),
        quiz('How long had she been ___ English before she moved last year?', ['study', 'studied', 'studying'], 2, '提问的是搬家前持续学英语多久了。had she been 后面接 studying。'),
        quiz('He was tired at his interview last June because he ___ been sleeping well in the days leading up to it.', ['had not', 'has not', 'was not'], 0, '面试在去年六月，睡不好又发生在面试前的那几天。否定式把 not 放在 had 和 been 之间。')
      ]
    },
    {
      title: '将来完成进行时', en: 'Future perfect continuous',
      form: '主语 + will + have + been + 动词-ing',
      note: '从将来某个时点回看一项活动届时已持续多久。by 常标明将来的参照点，for 引出时长。这个形式侧重过程和时长，不要求动作届时结束。',
      example: 'By September, I will have been studying English for a year.',
      zh: '到九月，我学英语就满一年了。',
      questions: [
        quiz('By next May, she ___ been teaching here for ten years.', ['will have', 'will has', 'had'], 0, '到明年五月，教书这件事就持续十年了。will 后一律用 have，后面再接 been teaching。'),
        quiz('How long will you have been ___ here by next summer?', ['live', 'living', 'lived'], 1, '问的是到明年夏天已经住了多久。will you have been 后面接 living。'),
        quiz('I only started yesterday, so by this Friday I ___ been training for even a week.', ['am not', 'will not', 'will not have'], 2, '昨天才开始训练，到本周五还不满一周。否定时只在 will 后加 not，保留 have been training。')
      ]
    }
  ];
})();
