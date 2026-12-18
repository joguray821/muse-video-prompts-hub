# Muse Video Prompts & Skills — Curated Hub

[English](README.md) | [简体中文](README.zh-CN.md)

Muse's video model can generate clips up to about 30 seconds. This
repository curates existing Muse video prompt collections and skills on
GitHub, and adds multilingual prompt-writing guides, original reusable
templates, and a structured catalog for AI agents.

All listed projects belong to their original authors. This repository only
indexes, categorizes, and explains them — it does not copy other people's
prompt collections. To use tested prompts directly, visit the original
repositories and follow their licenses and attribution requirements.

> Stars, licenses, and update dates were verified against the original
> repositories on 2026-12-18. If your generation involves a real person's
> likeness, a brand, or copyrighted characters, make sure you have the
> rights, and label AI-generated content as your platform requires.

## How to use

- **Find prompts**: see "Prompt collections" below and browse the original
  repositories by category (street candid, POV, phone vlog, portrait,
  landscape, selfie, dance, and more).
- **Learn the structure**: read the [prompt guide](docs/prompt-guide.en.md)
  for the six-part structure and tips for stitching 30-second videos.
- **Reuse templates**: [templates/](templates/) contains original
  multilingual templates (English / 中文 / 日本語) — just replace the
  placeholders.
- **For agents**: point your agent at `AGENTS.md` and `data/catalog.yaml`
  to pick collections/skills and draft prompts from the templates.

## Prompt collections

| Project | Stars | License | Notes |
|---|---:|---|---|
| [apimodels/muse-video-prompts](https://github.com/apimodels/muse-video-prompts) | 784 | CC BY 4.0 | 204 tested prompts collected from X, with original post links, a searchable page, and JSON data |
| [museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts) | 558 | MIT | Muse image + video prompt collection with visual previews, sources, and structured JSON |
| [imagineVid/Awesome-muse-video-prompts-and-skills](https://github.com/imagineVid/Awesome-muse-video-prompts-and-skills) | 27 | CC BY 4.0 | Prompts with real result clips, focused on temporal consistency and camera-work breakdowns |

## Skills & workflows

| Project | Stars | License | Notes |
|---|---:|---|---|
| [masonmosen/muse-video-prompt-skill](https://github.com/masonmosen/muse-video-prompt-skill) | 902 | MIT | Six-part prompt templates, multi-segment stitching, frame-verification loop; good for 30-second videos |
| [LuoJiangYong/muse-video-skill](https://github.com/LuoJiangYong/muse-video-skill) | 503 | MIT | Virtual film-crew workflow (director/writer/DP/art/VFX/sound) with a 38-case technique library |
| [dichenxiang/muse-video-prompt](https://github.com/dichenxiang/muse-video-prompt) | 48 | Not declared | Director-interview storyboard expansion, video-to-prompt reverse engineering, continuity checks (no license file; ask the author before reuse) |
| [svenkatreddy/universal-video-skills](https://github.com/svenkatreddy/universal-video-skills) | 25 | MIT | Vendor-neutral video skills for Muse, Gemini, Grok; camera work, character consistency, dialogue/audio |

## Animated shorts

| Project | Stars | License | Notes |
|---|---:|---|---|
| [sonlovinbot-team/Muse-animated-short-film](https://github.com/sonlovinbot-team/Muse-animated-short-film) | 350 | MIT | End-to-end animated short workflow: characters, keyframes, final cut (original repo in Vietnamese) |

## Original content in this repo

- [docs/prompt-guide.en.md](docs/prompt-guide.en.md) /
  [docs/prompt-guide.md](docs/prompt-guide.md): six-part prompt structure,
  30-second multi-segment stitching, character consistency, common failures
- [templates/](templates/): six multilingual templates — street candid,
  POV vlog, portrait, landscape timelapse, product showcase, animated short
- [data/catalog.yaml](data/catalog.yaml): structured catalog for agents
- [AGENTS.md](AGENTS.md): selection and prompt-writing guidance for agents

## Inclusion criteria

- Directly related to Muse video generation: prompt collections, skills,
  workflows, or case libraries.
- Publicly accessible with basic documentation; recently maintained preferred.
- Original author, license, and source must be stated; reusing prompts must
  follow the original license with attribution.
- No impersonation of real people, infringing characters, or review evasion.

## Contributing

New listings and original templates are welcome — see
[CONTRIBUTING.md](CONTRIBUTING.md). Templates in any language are welcome.

## Sources & thanks

The initial list references a 2026-12-17 roundup post by
[@enxu931](https://x.com/enxu931/status/2133587883042988274) on X;
all data was re-verified against the original repositories.

## License

Original text and templates in this repository are MIT-licensed. Listed
projects remain under their own licenses.
