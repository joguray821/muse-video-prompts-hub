# Muse 视频生成提示词与 Skill 精选整合

[English](README.md) | [简体中文](README.zh-CN.md)

Muse 视频模型可以生成最长约 30 秒的视频。这个仓库整理 GitHub 上
现有的 Muse 视频提示词合集与 Skill，并提供多语言的提示词写法说明、
可直接改用的原创模板，以及给 Agent 用的结构化目录。

所有收录项目归原作者所有，本仓库只做索引、分类和整合说明，
不复制他人的提示词合集。想照抄实测提示词的，请去原仓库，
并遵守其 License 与原作者署名要求。

> Star、License、更新时间为 2026-12-18 逐个核查原仓库的数据。
> 生成涉及真人肖像、品牌、影视角色时，请确认你有相应权利，
> 并按发布平台要求标识 AI 生成内容。

## 怎么用

- **找提示词**：看下面「提示词库」，去原仓库按分类挑（街拍、POV、
  手机纪实 Vlog、人像、风景、自拍、舞蹈等）。
- **学写法**：读 [docs/prompt-guide.md](docs/prompt-guide.md)，
  了解六段式结构和 30 秒多段拼接的注意事项。
- **直接改模板**：[templates/](templates/) 里是本仓库原创模板，
  替换占位符即可。
- **给 Agent 用**：让 Agent 先读 `AGENTS.md` 和 `data/catalog.yaml`，
  按需求选合集/Skill 并按模板写提示词。

## 提示词库

| 项目 | Star | License | 说明 |
|---|---:|---|---|
| [apimodels/muse-video-prompts](https://github.com/apimodels/muse-video-prompts) | 784 | CC BY 4.0 | 204 条来自 X 的实测提示词，带原帖链接、可搜索页面和 JSON 数据 |
| [museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts) | 558 | MIT | Muse 生图 + 生视频提示词合集，带视觉预览、来源和结构化 JSON |
| [imagineVid/Awesome-muse-video-prompts-and-skills](https://github.com/imagineVid/Awesome-muse-video-prompts-and-skills) | 27 | CC BY 4.0 | 带真实成片片段，侧重时空一致性测试和运镜拆解 |

## Skill 与工作流

| 项目 | Star | License | 说明 |
|---|---:|---|---|
| [masonmosen/muse-video-prompt-skill](https://github.com/masonmosen/muse-video-prompt-skill) | 902 | MIT | 六段式提示词模板、多段拼接长片、抽帧校验闭环，适合 30 秒长视频 |
| [LuoJiangYong/muse-video-skill](https://github.com/LuoJiangYong/muse-video-skill) | 503 | MIT | 虚拟剧组工作流（导演/编剧/摄影/美术/特效/声音），内置 38 个案例技法库 |
| [dichenxiang/muse-video-prompt](https://github.com/dichenxiang/muse-video-prompt) | 48 | 未声明 | 导演访谈式扩写分镜、视频反推提示词、分镜连续性校验（无 License 文件，使用前联系作者） |
| [svenkatreddy/universal-video-skills](https://github.com/svenkatreddy/universal-video-skills) | 25 | MIT | 通用视频 Skill，Muse、Gemini、Grok 都能套，侧重运镜、角色一致性和对白音频 |

## 动画短片

| 项目 | Star | License | 说明 |
|---|---:|---|---|
| [sonlovinbot-team/Muse-animated-short-film](https://github.com/sonlovinbot-team/Muse-animated-short-film) | 350 | MIT | 动画短片全流程：角色、关键帧到成片（原仓库为越南语） |

## 本仓库原创内容

- [docs/prompt-guide.md](docs/prompt-guide.md)：六段式提示词结构、
  30 秒多段拼接、角色一致性、常见失败与改法
- [templates/](templates/)：街拍纪实、POV Vlog、人像、风景延时、
  产品展示、动画短片六个可改模板（English / 中文 / 日本語）
- [data/catalog.yaml](data/catalog.yaml)：结构化目录，方便 Agent 查询
- [AGENTS.md](AGENTS.md)：给 Agent 的选型与写作说明

## 收录标准

- 与 Muse 视频生成直接相关：提示词合集、Skill、工作流、案例库。
- 仓库公开可访问，有基本说明；优先近期仍在更新的项目。
- 注明原作者、License 和来源；转载提示词须遵守原 License 并署名。
- 不收录冒充真人、侵权影视角色、绕过平台审核的内容。

## 贡献

欢迎提交新收录或原创模板，格式见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 来源与致谢

首批收录参考了 X 用户 [@enxu931](https://x.com/enxu931/status/2133587883042988274)
2026-12-17 的整理帖，数据已逐个核查更新。

## License

本仓库原创文字与模板采用 MIT License。收录项目归各自原作者所有，
适用其原仓库的 License。
