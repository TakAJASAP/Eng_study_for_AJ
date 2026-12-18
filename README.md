# LingoPath 留学英语自习室

默认目标为雅思学术类 7.5 分，从音标和校园报到练到限时表达。计划共 12 周，可以调整目标、选择起点或重复某一周。网站只使用 HTML、CSS、JavaScript、SVG 和 MP3，支持 GitHub Pages 静态托管，无需构建、数据库、账户或密钥。

## 本机预览

解压后用浏览器打开根目录下的 `index.html`。点击“起点测评”或“开始今日学习”。手机可以从右上角展开菜单。如果直接打开文件时浏览器限制本地存储或录音，可在项目目录执行以下命令，然后访问 [本机预览](http://localhost:8080/)。

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

此命令只用于本机调试。在线版本使用 GitHub Pages 提供的 HTTPS。

## 跟着课程学

1. **确定起点。** 用 6 题测评选择建议周次，或点首页铅笔手动调整。第 1–4 周练发音、句子与校园交流，第 5–8 周练比较、改写与论证，第 9–12 周练推断、表达和限时写作。按当地日历安排课程，过去的内容可在“学习计划”回看。
2. **先输入，再输出。** 每天 4 项任务。84 段语境精听各有 3 个听写空，先听原文，再脱稿复述，最后用目标表达解决另一件事。例如，原录音问能否领钥匙，换场景时改为领取校园地图。对照参考回答后完成原文理解题。
3. **练习真实应答。** 84 节美式口语包含对话、回应、使用场合、正式说法和换角色练习。校园闯关另有 12 关，每关 3 轮。第一关的角色是陈临，姓陈（Chen），名临（Lin），先报到，再问路。
4. **从易错处练。** 在首页进入“易错诊断”，从 9 类难点中选一项。做初测，读解析，换情境再判断，次日回来做第三题。错题和自评会影响建议练习的顺序。发音部分将听不清和发不稳分开记录。
5. **把会做变成记得住。** 精听会抽查前 1、3、7 个学习日已完成的表达。每周末用 12 道题复查语境、口语和时态。记忆挑战可练 5 题听辨，或复习到期内容。错题当日可重练，掌握后的复习间隔逐步拉长到 1、3、7、14、30 天。
6. **用表现检查进度。** 84 天的建议用时为每天 37–68 分钟，包含跟读、独立作答和订正。可以分段完成。首页的 30 分钟入口会按计划、错题、发音自评、到期复习和新情境补充练习。计时只估算前台课程及诊断页的活跃时间，闲置超过 90 秒会暂停，播放或录音期间继续。完成任务、学习时长、答对题目分别记录。

建议结合 [IELTS 学术类考试说明](https://ielts.org/take-a-test/test-types/ielts-academic-test) 和 [官方样题](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test) 做周期复盘。本站为自编分项练习。12 周是可重复的训练周期，起点测评和练习结果不预测雅思分数。

## 教学方法与题库

- **音标。** 44 个英式音素，每个含 3 对词、6 次随机听辨、口型与发音提示、整句跟读和自评。参考[普通话母语者英语发音特征综述](https://www.sciencedirect.com/science/article/pii/S0167639324001390)选择训练点，例如易混元音、词尾辅音遗漏和额外插入元音。个人表现以实际练习为准。
- **时态。** 12 个时态单元共 108 题。另有 12 篇混合时态短文，共 84 空，先根据叙事顺序和时间线填空，再单独重做错空。程序会接受列出的多种合理写法，仍可能遗漏自然变体。
- **听说读写。** 48 节专项含示范和针对性反馈。听力核对更正后的数字和词数，阅读注意证据不足与原文相反的区别，口语回听是否给出了具体细节，写作检查概括、立场和论证。阅读方法见 [IELTS 关于阅读干扰项的说明](https://ielts.org/news-and-insights/how-to-avoid-distractors-in-the-ielts-reading-test)。
- **热点英语。** 18 篇双语精读，72 个词语和 36 道理解题，含 6 篇 AI 专题与 6 篇 BBC News 选题。BBC 选题依据官方 YouTube 节目的标题与简介独立编写练习，可从文末前往原节目。内容按来源日期人工选编，不自动更新。
- **复习。** 主动回忆和分散复习参考[美国教育科学研究所的学习指南](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)。具体间隔为本站教学安排。各诊断页列出对应教学参考及其适用范围。

## 设备与隐私

- 目标、进度、草稿、收藏、错题和自评存在当前浏览器的 localStorage。切换设备、浏览器或站点地址不会自动同步。清理网站数据或使用无痕窗口可能丢失记录。
- 从头像菜单进入“迁移学习记录”，先导出 JSON，再在目标浏览器导入。确认恢复会替换目标浏览器现有记录。备份含个人练习和草稿，请勿提交到公开仓库。
- 652 条 MP3 随站点分发。英式音标和英美口语均为合成示范，部分辅音带轻微的 /ə/。补充朗读调用设备的英文语音，效果依设备而异。
- 支持 MediaRecorder 的浏览器可在获得麦克风权限后录音回放，离开练习时清除。录音不会上传或写入备份。没有麦克风时也可以开口练习并自检。口语与写作用范例和清单自评。系统只对开放式造句做词数和目标表达检查，无法判定其整体质量。

## 发布与更新

[学习网站](https://takajasap.github.io/Eng_study_for_AJ/) · [项目仓库](https://github.com/TakAJASAP/Eng_study_for_AJ) · [Pages 设置](https://github.com/TakAJASAP/Eng_study_for_AJ/settings/pages)

源代码保存在 `main`，通过 `gh-pages` 分支根目录发布。同一版本包含全部静态资源，不需要构建。项目地址中的 `/Eng_study_for_AJ/` 是路径的一部分，站内资源使用相对路径，井号路由支持直接刷新课页。

1. 在本地 `main` 分支修改并预览，保留仓库根目录的 `index.html` 和 `.nojekyll`。请勿提交个人学习记录、草稿备份或密钥。
2. 提交审核过的变更后，在项目目录运行 `git push origin main main:gh-pages`，将已提交的同一版本推送到两个分支。若 Git 提示分支分叉，先核对远端改动。
3. 在仓库的 **Actions** 中检查 Pages 部署。部署完成后打开网站，验证课程、音标和听力。若需重新指定发布源，在 **Settings → Pages → Build and deployment** 下选 **Deploy from a branch**，选择 **gh-pages** 和 **/(root)**，保存。

详细说明见 [GitHub Pages 站点类型](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) 和 [发布源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 维护题库

| 文件 | 内容 |
| --- | --- |
| `index.html`、`style.css`、`lab.css`、`app.js` | 入口、响应式样式、交互、排课、计时与进度 |
| `data/daily.js`、`data/transfer.js`、`data/local.js` | 按第 1–84 天对应精听、迁移任务和美式口语 |
| `data/phonetics.js`、`data/sound-lab.js` | 音标、例词、发音提示、对比词、挑战句和教学来源 |
| `data/grammar.js`、`data/tense-lab.js` | 12 课时态、补充题、混合短文和可接受答案。例句切分见 app.js 的 chunks |
| `data/skills.js`、`data/skills-coach.js` | 听说读写专项与自检。更换听力时同步更新 MP3 和 app.js 的 missingWords |
| `data/coach.js`、`data/adventure.js` | 诊断题及来源、校园对话和迁移练习 |
| `data/extra.js`、`data/news.js`、`data/course.js` | 原有精读、AI 与 BBC 选题、配套题及课程合并逻辑 |

新增内容时保留旧条目的编号。新闻收藏使用日期和英文标题生成链接。新增专题放在 `news.js` 末尾，按数组顺序增加对应 MP3，并检查课表中关联主题。更改原有条目顺序时需同步调整配套练习和音频编号。

### 出题前自检

1. 每个标准答案都要能指向题干、角色卡、原文或录音中的证据。涉及姓名、地点、单位、时间和先后关系时，在作答前给足信息。仅凭拼音排列无法确认姓氏。
2. 逐一尝试各选项。若两项在当前情境中都成立，补足限制或重新出题。开放式交流用示例和自检，不把单一措辞设为唯一答案。
3. 听写明确需要还原录音原词。理解题区分原录音与换场景任务。时态填空同时检查时间线、英美写法和其他自然答案，有多解时补全可接受答案与说明。
4. 核对录音、答案、解析和翻译的一致性，在手机宽度下实际做一遍题。尤其检查提示信息是否在作答前可见、订正是否只要求重做出错部分。

## 素材与许可

校园、纸飞机、头像和山景以 SVG 绘制。图标采用 [Lucide](https://lucide.dev/) 并附[许可文本](assets/LICENSE.txt)。请保留各类语音的来源与制作说明，包括[基础音标](audio/ipa/CREDITS.md)、[进阶辨音](audio/sounds/CREDITS.md)、[听力与每日一句](audio/listen/CREDITS.md)、[校园对话](audio/quest/CREDITS.md)和[美式语音](audio/US-CREDITS.md)。
