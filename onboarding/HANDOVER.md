# Handover notes — for the developer taking this over

Welcome! This document gets you productive in under an hour. The project is a
bilingual (EN/日本語) self-paced learning platform + printable guide preparing
non-engineers for an AI workshop and hackathon.

## 1. Orientation (15 min)

1. Open `dist/index.html` in your browser and click through all five days,
   the glossary, checklist, and My Progress. This is the product.
2. Read the repo-root `CLAUDE.md` — the project's hard rules in one page.
   (It's also what Copilot / Claude Code read automatically, so the AI
   assistants already know these rules when you work here.)
3. Skim `src/content/day1.mjs` to see the content shape: everything is
   `{ en: …, ja: … }` pairs.

## 2. Development setup (10 min)

Requirements: Node 18+ (that's genuinely all for building).

```bash
node onboarding/tools/build.mjs     # platform + markdown guide  (~1s, zero deps)
node onboarding/tools/print.mjs     # print HTML for the PDF/Word guide

# For the browser QA suite and PDF/Word generation (once):
cd onboarding/tools
npm install
npx playwright install chromium

node qa.mjs                         # full QA — must end "ALL QA CHECKS PASSED"
node make-docs.mjs                  # regenerates dist/*.pdf and *.docx
```

The golden workflow: **edit `src/` → build → qa → commit**. Never edit
`dist/` or `guide/` by hand (generated; the build's validator is what
guarantees no translation is ever missing).

## 3. Where things are

| Path | What |
|---|---|
| `src/content/` | All curriculum text: 5 day modules, glossary, resources, gates, street-smarts quiz, UI strings |
| `src/body.html`, `src/styles.css`, `src/app.js` | Page skeleton + diagrams, design system, application logic |
| `tools/` | build (no deps), print (no deps), qa + make-docs (npm deps) |
| `dist/` | Generated: platform (`index.html`), artifact variant, guide PDF/Word |
| `guide/` | Generated markdown guide (GitHub-renderable, printable) |
| `gsite/` | **Deployment**: Google Apps Script bundle + step-by-step README |

## 4. Deployment (what "done" looks like)

The production target is the company Google Site, hosted via Google Apps
Script — **the complete step-by-step is in [`gsite/README.md`](gsite/README.md)**,
including the Google Sites embed and the optional progress-collection Sheet.
The short version: paste `dist/index.html` into an Apps Script project,
deploy as a web app restricted to the organization, embed the `/exec` URL
in the Site. After every content update: rebuild → re-paste → "Manage
deployments → New version" (the URL never changes).

Secondary channels (already working, no action needed): the printable
guide (`dist/*.pdf`/`.docx` → Drive → Site embed) and opening
`dist/index.html` directly as a file.

## 5. Suggested first tasks (in order)

1. **Native-Japanese review pass** over the 46 quiz questions and their
   explanations (`src/content/day*.mjs`, `street.mjs`) — the JA is written
   for natural tone but hasn't had a native speaker's polish. Keep answer
   indices unchanged.
2. **Link liveness check** the week before the workshop: every URL in
   `src/content/resources.mjs` (28 links) — replace anything dead and
   note it in the card's `why` if content moved.
3. **Deploy a staging copy** via `gsite/README.md` on your own account and
   run the end-to-end test in its step 9 (submit a passport → row appears
   in the Sheet).
4. Dry-run one full day (Day 1) as a participant, in Japanese, on a phone.
   File anything awkward as issues.
5. Before workshop day 1: help collect progress passports (see
   `gsite/README.md` Part 4).

## 6. House rules recap

- Bilingual always; the build fails if a translation is missing — that's a
  feature, keep it.
- The design system is deliberate (flat signage identity, no emoji chrome,
  colorblind-validated day colors) — see `CLAUDE.md` before restyling.
- QA green before every push. If you add UI, add a check to `tools/qa.mjs`.
