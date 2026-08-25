# 🚄 AI Onboarding Express

A bilingual (EN/日本語) self-paced onboarding program that prepares non-engineer
citizen developers for a 2-week AI workshop + hackathon: agentic AI foundations,
the tool stack (VS Code + GitHub Copilot + Claude Code), terminology, and best
practices — 5 days × 2 hours, fun-first, theory-first, hands-on optional.

**Everything lives in [`onboarding/`](onboarding/).** Start here:

| You are… | Read this first |
|---|---|
| The intern taking over development | [`onboarding/HANDOVER.md`](onboarding/HANDOVER.md) |
| Deploying to the internal Google Site | [`onboarding/gsite/README.md`](onboarding/gsite/README.md) |
| Just exploring the project | [`onboarding/README.md`](onboarding/README.md) |
| A participant who wants the printable guide | [`onboarding/guide/`](onboarding/guide/) or the PDF in [`onboarding/dist/`](onboarding/dist/) |

## The 10-second tour

- `onboarding/src/` — **single source of truth**: all curriculum content (every string `{en, ja}`), styles, app logic
- `onboarding/tools/build.mjs` — zero-dependency builder + bilingual validator → emits the platform (`dist/index.html`), the Claude-Artifact variant, and the markdown guide
- `onboarding/dist/` — generated outputs, including the one-file platform and the Word/PDF guide
- `onboarding/gsite/` — Google Apps Script bundle for internal hosting + progress collection

Rebuild after any `src/` change:

```bash
node onboarding/tools/build.mjs && node onboarding/tools/print.mjs
```

---

*Repository provenance: this repo began as the GitHub Skills exercise
"Scale institutional knowledge using Copilot Spaces" (the `docs/` OctoAcme
files and `.github/steps|workflows` are its remnants — harmless, ignorable,
and free to delete once the repo lives in its permanent home).*
