// Add quizzes to the six original readings. Keep the original date and title for old bookmarks.
(() => {
 const q=(q,options,answer,why)=>({q,options,answer,why});
 const checks=[
  [q("Why did the researchers look at Earth?",["To look for a new moon","To test how a known ocean looks at a distance","To prove that the planet has life"],1,"地球上的海洋是已知的，可以用来测试遥远观测方法。"),
   q("What does the passage say a similar glint from a distant planet could mean?",["There may be liquid water.","Life has been confirmed.","The surface must be covered in ice."],0,"could point to liquid water 表示可能有液态水。判断是否有生命还需要更多证据。")],
  [q("Which statement matches the proposal?",["Golf has won a place.","All 18 will be included.","18 disciplines are competing for 9 places."],2,"still in the running 说明尚在竞争，推荐也不代表已经获选。"),
   q("Which two factors does the passage say organisers must consider besides popularity?",["Costs and facilities","Ticket prices and medals","Weather and travel time"],0,"末句明确列出举办成本和所需设施。其他因素即使在现实中可能重要，本文也没有提及。")],
  [q("What helped to keep the upper air cold?",["A long drought","Strong winds","Warm seas"],1,"strong winds 是让高空气温维持较低的因素。"),
   q("Why compare many years?",["To predict the exact date of closure","To prove that winds never change","To separate a trend from yearly variation"],2,"某年的异常不必然代表长时间趋势逆转。")],
  [q("When does the article say Scarlet used MIT’s free materials to go beyond her school curriculum?",["In high school","After graduation from MIT","During a research job"],0,"while still in high school 明确说明她在读高中时使用了这些资料，文中没有给出首次使用的时间。"),
   q("What does the article recommend?",["Watching videos without exercises","Using a course with support and practice","Waiting to go to college"],1,"最后一句列出选课、找指导者和做练习三个步骤。")],
  [q("What does the percentage refer to?",["Songs with translations","Listeners who speak Spanish","Streams from countries where Spanish isn't the main language"],2,"统计单位是播放量。地区语言与个人理解能力也不同。"),
   q("Nearly 40% of Bad Bunny’s listeners on Spotify in 2026 could not understand Spanish.",["True","False","Not given"],2,"近 40% 指来自特定地区的播放量，文章没有统计听不懂西班牙语的听众比例，也没有证据与题干相矛盾。")],
  [q("What does “slopaganda” mean in its current sense?",["Low-quality AI material spread widely online to influence opinions","All digital art","Official advertising only"],0,"原文提到生成式 AI 制作、质量低、网上广泛传播和意图影响观点四个特点。"),
   q("What does the passage describe as new about “slopaganda”?",["The invention of the word","Its use to describe AI-generated propaganda","The practice of trying to influence public opinion"],1,"单词本身可追溯到 20 世纪 20 年代，近来出现的是它与生成式 AI 宣传内容相关的新义。")]
 ];
 window.topics.forEach((p,i)=>{p.questions=checks[i];p.channel='world';p.original=i});
 window.newTopics.forEach((p,i)=>{p.audio='audio/news/'+(i+1)+'.mp3'});
 window.topics.push(...window.newTopics);
 window.topics.sort((a,b)=>b.date.localeCompare(a.date));
 window.tenses.forEach((p,i)=>p.questions.push(...window.tensePlus[i].questions));
 window.weeklyTests=Array.from({length:12},(_,i)=>({title:'第 '+(i+1)+' 周 · 跨场景复测'}));
})();
