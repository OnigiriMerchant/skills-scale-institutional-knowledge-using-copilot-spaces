# Tiny Colleagues / ちいさな同僚たち — series asset library

Reusable marketing asset library and production pipeline for the RDKK AI Citizen
Development Project mini-series. Everything needed to reproduce, re-edit, or
extend Episode 1 — and to produce Episodes 2–3 at the same quality bar — lives
here.

## Inventory

| Path | Contents |
|---|---|
| `characters/` | Canonical cast art (the identity source of truth) + `CHARACTERS.md` cast bible with copy-paste prompt lock-blocks |
| `film/ep1/` | Final JA master (31.7s, 1080p), all edit segments, telop PNGs, build scripts, and `JOBS.md` (generation job registry) |
| `audio/` | ElevenLabs music bed + SFX kit + the gain-matched sound-design script |
| `stickers/` | Chat sticker / emoji concept sheets (options A/B/C) |
| `deck/` | Pitch deck source (`build.js`, pptxgenjs), built PPTX, and QA grid |
| `fonts/` | Mochiy Pop One + Zen Maru Gothic (SIL Open Font License) — required by the telop/end-card system |
| `PIPELINE.md` | **Read this first** — the production pipeline, QA gates, and every hard-won lesson from Episode 1 |

## Quick start: rebuild the Episode 1 master

```bash
cd film/ep1/scripts
./rebuild.sh ja     # or: ./rebuild.sh en
```

Requires: python3 with `imageio-ffmpeg` and `Pillow` (`pip install imageio-ffmpeg pillow`).
The end-card launch date is a 2-minute edit: regenerate the end-card PNG, re-encode
`segments/scard_ja.mp4`, re-run `rebuild.sh`.

## Status (as of 2026-08-28)

- **Episode 1 「紙の嵐」 The Paper Storm** — final 31.7s cinema cut, 1080p, JA master
  delivered (EN is one `rebuild.sh en` away after telop review).
- **Episodes 2 「夜のこびと工場」 / 3 「締切カイジュウ」** — concepts + key art approved,
  production not started.
- **Tiny voices** — proposal ready (see PIPELINE.md §8), not yet produced.
- **Stickers/emoji** — three concept directions delivered, awaiting a direction pick.
