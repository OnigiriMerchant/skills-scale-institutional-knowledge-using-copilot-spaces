# 🚄 AI Onboarding Express

A bilingual (EN/日本語), self-paced, 5-day × 2-hour onboarding that prepares non-engineer citizen developers for the Roche Japan AI workshop + hackathon: agentic AI foundations, the tool stack (VS Code + GitHub Copilot + Claude Code), terminology, and best practices — fun-first, theory-first, with all hands-on missions marked optional.

## What's in here

| Path | What it is |
|---|---|
| `HANDOVER.md` | **Start here if you're taking over development** — setup, workflow, first tasks |
| `gsite/` | **Deployment**: Google Apps Script bundle + step-by-step guide for hosting on the internal Google Site, incl. progress collection |
| `src/` | **Source of truth.** All curriculum content (`src/content/*.mjs`, every string `{en, ja}`), page skeleton, styles, app logic |
| `tools/build.mjs` · `tools/print.mjs` | Zero-dependency builders: validate content (failing on any missing translation, bad quiz answer, or broken reference), then emit everything below |
| `tools/qa.mjs` · `tools/make-docs.mjs` | Browser QA suite and PDF/Word generator (`cd tools && npm install && npx playwright install chromium`) |
| `dist/index.html` | **The interactive platform** — one self-contained file (GitHub Pages document and the file pasted into Apps Script) |
| `dist/artifact.html` | Same platform, wrapperless — for publishing as a Claude Artifact |
| `dist/AI-Onboarding-Express-Guide.pdf` / `.docx` | The polished printable guide for Drive/Site embedding |
| `guide/` | The guide as generated bilingual markdown (per-day pages, glossary, resources, badges, `FULL-GUIDE.md` for one-shot printing) |

**Golden rule: never hand-edit `dist/` or `guide/`.** Change `src/`, then run:

```bash
node onboarding/tools/build.mjs
```

(Any Node ≥ 18, no npm install needed.)

## The platform at a glance

- **5 stations**: Delegation → Description → Build → Discernment → Launch (the 4D AI Fluency framework + a launch day)
- Per day: 3-question cumulative warm-up → two ≤12-min concept blocks with interactive diagrams → two optional hands-on missions → curated resources with time badges → 5-question checkpoint quiz → a "hackathon souvenir" artifact
- 42-term bilingual glossary as searchable flip-cards · 28 verified resources (core ≈ 8h + optional Level-Up track) · 7 achievement badges (Gates 0–6) · Day 5 "AI street smarts" traffic-light mini-quiz
- Progress lives in each participant's browser (no accounts, no server); the **My Progress** page produces a copyable completion summary to send to the facilitator
- EN/JA instant toggle, light/dark themes, works at 360 px, respects reduced motion

## One-time setup (repo owner)

1. **Enable GitHub Pages**: Settings → Pages → Source: **GitHub Actions**. After merging to `main`, the site deploys via `.github/workflows/deploy-onboarding-pages.yml` to:
   `https://onigirimerchant.github.io/skills-scale-institutional-knowledge-using-copilot-spaces/`
   (Pages on a free personal account requires the repository to be public.)
2. **Optional**: disable the four old GitHub Skills exercise workflows in the Actions tab (`0-start-exercise` runs on every push to `main` — harmless, but noisy).
3. **Claude Artifact**: publish the contents of `dist/artifact.html` as an artifact; re-publish after each content update.

## Delivery channels (redundant on purpose)

1. GitHub Pages (primary URL for participants)
2. Claude Artifact (backup link)
3. `guide/FULL-GUIDE.md` printed or exported (offline / restricted-network fallback)
4. `dist/index.html` opened directly from a file share or email attachment — it is fully self-contained

## For the facilitator

The pre-read is deliberately light on policy. Deferred to the facilitator-led workshop: tool provisioning & licenses, company AI acceptable-use policy and data classification, deeper security/compliance training, and GxP boundaries. See the appendix in [`guide/README.md`](guide/README.md). Before day 1, collect each participant's copied "progress passport" from the platform's My Progress page.
