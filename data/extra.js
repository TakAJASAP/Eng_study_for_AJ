// 日期为来源发布日期。新增专题放在数组开头，每条保留独立出处。
window.topics = [
  {
    title: "从太空寻找海面的反光",
    en: "Can a Glint of Light Reveal an Ocean?",
    category: "太空探索",
    date: "2026-12-16",
    source: "NASA Science",
    url: "https://science.nasa.gov/missions/osiris-apex/distant-view-of-earths-shining-oceans-aids-nasa-habitable-world-hunt/",
    text: "Imagine trying to spot an ocean on a planet that looks like a tiny dot. To test one way of doing this, NASA researchers used Earth as a model. As a spacecraft approached our planet, its instruments picked up a glint of sunlight bouncing off the sea. The angle mattered. From the spacecraft, the bright part of Earth looked like a thin crescent moon. A similar signal from a distant planet could point to liquid water. Scientists would still need more evidence to say whether life existed there.",
    zh: "想象一下，一颗行星看起来只有一个小点，你却要在上面找出海洋。为了测试一种寻找海洋的方法，美国航天局的研究人员把地球当作模型。探测器飞近地球时，仪器捕捉到了海面反射的一缕阳光。观测角度很关键。当时地球上能看到的亮面只有一弯，很像新月过后几天的月牙。遥远行星上若出现类似信号，可能意味着那里有液态水。至于是否存在生命，科学家还需要更多证据。",
    words: [
      { en: "use something as a model", zh: "以某物为模型或范例", example: "We used our school garden as a model for a much larger park." },
      { en: "pick up", zh: "探测到，接收到", example: "The microphone can pick up a whisper from across the room." },
      { en: "a glint of sunlight", zh: "一闪而过的阳光", example: "A glint of sunlight on a window caught my eye." },
      { en: "point to", zh: "表明，指向", example: "The survey results point to a need for longer library hours." }
    ],
    prompt: "Should governments spend money on exploring distant planets? Why or why not?",
    sample: "I think a share of the research budget should go to space exploration. Figuring out how to detect oceans from so far away is a fascinating challenge. It also gives science teachers a great way to explain everyday things, like why the sea shines at sunset."
  },
  {
    title: "哪些项目能进奥运会？",
    en: "Which Sports Should Make the Olympic Cut?",
    category: "体育赛事",
    date: "2026-12-15",
    source: "国际奥委会",
    url: "https://www.olympics.com/ioc/news/brisbane-2032-olympic-sports-programme-ioc-executive-board-confirms-disciplines-recommended-for-inclusion-and-those-requiring-further-evaluation",
    text: "If you could add one sport to the Olympics, what would you choose? The organisers of the 2032 Games in Brisbane face a tough decision. In December, the International Olympic Committee’s executive board recommended 38 disciplines for inclusion. Another 18 are still in the running for nine places in the committee’s proposal. Surfing and golf are both on that list. A final decision is due in April 2027. Popularity matters, but organisers also have to take into account the cost of hosting each event and the facilities it requires.",
    zh: "如果能给奥运会增加一项运动，你会选什么？2032 年布里斯班奥运会的组织者正面临一道难题。12 月，国际奥委会执委会建议将 38 个分项列入比赛。另有 18 个分项仍在争夺国际奥委会提案中剩下的 9 个名额，冲浪和高尔夫都在其中。最终决定预计将在 2027 年 4 月作出。除了受欢迎程度，组织者还要考虑每项比赛的举办成本和场地设施需求。",
    words: [
      { en: "face a tough decision", zh: "面临艰难的选择", example: "I faced a tough decision when two colleges offered me places." },
      { en: "in the running", zh: "仍有机会入选或获胜", example: "Three cities are still in the running to host the festival." },
      { en: "a final decision", zh: "最终决定", example: "I visited both campuses before making a final decision." },
      { en: "take into account", zh: "把……考虑在内", example: "The coach took our exam dates into account when planning practice." }
    ],
    prompt: "What should matter most when a city chooses which sporting events to host?",
    sample: "I’d look at how useful the facilities would be afterwards. A swimming pool could serve local schools for years after a competition. If a sport needs a very expensive venue that residents can hardly use, I’d put it lower on the list."
  },
  {
    title: "臭氧空洞变大，恢复还在继续吗？",
    en: "What Can One Year Tell Us About Ozone Recovery?",
    category: "生态环境",
    date: "2026-12-14",
    source: "世界气象组织",
    url: "https://public.wmo.int/media/news/unusually-large-2026-antarctic-ozone-hole-closes",
    text: "The hole in the ozone layer over Antarctica was unusually large in 2026. It closed on 5 December. Does its size mean that years of work to protect the atmosphere have failed? The World Meteorological Organization says the long-term recovery is still on track. The size of the hole can vary from year to year. This season, strong winds helped keep the air high above Antarctica cold, creating conditions that favour ozone loss. To spot a trend, scientists need to compare measurements across many years.",
    zh: "2026 年南极上空的臭氧空洞面积异常大，于 12 月 5 日闭合。面积这么大，是否意味着多年来保护大气的努力落空了？世界气象组织表示，臭氧层仍在按预期逐步恢复。空洞的大小每年都可能不同。这一季，强风使南极上空的高层大气保持低温，形成了容易造成臭氧损耗的条件。要看出趋势，科学家需要对比多年的测量数据。",
    words: [
      { en: "the ozone layer", zh: "臭氧层", example: "We studied the ozone layer in geography class." },
      { en: "on track", zh: "按计划进行，进展顺利", example: "Our team is on track to finish the project by Friday." },
      { en: "vary from year to year", zh: "每年有所不同", example: "The number of applicants can vary from year to year." },
      { en: "spot a trend", zh: "发现趋势", example: "It is easier to spot a trend when the data is shown on a graph." }
    ],
    prompt: "How can reporters make environmental statistics easier for the public to understand?",
    sample: "I’d start with a simple line graph showing changes over several decades. Then I’d point out where the latest figure sits on the graph. That way, readers can see both the unusual result and the general direction of change."
  },
  {
    title: "进大学前，先上麻省理工的课",
    en: "Taking MIT Classes Before College",
    category: "美国校园",
    date: "2026-12-09",
    source: "MIT News",
    url: "https://news.mit.edu/2026/love-letter-learning-scarlet-gitelson-1209",
    text: "What can you do when your school is about to run out of classes in your favourite subject? For Scarlet Gitelson, the answer was to study physics online. While still in high school, she used free materials from MIT OpenCourseWare to go beyond the school curriculum. She even worked through a course on how objects move in space with the support of a teacher. Now a first-year student at MIT, she is doing research on black holes. Her story offers a practical idea for independent study. Pick a course, find a mentor and tackle the exercises.",
    zh: "学校里最喜欢的学科快没有新课可选了，你能怎么办？斯卡利特·吉特尔森选择上网学物理。她还在读高中时，就利用麻省理工学院的免费开放课程资源，学习校内大纲之外的知识。在老师的支持下，她甚至学完了一门研究天体运动的课程。如今她是麻省理工的大一学生，正在研究黑洞。她的经历提供了一个可操作的自学思路。选一门课，找一位导师，动手做题。",
    words: [
      { en: "run out of", zh: "用完，耗尽", example: "I ran out of time before I could check my answers." },
      { en: "go beyond", zh: "超出，超越", example: "The reading group encouraged me to go beyond the textbook." },
      { en: "work through", zh: "逐步学完或解决", example: "We worked through three practice tests together." },
      { en: "independent study", zh: "自主学习", example: "I set aside an hour for independent study each morning." }
    ],
    prompt: "What subject would you like to study online before starting university in the United States?",
    sample: "I’d choose an introductory statistics course. I want to study psychology, and I know I’ll need to make sense of research papers. I’d try one lesson a week and compare my answers with a friend so we could catch each other’s mistakes."
  },
  {
    title: "年度歌单里的跨语言流行",
    en: "Why Do We Love Songs in Languages We Don’t Speak?",
    category: "流行文化",
    date: "2026-12-02",
    source: "Spotify Newsroom",
    url: "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    text: "Can a song become a favourite before you understand a single line? Spotify’s 2026 figures suggest that music travels easily across language barriers. Bad Bunny topped the platform’s global artist chart for the fifth time. Nearly 40 per cent of his streams came from countries where Spanish is not the main language. Of course, the figures tell us little about what individual listeners understand. Still, it is easy to imagine someone falling in love with a beat first and looking up the lyrics later.",
    zh: "一句歌词都没听懂，你就可能爱上一首歌吗？Spotify 的 2026 年数据表明，音乐很容易跨越语言障碍。Bad Bunny 第五次登上该平台全球艺人榜榜首。他的播放量中，近 40% 来自主要语言并非西班牙语的国家。当然，单凭这些数字，我们很难判断每位听众能听懂多少。不过，不难想象有人先迷上节拍，之后才去查歌词。",
    words: [
      { en: "language barriers", zh: "语言障碍", example: "A few sketches helped us overcome language barriers." },
      { en: "top the chart", zh: "登上排行榜首位", example: "Her latest song topped the chart in three countries." },
      { en: "fall in love with", zh: "爱上，迷上", example: "I fell in love with jazz at a campus concert." },
      { en: "look up the lyrics", zh: "查找歌词", example: "I often look up the lyrics after listening to a new song." }
    ],
    prompt: "Describe a time when music helped you learn something about another language or culture.",
    sample: "I once heard an English song on the bus and spent the whole day humming the tune. When I looked up the lyrics, I discovered that the singer was talking about missing home. The melody sounded so cheerful that the meaning came as a real surprise."
  },
  {
    title: "牛津年度词里的 AI 宣传",
    en: "What Does “Slopaganda” Mean?",
    category: "语言与科技",
    date: "2026-12-01",
    source: "牛津大学出版社",
    url: "https://corp.oup.com/news/slopaganda-is-the-oxford-word-of-the-year-2026/",
    text: "A strange video appears in your feed. It makes you angry, and you feel an urge to share it. Who made it, and why? Oxford University Press chose “slopaganda” as its 2026 Word of the Year. The term combines “slop” and “propaganda”. In its current sense, it describes poor-quality material made with generative AI and spread widely online to influence people’s views. The word itself dates back to the 1920s. Its new meaning gives us a way to talk about an old problem in a digital age.",
    zh: "你刷到一条奇怪的视频，觉得很气愤，忍不住想转发。它是谁做的？目的又是什么？牛津大学出版社将“slopaganda”选为 2026 年度词。这个词由表示劣质内容的“slop”和表示宣传的“propaganda”拼合而成。它现在指用生成式人工智能制作、在网上广泛传播以影响人们观点的低质宣传内容。这个词本身可追溯到 20 世纪 20 年代。它的新含义让我们有了一个说法，来讨论数字时代的老问题。",
    words: [
      { en: "in your feed", zh: "在你刷到的动态里", example: "Do you often see travel videos in your feed?" },
      { en: "feel an urge to", zh: "有一股想做某事的冲动", example: "I sometimes feel an urge to check my phone during a film." },
      { en: "influence people’s views", zh: "影响人们的看法", example: "A powerful photograph can influence people’s views on an issue." },
      { en: "date back to", zh: "追溯到", example: "Some buildings on campus date back to the nineteenth century." }
    ],
    prompt: "How could schools help students judge whether information on social media is reliable?",
    sample: "I’d ask students to trace a popular post back to its original source. They could compare the full interview with a short clip and discuss what was left out. Seeing how a small edit changes the meaning would make the lesson memorable."
  }
];
