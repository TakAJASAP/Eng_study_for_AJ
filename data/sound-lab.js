// Follow the order of phonetics.js. Each contrast starts with the target sound's example word.
// Teaching prompts are original self-checks. Population-level findings are not individual diagnoses.
(() => {
  const entry = (group, trap, fix, test, a, b, sentence, zh) =>
    ({ group, trap, fix, test, pairs: [a, b], sentence, zh });
  window.soundSources = [
    {
      title: 'Wang 等（2025）· 普通话母语者英语发音特征系统综述',
      url: 'https://www.sciencedirect.com/science/article/pii/S0167639324001390',
      finding: '综述纳入 19 项研究，共 1,873 名普通话母语英语使用者。较常被报告的特征有元音舌位差异、插入 /ə/、塞音闭塞时长差异和辅音脱落。证据强度因特征而异，可据此选择自测项目。'
    },
    {
      title: '吴冕（2014）· 普通话母语学习者的英语语音感知',
      url: 'https://hub.hku.hk/handle/10722/235741',
      finding: '香港大学这项研究测试了 60 名英语水平较高的普通话母语成年人。受试者在 /æ/ 与 /ɛ/、/ɑ/ 与 /ʌ/、/u/ 与 /ʊ/ 等元音辨识上出现混淆。本站用英式教学符号，建议先听辨，再模仿。'
    },
    {
      title: 'English Today（2026）· 句子朗读中的英语词重音',
      url: 'https://doi.org/10.1017/S0266078426101369',
      finding: '14 名在墨尔本生活的成年普通话母语女性朗读了包含名词和动词同形词的句子。区分重音时主要使用音高和音量，元音弱化不明显。样本较小，练习时可额外检查轻重音节的时长和音色。'
    },
    {
      title: 'British Council · Minimal pair',
      url: 'https://www.teachingenglish.org.uk/professional-development/teachers/teaching-knowledge-database/d-h/minimal-pair',
      finding: '最小对立词只改变一个音，适合让学习者听出发音怎样改变词义。本站也收录了少数近似对和增减一个音的对照，便于练习弱读和漏音。'
    },
    {
      title: 'British Council · Connected speech',
      url: 'https://www.teachingenglish.org.uk/professional-development/teachers/teaching-knowledge-database/c/connected-speech',
      finding: '单词进入语流后会发生连读、弱读等变化。教学建议是结合上下文精听和模仿。可以先读单词，再把末尾辅音和下一个词开头的元音自然连起来。'
    },
    {
      title: 'IELTS · Speaking key assessment criteria',
      url: 'https://ielts.org/cdn/ielts-guides/ielts-speaking-key-assessment-criteria.pdf',
      finding: '雅思口语的发音评价涉及单音、分组、节奏、重音、连读及口音对可理解度的影响。练习时先确保关键词易懂，再检查整句是否容易跟上。本站的录音自查不能换算为雅思分数。'
    }
  ];

  window.soundLab = [
    // iː
    entry('元音音色', '如果 seat 和 sit 只靠拖长来区分，语速一快就可能听成同一个词。',
      '轻展嘴角，抬高舌前部读 seat。放松舌面，略微降低舌位读 sit。先夸大两个口型，再缩小动作。',
      '录下 seat、sit、seat。稍后打乱顺序再读，检查正常语速下还能否听出两种音色。',
      ['seat','座位','sit','坐下'], ['feel','感觉','fill','填满'],
      'Please sit in the green seat by the window.', '请坐在窗边的绿色座位上。'),
    // ɪ
    entry('元音音色', '如果 bit 听起来像缩短了的 beat，舌头可能仍然抬得太高。',
      '先读 beat，嘴角和舌面一起放松，下巴稍微放低，再读 bit。短元音也要清楚。',
      '录下 fit、feet、fit。听第一和第三个词的元音是否相同，并与中间的词有区别。',
      ['bit','一点','beat','节拍'], ['fit','合身','feet','双脚'],
      'These shoes fit my feet perfectly.', '这双鞋正合我的脚。'),
    // ʊ
    entry('圆唇元音', '如果 pull 的嘴唇一直收得很紧，听起来可能接近 pool。',
      '先圆唇读 pool，再松开嘴角，舌面稍微降低读 pull。两个词都保留最后的 /l/。',
      '跟读 pull、pool、pull，看看第一个词能否在放松的圆唇状态下自然收住。',
      ['pull','拉','pool','水池'], ['look','看','luck','运气'],
      'Could you pull the blue bag out of the pool?', '你能把那个蓝色的包从水池里拉出来吗？'),
    // uː
    entry('圆唇元音', '如果长元音中途松开，fool 和 full 可能不容易区分。',
      '发 fool 时把舌面抬高，嘴唇保持圆形直到要收 /l/。再用更放松的口型读 full。',
      '录下 Luke、look。回听时检查开头和结尾是否相同，变化是否集中在元音。',
      ['fool','傻瓜','full','满的'], ['Luke','卢克','look','看'],
      'Luke took a good look at the new school.', '卢克仔细看了看新学校。'),
    // e
    entry('开口大小', '读 men 时下巴放得过低，可能让人听成 man。部分词典把这个元音标作 /ɛ/。',
      '舌尖轻靠下门牙内侧，先读 man，再略抬下巴读 men。保持前后的鼻音不变。',
      '把 pen、pan 连读两轮。第二轮语速加快，检查 pen 的开口仍然较小。',
      ['pen','钢笔','pan','平底锅'], ['men','男人们','man','男人'],
      'Ten men carried the heavy bags upstairs.', '十名男子把沉重的袋子搬上了楼。'),
    // ə
    entry('重音与弱读', '若把 about 开头的 a 读得又响又长，后面真正的重音就不明显。也要避免把弱音整个漏掉。',
      '先拍一下手读 bout，再在拍手前轻带一个 /ə/ 读 about。只有后半段跟着拍子落下。',
      '录下 along、long。前者有两个音节，只有后一个明显突出。再听整句中 about 的开头。',
      ['about','关于','bout','一场比赛'], ['along','沿着','long','长的'],
      'We talked about the match all the way along the road.', '我们沿路一直在聊那场比赛。'),
    // ɜː
    entry('舌位与重音', '如果 hurt 听起来像 heart，可以检查下巴是否放得过低，舌头是否过于靠后。',
      '先读 heart，再收小开口，让舌头回到口腔中部读 hurt。按本课英式读法，元音后不用额外卷舌。',
      '录下 hurt、heart、hurt。听中间的词是否更开阔，两侧的词是否能稳定延长。',
      ['hurt','疼痛','heart','心脏'], ['turn','转弯','ten','十'],
      'The first part of the term was hard work.', '学期的第一阶段很辛苦。'),
    // ɔː
    entry('圆唇元音', '如果 short 和 shot 很像，可能只延长了声音，却没有调整开口大小。',
      '先读 shot，再稍微抬起下巴、收圆双唇读 short。两次都在词尾迅速收住 /t/。',
      '录下 sport、spot。听前者的元音是否更圆、更长，末尾都只占一拍。',
      ['short','短的','shot','射门'], ['sport','运动','spot','地点'],
      'We stopped for a short walk near the shops.', '我们在商店附近停下来散了一小会儿步。'),
    // æ
    entry('开口大小', '如果 bag 被听成 beg，下巴可能没有充分放低。只把嘴角拉宽通常不够。',
      '对镜交替读 beg 和 bag。第二次保持舌头靠前，下巴向下放，口腔空间更大。',
      '录下 sat、set、sat，听两种音色能否分开。再听句里的 bag 和 desk。',
      ['bag','包','beg','恳求'], ['sat','坐过','set','放置'],
      'I left my black bag on the red desk.', '我把黑色的包落在红色书桌上了。'),
    // ʌ
    entry('舌位与圆唇', '若 luck 听成 lock，可能把嘴唇收得过圆。若 cut 接近 cart，可以检查舌头是否过于靠后。',
      '先读 lock，放松圆唇，把舌头略往中间移，读 luck。再把该元音放进 cut 练习。',
      '按 luck、lock、luck 录一遍，检查嘴唇只在中间那个词明显收圆。',
      ['luck','运气','lock','锁'], ['cut','切开','cart','手推车'],
      'With a bit of luck, the lock will open.', '运气好的话，这把锁就能打开。'),
    // ɑː
    entry('元音舌位', 'park 如果只读成拖长的 pack，听者可能仍然分不清这两个词。',
      '先发 pack，把舌头往后移一点，放低舌面，嘴唇保持自然张开，再发 park。',
      '交替录下 heart 和 hut。回听时，heart 的元音更开、更靠后，两个词都在 /t/ 结束。',
      ['heart','心脏','hut','小屋'], ['park','公园','pack','打包'],
      'Pack a snack for our walk in the park.', '打包一份点心，带去公园散步时吃。'),
    // ɒ
    entry('口音与圆唇', '在本课英式读法中，cot 和 caught 的元音不同。有些美式口音里它们可以同音。',
      '从 caught 开始，放低下巴，保持轻微圆唇，把元音缩短读 cot。再试 hop，口型保持到收音。',
      '读 hop、hope，回听前者的元音是否保持稳定，后者是否有明显的滑动。',
      ['cot','婴儿床','caught','抓住了'], ['hop','单脚跳','hope','希望'],
      'I hope the coffee shop is still open.', '我希望咖啡店还开着。'),
    // eɪ
    entry('双元音滑动', '如果 pain 听起来像 pen，可能在第一个音就停了。把两部分分开念又容易多出一拍。',
      '从 /e/ 开始，舌前部平滑地往 /ɪ/ 移，最后才接 /n/。用一拍读完 pain。',
      '录下 wait、wet。确认第一个词在 /t/ 之前有滑动，两个词都只有一个音节。',
      ['pain','疼痛','pen','钢笔'], ['wait','等候','wet','湿的'],
      'Wait by the gate until the rain gets lighter.', '在门边等到雨小一些。'),
    // aɪ
    entry('双元音起点', '如果 rice 听成 race，起点可能太靠近 /e/。结尾过重也可能把它分成两拍。',
      '张大嘴起音，舌前部向上滑动，最后留一点气发 /s/。再用较小的开口起音读 race。',
      '录下 time 和 tame，只听开头的元音。前者起点更开，两个词都应一拍读完。',
      ['rice','米饭','race','比赛'], ['time','时间','tame','温顺的'],
      'My train arrives at nine, just in time for the race.', '我的火车九点到，正好赶上比赛。'),
    // ɔɪ
    entry('双元音起点', '如果 boy 听成 buy，起音时双唇可能没有收圆。注意结尾别另起一个音节。',
      '先摆圆唇，再向 /ɪ/ 平滑过渡，嘴角随着舌头前移逐渐展开。接着试着读 choice。',
      '录下 boy、buy、boy。确认第一和第三个词起音更圆，三次各占一拍。',
      ['boy','男孩','buy','购买'], ['choice','选择','chase','追赶'],
      'The boy wants to buy a toy train.', '这个男孩想买一辆玩具火车。'),
    // əʊ
    entry('双元音滑动', '如果 boat 听起来像 bought，可以检查双唇是否从头到尾一直保持圆形。',
      '英式示范先用放松的中间元音起音，再把双唇收圆，最后用 /t/ 结束。对比保持圆唇的 bought。',
      '读 load、loud。两词结尾都收圆，第二个词的起点开口明显更大。',
      ['boat','小船','bought','买了'], ['load','负荷','loud','大声的'],
      'We bought a small boat to take us home.', '我们买了一条小船，准备乘它回家。'),
    // aʊ
    entry('双元音起点', '若 town 被听成 tone，起点可能开口太小。还要检查最后的 /n/ 是否保留。',
      '先张大嘴，再向圆唇收拢，舌尖最后抵住上齿龈读 town。保留同样的结尾，换成较小的起音读 tone。',
      '录下 found 和 phoned。先只听元音，再确认两个词的结尾都有 /nd/，没有多出一拍。',
      ['town','城镇','tone','语气'], ['found','找到了','phoned','打了电话'],
      'I found my phone on the way out of town.', '我在出城的路上找到了手机。'),
    // ɪə
    entry('双元音与口音', 'deer 和 dare 的起音位置不同。若只注意词尾的字母 r，可能忽略了元音本身。',
      '发 deer 时先把舌前部抬得较高，再轻轻放回中间。读 dare 时把起点放低。两词都只打一拍。',
      '录下 beer、bear。回听第一个词开口是否较小。现代英式口音的滑动幅度会有差别。',
      ['deer','鹿','dare','敢于'], ['beer','啤酒','bear','熊'],
      'We saw a deer near the stairs.', '我们在台阶附近看到一只鹿。'),
    // eə
    entry('双元音与口音', '若 pair 听起来像 peer，舌头可能抬得过高。现代英式发音也常把这个音读成较平稳的长元音。',
      '从 /e/ 附近开始，保持开口比 peer 大一些，舌面慢慢放松，再把 /p/ 加到前面。',
      '交替读 share 和 sheer。起音处的 /ʃ/ 保持一致，回听时比较元音的开口感。',
      ['share','分享','sheer','陡峭的'], ['pair','一对','peer','同龄人'],
      'A pair of deer stood near the square.', '两只鹿站在广场附近。'),
    // ʊə
    entry('双元音与口音', '传统英式读法中，pure 和 cure 可含 /ʊə/。现代说话人也常读作 /ɔː/，听到这种读法不必判为错误。',
      '先轻圆唇发 /ʊ/，再把嘴唇放松到 /ə/，前面加 /pj/ 读 pure。对比 pew 里持续的 /uː/。',
      '录下 cure 和 queue。传统读法中前者结尾放松，后者保持圆唇。两词都读一拍。',
      ['pure','纯净的','pew','教堂长椅'], ['cure','治愈','queue','队伍'],
      'The guide gave us a short tour of the new school.', '向导带我们简短参观了新学校。'),
    // p
    entry('送气与收尾', '如果 pin 被听成 bin，词首的送气可能太少。词尾 rope 也可能因为再接一个元音而多出一拍。',
      '把手掌放在嘴前，读重读词首 pin，感受双唇打开时的气流。读 rope 时只需合唇收住，不必用力爆破。',
      '录下 pin、bin、rope。前两词送气强弱不同，最后一个词结尾没有多余的 /ə/。',
      ['pin','别针','bin','垃圾桶'], ['rope','绳子','robe','长袍'],
      'Please put the blue pin back in the box.', '请把蓝色别针放回盒子里。'),
    // b
    entry('送气与收尾', '若 bill 听成 pill，双唇打开时可能送气过强。若 cab 听成 cap，还可以检查前面元音的时长。',
      '先读 pill，再减少喷出的气流读 bill。接着读 cab，元音留得稍长一些，最后合唇停住。',
      '录下 cab、cap，回听前者的元音是否略长。词尾无需刻意补一个响亮的元音。',
      ['bill','账单','pill','药片'], ['cab','出租车','cap','帽子'],
      'The cab stopped beside a busy park.', '出租车停在一座热闹的公园旁。'),
    // t
    entry('尾辅音与连读', 'seat 末尾如果直接漏掉 /t/，可能听成 see。若额外加 /ə/，又会多出一个音节。',
      '把舌尖抵住上齿龈截住气流。先单读 seat，再读 seat is，让舌尖自然放开并直接接到 is。',
      '录下 seat 和 seat is。第一遍一拍，第二遍两个音节，两个词之间没有额外元音。',
      ['tie','领带','die','死亡'], ['seat','座位','seed','种子'],
      'That seat is next to the door.', '那个座位就在门旁边。'),
    // d
    entry('尾辅音与连读', '如果 bad 和 bat 在录音里很像，可以先检查词尾前元音的时长，避免强行读出一个“德”字。',
      '读 bad 时让元音比 bat 中稍长，再把舌尖放到上齿龈挡气。接着读 bad idea，让 /d/ 自然连到后面的元音。',
      '录下 bad idea，确认 bad 仍保留收尾，两个词之间没有另加一拍。',
      ['deer','鹿','tier','层级'], ['bad','糟糕的','bat','蝙蝠'],
      'Dad had a good idea at dinner time.', '爸爸吃晚饭时想到一个好主意。'),
    // tʃ
    entry('塞擦与摩擦', '若 chair 听成 share，可能一开始就漏气，少了先挡住气流的动作。',
      '先让舌前部抵住齿龈后方，再开一条窄缝，让气流擦出。把挡气和放气接成一个动作读 chair。',
      '录下 catch 和 cash。前者结尾先短暂停住再摩擦，后者能直接把摩擦声拉长。',
      ['chair','椅子','share','分享'], ['catch','接住','cash','现金'],
      'She chose a chair near the shop window.', '她选了一把靠近橱窗的椅子。'),
    // dʒ
    entry('塞擦与清浊', '若 joke 被听成 choke，可能送气太强。若起头只有摩擦声，还要检查有没有先挡气。',
      '轻轻挡住气流，接着让舌面与上腭间出现窄缝。读 joke 时减少送气，尽早接入带振动的元音。',
      '录下 ridge 和 rich。听前者的元音是否稍长，末尾的塞擦音是否仍然紧凑。',
      ['joke','玩笑','choke','噎住'], ['ridge','山脊','rich','富有的'],
      'Jane chose a seat at the edge of the stage.', '简选了一个靠近舞台边缘的座位。'),
    // k
    entry('辅音组合', '若 class 被读成两拍，可能在 /k/ 与 /l/ 之间插入了 /ə/。back 结尾也容易出现同样的问题。',
      '先摆好 /l/ 的舌尖位置，用舌后部完成 /k/，放开后直接进入 /l/。慢读 class，再逐渐加速。',
      '录下 class、glass、back，每词各拍一次手。检查有没有多出的元音。',
      ['class','课堂','glass','玻璃杯'], ['back','后背','bag','包'],
      'I took a glass of water back to class.', '我带了一杯水回教室。'),
    // ɡ
    entry('送气与收尾', 'gate 如果听起来像 Kate，可以检查词首送气量。词尾 pig 要避免吞掉最后的舌后部动作。',
      '先读 Kate，再减少送气，舌后部放开时尽快接上元音读 gate。读 pig 时让舌后部重新贴住软腭。',
      '录下 pig、pick、pig，比较中间一个词元音是否稍短。不要为了显出 /ɡ/ 再补一个音节。',
      ['gate','大门','Kate','凯特'], ['pig','猪','pick','挑选'],
      'Kate left a big bag by the gate.', '凯特把一个大包落在了门边。'),
    // f
    entry('唇齿与清浊', '如果 fine 听起来像 vine，气流通过时声带可能也在振动。下唇咬得过紧则容易把气流截断。',
      '上门牙轻贴下唇，连续送气两秒。手轻触喉咙，先保持安静的气流，再把这个动作缩短放到 fine 开头。',
      '录下 leaf、leave。听前者末尾是否保留清楚的摩擦声，且没有多出来的元音。',
      ['fine','不错的','vine','藤蔓'], ['leaf','叶子','leave','离开'],
      'Five friends found a leaf under the vine.', '五位朋友在藤蔓下面找到了一片叶子。'),
    // v
    entry('唇齿与双唇', '若 vest 听起来像 west，嘴唇可能只做了收圆动作，缺少上牙与下唇之间的摩擦。',
      '对镜让上门牙轻碰下唇，一边送气一边发声，拉长 /v/ 再读 vest。换成双唇收圆读 west。',
      '录下 vine、wine，听第一个词能否先持续发出带振动的摩擦声，再接元音。',
      ['vest','背心','west','西边'], ['vine','藤蔓','wine','葡萄酒'],
      'We visited a vineyard in the west.', '我们参观了西部的一座葡萄园。'),
    // θ
    entry('齿间摩擦', '如果 think 接近 sink，舌尖可能藏得太靠后。如果 three 像 tree，气流可能被完全堵住。',
      '舌尖轻轻露在上下门牙之间，留窄缝连续送气，再把舌头收回读 think。先练 /θ/，再接 /r/ 读 three。',
      '录下 three、tree。第一个词开头应能短暂延长气流，两个辅音之间不多出元音。',
      ['think','思考','sink','水槽'], ['three','三','tree','树'],
      'I think there are three seats under that tree.', '我想那棵树下有三个座位。'),
    // ð
    entry('齿间摩擦', '若 they 听成 day，可能用舌尖完全封住了气流。若只有吹气声，可能更接近 /θ/。',
      '舌尖轻靠上门牙边缘，保留窄缝。先发 /θ/，再让声带振动，接上 /eɪ/ 读 they。',
      '录下 they、day。慢读第一遍，确认 they 的开头可以延长，再把它放进整句里。',
      ['they','他们','day','一天'], ['though','虽然','dough','面团'],
      'They delivered the dough on Thursday.', '他们星期四送来了面团。'),
    // s
    entry('舌位与清浊', '如果 see 接近 she，嘴唇可能太突出，舌面也可能靠后。price 结尾还要留意声带状态。',
      '从 she 开始，放松突出的嘴唇，舌面稍向前，留出窄缝送气。保持摩擦声，再接元音读 see。',
      '录下 see、she、see，听两侧的气流声是否更尖细。再检查 price 的结尾有没有补元音。',
      ['see','看见','she','她'], ['price','价格','prize','奖品'],
      'She can see the price of each prize.', '她能看到每件奖品的价格。'),
    // z
    entry('词尾清浊', '如果 eyes 和 ice 很难听出区别，先检查尾音前的元音是否被压得太短。字母 s 也可以读 /z/。',
      '用 /s/ 的舌位持续送气，再让声带振动读 /z/。移到 eyes 的末尾，前面的元音比 ice 中略长。',
      '录下 ice、eyes、ice，检查中间的元音时长和末尾摩擦声。词尾的振动可以比词首弱。',
      ['zoo','动物园','Sue','苏'], ['eyes','眼睛','ice','冰'],
      'Sue closed her eyes as the ice began to melt.', '冰开始融化时，苏闭上了眼睛。'),
    // ʃ
    entry('塞擦与摩擦', '若 shop 听成 chop，可能先把气流堵住了。若接近 /s/，还可以把舌面略往后移。',
      '嘴唇稍向前，舌面靠近齿龈后方但不封死。发一段连续的“嘘”声，只保留气流摩擦，再接 shop。',
      '录下 wash、watch。前者结尾直接接摩擦声，后者在摩擦前有短暂阻挡。',
      ['shop','商店','chop','切碎'], ['wash','清洗','watch','手表'],
      'She chose a watch in the shop.', '她在商店里选了一块手表。'),
    // ʒ
    entry('舌位与清浊', '若 leisure 听起来像 ledger，可能把 /ʒ/ 前的气流先截断了。若接近 /ʃ/，可检查喉咙振动。',
      '先发 /ʃ/，保持舌位，加入声带振动发 /ʒ/，再读 leisure 的中间音。这里按常见英式读法练习。',
      '录下 leisure、ledger。前者摩擦声平滑进入，后者先挡后放。第二组是近似对，只听中间的辅音。',
      ['leisure','闲暇','ledger','账簿'], ['vision','视力','mission','任务'],
      'She usually measures the shelves after lunch.', '她通常在午饭后测量搁板。'),
    // m
    entry('鼻音收尾', '如果 team 听成 teen，可能用舌尖收尾，双唇却没有合上。也要避免闭唇后再补元音。',
      '先哼一声，确认双唇闭合、声音经过鼻腔。读 team 到结尾就保持这个口型，再放松结束。',
      '对镜录下 sum、sun、sum。检查首尾两次都合唇，中间一次舌尖抵住上齿龈。',
      ['sum','总和','sun','太阳'], ['team','团队','teen','青少年'],
      'The team trained in the morning sun.', '队员们在清晨的阳光下训练。'),
    // n
    entry('前后鼻音', '若 win 接近 wing，舌尖可能没有接触上齿龈，反而是舌后部抬起收尾。',
      '发 /n/ 时让舌尖抵住上齿龈，嘴唇略开。读完 win 后保持舌尖位置一瞬，再换成舌后部收尾的 wing。',
      '录下 ran、rang，检查前者收尾时舌尖有接触，后者舌尖自然放低。',
      ['ran','跑了','rang','响了'], ['win','获胜','wing','翅膀'],
      'I ran down the hall when the bell rang.', '铃响时，我沿着走廊跑了过去。'),
    // ŋ
    entry('前后鼻音', '若 thing 被听成 thin，可检查是否用舌尖收尾。若尾部多了一声爆破，可能把字母 g 单独读了出来。',
      '舌尖放低，用舌后部抵住软腭，保持鼻腔共鸣。发完 thing 直接停止送气，再放松舌头。',
      '录下 bang、ban，检查第一个词的结尾有鼻音而没有另一个 /ɡ/ 或 /ə/。',
      ['thing','东西','thin','薄的'], ['bang','巨响','ban','禁令'],
      'The thin string was hanging from a pin.', '那根细绳正挂在一枚别针上。'),
    // h
    entry('起音与漏音', '如果 heat 听起来像 eat，起音可能漏掉了。若摩擦特别重，舌后部可能抬得过高。',
      '先摆好 eat 的口型，不动舌头，像给镜子轻轻哈气一样送出一点气流，再发出元音读 heat。',
      '把手掌放在嘴前读 hill、ill。第一遍元音出现前有轻微气流，不要另外发出一个音节。',
      ['heat','热量','eat','吃'], ['hill','小山','ill','生病的'],
      'He felt ill after walking up the hill.', '他走上小山后感到不舒服。'),
    // l
    entry('舌尖接触', '如果 lock 听成 rock，舌尖可能没有真正碰到上齿龈。读 glass 时还可能在辅音之间加元音。',
      '先用舌尖抵住上齿龈，两侧留出气流通道，再放开读 lock。接着先摆好 /l/ 的位置，再加 /ɡ/ 读 glass。',
      '录下 glass、grass。检查前者舌尖有接触，后者悬空，两个词都只有一个音节。',
      ['lock','锁','rock','岩石'], ['glass','玻璃杯','grass','草地'],
      'I left my glass on the grass by the lake.', '我把玻璃杯落在湖边的草地上了。'),
    // r
    entry('舌尖接触', '若 road 被听成 load，可以检查舌尖是否碰到了上齿龈。舌尖向后卷得太用力也可能引出摩擦声。',
      '从 load 的口型开始，舌尖稍往后移并离开上腭，双唇微圆，顺势接上元音读 road。',
      '录下 road、load、road。检查两侧的词起音平滑，中间的词有清楚的舌尖接触。',
      ['road','道路','load','负荷'], ['rice','米饭','lice','虱子'],
      'A lorry carried a heavy load along the road.', '一辆卡车载着重物沿路行驶。'),
    // w
    entry('唇齿与双唇', '如果 wheel 接近 veal，可能是上门牙碰到了下唇。如果多听到一拍，可能把开头读成完整的 /uː/。',
      '双唇收成小圆口，牙齿不碰下唇。迅速打开进入 /iː/，再用舌尖收住 /l/ 读 wheel。',
      '录下 worse、verse。前者起音圆而平滑，后者有上牙与下唇间的摩擦。',
      ['wheel','车轮','veal','小牛肉'], ['worse','更差的','verse','诗节'],
      'We watched the van turn by the water.', '我们看着那辆厢式货车在水边转弯。'),
    // j
    entry('滑音与漏音', '如果 year 听成 ear，可能省略了开头的滑音。如果听成两拍，又可能把它读成了完整的元音。',
      '舌前部靠近硬腭，双唇自然展开，迅速滑向后面的元音。先读 ear，再加上短促的起音读 year。',
      '录下 year、ear，再读 yell、well。前一组听有没有滑音，后一组看起音时嘴唇是否收圆。',
      ['year','年','ear','耳朵'], ['yell','大喊','well','好地'],
      'The yellow sign was easy to see this year.', '今年那块黄色标牌很容易看见。')
  ];
})();
