# 校园对话音频

本目录的 36 段 MP3 对应 [adventure.js](../../data/adventure.js) 中的校园故事对话。文件名依次为关卡号和回合号，例如 3-2.mp3 对应第三关的第二轮提问。故事与练习均为虚构。

所有角色使用同一款英式英语合成语音，带有苏格兰口音。音频通过 Piper 的 [en_GB-alba-medium 模型](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD) 离线生成，按难度调整语速和停顿，输出为单声道 MP3。

语料来源为 Cassia Valentini-Botinhao 与 Junichi Yamagishi 在爱丁堡大学发布的 [Alba speech corpus（2019）](https://doi.org/10.7488/ds/2506)。原始语料采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。完整制作与版权信息见[听力练习音频说明](../listen/CREDITS.md)。
