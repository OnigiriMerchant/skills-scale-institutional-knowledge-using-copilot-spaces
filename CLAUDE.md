# AI Onboarding Express — project instructions

Bilingual (EN/JA) self-paced onboarding platform + printable guide for a
citizen-developer workshop. Everything lives in `onboarding/`.

## Architecture: one source, three outputs

- `onboarding/src/content/*.mjs` is the ONLY place curriculum text lives.
  Every user-visible string is a `{ en, ja }` pair. Both languages are
  mandatory — the build fails on any missing translation.
- `onboarding/tools/build.mjs` validates content, then emits:
  `dist/index.html` (full page), `dist/artifact.html` (wrapperless variant),
  and `guide/*.md` (bilingual markdown guide).
- `onboarding/tools/print.mjs` emits `dist/guide-print.html`, the source for
  the PDF/Word guide (regenerated with `tools/make-docs.mjs`).

## Hard rules

- NEVER hand-edit `onboarding/dist/` or `onboarding/guide/` — they are
  generated. Edit `src/`, then run `node onboarding/tools/build.mjs`.
- Keep every new string bilingual `{ en, ja }`; natural Japanese (です・ます調,
  friendly tone), not literal translation. Quiz answer indices must be
  language-invariant.
- `dist/index.html` must stay fully self-contained (inline CSS/JS, no CDNs
  except the Google Fonts link, real system-font fallbacks). It is deployed
  by pasting into Google Apps Script — see `onboarding/gsite/README.md`.
- Design system: flat "Japanese rail signage" identity. No emoji as UI chrome
  (emoji in content is fine), metadata in small letterspaced IBM Plex Mono,
  station roundels as the identity mark. Day colors are colorblind-validated —
  don't change them casually.
- The "Submit to facilitator" button must remain feature-detected
  (`window.google?.script?.run`) so it only appears in the Apps Script
  deployment.

## Verify before pushing

```bash
node onboarding/tools/build.mjs        # must print "content valid"
cd onboarding/tools && npm install     # once; installs playwright + docx
npx playwright install chromium        # once
node qa.mjs                            # full browser QA — must end ALL QA CHECKS PASSED
```

The QA suite covers quiz logic, persistence, EN/JA toggle completeness,
nav visibility at 360–1280px, dark mode, and reduced motion. Keep it green.
