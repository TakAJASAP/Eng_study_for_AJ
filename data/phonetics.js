// Traditional British English teaching chart. IPA fields omit the enclosing slashes.
// Audio paths are relative to index.html. See audio/ipa/CREDITS.md.
window.phones = [
  // 单元音
  ['iː', 'sheep', 'ʃiːp', '绵羊', 'ship', 'ʃɪp', '轮船', '嘴角轻轻向两边伸展，舌前部抬高。保持这个位置，把声音拉长。', 'I can see three sheep.', '我能看到三只绵羊。'],
  ['ɪ', 'ship', 'ʃɪp', '轮船', 'sheep', 'ʃiːp', '绵羊', '从 /iː/ 的口型开始，放松嘴角，舌头略低一点。声音短促，马上收住。', 'The ship is big.', '这艘船很大。'],
  ['ʊ', 'full', 'fʊl', '满的', 'fool', 'fuːl', '傻瓜', '嘴唇略圆，舌后部向上抬，嘴角放松。快速读完，留意它比 /uː/ 短。', 'My bag is full.', '我的包满了。'],
  ['uː', 'pool', 'puːl', '游泳池', 'pull', 'pʊl', '拉', '双唇收圆，舌面抬高，保持气流平稳。和 /ʊ/ 比一比，声音更长，口型更紧。', 'We swim in the pool.', '我们在游泳池里游泳。'],
  ['e', 'bed', 'bed', '床', 'bad', 'bæd', '糟糕的', '双唇自然向两侧展开，舌前部稍抬。下巴比发 /æ/ 时抬高一点，短促收音。', 'My book is on the bed.', '我的书在床上。'],
  ['ə', 'away', 'əˈweɪ', '离开', 'way', 'weɪ', '路', '放松下巴和舌头，轻轻发一个很短的音。听 away 开头的 a，把重音留给后面的 way。', 'The bus drove away.', '公交车开走了。'],
  ['ɜː', 'bird', 'bɜːd', '鸟', 'bed', 'bed', '床', '双唇放松，舌头放在口腔中部，平稳地拖长声音。这里用英式发音，舌尖不用卷起。', 'A bird is in the tree.', '树上有一只鸟。'],
  ['ɔː', 'port', 'pɔːt', '港口', 'pot', 'pɒt', '锅', '舌后部略抬，双唇收圆。保持圆唇，把声音拉长，听听它和 /ɒ/ 的区别。', 'The ship left the port.', '船驶离了港口。'],
  ['æ', 'cat', 'kæt', '猫', 'cart', 'kɑːt', '手推车', '嘴角向两边展开，下巴比发 /e/ 时放得更低。舌头靠前，舌尖轻靠下门牙内侧。', 'The cat sat on a mat.', '猫坐在垫子上。'],
  ['ʌ', 'cup', 'kʌp', '杯子', 'cap', 'kæp', '帽子', '嘴唇自然张开，不收圆。舌头放在口腔中部偏低的位置，短而有力地发音。', 'I need a clean cup.', '我需要一个干净的杯子。'],
  ['ɑː', 'cart', 'kɑːt', '手推车', 'cat', 'kæt', '猫', '张大嘴，舌面放低，舌头略往后移。保持嘴唇放松，把声音拉长。', 'Put the box in the cart.', '把盒子放进手推车里。'],
  ['ɒ', 'pot', 'pɒt', '锅', 'port', 'pɔːt', '港口', '下巴放低，舌头靠后，嘴唇稍微收圆。快速收音，和 /ɔː/ 对比开口大小。', 'The pot is hot.', '锅很烫。'],

  // 双元音
  ['eɪ', 'late', 'leɪt', '迟到的', 'let', 'let', '允许', '先摆出 /e/ 的口型，再抬高舌前部，向 /ɪ/ 滑动。两段连起来只占一拍。', 'I am late for class.', '我上课迟到了。'],
  ['aɪ', 'bike', 'baɪk', '自行车', 'back', 'bæk', '后背', '先张大嘴，舌头放低，然后一边抬下巴，一边把舌前部抬向 /ɪ/。中间别停。', 'I ride my bike to school.', '我骑自行车上学。'],
  ['ɔɪ', 'toy', 'tɔɪ', '玩具', 'tie', 'taɪ', '领带', '从圆唇开始，舌头靠后。慢慢展开嘴角，舌头向前上方滑向 /ɪ/。', 'This toy is for you.', '这个玩具是送给你的。'],
  ['əʊ', 'coat', 'kəʊt', '外套', 'caught', 'kɔːt', '抓住了', '从轻松的 /ə/ 开始，双唇逐渐收圆，舌面抬向 /ʊ/。用一口气完成。', 'Take your coat with you.', '带上你的外套。'],
  ['aʊ', 'now', 'naʊ', '现在', 'no', 'nəʊ', '不', '开始时嘴张得较大，舌面放低。然后把双唇收成小圆形，向 /ʊ/ 滑动。', 'We can go now.', '我们现在可以走了。'],
  ['ɪə', 'ear', 'ɪə', '耳朵', 'air', 'eə', '空气', '先发短促的 /ɪ/，再放松舌头，向口腔中间的 /ə/ 滑动。后半段轻一些。', 'My left ear hurts.', '我左耳疼。'],
  ['eə', 'hair', 'heə', '头发', 'here', 'hɪə', '这里', '从 /e/ 的口型开始，比 /ɪə/ 开口更大。舌头滑回中间，结尾轻轻放松。', 'Her hair is long.', '她的头发很长。'],
  ['ʊə', 'tour', 'tʊə', '参观', 'two', 'tuː', '二', '先圆唇发 /ʊ/，然后放松双唇，滑向 /ə/。这里练传统英式读法，tour 也常读作 /tɔː/。', 'We took a campus tour.', '我们参观了校园。'],

  // 辅音
  ['p', 'pen', 'pen', '钢笔', 'Ben', 'ben', '本（人名）', '闭紧双唇，短暂蓄气，再突然张开。读 pen 时把手放在嘴前，感受送出的气流。', 'Can I use your pen?', '我能用你的钢笔吗？'],
  ['b', 'bat', 'bæt', '蝙蝠', 'pat', 'pæt', '轻拍', '双唇先闭紧再打开，送气比 /p/ 少。轻触喉咙，感受声带开始振动的时机。', 'A bat flew past us.', '一只蝙蝠从我们身边飞过。'],
  ['t', 'ten', 'ten', '十', 'den', 'den', '兽穴', '舌尖抵住上门牙后面凸起的齿龈，暂时挡住气流。迅速放开，读 ten 时送气。', 'Class starts at ten.', '十点开始上课。'],
  ['d', 'down', 'daʊn', '向下', 'town', 'taʊn', '城镇', '舌尖抵住上齿龈再迅速放开。读词首时送气比 /t/ 少，紧接着发出元音。', 'Sit down, please.', '请坐。'],
  ['tʃ', 'cheap', 'tʃiːp', '便宜的', 'jeep', 'dʒiːp', '吉普车', '嘴唇略向前，舌前部先抵住齿龈后方，再留一条小缝放出气流。两个动作紧连。', 'The tickets are cheap.', '这些票很便宜。'],
  ['dʒ', 'jeep', 'dʒiːp', '吉普车', 'cheap', 'tʃiːp', '便宜的', '舌前部先挡住气流再慢慢放开。位置与 /tʃ/ 一样，尝试让声带振动，减少送气。', 'We rode in a jeep.', '我们坐了吉普车。'],
  ['k', 'cold', 'kəʊld', '冷的', 'gold', 'ɡəʊld', '黄金', '舌尖放低，舌后部抬起抵住软腭。突然放开，读 cold 时感受气流冲出。', 'My hands are cold.', '我的手很冷。'],
  ['ɡ', 'goat', 'ɡəʊt', '山羊', 'coat', 'kəʊt', '外套', '舌后部抵住软腭再放开，保持喉咙放松。和 /k/ 相比，送气更少，声带较早振动。', 'A goat eats grass.', '山羊吃草。'],
  ['f', 'fan', 'fæn', '风扇', 'van', 'væn', '厢式货车', '上门牙轻碰下唇内侧，让气流从缝里持续吹出。把手指放在喉咙上，保持声带不振动。', 'Please turn on the fan.', '请打开风扇。'],
  ['v', 'van', 'væn', '厢式货车', 'fan', 'fæn', '风扇', '上门牙轻碰下唇，和发 /f/ 时一样。保持气流，同时让声带振动，试着摸摸喉咙。', 'The van is white.', '这辆厢式货车是白色的。'],
  ['θ', 'thin', 'θɪn', '薄的', 'sin', 'sɪn', '罪过', '舌尖轻放在上下门牙之间，留一点缝。让气流从舌尖和上牙之间通过，声带不振动。', 'The paper is thin.', '这张纸很薄。'],
  ['ð', 'then', 'ðen', '然后', 'den', 'den', '兽穴', '舌尖轻抵上门牙边缘，保持一条窄缝。像发 /θ/ 一样送气，同时让声带振动。', 'Read first, then write.', '先读，然后写。'],
  ['s', 'sip', 'sɪp', '小口喝', 'zip', 'zɪp', '拉链', '上下牙齿靠近，舌尖接近上齿龈，留下细缝。让气流从舌面中间通过，声带不振动。', 'Sip the tea slowly.', '慢慢小口喝茶。'],
  ['z', 'zip', 'zɪp', '拉链', 'sip', 'sɪp', '小口喝', '保持 /s/ 的口型和舌位，加上声带振动。手指轻触喉咙，交替发 /s/ 和 /z/。', 'The zip is broken.', '拉链坏了。'],
  ['ʃ', 'shoe', 'ʃuː', '鞋', 'Sue', 'suː', '苏（人名）', '嘴唇稍向前伸，舌前部靠近齿龈后方。像提醒别人安静时那样持续送气，声带不振动。', 'Where is my other shoe?', '我的另一只鞋在哪儿？'],
  ['ʒ', 'beige', 'beɪʒ', '米色的', 'bays', 'beɪz', '海湾（复数）', '先摆好 /ʃ/ 的口型，再让声带振动。听 beige 最后的摩擦声，收尾时别再加元音。', 'The walls are beige.', '墙是米色的。'],
  ['m', 'map', 'mæp', '地图', 'nap', 'næp', '小睡', '双唇闭合，让声音从鼻腔出来。轻碰嘴唇感受振动，再打开双唇读完 map。', 'Look at the map.', '看看这张地图。'],
  ['n', 'net', 'net', '网', 'met', 'met', '遇见了', '嘴唇略开，舌尖抵住上齿龈，让气流从鼻子出去。和 /m/ 比一比嘴唇的位置。', 'The ball hit the net.', '球碰到了网。'],
  ['ŋ', 'sing', 'sɪŋ', '唱歌', 'sin', 'sɪn', '罪过', '舌尖放低，舌后部抬起抵住软腭，让声音从鼻腔出来。读完 sing 直接停住，别加 /ɡ/。', 'I like to sing.', '我喜欢唱歌。'],
  ['h', 'hat', 'hæt', '帽子', 'at', 'æt', '在', '喉咙放松，先摆出后面元音的口型。像对着玻璃哈气一样轻轻呼气，再接元音。', 'I lost my hat.', '我的帽子丢了。'],
  ['l', 'light', 'laɪt', '灯', 'right', 'raɪt', '右边', '舌尖轻抵上齿龈，让气流从舌头两侧通过。读 light 的开头时，确认舌尖有接触。', 'Turn on the light.', '把灯打开。'],
  ['r', 'right', 'raɪt', '右边', 'light', 'laɪt', '灯', '舌尖向上齿龈后方抬起，留一点距离，嘴唇略圆。舌尖悬空，别碰上腭或颤动。', 'Turn right at the gate.', '在大门处右转。'],
  ['w', 'wet', 'wet', '湿的', 'vet', 'vet', '兽医', '双唇收圆向前，舌后部抬高，再迅速滑向下一个元音。上门牙不碰下唇。', 'My shoes are wet.', '我的鞋湿了。'],
  ['j', 'yet', 'jet', '还', 'wet', 'wet', '湿的', '舌前部抬向硬腭，留出空隙，迅速滑向下一个元音。听 yet 开头字母 y 的声音。', 'I am not ready yet.', '我还没准备好。']
].map(([ipa, word, wordIpa, meaning, contrast, contrastIpa, contrastMeaning, tip, example, translation], i) => ({
  ipa, group: i < 12 ? '单元音' : i < 20 ? '双元音' : '辅音',
  word, wordIpa, meaning, contrast, contrastIpa, contrastMeaning, tip, example, translation,
  audio: 'audio/ipa/sound-' + String(i + 1).padStart(2, '0') + '.mp3',
  wordAudio: 'audio/ipa/word-' + word.toLowerCase() + '.mp3',
  contrastAudio: 'audio/ipa/word-' + contrast.toLowerCase() + '.mp3'
}));

