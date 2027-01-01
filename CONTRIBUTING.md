# Contributing / 贡献指南

Submit a Muse video prompt **with its resulting clip** — display first.

## Required / 必填
- Prompt text / 提示词原文
- Result video or poster link / 成片或封面链接
- Original author and source post / 原作者与原帖链接
- Category, language, duration, aspect ratio / 分类、语言、时长、画幅

Use 1–5 distinct tag IDs from [the vocabulary](data/tags.json) in each entry’s `tags` array. Include the same tags in the detail page. Tag what the prompt demonstrates and skip effects it explicitly forbids.
每条从词表选择 1–5 个不重复的题材或技法标签，详情页同步标注。只标注实际展示的内容，排除负面提示词。

Only submit prompts you have the right to share, with attribution.
No impersonation of real people, infringing characters, or review evasion.
只提交你有权分享并已署名的内容；不收录冒充真人、侵权角色、
绕过平台审核的内容。

Add the entry to `data/prompts.json`, a page under `prompts/<category>/`,
and a gallery cell in both READMEs. Templates in any language are welcome
under `templates/`.
