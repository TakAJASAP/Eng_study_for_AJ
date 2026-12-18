(() => {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const main = $('#main'), modal = $('#modal'), notice = $('#notice');
const {drills, phones, tenses, topics, icons, adventures, dailyTexts, localTalk, mixed, tensePlus, soundLab, soundSources, weeklyTests, coachUnits} = window;
const escape = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function icon(name, size=20, solid=false) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}
const btn = (act,label,css='btn',attr='')=>`<button type="button" class="${css}" data-act="${act}" ${attr}>${label}</button>`;
const link = (href,label,css='')=>`<a href="#${href}" class="${css}">${label}</a>`;
const cap = (i,clr)=>`<span class="cap ${clr}">${icon(i,24)}</span>`;
const say = (text,url='',label='',cls='sound')=>btn('say',icon('Volume2',19)+label,cls,`data-say="${escape(text)}" data-url="${url}" aria-label="朗读${escape(text.slice(0,28))}"`);
const details=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}${icon('ChevronDown',18)}</summary><div class="detailsbody">${body}</div></details>`;
const para=text=>`<p class="english" lang="en">${escape(text)}</p>`;
const note=text=>`<p class="note">${icon('Lightbulb',18)}<span>${escape(text)}</span></p>`;
const monthDay=d=>`${d.getMonth()+1} 月 ${d.getDate()} 日`;
const pad=n=>String(n).padStart(2,'0');
function key(d=new Date()){return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
const offset=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const days=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
const storeKey='lingopath:academic:v1';
const defaults=()=>({goal:'7.5', start:key(), log:{}, fav:[], drafts:{}, checks:{}, mistakes:[], memory:{}, badges:{}, best:0, attempts:{}, notes:{}, coach:{}, speechCheck:{}, minutes:{}});
const data=defaults();
let persistent=true;
try {
  const previous=localStorage.getItem(storeKey);
  if(previous)Object.assign(data,JSON.parse(previous));
  localStorage.setItem(storeKey,JSON.stringify(data))
} catch {persistent=false}
function save(){
  try {localStorage.setItem(storeKey,JSON.stringify(data));persistent=true}
  catch {persistent=false;toast('浏览器存储不可用，本次记录仅在当前页面有效')}
}
const today=()=>key();
const stage=i=>['打好基础','专项提升','考前冲刺'][Math.floor(i/4)];
const dayIndex=()=>Math.max(0,days(today(),data.start));
const week=()=>Math.min(11,Math.floor(dayIndex()/7));
const weekday=()=>dayIndex()%7;
const learned=id=>Object.values(data.log).some(ids=>ids.includes(id));
const done=id=>(data.log[today()]||[]).includes(id);
const completeCount=()=>new Set(Object.values(data.log).flat()).size;
const nav={home:'学习首页',plan:'学习计划',ipa:'音标学习',grammar:'时态语法',skills:'听说读写',talk:'地道口语',extra:'热点英语'};
const types={
  ipa:['音标学习','AudioLines','violet',9],
  grammar:['时态语法','BookOpen','blue',14],
  listen:['听力训练','Headphones','orange',10,'Listening'],
  speak:['口语训练','Mic','green',8,'Speaking'],
  read:['阅读训练','BookOpenText','blue',12,'Reading'],
  write:['写作训练','PenLine','pink',15,'Writing'],
  quest:['校园闯关','Flag','green',8],
  extra:['热点英语','Globe2','green',13],
  daily:['语境精听','BookOpenText','blue',12],
  talk:['地道口语','MessagesSquare','green',8],
  mixed:['混合时态','Layers','blue',14],
  weekly:['周末复测','ListChecks','orange',12]
};
const skills=Object.keys(drills);
const typePage=t=>skills.includes(t)?'skills':t==='mixed'?'grammar':t==='weekly'?'plan':t;
const training=[
  ['校园初见','用简单句介绍自己，听清姓名、专业和住处。'],
  ['校园日常','记录时间和地点，分辨习惯与眼前正在发生的事。'],
  ['回顾经历','用过去式把一件校园小事按顺序讲完整。'],
  ['表达计划','描述下一步安排，复习基础时态并检查常错音。'],
  ['积累学术词汇','归纳段落主旨，找出题干与原文中的同义替换。'],
  ['描述变化','按时间顺序描述变化，用例子解释观点。'],
  ['分析因果','找出事件先后与因果关系，区分事实和推断。'],
  ['组织观点','用让步、对比和例证组织一段连贯的英文回答。'],
  ['定位关键信息','限时定位证据，练习概括数据的主要特征。'],
  ['比较与推断','分辨作者立场，口头讨论两个方案的优缺点。'],
  ['限时输出','练习在时间限制内提炼要点、写作和修改。'],
  ['综合复盘','回听自己的回答，对照评分标准复盘，再完成一套官方样题。']
];
const quotes=[
 ['A little progress each day adds up to a big change.','每天进步一点点，日积月累便是巨大的改变。'],
 ['Every expert was once a beginner.','每一位行家，都曾是初学者。'],
 ['Small steps can take you a long way.','一步一步走，也能走得很远。'],
 ['Make mistakes, then make progress.','从错误里学习，在练习中进步。'],
 ['One new word can open a whole new world.','学会一个新词，也许就打开了一个新世界。'],
 ['Start where you are, and keep going.','从此刻出发，一直走下去。'],
 ['A good question is the start of a great conversation.','一段精彩的对话，从一个好问题开始。']
];
const splits=[0,4,8,12,16,20,24,28,32,36,40,42,44];
const lessons={daily:dailyTexts,talk:localTalk,mixed,weekly:weeklyTests,quest:adventures,ipa:phones,grammar:tenses,...drills,extra:topics};
// Route keys stay valid from both the site root and a GitHub project subdirectory.
const idFor=(t,i)=>t+'/'+(t==='extra'?topics[i].date+'-'+topics[i].en.toLowerCase().replace(/[^a-z0-9]+/g,'-'):i+1);
function resolve(id) {
  const [t,num]=id.split('/');
  if(!Object.hasOwn(lessons,t))return null;
  const i=t==='extra'?topics.findIndex((_,j)=>idFor(t,j)===id):Number(num)-1;
  const item=lessons[t][i];
  if(!item||idFor(t,i)!==id)return null;
  const [label,symbol,color,time]=types[t];
  const title=t==='ipa'?i===0?'元音辨析 /iː/ 与 /ɪ/':`${item.group} /${item.ipa}/ · ${item.word} 与 ${item.contrast}`:
    t==='grammar'?item.title+' · '+item.en:item.title;
  return {t,i,item,id,title,label,symbol,color,mins:t==='write'?(i>9?40:i>7?20:time):time+(skills.includes(t)?Math.floor(i/4)*4:0)};
}
function daily(w=week(),d=weekday()){
 const serial=w*7+d;
 const phoneme=splits[w]+d%(splits[w+1]-splits[w]);
 const todayNews=topics.filter(v=>['AI','BBC'].includes(v.channel));
 const ai=todayNews.filter(v=>v.channel==='AI'),bbc=todayNews.filter(v=>v.channel==='BBC');
 const report=(w%2===0?ai:bbc)[Math.floor(w/2)];
 const weekend=w<6?topics.find(x=>x.original===w):todayNews[(w+1)%todayNews.length];
 const schedule=[
  [['ipa',phoneme],['listen',w]],
  [['ipa',phoneme],['grammar',w]],
  [['ipa',phoneme],['read',w]],
  [['ipa',phoneme],['speak',w]],
  [['quest',w],['write',w]],
  [['mixed',w],['extra',topics.indexOf(report)]],
  [['extra',topics.indexOf(weekend)],['weekly',w]]
 ];
 return [['daily',serial],schedule[d][0],['talk',serial],schedule[d][1]].map(([type,i])=>resolve(idFor(type,i)))
}
const dayPlan=[
 '听两遍短文，尝试复述。对照音素后，听清人物、地点和最后确认的信息。',
 '用词组给自己造句。读懂时间线，再辨析相近时态并改错。',
 '跟读音标后定位证据。每个答案都要能指出原文依据。',
 '回听跟读录音。换一个自己的例子，再说第二遍。',
 '完成对话后，把口语里的请求或观点改写成更正式的文字。',
 '先独立完成混合填空，再读新闻，标记作者表达确定和推测时的用词。',
 '不看笔记做跨场景复测。回到出错的短文和对话，用新例子解释答案。'
];

const nextTask=()=>daily().find(x=>!done(x.id));
function streak(){
  let d=new Date(), count=0;
  if(!data.log[key(d)])d=offset(d,-1);
  while(data.log[key(d)]?.length){count++;d=offset(d,-1)}
  return count
}
let timer;
function toast(msg){
  notice.textContent=msg;notice.classList.add('show');
  clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('show'),3000)
}
function header(active){
  $('#top').innerHTML=`<a href="#home" class="brand"><img src="./assets/mark.svg" alt="" width="40" height="40">LingoPath</a>
    <nav id="nav" aria-label="主导航">${Object.entries(nav).map(([k,v])=>`<a href="#${k}" ${k===active?'aria-current="page"':''}>${v}${k==='extra'?'<i></i>':''}</a>`).join('')}</nav>
    <div class="utilities">
    <a href="#favorites" class="bookmark ${active==='favorites'?'chosen':''}" aria-label="我的收藏" title="我的收藏">${icon('Bookmark',22)}</a>
    ${btn('profile','<img src="./assets/avatar.svg" alt="" width="38" height="38">'+icon('ChevronDown',16),'avatar','aria-label="个人学习记录与设置"')}
    ${btn('menu',icon('Menu',24),'hamburger','aria-label="导航菜单" aria-controls="nav" aria-expanded="false"')}</div>`
}
function bar(n,total){return `<div class="bar"><span style="width:${n/total*100}%"></span></div>`}
const flagDone=()=>`<span class="done">${icon('CircleCheck',16)} 已完成</span>`;
function taskRow(x,checkToday=false,extra='',status=''){
  const {id,t,i,color,title,label,symbol,mins}=x;
  const hit=status==='complete'||(!status&&(checkToday?done(id):learned(id)));
  const detail=t==='ipa'?`${phones[i].word} · ${phones[i].meaning}`:'';
  return link(id,`${cap(symbol,color)}<div class="rowmain"><strong>${t==='ipa'&&!checkToday&&extra==='single'?'/'+phones[i].ipa+'/ '+detail:title}</strong>
   <small>${label}<b></b>${mins} 分钟${extra&&extra!=='single'?' · '+extra:''}</small></div>
   ${hit?flagDone():`<span class="start">${status==='review'?'复习':'开始'}${icon('ChevronRight',15)}</span>`}`,'task')
}
function calendar(){
  const now=new Date(), monday=offset(now,-((now.getDay()+6)%7));
  return `<section class="card calendar"><div class="between">
    <h2>学习打卡</h2><span class="fire"><svg width="18" height="21" viewBox="0 0 24 28" aria-hidden="true"><path fill="#ff813e" d="M12 1c7 5 12 11 10 18C19 31 0 28 2 14q2-5 5-7 0 4 2 5Q14 7 12 1"/><path fill="#ffd478" d="M13 12c-1 4-7 6-5 11 2 5 10 2 9-3q0-4-4-8"/></svg>连续学习 <strong>${streak()}</strong> 天</span></div>
    <div class="week">${[...'一二三四五六日'].map((name,i)=>{
      const date=offset(monday,i),has=data.log[key(date)]?.length;
      return `<div class="${has?'checked ':''}${key(date)===today()?'now':''}" aria-label="${monthDay(date)}${has?'已打卡':''}"><small>${name}</small><span>${has?icon('Check',17):date.getDate()}</span></div>`
    }).join('')}</div>
    <a href="#practice" class="calendar-tip">${icon(data.log[today()]?'CircleCheck':'Clock3',16)}${data.log[today()]?'已打卡 · ':''}已练 ${activeMinutes()} / 30 分钟 <strong>${activeMinutes()>=30?'查看练习':'继续练习'} ${icon('ChevronRight',14)}</strong></a></section>`
}
function home(){
  const list=daily(),n=list.filter(x=>done(x.id)).length,w=week(),q=weekday(),quote=quotes[q];
  return `<section class="hero">
    <div class="eyebrow">${icon('GraduationCap',19)}美国留学 <b></b> IELTS Academic</div>
    <h1>雅思 <em>${data.goal}</em> 进阶计划</h1>
    <div class="metadata"><span>${icon('CalendarDays',17)}第 ${w+1} / 12 周</span><i></i><span>${icon('Flag',17)}${dayIndex()>=84?'周期复习':'阶段'+['一','二','三'][Math.floor(w/4)]+' · '+stage(w)}</span>${btn('settings',icon('PencilLine',15),'edit','aria-label="调整计划" title="调整计划"')}</div>
    <div class="actions">${link(nextTask()?.id||'practice',(n===list.length?'继续加练':'开始今日学习')+icon('ArrowRight',19),'btn primary') }
    ${data.placement?btn('settings',icon('SlidersHorizontal',17)+'调整计划','btn light'):btn('placement',icon('Compass',18)+'起点测评','btn light')}</div>
   </section>
   <div class="dashboard">
    <section class="card today">
      <div class="between"><h2>今日任务 <span class="pill">${n} / ${list.length}</span></h2><span class="minor">${icon('Clock3',16)}${n===list.length?'全部完成':(n?'还需 ':'预计 ')+list.filter(x=>!done(x.id)).reduce((a,v)=>a+v.mins,0)+' 分钟'}</span></div>
      ${bar(n,list.length)}<div class="rows">${list.map(x=>taskRow(x,true)).join('')}</div>
    </section>
    <aside>${calendar()}
      <section class="card quote"><div class="between"><h2>每日一句</h2>${say(quote[0],`audio/listen/quote${q+1}.mp3`)}</div>
      <blockquote lang="en">${quote[0]}</blockquote><p>${quote[1]}</p></section>
    </aside>
   </div>
   ${coachBanner()}${challenges()}
   <section class="home-section"><div class="between"><h2>听说读写专项</h2>${link('skills','全部训练'+icon('ChevronRight',16),'more')}</div>${skillCards()}</section>
   <section class="home-section"><div class="between"><h2>热点英语 <small>Extra Study</small></h2>${link('extra','全部话题'+icon('ChevronRight',16),'more')}</div>${topicCards(3)}</section>`
}
function pageHeading(title,sub,act=''){
  return `<div class="pagehead between"><div><h1>${title}</h1><p>${sub}</p></div>${act}</div>`
}
function plan(w=week(),d=weekday()) {
  const wStart=offset(new Date(data.start+'T12:00:00'),w*7+(w===11&&dayIndex()>=84?Math.floor(dayIndex()/7-11)*7:0));
  const active=w===week()&&d===weekday(),record=data.log[key(offset(wStart,d))]||[];
  const goals=Number(data.goal)>=7.5?'用自己的话改写题干，限时作答。复盘时为每个错项找出原文证据，并重写最薄弱的一段。':
  Number(data.goal)>=6.5?'先保证段落结构清楚，再替换重复的词。每周录两次同一道口语题，比较停顿和语法。':'先听懂关键信息，再用完整句回答。每天跟读三遍，记下两个能在校园里用到的表达。';
  return pageHeading('12 周学习计划','雅思学术类 · 美国留学 · 目标 '+data.goal+' 分',btn('settings',icon('SlidersHorizontal',17)+'调整计划','btn primary'))+
    `<div class="plan"><div class="card weekindex">${training.map(([name],i)=>`${i%4?'':'<h3>'+stage(i)+'</h3>'}${link(`plan/${i+1}/${i===week()?weekday()+1:1}`,`<small>第 ${i+1} 周</small> ${name} ${i===week()?'<i>本周</i>':''}`,i===w?'selected':'')}`).join('')}</div>
    <div class="card schedule"><small class="kicker">WEEK ${pad(w+1)} &nbsp; / &nbsp; ${stage(w)}</small><h2>${training[w][0]}</h2>
    <p>${training[w][1]}</p>${note(data.goal+' 分目标练法 · '+goals)}
    <div class="days">${['预习','输入','辨析','巩固','综合','拓展','复盘'].map((v,i)=>link(`plan/${w+1}/${i+1}`,`<small>D${i+1}</small>${v}`,i===d?'selected':'')).join('')}</div>
    <p class="sub clockline">${icon("Clock3",16)} 建议 ${daily(w,d).reduce((s,x)=>s+x.mins,0)} 分钟 · ${dayPlan[d]}</p>
    <div class="rows">${daily(w,d).map(x=>taskRow(x,active,active?'今日':'',active?'':record.includes(x.id)?'complete':'scheduled')).join('')}</div>
    <div class="between planbottom">${link('plan','回到本周','more')}${btn('setWeek','从这一周开始'+icon('ArrowRight',16),'btn soft',`data-week="${w}"`)}</div></div></div>
    <div class="card info"><div class="between"><h2>本周掌握得怎样？</h2>${link("weekly/"+(w+1),"本周复测"+icon("ArrowRight",16),"more")}</div><p>每天精听一个新场景，学习 3 个表达，回忆前几天的搭配。再完成一次日常口语和两项专项。建议时长包含复述、作答、检查和改写，可以分段进行。</p>${link("daily/"+(w*7+1),"从本周第一篇开始","more")}</div><div class="card info"><h2>每四周，检查一次进度</h2><p>第 4 周尝试不用提示做一分钟自我介绍。第 8 周限时读一篇文章，标出支持每个答案的原句。第 12 周用官方完整样题检查听读正确率，并对照口语和写作评分标准复盘。</p>
    <p>这是可重复的训练周期。初学者可以多用几周打基础。站内练习不预测分数，申请前请核对目标学校和专业的总分与单项要求。</p>${official}</div>`
}
const official=`<a class="more" href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noopener">IELTS Academic 官方样题 ${icon('ArrowUpRight',16)}</a>`;


function ipaPage() {
 return pageHeading('音标学习','44 个英式音素 · 点击小喇叭试听，点击音标进入跟读和听辨。')+
 `${coachLink("ipa")}<div class="card module"><p class="sub">/ː/ 表示长音，/ˈ/ 标出重读音节。先模仿口型，再跟读例词。音频为合成示范，部分辅音带轻微的 /ə/。</p>
 ${['单元音','双元音','辅音'].map((g,n)=>`<h2>${g} <small>${['Short & long vowels','Diphthongs','Consonants'][n]}</small></h2>
 <div class="phonegrid">${phones.map((p,i)=>p.group!==g?'':`<div class="phone ${['violet','blue','green'][n]}">${link(idFor('ipa',i),`<strong>/${p.ipa}/</strong><span>${p.word}</span>`)}${say(p.word,p.audio)}${learned(idFor('ipa',i))?icon('CircleCheck',15):''}</div>`).join('')}</div>`).join('')}</div>`
}
function grammarPage(tab){
 if(tab==='mixed')return mixedPage();
 return pageHeading('时态语法','12 种常用时态结构 · 自由切换主语和动词，练习肯定句、否定句和疑问句。')+
 `${grammarTabs(false)}${coachLink("grammar")}<div class="grid grammargrid">${tenses.map((v,i)=>link(idFor('grammar',i),
 `<div class="between"><span class="kicker">UNIT ${pad(i+1)}</span>${learned(idFor('grammar',i))?flagDone():icon('ChevronRight',18)}</div><h2>${v.title}</h2><small>${v.en} · 9 题</small><p>${v.form}</p>`,'card tile')).join('')}</div>`
}
function skillCards(active=''){
  return `<div class="skillgrid">${skills.map(t=>{
    const [name,symbol,color,,,]=types[t],n=drills[t].filter((_,i)=>learned(idFor(t,i))).length;
    return link('skills/'+t,`${cap(symbol,color)}<div><strong>${name}</strong><small>${types[t][4]} · ${n}/12</small></div>${icon('ChevronRight',18)}`,'skill card '+color+(active===t?' selected':''))
  }).join('')}</div>`
}
function skillsPage(active){
  if(!skills.includes(active))active='listen';
  return pageHeading('听说读写','每周一组留学场景练习，难度从日常交流逐步过渡到学术表达。')+
  skillCards(active)+coachLink(active)+`<div class="card module"><h2>${types[active][0]} <small>${types[active][4]}</small></h2>
  <div class="rows twocol">${drills[active].map((_,i)=>taskRow(resolve(idFor(active,i)),false,'第 '+(i+1)+' 周')).join('')}</div></div>`
}
function grammarTabs(isMixed){
 return `<div class="tabs filters">${link('grammar','单项精练 · 108 题',!isMixed?'selected':'')}${link('grammar/mixed','混合语篇 · 84 空',isMixed?'selected':'')}</div>`
}
function mixedPage(){
 return pageHeading('混合时态挑战','读完整篇，再判断每个动作发生在什么时候。试试先隐藏动词提示。')+grammarTabs(true)+coachLink('grammar')+
  `<div class="grid grammargrid">${mixed.map((x,i)=>link(idFor('mixed',i),
   `<div class="between"><span class="kicker">${['基础','进阶','挑战'][Math.floor(i/4)]} · ${x.blanks.length} 空</span>${learned(idFor('mixed',i))?flagDone():icon('ChevronRight',17)}</div>
   <h2>${x.title}</h2><small>${x.en}</small><p>${x.tip}</p>`,'card tile')).join('')}</div>`
}
function topicCards(limit=topics.length,channel='all'){
 const feed=topics.filter(v=>channel==='all'||v.channel===channel);
 const pick=limit===3?[...['AI','BBC','world'].map(c=>feed.find(x=>x.channel===c))]:feed.slice(0,limit);
 return `<div class="grid topicgrid">${pick.map(v=>{
  const i=topics.indexOf(v),tag=v.channel==='world'?v.category:v.channel==='BBC'?'BBC News':'AI · '+v.category;
  return link(idFor('extra',i),
  `<div class="between">${cap(v.channel==='AI'?'Brain':v.channel==='BBC'?'Radio':'Earth',v.channel==='BBC'?'pink':v.channel==='AI'?'violet':'green')}<small>${tag} · ${v.date}</small></div><h2>${v.title}</h2><p lang="en">${v.en}</p><span class="more">${learned(idFor('extra',i))?'复习本篇':'进入精读'} ${icon('ArrowRight',16)}</span>`,'card tile')
 }).join('')}</div>`
}
function newsPage(tab){
 const sections={all:'全部',AI:'人工智能',BBC:'BBC News',world:'世界话题'};
 if(!Object.hasOwn(sections,tab))tab='all';
 return pageHeading('热点英语 <em>Extra Study</em>','从报道里找证据，分清事实与推断。每篇配双语精读、4 个表达和口语讨论。')+
 `<div class="tabs filters">${Object.entries(sections).map(([k,n])=>link('extra/'+k,n+' · '+topics.filter(v=>k==='all'||v.channel===k).length,tab===k?'selected':'')).join('')}</div>`+
 coachLink('extra')+topicCards(topics.length,tab)+`<p class="sub">日期为来源发布日期。短文为本站原创教学材料。BBC 专题取材自 BBC News 官方频道的报道标题与节目简介，原视频从来源链接打开。文中配音为合成语音。</p>`
}
function seriesPage(t,w){
 const selected=Number.isInteger(+w)&&+w>=1&&+w<=12?+w-1:week(),talk=t==='talk';
 return pageHeading(talk?'地道美式口语':'每日语境精听',talk?'同一句话，和室友、教授、面试官分别怎么说？84 个生活场景，听对话、辨语气、换角色回应。':'84 段美式英语短文，每天听写 3 个词组，再用以前学过的表达换场景造句。')+
 coachLink(t)+`<section class="card module"><div class="between"><h2>第 ${selected+1} 周 <small>${stage(selected)}</small></h2>${link(talk?'daily':'talk',talk?'语境精听':'地道口语','more')}</div>
 <div class="weekpick">${training.map((_,i)=>link(t+'/'+(i+1)+'/week',i+1===selected+1?'第 '+(i+1)+' 周':String(i+1),i===selected?'selected':'')).join('')}</div>
 <div class="rows">${Array.from({length:7},(_,day)=>{
 const i=selected*7+day,x=resolve(idFor(t,i));if(talk)x.title=x.title+' · '+x.item.phrase;
 return taskRow(x,false,'Day '+(i+1))
 }).join('')}</div></section>`
}


function favorites(type){
 const wrong=type==='review';
 const set=(wrong?data.mistakes:data.fav).map(resolve).filter(Boolean);
 return pageHeading('我的学习夹','在课程内点击收藏可保存练习，答错的练习会自动进入错题回顾。')+
 `<div class="card module"><div class="tabs">${link('favorites','我的收藏',!wrong?'selected':'')}${link('favorites/review','错题回顾',wrong?'selected':'')}</div>
 ${set.length?'<div class="rows">'+set.map(x=>taskRow(x,false,'single',wrong?'review':'')).join('')+'</div>':
 `<div class="empty">${icon(wrong?'CircleCheck':'Bookmark',38)}<h2>${wrong?'暂时没有错题':'还没有收藏课程'}</h2>${link('plan','去学习计划看看'+icon('ArrowRight',16),'more')}</div>`}</div>`
}
let current=null,qs=[],graded=false;
function quiz(questions,heading="随堂练习") {
 qs=questions;graded=false;
 return `<section class="card practice"><h2>${heading} <small>共 ${qs.length} 题</small></h2><form id="quiz">
 ${qs.map(({q,options,sound},i)=>`<fieldset id="question-${i}"><legend><b>${i+1}.</b> ${escape(q)}</legend>
 ${sound?say('听辨练习',sound,'播放单词','btn soft'):''}
 <div class="choices">${options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" required><span>${escape(o)}</span></label>`).join('')}</div>
 <div class="feedback" hidden></div></fieldset>`).join('')}
 <div class="actions"><button type="submit" class="btn primary">核对答案${icon('Check',17)}</button><span role="status" id="score"></span></div></form></section>`
}
function grade(form){
 if(!graded&&!readyForQuiz())return;
 if(graded){
   if(current.t==='ipa'||current.t==='weekly'){render();$('#quiz').scrollIntoView({block:'start'});return}
   form.reset();graded=false;$$('.feedback').forEach(x=>x.hidden=true);
   $$('#quiz input').forEach(el=>{el.disabled=false;el.parentNode.className=''});
   $('#score').textContent='';form.querySelector('button[type=submit]').textContent='核对答案';
   form.scrollIntoView({behavior:'smooth',block:'start'});return
 }
 const answers=new FormData(form);
 let count=0;const misses=[];
 qs.forEach(({answer,options,why},i)=>{
  const correct=Number(answers.get('q'+i))===answer;
  if(correct)count++;else misses.push(i);
  const box=form.querySelectorAll('fieldset')[i],feedback=box.querySelector('.feedback');
  box.querySelectorAll('input').forEach((el,j)=>{
    el.disabled=true;
    el.parentNode.className=j===answer?'good':el.checked?'bad':''
  });
  feedback.innerHTML=`<b>${correct?'回答正确':'正确答案为 '+escape(options[answer])}</b>　${escape(why)}`;
  feedback.hidden=false
 });
 graded=true;
 recordResult(current.id,qs.length,misses);
 save();
 $('#score').textContent=`答对 ${count} / ${qs.length} 题${count===qs.length?'，全部正确':'，已加入错题回顾'}`;
 form.querySelector('button[type=submit]').textContent='再练一次';
 if(current.t==='ipa')showHearResult(misses);
 mark(current.id);
 if(qs.length>1)form.scrollIntoView({behavior:'smooth',block:'start'})
}
function soundSets(i){
 const p=phones[i],extra=soundLab[i];
 return [[p.word,p.meaning,p.contrast,p.contrastMeaning,p.wordAudio,p.contrastAudio],
  ...extra.pairs.map((v,j)=>[...v,1,2].map((entry,k)=>k<4?entry:`audio/sounds/${i+1}-${j+1}-${entry}.mp3`))]
}
function phoneLesson(p){
 const i=current.i,lab=soundLab[i],sets=soundSets(i);
 const first=sets.map(()=>Math.random()<.5?0:1);
 const tests=[...sets,...sets].map((s,n)=>{
  const target=n<3?first[n]:1-first[n-3],reverse=Math.random()<.5;
  return {q:'听录音，选择发音对应的单词。',options:reverse?[s[2],s[0]]:[s[0],s[2]],answer:reverse?1-target:target,
    sound:s[4+target],why:`${s[0]} 表示“${s[1]}”，${s[2]} 表示“${s[3]}”。${lab.fix}`,pair:n%3}
 });
 return `<section class="card practice"><div class="phonemain"><strong>/${p.ipa}/</strong>${say(p.word,p.audio,'听发音','btn soft')}</div>
 <h3>常见混淆 · ${lab.group}</h3><p>${lab.trap}</p>${note(lab.fix)}
 ${details('查看基础口型',p.tip)}
 <h3>三组对比 · 交替跟读</h3>
 ${sets.map((s,j)=>`<div class="wordpair">${[0,1].map(k=>`<div><div class="between"><strong lang="en">${s[k*2]}</strong>${say(s[k*2],s[k+4])}</div><span>${j===0?'/'+(k?p.contrastIpa:p.wordIpa)+'/　':''}${s[2*k+1]}</span></div>`).join('')}</div>`).join('')}
 <h3>从单词到句子</h3>${example(p.example,p.translation)}
 <div class="example"><div class="between">${para(lab.sentence)}${say(lab.sentence,`audio/sounds/${i+1}.mp3`)}</div><p>${lab.zh}</p></div>
 <p>${lab.test}</p>${voiceBox(25)}
 <div class="self"><strong>回听后，哪一种更符合你的情况？</strong>
 ${['能听出区别，说起来仍然混','听和说都需要再练','正常语速下也能读清'].map((v,j)=>btn('self',v,'choice'+(data.speechCheck[current.id]===j?' selected':''),`data-value="${j}"`)).join('')}<p class="sub" id="selfTip">${selfTip(data.speechCheck[current.id])}</p></div>
 </section>${quiz(shuffle(tests),'不看音标 · 六次盲听')}<div id="listenResult"></div>`
}
function selfTip(j){
 return ['先读对比词，再把目标词放回原句，回听两次录音时只检查一个发音动作。','先练下面的盲听，再按照发音要领读。暂时不要同时追求语速。','明天换一条不熟悉的句子，检查自己在不看提示时能否读清。'][j]||'这是你的自评，录音不会上传，也不会由程序自动打分。'
}
function showHearResult(misses){
 const i=current.i,lab=soundLab[i],pairs=soundSets(i),wrong=[...new Set(misses.map(n=>qs[n].pair))];
 $('#listenResult').innerHTML=`<section class="card practice"><h2>${wrong.length?'先重听混淆的词':'这次六个单词都听对了'}</h2>
 ${wrong.map(j=>`<div class="actions">${[0,1].map(k=>say(pairs[j][2*k],pairs[j][4+k],pairs[j][2*k],'btn soft')).join('')}</div>`).join('')}
 <p>${wrong.length?lab.fix:data.speechCheck[current.id]===0?lab.test:'试着不看文字复述挑战句，隔天再听辨。'}</p></section>`
}


function example(en,zh){return `<div class="example"><div class="between">${para(en)}${say(en)}</div><p>${zh}</p></div>`}
const verbs=[
 ['study','studies','studied','studied','studying','English'],
 ['write','writes','wrote','written','writing','an essay'],
 ['go','goes','went','gone','going','to class'],
 ['take','takes','took','taken','taking','notes'],
 ['make','makes','made','made','making','a plan'],
 ['read','reads','read','read','reading','a book'],
 ['speak','speaks','spoke','spoken','speaking','English'],
 ['run','runs','ran','run','running','in the park'],
 ['do','does','did','done','doing','research'],
 ['work','works','worked','worked','working','on a project'],
 ['give','gives','gave','given','giving','a talk'],
 ['have','has','had','had','having','lunch']
];
function conjugate(){
 const s=$('#subject').value,[base,third,past,part,ing,rest]=verbs[$('#verb').value],
 singular=['He','She'].includes(s), be=singular?'is':s==='I'?'am':'are',was=singular||s==='I'?'was':'were',
 have=singular?'has':'have', aux=singular?'does':'do';
 const [first,body,affirm]=[
  [aux,base,singular?third:base],[be,ing],['did',base,past],['will',base],[have,part],[was,ing],
  ['had',part],[have,'been '+ing],['will','be '+ing],['will','have '+part],['had','been '+ing],['will','have been '+ing]
 ][current.i];
 const q=first.charAt(0).toUpperCase()+first.slice(1);
 $('#sentences').innerHTML=[
  ['肯定',`${s} <b>${affirm||first+' '+body}</b> ${rest}.`],
  ['否定',`${s} <b>${first} not ${body}</b> ${rest}.`],
  ['疑问',`<b>${q}</b> ${s==='I'?s:s.toLowerCase()} <b>${body}</b> ${rest}?`]
 ].map(([name,str])=>`<p><span>${name}</span><span lang="en">${str}</span></p>`).join('')+
 `<small>原形 · 三单 · 过去式 · 过去分词 · 现在分词</small><p lang="en">${[base,third,past,part,ing].join('　')}</p>`
}
function grammarLesson(p){
 return `<section class="card practice"><span class="kicker">${p.en}</span><h2>${p.form}</h2><p>${p.note}</p>${example(p.example,p.zh)}
 <h3>动词变位</h3><div class="selects"><label>主语 <select id="subject">${['She','He','I','You','We','They'].map(s=>`<option>${s}</option>`).join('')}</select></label>
 <label>动词 <select id="verb">${verbs.map((v,i)=>`<option value="${i}">${v[0]}</option>`).join('')}</select></label></div><div id="sentences"></div>${puzzle(current.i)}</section>${tenseContrast(current.i)}${quiz(p.questions,"基础、应用与易错辨析")}`
}
// Optional recall activities reuse the exact lesson material instead of unrelated drills.
const missingWords = [
 'from study music','library morning ten','photo gate gym','broken window room',
 'slides tutor story','loans climbed period','gallery label silence','dining weigh ingredients',
 'notes lecture method','archive contents handwritten','careers internships journey','midnight evidence records'
];
function cloze(i,text){
 const words=missingWords[i].split(' ');
 const seen=new Set(),piece=text.match(/[^.!?]+[.!?]+/g).slice(0,4).join('').trim();
 const body=piece.replace(new RegExp('\\b('+words.join('|')+')\\b','gi'),word=>{
   if(seen.has(word.toLowerCase()))return word;
   seen.add(word.toLowerCase());
   return `<input type="text" class="gapword" data-word="${word.toLowerCase()}" aria-label="填入单词" style="width:${Math.max(6,word.length+3)}ch" placeholder="…" autocomplete="off" spellcheck="false" autocapitalize="off">`
 });
 return details('加练 · 精听填词',`<p class="sub">重听开头四句，补全 3 个关键词。可调到 0.75 倍速，忽略字母大小写。</p><p class="english cloze" lang="en">${body}</p>
 <div class="actions">${btn('gaps','检查拼写','btn soft')}${btn('hint','首字母提示','more')}</div><p id="gapnote" aria-live="polite"></p>`)
}
function gaps(hint=false){
 const inputs=$$('.gapword');
 let score=0;
 inputs.forEach(el=>{
  const word=el.dataset.word,ok=el.value.trim().toLowerCase()===word;
  if(ok)score++;
  el.classList.toggle('good',ok);el.classList.toggle('bad',!ok&&!hint);
  if(hint)el.placeholder=word[0]+'…'
 });
 $('#gapnote').textContent=score===inputs.length?'全部拼对了！现在试着不看文字复述。':
   hint?'留意每个空格的首字母。':'拼对 '+score+' / '+inputs.length+' 个词。再听一次，或展开原文核对。'
}
const chunks=[
 'My roommate|studies|English|every evening.', 'I|am preparing|for a speaking test|this week.',
 'I|took|my first practice test|last Saturday.', 'I|will send|you|my notes|after class.',
 'I|have completed|three practice tests|so far.', 'I|was reading|in the library|when my phone rang.',
 'By the time|I reached|the station,|the train|had left.', 'I|have been practising|my pronunciation|for half an hour.',
 'This time tomorrow,|I|will be flying|to Boston.', 'By Friday,|I|will have finished|my application.',
 'I|had been studying|for two hours|when my friend called.', 'By September,|I|will have been studying|English|for a year.'
];
function puzzle(i){
 const pieces=chunks[i].split('|').map((v,j)=>btn('piece',v,'piece',`data-idx="${j}"`));
 for(let j=pieces.length-1;j>0;j--){
  const k=Math.floor(Math.random()*(j+1));[pieces[j],pieces[k]]=[pieces[k],pieces[j]]
 }
 if(pieces[0].includes('data-idx="0"'))pieces.push(pieces.shift());
 return details('加练 · 语块拼句',`<p class="sub">根据中文还原例句。点击下方语块拼句，点已选语块可撤回。</p><p>${tenses[i].zh}</p>
 <div class="pieces" id="sentence"></div><div class="pieces" id="pieces">${pieces.join('')}</div>
 <div class="between"><span id="piecesmsg" aria-live="polite"></span>${btn('again','重新拼句','more')}</div>`)
}
function piece(el){
 const reset=el.dataset.act==='again';
 if(reset)$('#pieces').append(...$$('#sentence .piece'));
 else $(el.parentNode.id==='pieces'?'#sentence':'#pieces').append(el);
 const ordered=$$('#sentence .piece'),misplaced=ordered.findIndex((b,i)=>+b.dataset.idx!==i);
 $('#piecesmsg').textContent=$('#pieces').children.length?'':misplaced<0?'拼对了！试着把主语换成自己认识的人。':'第 '+(misplaced+1)+' 块与例句不符，调整一下语序。'
}
function comprehension({item:p,t,i}){
 const listening=t==='listen';
 return `<section class="card practice">
 ${listening?`<h2>听录音，完成下方练习</h2>
 <div class="player"><audio controls preload="metadata" src="./audio/listen/${i+1}.mp3" id="listening"></audio>
 <select id="speed" aria-label="播放速度"><option value=".75">0.75×</option><option value="1" selected>1.0×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></div>
 ${cloze(i,p.text)}${details('查看听力原文',para(p.text))}`:`<div class="between"><h2>阅读材料</h2>${say(p.text)}</div>${para(p.text)}`}
 ${details('中文要点',escape(p.gloss))}${details('本课易错点 · 第二遍怎么练',escape(window.repairs[t][i]))}</section>${quiz(p.questions)}`
}
const countWords=str=>(str.match(/[A-Za-z0-9]+(?:['’.-][A-Za-z0-9]+)*/g)||[]).length;
function voiceBox(target){
 return `<div class="voice"><div class="actions">
 ${btn('record',icon('Mic',18)+'开始录音','btn soft')}<span id="elapsed" aria-live="off">00:00</span><small>建议 ${target} 秒</small></div>
 <audio controls id="recorded" hidden></audio><small id="recinfo">录音仅供本页回放，离开练习后清除。也可以直接开口练习。</small></div>`
}
let timerId=null, remaining=0;
function iMinutes(x){return x.i>9?40:x.i>7?20:x.mins}
function resetTimer(){
 clearInterval(timerId);timerId=null;remaining=0;
 $('#remaining').textContent=pad(iMinutes(current))+':00';
 $('[data-act=countdown]').innerHTML=icon('Timer',17)+'限时写作'
}
function countdown(btn){
 if(timerId){clearInterval(timerId);timerId=null;btn.innerHTML=icon('Play',17)+'继续计时';return}
 if(!remaining)remaining=iMinutes(current)*60;
 const until=Date.now()+remaining*1000;
 btn.innerHTML=icon('Pause',17)+'暂停计时';
 timerId=setInterval(()=>{
  remaining=Math.max(0,Math.ceil((until-Date.now())/1000));
  $('#remaining').textContent=pad(Math.floor(remaining/60))+':'+pad(remaining%60);
  if(!remaining){
   clearInterval(timerId);timerId=null;btn.innerHTML=icon('Timer',17)+'重新计时';
   toast('时间到，可以继续修改并对照范文。')
  }
 },250)
}
function production({id,t,item:p}){
 const speaking=t==='speak',text=data.drafts[id]||'';
 return `<section class="card practice"><div class="between"><h2>${speaking?'开口回答':'写作任务'}</h2>${say(p.prompt)}</div>${para(p.prompt)}${note(p.tip)}
 ${speaking?voiceBox(p.target):`<div class="between timerbar"><strong id="remaining">${pad(iMinutes(current))}:00</strong><div class="actions">${btn('countdown',icon('Timer',17)+'限时写作','btn soft') }${btn('resetTimer','重置','more')}</div></div>
 <textarea lang="en" rows="9" spellcheck="true" id="draft" aria-label="英文作文" placeholder="Write your answer here…">${escape(text)}</textarea>
 <div class="between"><small id="saved">${persistent?'自动保存到本机':'存储不可用'}</small><span class="minor" id="wordcount">${countWords(text)} / ${p.target} 词</span></div>`}
 ${details('查看参考回答',para(p.sample)+(speaking?say(p.sample,'','听示范','btn soft'):''))}</section>
 <section class="card practice"><h2>练习自检</h2>${note(window.repairs[t][current.i])}<p>逐项对照，勾选符合的部分。还不熟悉的内容可以留到下次再练。</p>
 ${p.check.map((c,i)=>`<label class="check"><input type="checkbox" data-check="${i}" ${data.checks[id]?.includes(i)?'checked':''}>${escape(c)}</label>`).join('')}</section>`
}
function extraLesson(p){
 return `<section class="card practice"><div class="between"><small>${p.category}　·　${p.date}</small><a class="more" href="${escape(p.url)}" target="_blank" rel="noopener noreferrer">${p.source} ${icon('ArrowUpRight',16)}</a></div>
 <div class="between"><h2 lang="en">${p.en}</h2>${say(p.text,p.audio||"")}</div>${para(p.text)}${details('查看中文翻译',p.zh)}
 <h3>实用表达</h3>${p.words.map(w=>details(escape(w.en)+'　'+escape(w.zh),example(w.example,''))).join('')}</section>
 <section class="card practice"><h2>雅思口语延伸</h2>${para(p.prompt)}${voiceBox(60)}${details('查看参考回答',para(p.sample)+say(p.sample))}</section>${quiz(p.questions,"原文与推断")}`
}
function strategy(x){
 if(!learned(x.id))return '';
 const tips={daily:"先不看提示听写，再用今天的表达重写一句。",talk:"调换对话双方的身份，说出语气不同的两种回应。",mixed:"先找参照时刻，标记动作的先后和持续状态，再填入动词。",weekly:"先独立作答，再回到题目对应的课文。",
   listen:'先关掉文字，听完一遍再做题。用精听填词检查漏听的细节。',
   read:'先看题干，再在原文里找依据。给每一段写一个英文小标题。',
   ipa:'先试着读出两个例词并录音，再和示范对比。',
   grammar:'遮住例句，试试语块拼句。再换一个主语，自己说出疑问句。',
   write:'在原稿基础上修改一个薄弱段落，对照参考回答检查例子是否具体。',
   speak:'换一个没用过的例子，尽量不看提示，连贯地再说一次。',
   extra:'把至少两个新短语放进你的英文口语回答里。'
 };
 return note('复习挑战 · '+tips[x.t])
}
function lesson(x){
 const {id,t,i,item:p,label}=x;
 if(t==='quest')return adventure(x);
 const parent=typePage(t),title=t==='ipa'?`${p.group} /${p.ipa}/ · ${p.word}`:p.title;
 const content=labLesson(x)??(t==='ipa'?phoneLesson(p):t==='grammar'?grammarLesson(p):t==='extra'?extraLesson(p):
   ['listen','read'].includes(t)?comprehension(x):production(x));
 return `<article class="lesson"><div class="between backline">${link(parent==='skills'?'skills/'+t:t==='mixed'?'grammar/mixed':['talk','daily'].includes(t)?t+'/'+(Math.floor(i/7)+1)+'/week':parent,icon('ArrowLeft',17)+label,'more')}${btn('fav',favLabel(id),'btn outline')}</div>
 <h1>${escape(title)}</h1>${strategy(x)}${content}${lessonFeedback(x)}<div id="finish" class="between"></div>
 <div class="between pager">${i>0?link(idFor(t,i-1),icon('ChevronLeft',15)+'上一课','more'):'<span></span>'}
 ${link('home','学习首页','more')}${i<lessons[t].length-1?link(idFor(t,i+1),'下一课'+icon('ChevronRight',15),'more'):'<span></span>'}</div></article>`
}
function favLabel(id){return data.fav.includes(id)?icon('BookmarkCheck',17)+'已收藏':icon('Bookmark',17)+'收藏'}
function finishBar(){
 const hit=done(current.id),next=nextTask();
 $('#finish').innerHTML=hit?`${flagDone()}${link(next?.id||(activeMinutes()<30?'practice':'home'),(next?'下一项今日任务':activeMinutes()<30?'继续加练':'返回学习首页')+icon('ArrowRight',17),'btn primary')}`:
 `<small>${qs.length||current.t==='mixed'?'提交练习后自动记录进度':'完成后会自动打卡'}</small>${!qs.length&&current.t!=='mixed'?btn('finish','完成练习'+icon('Check',17),'btn primary'):''}`
}
function mark(id){
 const list=data.log[today()]??=[];
 if(!list.includes(id)){if(!data.memory[id])revise(id,true);list.push(id);toast(list.length===1?'今日打卡成功，已记录学习进度':'已完成本次练习')}
 save();finishBar();updateFeedback()
}


// Short, scheduled retrieval. Each lesson has one review date, independent of the calendar plan.
function revise(id,ok) {
 data.mistakes=data.mistakes.filter(x=>x!==id);
 if(!ok)data.mistakes.unshift(id);
 const prev=data.memory[id];
 if(prev&&ok&&prev.due>today())return;
 const level=ok?Math.min((prev?.level||0)+1,5):0;
 data.memory[id]={level,due:key(offset(new Date(),[0,1,3,7,14,30][level]))}
}
function due(){
 return Object.entries(data.memory).filter(([id,m])=>m.due<=today()&&resolve(id))
   .sort((a,b)=>a[1].due.localeCompare(b[1].due)).map(([id])=>resolve(id))
}
function challenges(){
 const n=due().length,stamps=Object.keys(data.badges).length;
 return `<section class="challenges">
 ${link('quest',`${cap('Flag','violet')}<div><h3>校园闯关 <small>${stamps} / 12</small></h3><p>一张旧车票，开启你的留学故事</p></div>${icon('ChevronRight',19)}`,'card')}
 ${link('review',`${cap('Brain','orange')}<div><h3>记忆挑战 <small>${n?'待复习 '+n:'5 题快练'}</small></h3><p>${n?'先找回快忘记的知识，再练新题':'听音辨词，挑战连续答对 5 题'}</p></div>${icon('ChevronRight',19)}`,'card')}
 </section>`
}
function review(){
 const list=due();
 const upcoming=Object.values(data.memory).map(v=>v.due).filter(d=>d>today()).sort()[0];
 return pageHeading('记忆挑战','错题当天再练。完成后按 1、3、7、14、30 天的间隔复习，答错就从短间隔重新开始。')+
 `<div class="card module"><div class="between"><h2>听音辨词</h2><span class="pill">最佳连对 ${data.best} 题</span></div>
 <p>每轮 5 题，优先复习到期音标，再随机加入已接触的音素和本周新音。选出听到的词，遇到难题可以重复播放。</p>
 ${btn('sprint',icon('Zap',18)+'开始挑战','btn primary')}</div>
 <div class="card module"><h2>到期复习 <small>${list.length} 项</small></h2>
 <p>${list.length?'先不看示范，独立重做。完成后再看解析，核对细节。':upcoming?'下次复习日期为 '+upcoming+'。':'学完第一课后，这里会为你安排复习。'}</p><div class="rows">${list.map(x=>taskRow(x,false,'single','review')).join('')}</div>${link('favorites/review','查看错题'+icon('ArrowRight',16),'more')}</div>`
}
let game=null;
function dialog(title,html){
 modal.innerHTML=`<div class="between"><h2 id="modal-title">${title}</h2>${btn('close',icon('X',21),'plain','aria-label="关闭"')}</div>${html}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function startGame(placement){
 const questions=[];
 if(placement){
  questions.push({sound:phones[1].wordAudio, q:'听一听，这是哪个单词？',options:['sheep','ship','shop'],answer:1,why:'ship 的 /ɪ/ 短而放松，sheep 的 /iː/ 更长。'},
  tenses[0].questions[0],
  {q:'The library closes at six, an hour earlier than usual. When does it normally close?',options:['At five','At six','At seven'],answer:2,why:'今天六点关门，比平时早一小时，因此平时是七点。'},
  {sound:'audio/listen/2.mp3',...drills.listen[1].questions[0]},
  tenses[6].questions[0],
  {q:'Students who slept more tended to score higher. However, the study did not control for study time. What can we conclude?',options:['There is an association, but causation is uncertain.','Sleeping more guarantees better grades.','Study time did not matter.'],answer:0,why:'观察到相关性，但没有排除学习时间的影响，不能确定因果关系。'})
 }else{
  const stack=due().filter(x=>x.t==='ipa').map(x=>x.i);
  const candidates=Array.from({length:Math.max(8,splits[week()+1])},(_,i)=>i).filter(i=>!stack.includes(i));
  while(stack.length<5)stack.push(candidates.splice(Math.floor(Math.random()*candidates.length),1)[0]);
  stack.slice(0,5).forEach(i=>{
    const p=phones[i],pick=Math.random()<.5;
    const options=[p.word,p.contrast],answer=Math.random()<.5?0:1;
    if(!!answer===pick)options.reverse();
    questions.push({id:idFor('ipa',i),q:'你听到了哪个单词？',options,answer,sound:pick?p.wordAudio:p.contrastAudio,why:`${p.word} /${p.wordIpa}/，${p.contrast} /${p.contrastIpa}/。${p.tip}`})
  })
 }
 game={placement,questions,step:0,score:0,combo:0,errors:[]};gameStep()
}
function gameStep(){
 stopAudio();
 const {placement,questions,step,score,combo}=game, total=questions.length;
 const name=placement?'起点测评':'听音辨词';
 if(step===total){
  const w=score<3?0:score===3?2:score===4?4:score===5?5:6;
  if(placement)data.placement={score,w};
  save();
  dialog(name,`<div class="result">${icon('Trophy',46)}<h2>答对 ${score} / ${total} 题</h2>
    ${placement?`<p>建议从第 ${w+1} 周「${training[w][0]}」开始。${training[w][1]}这次测评只用于选择起点，不代表雅思成绩。</p>
    ${btn('setWeek','采用建议起点','btn primary',`data-week="${w}"`)} ${btn('close','保留原计划','btn soft')}`:
    `<p>${game.errors.length?'答错的音标已加入到期复习。': '全对！换一组单词，继续挑战。'}最佳连对 ${data.best} 题。</p>${btn('sprint','再来一轮','btn primary')} ${btn('review','查看复习','btn soft')}`}</div>`);return
 }
 const item=questions[step];
 dialog(name,`<div class="between"><small>第 ${step+1} / ${total} 题</small><span class="pill">${placement?'约 3 分钟':'连对 '+combo+' 题'}</span></div>${bar(step,total)}
 <p class="english">${escape(item.q)}</p>${item.sound?say('题目录音',item.sound,'播放录音','btn soft'):''}
 <div class="answers">${item.options.map((opt,i)=>btn('answer',escape(opt),'choice',`data-index="${i}"`)).join('')}</div><div id="reason"></div>`)
}
function answerGame(ii){
 const {questions,step,placement}=game,q=questions[step],hit=ii===q.answer;
 $$('#modal .choice').forEach((el,i)=>{el.disabled=true;el.classList.toggle('good',i===q.answer);el.classList.toggle('bad',i===ii&&!hit)});
 if(hit){game.score++;game.combo++}else{game.combo=0;game.errors.push(q)}
 if(!placement){
  data.best=Math.max(data.best,game.combo);
  if(!hit||!data.mistakes.includes(q.id))revise(q.id,hit);save()
 }
 $('#reason').innerHTML=`<p>${hit?'答对了！':'正确答案为 '+escape(q.options[q.answer])+'。'}${q.why}</p>${btn('advance',(step===questions.length-1?'查看结果':'下一题')+icon('ArrowRight',17),'btn primary')}`
 $('#reason button').focus()
}
let scene;
function questPage(){
 const count=Object.keys(data.badges).length;
 return pageHeading('校园闯关','从报到到公开答辩，用英语解开旧车票的故事。收集 12 枚印章，每关完成一次情境对话。')+
 `<div class="card module passport"><h2>我的校园护照 <small>${count} / 12</small></h2>${bar(count,12)}
 <div class="grid">${adventures.map((a,i)=>link(idFor('quest',i),`<span class="between"><b class="kicker">CHAPTER ${pad(i+1)}</b>${data.badges[i]?icon('Award',26):icon('ChevronRight',16)}</span><h3>${a.title}</h3><small>${a.place}</small>`,'tile '+(data.badges[i]?'stamped':''))).join('')}</div></div>`
}
function adventure({id,item:p}){
 scene={step:0,score:0,miss:false};
 return `<article class="lesson"><div class="between backline">${link('quest',icon('ArrowLeft',18)+'校园闯关','more')}${btn('fav',favLabel(id),'btn outline')}</div>
 <h1>${p.title}</h1><section class="card practice"><span class="kicker">${p.place}</span><p>${p.mission}</p><div id="scene"></div></section>
 <div class="card practice" id="transfer" hidden><h2>换你来说</h2><p class="english">${p.phrase} ${say(p.phrase)}</p><p>${p.meaning}</p>${note(p.transfer)}${voiceBox(30)}
 <div id="finish" class="between"></div></div></article>`
}
function turn(){
 stopAudio();
 const {turns,role}=current.item,n=scene.step;
 const q=turns[n],box=$('#scene');
 if(q){
  box.innerHTML=`<div class="between"><strong>${role}</strong><small>回合 ${n+1} / ${turns.length}</small></div>${bar(n,turns.length)}
  <div class="between">${para(q.q)}${say(q.q,`audio/quest/${current.i+1}-${n+1}.mp3`)}</div>${details('中文提示',q.zh)}
  <h3>根据上面的角色和任务，你会怎么回应？</h3><div class="answers">${q.options.map((v,i)=>btn('reply',escape(v),'choice',`data-index="${i}"`)).join('')}</div><div id="reason"></div>`
 }else{
  data.badges[current.i]=Math.max(data.badges[current.i]||0,scene.score+1);
  recordResult(current.id,turns.length,scene.wrong||[]);mark(current.id);
  box.innerHTML=`<div class="stamp">${icon('Award',42)}<div><strong>获得第 ${current.i+1} 枚印章</strong><p>一次答对 ${scene.score} / ${turns.length} 回合，已收入校园护照。</p></div></div>`;
  $('#transfer').hidden=false
 }
}
function reply(i,button){
 const q=current.item.turns[scene.step],ok=q.answer===i;
 button.classList.add(ok?'good':'bad');button.disabled=true;
 if(ok){if(!scene.miss)scene.score++;$$('#scene .choice').forEach(el=>el.disabled=true)}
 else {scene.miss=true;scene.wrong??=[];if(!scene.wrong.includes(scene.step))scene.wrong.push(scene.step)}
 $('#reason').innerHTML=`<p>${ok?'回应得当！':'换一种说法试试。'}${q.why}</p>${ok?btn('turn',scene.step+1===current.item.turns.length?'领取印章':'继续对话','btn primary'):''}`;
 if(ok)$('#reason button').focus()
}
function profile(){
 dialog('我的学习记录',`<div class="numbers">${[[streak(),'连续天数'],[Object.keys(data.log).length,'累计天数'],[completeCount(),'已学课程']].map(([v,t])=>`<div><strong>${v}</strong><small>${t}</small></div>`).join('')}</div>
 <div class="menu">${link('coach',icon('Target')+'易错诊断') }${btn('settings',icon('SlidersHorizontal')+'调整学习计划') }${btn('placement',icon('Compass')+'起点测评')}
 ${link('quest',icon('Flag')+'校园护照') }${link('review',icon('Brain')+'记忆挑战') }
 ${link('favorites/review',icon('ListChecks')+'错题回顾') }${btn('backup',icon('Download')+'迁移学习记录')}</div><p class="sub">学习记录和草稿仅保存在当前浏览器。清除网站数据将删除记录。</p>`)
}
let imported=null;
function backup(){
 dialog('迁移学习记录',`<p>下载一份包含计划、进度、错题、收藏和作文草稿的文件。文件不含录音，请妥善保存。</p>
 <div class="actions">${btn('download',icon('Download',17)+'导出记录','btn primary')}
 <label class="btn soft" for="importFile">${icon('Upload',17)}选择备份</label><input type="file" id="importFile" accept="application/json,.json" hidden></div>
 <div id="importMessage" aria-live="polite"></div>
 <p class="sub">换设备时，把文件复制到新设备，在头像菜单的「迁移学习记录」中选择它。导入会替换本浏览器中的记录，建议先导出旧记录。</p>`)
}
function download(){
 const blob=new Blob([JSON.stringify({format:'LingoPath-1',date:today(),progress:data})],{type:'application/json'});
 const a=document.createElement('a');a.download='LingoPath-'+today()+'.json';
 a.href=URL.createObjectURL(blob);modal.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function validateBackup(doc){
 const assert=v=>{if(!v)throw Error('Invalid data')};
 const validDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const ids=v=>{assert(Array.isArray(v)&&v.every(id=>typeof id==='string'&&resolve(id)));return [...new Set(v)]};
 const p=doc.progress,copy=defaults();
 assert(doc.format==='LingoPath-1'&&validDate(doc.date)&&validDate(p.start)&&/^[5-9]\.[05]$/.test(p.goal)&&typeof p.goal==='string'&&+p.goal>=5.5&&+p.goal<=9);
 copy.start=p.start;copy.goal=p.goal;copy.fav=ids(p.fav);copy.mistakes=ids(p.mistakes);
 for(const [d,v] of Object.entries(p.log)){assert(validDate(d));copy.log[d]=ids(v)}
 for(const [id,v] of Object.entries(p.drafts)){assert(resolve(id)?.t==='write'&&typeof v==='string');copy.drafts[id]=v}
 for(const [id,v] of Object.entries(p.checks)){
  const q=resolve(id)?.item.check;assert(q&&Array.isArray(v)&&v.every(i=>Number.isInteger(i)&&i>=0&&i<q.length));copy.checks[id]=v
 }
 for(const [id,v] of Object.entries(p.memory)){
  assert(resolve(id)&&Number.isInteger(v.level)&&v.level>=0&&v.level<=5&&validDate(v.due));
  copy.memory[id]={level:v.level,due:v.due}
 }
 for(const [i,v] of Object.entries(p.badges)){
  assert(/^([0-9]|1[01])$/.test(i)&&Number.isInteger(v)&&v>=1&&v<=4);copy.badges[i]=v
 }
 assert(Number.isInteger(p.best)&&p.best>=0&&p.best<=5);copy.best=p.best;
 validateLearningData(p,copy);
 if(p.placement){assert(Number.isInteger(p.placement.w)&&Number.isInteger(p.placement.score));copy.placement={w:p.placement.w,score:p.placement.score}}
 return copy
}
async function previewImport(file){
 const el=$('#importMessage');imported=null;el.replaceChildren();if(!file)return;
 try{
  if(file.size>5000000)throw Error();
  const doc=JSON.parse(await file.text());
  if(!el.isConnected)return;
  imported=validateBackup(doc);
  el.innerHTML=`<p>这份备份保存于 ${doc.date}，包含 ${Object.keys(imported.log).length} 天的学习记录和 ${Object.keys(imported.drafts).length} 份草稿。</p>${btn('restore','确认替换本机记录','btn soft')}`
 }catch{el.textContent='无法识别此文件，请使用由本站导出的有效 JSON 备份。'}
}
function restore(){
 if(!imported)return;
 try{localStorage.setItem(storeKey,JSON.stringify(imported))}
 catch{$('#importMessage').textContent='本机存储不足或已被禁用，原记录未替换。';return}
 delete data.placement;Object.assign(data,imported);imported=null;go('home');toast('已恢复学习记录')
}
function settings(){
 dialog('调整学习计划',`<form id="settings"><label>雅思学术类目标分数<select id="goal">${['5.5','6.0','6.5','7.0','7.5','8.0','8.5','9.0'].map(v=>`<option ${data.goal===v?'selected':''}>${v}</option>`).join('')}</select></label>
 <label>当前学习周<select id="from">${training.map(([name],i)=>`<option value="${i}" ${week()===i?'selected':''}>第 ${i+1} 周 · ${name}</option>`).join('')}</select></label>
 <p class="sub">切换周次会从该周第一天开始，原有记录保留。只改分数会保留当前进度。</p>
 <div class="actions"><button type="submit" class="btn primary">保存计划</button>${btn('placement','做起点测评','btn soft')}</div></form>`)
}
function about(){
 dialog('学习说明与资料来源',`<p>建议先做起点测评，再依次完成今日任务。听读和语法题提交后记录进度，口语和写作请先独立作答、对照示范自检。进入记忆挑战复习到期内容。</p>
 <p>本站为独立编写的分项练习，情境和数据用于教学。12 周是可重复的学习周期，不能保证考试成绩。热点内容按来源日期人工选编。</p>
 <p>英式音标音频使用 eSpeak NG 合成，每日语境、美式口语和新增新闻使用 Piper 美式语音合成，听力、校园对话与每日一句使用 Piper Alba 英式合成语音。补充朗读调用设备的英文语音。口语录音不上传，离开练习后清除。</p>
 <div class="sources">${link("coach","易错诊断与教学资料","more")}${official}
 <a href="https://ielts.org/take-a-test/test-types/ielts-academic-test" target="_blank" rel="noopener">IELTS 学术类考试说明 ↗</a>
 <a href="https://www.teachingenglish.org.uk/sites/teacheng/files/PhonemicCharts.pdf" target="_blank" rel="noopener">British Council 音素表 ↗</a>
 <a href="./audio/US-CREDITS.md">美式语音来源与许可</a><a href="./audio/sounds/CREDITS.md">音标进阶音频说明</a><a href="./audio/listen/CREDITS.md">听力语音来源与许可</a><a href="./audio/quest/CREDITS.md">校园对话语音来源与许可</a><a href="./audio/ipa/CREDITS.md">音标来源与许可</a><a href="./assets/LICENSE.txt">Lucide 图标许可</a></div>`)
}


let audio=null,playing=null,recording=null,recordUrl='',tick,request=0;
function stopAudio(){
 if(audio){audio.pause();audio=null}
 if('speechSynthesis'in window)speechSynthesis.cancel();
 playing?.classList.remove('playing');playing=null
}
function quiet(){stopAudio();$$('audio').forEach(a=>a.pause())}
function play(el){
 if(playing===el){stopAudio();return}
 if(recording){toast('请先结束录音');return}
 quiet();playing=el;el.classList.add('playing');
 const {url,say:text}=el.dataset;
 if(current?.t==='ipa'&&el.closest('#quiz')){heard.add($$('#quiz [data-act=say]').indexOf(el));el.classList.add('heard')}
 const end=()=>{if(playing===el){el.classList.remove('playing');playing=null;audio=null}};
 function speak(){
  if(!('speechSynthesis'in window)){toast('当前设备未提供英文朗读，仍可阅读原文');end();return}
  const msg=new SpeechSynthesisUtterance(text);
  msg.lang=['talk','daily','extra'].includes(current?.t)?'en-US':'en-GB';msg.rate=.9;
  const voices=speechSynthesis.getVoices();
  const v=voices.find(v=>v.lang===msg.lang)||voices.find(v=>v.lang.startsWith('en'));
  if(v)msg.voice=v;
  msg.onend=end;msg.onerror=ev=>{if(!['canceled','interrupted'].includes(ev.error)&&playing===el){end();toast('请检查浏览器的英文语音设置')}};
  speechSynthesis.speak(msg)
 }
 if(!url){speak();return}
 audio=new Audio(url);audio.onended=end;
 audio.play().catch(()=>{if(playing===el){end();toast('音频无法播放，请检查设备音量和文件是否完整')}})
}
function stopRecord(){
 request++;
 if(recording){if(recording.state!=='inactive')recording.stop();recording.stream.getTracks().forEach(t=>t.stop());recording=null}
 clearInterval(tick)
}
async function record(button){
 if(recording){stopRecord();return}
 quiet();
 const out=$('#recorded'),recinfo=$('#recinfo'),startId=++request;
 button.disabled=true;
 try{
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(!button.isConnected||request!==startId){stream.getTracks().forEach(t=>t.stop());return}
  let rec;
  try{rec=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());throw e}
  const parts=[];rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  rec.onstop=()=>{
   if(!button.isConnected)return;
   stopRecord();if(recordUrl)URL.revokeObjectURL(recordUrl);
   recordUrl=URL.createObjectURL(new Blob(parts,{type:rec.mimeType||parts[0]?.type}));
   out.src=recordUrl;out.hidden=false;
   button.innerHTML=icon('Mic',18)+'重新录音';button.classList.remove('hot');
   recinfo.textContent='听一遍自己的回答，留意停顿、重音和句尾。离开后自动清除。'
  };
  recording=rec;rec.start();out.hidden=true;
  const start=Date.now();button.innerHTML=icon('Square',16,true)+'停止录音';button.classList.add('hot');
  $('#elapsed').textContent='00:00';recinfo.textContent='录音中，最长 5 分钟。';
  tick=setInterval(()=>{const n=Math.floor((Date.now()-start)/1000);$('#elapsed').textContent=pad(Math.floor(n/60))+':'+pad(n%60);if(n>=300)stopRecord()},250)
 }catch{
  stopRecord();
  if(button.isConnected)recinfo.textContent='麦克风不可用。请在 HTTPS 或 localhost 下允许麦克风，或直接开口练习并自检。'
 }finally{button.disabled=false}
}
function restartWeek(n){
 data.start=key(offset(new Date(),-n*7));save();modal.close();go('home');toast('计划已更新，从第 '+(n+1)+' 周开始')
}
function go(route){if(location.hash==='#'+route)render();else location.hash=route}
function menu(open){
 const trigger=$('.hamburger');if(!trigger)return;
 $('#nav').classList.toggle('open',open);trigger.setAttribute('aria-expanded',String(open));trigger.innerHTML=icon(open?'X':'Menu',24)
}
const actions={
 
 menu:()=>menu(!$('#nav').classList.contains('open')),
 close:()=>modal.close(),profile,settings,about,record,say:play,backup,download,restore,
 gaps:()=>gaps(),hint:()=>gaps(true),piece,again:piece,countdown,resetTimer,
 setWeek:el=>restartWeek(Number(el.dataset.week)),
 placement:()=>startGame(true),sprint:()=>startGame(false),
 answer:el=>answerGame(+el.dataset.index),advance:()=>{game.step++;gameStep()},
 review:()=>{modal.close();go('review')},
 reply:el=>reply(+el.dataset.index,el),turn:()=>{scene.step++;scene.miss=false;turn()},
 fav:el=>{
  const id=current.id;
  if(data.fav.includes(id))data.fav=data.fav.filter(x=>x!==id);else data.fav.unshift(id);
  save();el.innerHTML=favLabel(id);toast(data.fav.includes(id)?'已加入我的收藏':'已取消收藏')
 },
 finish:()=>{
  if(recording){toast('请先停止录音，回听后再完成');return}
  if(current.t==='write'&&countWords($('#draft').value)<Math.min(current.item.target,10)){toast('请先写出至少 10 个英文单词，草稿会自动保存');$('#draft').focus();return}
  if(current.t==='speak'&&!recordUrl&&!data.checks[current.id]?.length){toast('开口练习后，请录音或完成至少一项自检');return}
  revise(current.id,true);mark(current.id)
 }
};
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-act]'),a=e.target.closest('a');
 if(!e.target.closest('.hamburger')&&$('#nav.open'))menu(false);
 if(a&&!a.hasAttribute("download")){
  if(modal.open)modal.close();
  if(a.getAttribute('href')===location.hash){e.preventDefault();render()}
 }
 if(action)actions[action.dataset.act]?.(action)
});
modal.addEventListener('click',e=>{
 const box=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))modal.close()
});
modal.addEventListener('close',stopAudio);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('play',e=>{if(e.target.matches('audio')){stopAudio();$$('audio').filter(a=>a!==e.target).forEach(a=>a.pause())}},true);
document.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='mixedForm')gradeMixed(e.target);
 if(e.target.id==='quiz')grade(e.target);
 if(e.target.id==='settings'){
   data.goal=$('#goal').value;const w=Number($('#from').value);
   if(w!==week())restartWeek(w);
   else{save();modal.close();render();toast('学习计划已保存')}
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='importFile')previewImport(e.target.files[0]);
 if(['subject','verb'].includes(e.target.id))conjugate();
 if(e.target.id==='speed')$('#listening').playbackRate=Number(e.target.value);
 if(e.target.matches('[data-check]')){
   data.checks[current.id]=$$('[data-check]:checked').map(el=>Number(el.dataset.check));save()
 }
});
document.addEventListener('input',e=>{
 if(e.target.matches('[id^=ear]')){recalled=false;e.target.className='';$('#recallMsg').textContent='修改后请再次核对。'}
 if(e.target.id==='transferText'){data.notes[current.id]=e.target.value;save()}
 if(e.target.id==='draft'){
   data.drafts[current.id]=e.target.value;save();
   $('#wordcount').textContent=countWords(e.target.value)+' / '+current.item.target+' 词';
   $('#saved').textContent=persistent?'已保存到本机':'尚未保存'
 }
});
function clean(){
 resetSession();
 clearInterval(timerId);timerId=null;remaining=0;
 quiet();stopRecord();if(recordUrl){URL.revokeObjectURL(recordUrl);recordUrl=''}
}

// Activities shared by the listening, speaking and mixed-tense lessons.
const shuffle=items=>{
 const list=[...items];
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
};
function normal(s){return s.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]+$/,'').replace(/\s+/g,' ')}
let recalled=false,mixedDone=false,firstMiss=[],coachStep=0;
function resetSession(){heard.clear();recalled=false;mixedDone=false;firstMiss=[];coachStep=0}
function labLesson(x){
 if(x.t==='mixed')return mixedLesson(x);
 if(x.t==='daily')return dailyLesson(x);
 if(x.t==='talk')return talkLesson(x);
 if(x.t==='weekly')return weeklyLesson(x)
}
function tenseContrast(i){
 const lesson=tensePlus[i];
 return `<section class="card practice"><h2>同一情境，换个时态</h2><p>${lesson.compare}</p>${lesson.pair.map(p=>example(p.en,p.zh)).join('')}
 ${link('mixed/'+(i+1),'试试本周混合语篇'+icon('ArrowRight',16),'more')}</section>`
}
function mixedLesson({item:p}){
 const sentence=p.text.replace(/\{(\d+)\}/g,(_,n)=>{
  const b=p.blanks[n-1];
  return `<span class="gapfield"><label for="gap${n}">${n}</label>
  <input type="text" id="gap${n}" name="gap${n}" required aria-label="第 ${n} 空" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="65" pattern=".*\\S.*">
  <small class="cue">(${escape(b.verb)})</small></span>`
 });
 return `<section class="card practice"><div class="between"><span class="kicker">${p.en}</span><small>${p.blanks.length} 空</small></div><p>${p.tip}</p>
 ${note('先圈定叙述发生的时间，再判断这个动作是在那之前、当时，还是之后。遇到跨句线索时，回看前一句。')}
 <form id="mixedForm"><div class="between"><label class="check"><input type="checkbox" id="hideVerbs">隐藏原形提示</label><small>请填完整动词词组</small></div>
 <p class="passage" lang="en">${sentence}</p><div class="actions"><button class="btn primary" type="submit">核对整篇 ${icon('Check')}</button><span id="mixScore" role="status"></span></div>
 <div id="mixFeedback"></div></form></section>`
}
function setupMixed(){
 $('#hideVerbs').onchange=e=>$('#mixedForm').classList.toggle('nohelp',e.target.checked)
}
function gradeMixed(form){
 const {item:p,id}=current,submit=form.querySelector('[type=submit]');
 if(mixedDone){
  for(const e of $$('.gapfield input')){
   if(e.classList.contains('bad')||!firstMiss.length)e.value='';
   e.disabled=false;e.className=''
  }
  mixedDone=false;$('#mixFeedback').replaceChildren();$('#mixScore').textContent='';
  submit.textContent='核对整篇';$$('.gapfield input').find(e=>!e.value)?.focus();return
 }
 mixedDone=true;
 const wrong=[];
 $('#mixFeedback').innerHTML=p.blanks.map((b,i)=>{
  const el=$('#gap'+(i+1)),answers=[b.answer,...(b.also||[])];
  const hit=answers.map(normal).includes(normal(el.value));
  if(!hit)wrong.push(i);el.className=hit?'good':'bad';el.disabled=true;
  return `<div class="explain"><div class="${hit?'positive':'negative'}">${icon(hit?'CircleCheck':'RotateCcw',17)} 第 ${i+1} 空 · ${hit?'正确':'对照解析'}　${escape(el.value)}</div><p>参考答案 <strong>${escape(b.answer)}</strong> · ${b.tense}</p>
  ${answers.length>1?'<small>本题也接受 '+answers.slice(1).map(escape).join('、')+'</small>':''}
  <p>${b.why}</p></div>`
 }).join('');
 $('#mixScore').textContent='答对 '+(p.blanks.length-wrong.length)+' / '+p.blanks.length+' 空';
 firstMiss=wrong;submit.textContent=wrong.length?'只重填错空':'再练整篇';
 $('#mixFeedback').insertAdjacentHTML('afterbegin',note('解析标注的是参考答案的时态。自动核对只匹配已收录的形式，其他自然表达请结合上下文判断。'));
 recordResult(id,p.blanks.length,wrong);mark(id)
}
function player(url){
 return `<div class="player"><audio controls preload="metadata" src="./${url}" id="listening"></audio>
 <select id="speed" aria-label="语速"><option value=".75">0.75×</option><option selected value="1">1.0×</option><option value="1.2">1.2×</option></select></div>`
}
function vocabQuiz(item,index,others){
 const w=item.words[index];
 const options=shuffle([w.en,...others]);
 return {q:`「${w.zh}」在这句话里怎么说？\n${item.source.replace(/\[([^|]+)\|([^\]]+)\]/g,(_,en)=>en===w.en?'_____':en)}`,
 options,answer:options.indexOf(w.en),why:`${w.en} 意为“${w.zh}”。${item.text}`}
}
function outputBox(prompt){
 return `<h3>换一个场景</h3><p>${prompt}</p>
 <textarea id="transferText" rows="3" lang="en" maxlength="1800" placeholder="Write your response here…" aria-label="用英文回应">${escape(data.notes[current.id]||'')}</textarea>
 <small>文字保存在当前浏览器。请对照示范自行检查语气和语法。</small>`
}
function dailyLesson({item:p,i}){
 const earlier=[i-1,i-3,i-7].filter(n=>n>=0&&learned(idFor('daily',n)));
 const pick=i%3,expressions=p.words.filter((_,n)=>n!==pick);
 const meaning=expressions[0],options=shuffle(p.words.map(v=>v.zh));
 const questions=[
  window.transfers[i].quiz,
  vocabQuiz(p,pick,expressions.map(w=>w.en)),
  {q:'表达 “'+meaning.en+'” 在这段话里是什么意思？',options,answer:options.indexOf(meaning.zh),why:meaning.en+' 意为“'+meaning.zh+'”。'+p.text},
  ...earlier.map((j,k)=>{
    const v=dailyTexts[j],n=(i+k)%3,question=vocabQuiz(v,n,v.words.filter((_,m)=>m!==n).map(w=>w.en));
    question.q='复习第 '+(j+1)+' 天 · '+question.q;
    return question
  })
 ];
 let index=0;
 const passage=p.source.replace(/\[([^|]+)\|([^\]]+)\]/g,(_,en,zh)=>`<span class="gapfield">
 <label for="ear${++index}">${index}</label><input type="text" id="ear${index}" maxlength="55" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${en.split(' ').length} 词" aria-label="听写第 ${index} 空">
 <small class="cue" hidden>${zh} · ${en[0]}…</small></span>`);
 return `<section class="card practice"><div class="between"><h2>01　盲听与听写</h2><small>4 分钟</small></div>
 ${i===0?'<p class="sub">人物 · 陈临，姓陈（Chen），名临（Lin）。录音中的自我介绍采用名在前、姓在后的顺序。</p>':''}<p>第一遍不暂停，想想谁在说、想做什么。第二遍补全三个空，听不清时可以降速。</p>
 ${player('audio/daily/'+(i+1)+'.mp3')}
 <p class="passage" lang="en">${passage}</p>
 <div class="actions">${btn('recall','核对听写','btn primary') }${btn('cue','词义提示','btn soft')}</div>
 <p id="recallMsg" role="status"></p>
 ${details('原文与搭配',para(p.text)+p.words.map(w=>`<div class="def"><strong>${w.en}</strong>　${w.zh}${say(w.en)}</div>`).join(''))}
 </section>
 <section class="card practice" id="dailyOutput" hidden><div class="between"><h2>02　脱稿复述与造句</h2><small>5 分钟</small></div>
 <p>先不看原文复述一次。写两句自己的回应，至少原样使用一个目标表达。</p>
 <div class="chips">${p.words.map(w=>`<span>${w.en}</span>`).join('')}</div>
 ${voiceBox(30)}${outputBox(p.prompt)}<p id="usageCheck" class="sub"></p>${details('换场景参考回答',example(window.transfers[i].sample,'比较信息是否完整、用词是否合适。可以有不同的自然表达。'))}</section>
 ${quiz(questions,earlier.length?'03　原文理解与间隔复测':'03　原文理解与词汇复测')}`
}
function recall(){
 const errors=[];
 current.item.words.forEach(({en},i)=>{
  const el=$('#ear'+(i+1)),ok=normal(el.value)===normal(en);
  el.className=ok?'good':'bad';if(!ok)errors.push(i)
 });
 if(!recalled&&errors.length){
   firstMiss=[...new Set([...firstMiss,...errors])];revise(current.id,false);save()
 }
 recalled=!errors.length;
 if(recalled){$('#dailyOutput').hidden=false;$('#quiz').closest('section').hidden=false;$('#usageCheck').textContent=''}
 $('#recallMsg').textContent=recalled?'3 个表达都写对了。合上原文，换个场景再说一次。':'还有 '+errors.length+' 空需要重听。先用词义提示，仍不确定时再展开原文核对。'
}
function talkLesson({item:p,i}){
 const questions=[p.quiz];
 if(i>=7&&learned(idFor('talk',i-7)))questions.push(localTalk[i-7].quiz);
 return `<section class="card practice"><div class="between"><span class="kicker">DAY ${pad(i+1)}　·　US ENGLISH</span><small>对话跟读</small></div>
 <h2 class="phrase" lang="en">${escape(p.phrase)}</h2><p>${p.zh}</p>
 <div class="bubble" lang="en">${escape(p.a)}</div><div class="bubble mine" lang="en">${escape(p.b)}</div>
 <div class="actions">${say(p.a+' '+p.b,'audio/talk/'+(i+1)+'.mp3','听对话','btn soft')}${say(p.b,'audio/talk/'+(i+1)+'-b.mp3','只听回应','btn outline')}</div>
 ${note(p.usage)}${details('更正式的说法',example(p.formal,'对照语气、对象和请求的具体程度。'),true)}</section>
 <section class="card practice"><h2>把话接下去</h2>${outputBox(p.challenge)}${voiceBox(25)}
 <label class="check"><input type="checkbox" id="spoken">我已口头作答，并比较了自己的语气和参考回应</label>
 ${details('参考回应',example(p.sample,'可以有多种自然说法。换成自己的信息再答一次。'))}</section>${quiz(questions,'看对象，选语气')}`
}
function readyForQuiz(){
 if(current.t==='daily'){
   if(!recalled){toast('先核对听写，改对三个表达');$('#ear1').focus();return false}
   const response=normal($('#transferText').value);
   const hit=current.item.words.some(v=>(' '+response.replace(/[.,!?;:"“”]/g,' ')+' ').includes(' '+normal(v.en)+' '));
   if(!hit||countWords(response)<5){
    $('#usageCheck').textContent='请写至少 5 个英文单词，原样使用上面的一个表达。系统只检查搭配是否出现。';
    $('#transferText').focus();return false
   }
 }
 if(current.t==='talk'&&!recordUrl&&!$('#spoken').checked&&countWords($('#transferText').value)<2){
  toast('请先开口回应并自检，或写下你的回答');$('#transferText').focus();return false
 }
 if(current.t==='ipa'&&heard.size<qs.length){
   toast('还有未试听的单词，请先完成盲听');$$('#quiz [data-act=say]').find((_,i)=>!heard.has(i))?.focus();return false
 }
 return true
}
function weeklyLesson({i}){
 const start=i*7,tests=[];
 for(let j=0;j<7;j++){
  const item=dailyTexts[start+j],k=(j+i)%3;
  const question=vocabQuiz(item,k,[1,2].map(d=>dailyTexts[start+(j+d)%7].words[k].en));
  question.why='第 '+(start+j+1)+' 天 · '+question.why;
  tests.push(question)
 }
 tests.push(...[0,2,5].map(k=>localTalk[start+k].quiz),tenses[i].questions[4],tenses[i].questions[8]);
 return `<div class="card practice"><h2>本周哪些内容还记得？</h2><p>先不翻笔记，完成 7 道语境填空、3 道日常应答和 2 道时态辨析。做完后把错句放进自己的校园故事，明天再试一次。</p>
 ${link('daily/'+(i+1)+'/week','本周语境精听','more')}　${link('talk/'+(i+1)+'/week','本周地道口语','more')}</div>${quiz(shuffle(tests),'本周综合练习')}`
}
const heard=new Set();
const labActions={
 self:el=>{
  const n=Number(el.dataset.value);data.speechCheck[current.id]=n;save();
  $$('.self .choice').forEach(e=>e.classList.toggle('selected',el===e));$('#selfTip').textContent=selfTip(n)
 },
 recall,
 cue:()=>$$('.gapfield .cue').forEach(el=>el.hidden=false),
 diagnose:el=>answerCoach(el),proceed:el=>nextCoach(el)
};



// Keep the evidence behind each recommendation small and inspectable.
const coachKey=t=>({mixed:'grammar',weekly:'daily',quest:'talk'})[t]||t;
const guideOrder=['ipa','listen','daily','grammar','read','talk','speak','write','extra'];
const coachLabel=k=>types[k][0];
function validateLearningData(p,to){
 for(const [d,v] of Object.entries(p.minutes||{})){
  if(!/^\d{4}-\d\d-\d\d$/.test(d)||!Number.isInteger(v)||v<0||v>86400)throw Error('Invalid activity data');
  to.minutes[d]=v
 }
 function valid(ok){if(!ok)throw Error('Invalid learning data')}
 const number=n=>Number.isInteger(n)&&n>=0&&n<=100000;
 for(const [id,msg] of Object.entries(p.notes||{})){
  valid(['daily','talk'].includes(resolve(id)?.t)&&typeof msg==='string'&&msg.length<=1800);to.notes[id]=msg
 }
 for(const [id,j] of Object.entries(p.speechCheck||{})){
  valid(resolve(id)?.t==='ipa'&&[0,1,2].includes(j));to.speechCheck[id]=j
 }
 for(const [id,v] of Object.entries(p.attempts||{})){
  valid(resolve(id)&&number(v.tries)&&number(v.errors)&&number(v.total)&&Array.isArray(v.last)&&v.last.every(n=>number(n)&&n<v.total));
  to.attempts[id]={tries:v.tries,errors:v.errors,total:v.total,last:v.last}
 }
 for(const [k,c] of Object.entries(p.coach||{})){
  valid(guideOrder.includes(k)&&[0,1,2,3].includes(c.step)&&typeof c.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(c.date)&&number(c.hits));
  to.coach[k]={step:c.step,date:c.date,hits:c.hits}
 }
}
function recordResult(id,total,misses){
 const a=data.attempts[id]||{tries:0,errors:0};
 data.attempts[id]={tries:a.tries+1,errors:a.errors+(misses.length?1:0),total,last:[...misses]};
 revise(id,!misses.length)
}
function trouble(k){
 return data.mistakes.map(resolve).filter(x=>x&&(!k||coachKey(x.t)===k)).sort((a,b)=>(data.attempts[b.id]?.errors||0)-(data.attempts[a.id]?.errors||0))
}
function unsteady(){
 return Object.keys(data.speechCheck).filter(id=>data.speechCheck[id]<2&&resolve(id)).map(resolve)
}
function recommend(){
 const hard=trouble()[0];
 if(hard)return {url:hard.id,how:'重新练习',title:hard.title,line:(data.attempts[hard.id]?.errors>1?'这节课已多次答错。':'上次有错题。')+(window.repairs[hard.t]?.[hard.i]||coachUnits[coachKey(hard.t)].steps[0])};
 const self=unsteady()[0];
 if(self)return {url:self.id,how:'回听跟读',title:'发音自评 · '+self.title,line:selfTip(data.speechCheck[self.id])};
 const pending=guideOrder.find(k=>data.coach[k]?.step===2&&data.coach[k].date<today());
 if(pending)return {url:'coach/'+pending,how:'隔日复测',title:coachUnits[pending].title,line:'换一道新题，看看离开提示后能不能独立判断。'};
 if(due().length)return {url:'review',how:'开始复习',title:'有 '+due().length+' 项内容到了复习时间',line:'先不看答案复述，再做题，遇到困难回看本课解析。'};
 return {url:'coach',how:'找出易错点',title:'从一个容易犯的错开始',line:'先做一道小题，再按你的回答选练法。覆盖发音、时态、听读和表达等 9 项。'}
}
function coachBanner(){
 const rec=recommend();
 return `<div class="coachbar card">${cap('Target','violet')}<div><strong>${escape(rec.title)}</strong><p>${escape(rec.line)}</p></div>
 <div class="actions">${rec.url!=='coach'?link('coach','易错诊断','more'):''}${link(rec.url,rec.how+icon('ArrowRight',16),'btn soft')}</div></div>`
}
function coachLink(k){
 return link('coach/'+k,icon('Lightbulb',18)+'易错诊断 · '+escape(coachUnits[k].title)+icon('ChevronRight',17),'coachlink')
}
function trainingLink(k){
 const hard=trouble(k)[0];if(hard)return hard.id;
 if(k==='ipa')return unsteady()[0]?.id||idFor('ipa',splits[week()]);
 if(k==='daily'||k==='talk')return idFor(k,week()*7+weekday());
 if(k==='grammar')return idFor('mixed',week());
 return idFor(k,k==='extra'?0:week())
}
function citeCard(title,url,finding){
 return `<div class="citation"><a href="${escape(url)}" target="_blank" rel="noopener noreferrer" class="more">${escape(title)} ${icon('ArrowUpRight',15)}</a><p>${escape(finding)}</p></div>`
}
function research(k){
 const unit=coachUnits[k];
 return details('为什么这样练 · 查看资料',citeCard(unit.source,unit.url,unit.finding)+
 (k==='ipa'?soundSources.map(s=>citeCard(s.title,s.url,s.finding)).join(''):'')+
 (k==='listen'?citeCard('Wang 等 · 二语听力错误选项研究','https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1126106/full','研究通过错误选项分析词汇识别和语义理解的困难。练习时可先查是否听清了，再核对是否理解正确。单次错误不足以确定原因。'):''))
}
function lessonFeedback(x){return `<div id="lessonAdvice"></div>`}
function updateFeedback(){
 if(!$('#lessonAdvice')||!current)return;
 const {id,t,item}=current,k=coachKey(t),a=data.attempts[id],unit=coachUnits[k];
 let desc='';
 if(a?.last?.length){
  const targets=t==='mixed'?[...new Set(a.last.map(n=>tenses.findIndex(v=>v.title===item.blanks[n]?.tense)).filter(n=>n>=0))]:[];
  desc=`<p>刚才有 ${a.last.length} 处需要复习。${t==='mixed'?'根据错空回到对应时态，换动词再试。':escape(window.repairs[t]?.[current.i]||unit.steps[0])}</p>
  <div class="actions">${targets.map(i=>link(idFor('grammar',i),tenses[i].title,'btn soft')).join('')}</div>`
 }else if(t==='speak'||t==='write')desc=`<p>${unit.steps[1]}</p>`;
 $('#lessonAdvice').innerHTML=`<section class="afterlab">${desc}${coachLink(k)}</section>`
}
function coachPage(k){
 if(!guideOrder.includes(k)){
  const hard=trouble(),self=unsteady();
  return pageHeading('易错诊断','一题初测，换场景再试，隔天复测。建议来自你的错题和自评，单次失误不会被认定为能力缺陷。')+
  `<section class="card module"><h2>当前优先练习</h2>
  ${hard.length||self.length?`<div class="rows">${[...hard,...self.filter(x=>!hard.some(h=>h.id===x.id))].slice(0,5).map(x=>taskRow(x,false,hard.includes(x)?'错题':'发音自评','review')).join('')}</div>`:'<p>暂时没有待纠正的记录。选下方一个情境做初测，或者先完成今日任务。</p>'}
  <div class="actions">${link('favorites/review','全部错题','more') }${link('review','到期复习','more')}</div></section>
  <section class="home-section"><h2>按难点练习</h2><div class="grid coachgrid">${guideOrder.map(v=>{
   const c=data.coach[v],u=coachUnits[v];return link('coach/'+v,`<div class="between"><span class="kicker">${coachLabel(v)}</span>${icon('ChevronRight',18)}</div><h3>${u.title}</h3><small>${['开始初测','换题再练',c?.date===today()?'明天复测':'可复测','已完成 · 再练一次'][c?.step||0]}</small>`,'card tile')
  }).join('')}</div></section>
  <section class="card module research"><h2>路线的依据</h2>
  ${citeCard('美国教育科学研究所 · 学习与复习安排','https://ies.ed.gov/ncee/wwc/PracticeGuide/1','练习中先尝试回忆、再查解释，并隔一段时间重测。本站选择的具体间隔是教学安排，可按需要提前复习。')}
  <p>各板块的诊断页都列出了相应材料和适用范围。发音与口语靠录音自查，文字测验只能检验对规则和语境的理解。</p></section>`
 }
 const u=coachUnits[k],c=data.coach[k];coachStep=c?.step===3?0:c?.step||0;
 return `<article class="lesson"><div class="between backline">${link('coach',icon('ArrowLeft',16)+'全部诊断','more')}${link(trainingLink(k),'对应专项'+icon('ArrowRight',16),'more')}</div>
 <h1>${u.title}</h1><div class="card practice" id="diagnosis">${coachQuestion(k)}</div>
 <div class="card practice"><h2>怎样改</h2><p>${u.problem}</p>
 <ol class="steps">${u.steps.map(x=>'<li>'+escape(x)+'</li>').join('')}</ol>${research(k)}</div></article>`
}
function coachQuestion(k){
 const c=data.coach[k],q=coachUnits[k].check[coachStep];
 if(coachStep===2&&c?.date===today())return holdCoach(k);
 return `<div class="between"><span class="kicker">${coachLabel(k)}</span><small>${['01　先做判断','02　换情境验证','03　延迟复测'][coachStep]}</small></div>
 <p class="english">${escape(q.q)}</p><div class="answers">${q.options.map((s,i)=>btn('diagnose',escape(s),'choice',`data-k="${k}" data-i="${i}"`)).join('')}</div>
 <div id="reason" aria-live="polite"></div>`
}
function holdCoach(k){
 return `<p>已完成初测和换题练习，明天回来用第三道题复测。现在可以去对应专项，用课文或录音再练一次。</p>${link(trainingLink(k),'练习专项'+icon('ArrowRight',17),'btn primary')}`
}
function answerCoach(el){
 const {k,i}=el.dataset,u=coachUnits[k],q=u.check[coachStep],hit=+i===q.answer;
 $$('#diagnosis .choice').forEach((b,index)=>{b.disabled=true;b.classList.toggle('good',index===q.answer);b.classList.toggle('bad',index===+i&&!hit)});
 const count=(coachStep?data.coach[k]?.hits||0:0)+Number(hit);
 data.coach[k]={step:coachStep+1,hits:count,date:today()};save();
 $('#reason').innerHTML=`<p><strong>${hit?'判断正确':'回到这个线索'}</strong>　${escape(q.why)}</p>
 ${note(u.steps[hit?2:0])}
 ${coachStep===0?btn('proceed','换个情境再试'+icon('ArrowRight',16),'btn primary',`data-k="${k}"`):coachStep===1?holdCoach(k):`<p>本轮答对 ${count} / 3 题。${hit?'下次试着用自己的例子解释这个区别。':'去专项再练一次，再用自己的话讲清楚错在哪里。'}</p>${link(trainingLink(k),'去对应专项','btn primary')}`}`
}
function nextCoach(el){
 coachStep++;$('#diagnosis').innerHTML=coachQuestion(el.dataset.k);
 $('#diagnosis').scrollIntoView({block:'start'})
}


Object.assign(actions,labActions);
// Count foreground practice only. Keep short idle pauses and don't penalize time spent listening.
const activeMinutes=()=>Math.floor((data.minutes[today()]||0)/60);
let activeAt=Date.now(),lastTick=Date.now(),inFocus=false;
function touch(){activeAt=Date.now()}
for(const event of ['pointerdown','keydown','input','wheel','touchmove'])document.addEventListener(event,touch,{passive:true});
function countFocus(){
 const now=Date.now(),seconds=Math.floor((now-lastTick)/1000);
 if(seconds<1)return;
 lastTick+=seconds*1000;
 if(!inFocus||document.hidden||modal.open||seconds>8)return;
 const listening=$$('audio').some(a=>!a.paused)||recording||playing;
 if(!listening&&now-activeAt>90000)return;
 const date=today();
 data.minutes[date]=Math.min(86400,(data.minutes[date]||0)+seconds);
 if(data.minutes[date]%10<seconds&&persistent)save();
 const clock=$('#focusTime');
 if(clock)clock.textContent=activeMinutes()+' / 30 分钟'
}
function pauseFocus(){
 if(inFocus&&persistent)save();lastTick=Date.now()
}
document.addEventListener('visibilitychange',()=>{pauseFocus();if(!document.hidden)touch()});
window.addEventListener('pagehide',pauseFocus);
setInterval(countFocus,1000);
function practicePage(){
 const n=activeMinutes(),remaining=Math.max(0,30-n);
 const jobs=[],seen=new Set();
 function add(x,reason){
  if(!x||seen.has(x.id)||jobs.length>=6)return;
  seen.add(x.id);jobs.push({x,reason})
 }
 daily().filter(x=>!done(x.id)).forEach(x=>add(x,'今日计划'));
 trouble().forEach(x=>add(x,'订正错误'));
 unsteady().filter(x=>!done(x.id)).forEach(x=>add(x,'复听自评'));
 due().forEach(x=>add(x,'间隔复习'));
 const start=week()*7+weekday();
 for(let j=0;j<7;j++){
  const d=(start+1+j)%84;
  for(const [t,i] of [['daily',d],['talk',d],['mixed',Math.floor(d/7)],['extra',d%topics.length],['ipa',d%44]]){
   const x=resolve(idFor(t,i));if(x&&!done(x.id))add(x,'换场景加练')
  }
 }
 return pageHeading('30 分钟练习','先完成计划，再处理错题和到期复习。进度快时，可以继续挑战新情境。')+
 `<div class="card module"><div class="between"><h2>${remaining?'还差 '+remaining+' 分钟':'已达到今日练习目标'}</h2><span class="pill">${n} 分钟</span></div>
 ${bar(Math.min(n,30),30)}
 <p class="sub">只估算前台课程和诊断页的练习时间。离开页面或闲置超过 90 秒时暂停，听音、录音期间继续。计时只供参考，完成练习以作答为准。</p>
 <div class="rows">${jobs.map(({x,reason})=>taskRow(x,false,reason,['今日计划','换场景加练'].includes(reason)?'scheduled':'review')).join('')}</div>
 ${link('coach','按易错点选择训练'+icon('ArrowRight',16),'more')}</div>`
}
let renderedDay=today();
function rollover(){
 if(!document.hidden&&renderedDay!==today()&&!current&&!modal.open)render()
}
document.addEventListener('visibilitychange',rollover);
window.addEventListener('focus',rollover);
setInterval(rollover,30000);
function render(){
 countFocus();pauseFocus();touch();renderedDay=today();clean();modal.close();qs=[];graded=false;scene=null;
 const id=location.hash.slice(1)||'home';
 const [pg,a,b]=id.split('/');current=resolve(id);
 const pages={home,practice:practicePage,plan:()=>plan(+a>=1&&+a<=12&&Number.isInteger(+a)?+a-1:week(),+b>=1&&+b<=7&&Number.isInteger(+b)?+b-1:weekday()),
 ipa:ipaPage,grammar:()=>grammarPage(a),skills:()=>skillsPage(a),extra:()=>newsPage(a),talk:()=>seriesPage('talk',a),daily:()=>seriesPage('daily',a),coach:()=>coachPage(a),weekly:()=>plan(),
favorites:()=>favorites(a),review,quest:questPage};
 const page=Object.hasOwn(pages,pg)?pg:'home';
 header(current?typePage(current.t):page);
 main.innerHTML=(persistent?'':'<p class="note">浏览器已禁用本机存储，关闭页面后记录可能丢失。</p>')+(current?lesson(current):pages[page]());
 inFocus=!!current||!!$('#diagnosis');
 if(current){
  $('.lesson h1').insertAdjacentHTML('afterend',`<div class="focusline">${icon('Clock3',15)} 建议 ${current.mins} 分钟 <span>今日已练 <b id="focusTime">${activeMinutes()} / 30 分钟</b></span></div>`)
 }
 if(current?.t==='grammar')conjugate();
 if(current?.t==='mixed')setupMixed();
 if(current?.t==='daily')$('#quiz').closest('section').hidden=true;
 if(current?.t==='quest')turn();else if(current){finishBar();updateFeedback()}
 document.title=($('#main h1')?.textContent||'雅思英语学习')+' · LingoPath';
 window.scrollTo(0,0);
 if(id!=='home')main.focus({preventScroll:true})
}
window.addEventListener('hashchange',render);
window.addEventListener('pagehide',clean);
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
render()
})();
