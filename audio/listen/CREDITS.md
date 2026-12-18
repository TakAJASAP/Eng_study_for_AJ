# 听力练习音频

本目录的 1.mp3 至 12.mp3 按周对应 [skills.js](../../data/skills.js) 中 listen 数组的自编听力练习，quote1.mp3 至 quote7.mp3 对应首页每日一句。录音采用英式英语合成语音，带有苏格兰口音。音频不属于 IELTS 官方试题或录音。

## 声音与制作

- 使用 [Piper](https://github.com/OHF-Voice/piper1-gpl) 1.9.2 离线合成，声音模型为 Michael Hansen / Rhasspy 发布的 [en_GB-alba-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alba/medium)。该版本的[模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD)同时列出基础模型 Hi-Fi TTS 92（Cori Samuel）。
- 语料来源为 Cassia Valentini-Botinhao 与 Junichi Yamagishi 在爱丁堡大学发布的 [Alba speech corpus（2019）](https://doi.org/10.7488/ds/2506)。原始数据集采用 [Creative Commons 署名 4.0 国际许可协议（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/)。详见[语料库许可及发声者人格权说明](https://datashare.ed.ac.uk/bitstreams/ca0b398a-635c-48cd-b85a-beb6f8401e0d/download)。
- 制作时根据每周难度调整合成语速和句间停顿，处理每句开头和结尾的音量，使用 LAME 编码为 22,050 Hz 单声道 MP3。本目录仅包含根据练习原稿生成的成品音频和本说明，未打包原始语料、模型权重或合成软件。

转载音频时请保留上述来源及协议链接，并标明所作修改。原始语料的录音者、作者和相关机构均未为本站背书。
