# Deploying AI Onboarding Express on your work Google Site

A step-by-step guide for hosting the platform and the guide **entirely inside your company's Google Workspace**, using your **work Google account**. No GitHub account is needed at work — the platform is one self-contained HTML file.

**What you need before starting**
- Your work Google account, able to use Google Sites, Google Drive, and script.google.com (standard in Google Workspace; if script.google.com is blocked, ask IT — it's a normal Workspace service).
- Two files from this project, carried to your work machine (see "Getting the files to work" below):
  - `onboarding/dist/index.html` — the entire interactive platform, one file
  - the guide as Word/PDF (`AI-Onboarding-Express-Guide.docx` / `.pdf`)

---

## Part 0 — Getting the files to work

Pick whichever transfer route your company allows:
1. **Download from the repo**: on github.com open the repository → green **Code** button → **Download ZIP** → extract → you need `onboarding/dist/index.html` and the two guide files.
2. **From Claude**: the handoff zip sent in the chat contains everything under one folder.
3. Email/USB/personal Drive → work Drive, per your company's transfer rules. The files contain only generic training content — no company data — but follow your normal policy.

> Optional, for later maintenance: if your company has its own GitHub (e.g. GitHub Enterprise), create a new private repo there with your **work GitHub account** and upload the whole `onboarding/` folder. That gives future editors version control and the build script. It is NOT required for hosting.

---

## Part 1 — Host the platform internally (Google Apps Script, ~10 minutes)

Why this way: Google Sites cannot run raw HTML files, and Google Drive no longer serves web pages. An Apps Script "web app" is Google's built-in way to serve a page **only to people in your organization**, under your work account, with zero servers.

1. In your **work** browser profile, open **script.google.com** → **New project**.
2. Name the project (top-left): `AI Onboarding Express`.
3. Replace the contents of the default `Code.gs` with the provided **`Code.gs`** from this folder.
4. Click **＋** next to *Files* → **HTML** → name it exactly `index` (Apps Script adds `.html`).
5. Open your local `onboarding/dist/index.html` in a text editor (Notepad is fine) → Select All → Copy → paste into the `index` file in Apps Script, replacing its default contents. Save (Ctrl/Cmd+S).
6. *(Optional but recommended — progress collection)*
   1. Create a new **Google Sheet** in your work Drive, e.g. `Onboarding submissions`. Add headers in row 1: `Timestamp | Email | Passport`.
   2. Copy the long ID from its URL: `docs.google.com/spreadsheets/d/`**`THIS_LONG_ID`**`/edit`.
   3. In `Code.gs`, paste it between the quotes: `var SHEET_ID = '...';` → Save.
7. **Deploy → New deployment** → gear icon → **Web app**:
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone within [your organization]**
   - Click **Deploy**, authorize when prompted (it asks for Sheets access because of step 6).
8. Copy the **Web app URL** (ends in `/exec`). Open it in a new tab to test: the platform should load; sign-in with a work account is required automatically.
9. Test the loop: complete something → **My Progress** → the **Submit to facilitator** button appears (it only shows in this deployment) → press it → check a row arrived in your Sheet.

**Updating later**: edit the source → rebuild (`node onboarding/tools/build.mjs`) → re-paste the new `dist/index.html` into the `index` file → **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The URL stays the same, so the Site never needs touching.

## Part 2 — Put it on your work Google Site (~5 minutes)

1. Open your work Google Site in edit mode → the page where the onboarding should live.
2. **Insert → Embed → By URL** → paste the `/exec` URL from Part 1 → choose **Whole page** → Insert.
3. Drag the embed block to full width and give it generous height (participants can also open the `/exec` URL directly in its own tab — worth linking as "Open full screen").
4. **Publish** the Site with audience = your organization (or your participant group).

## Part 3 — The guide document on the Site (~5 minutes)

1. Upload `AI-Onboarding-Express-Guide.pdf` (and/or the `.docx`) to a work Drive folder that the participants' group can view.
2. On the Site: **Insert → Drive** → pick the file → it renders as an embedded, scrollable document. Add a "Download / print" link next to it pointing at the same Drive file.
3. Alternative: open the `.docx` with Google Docs (Drive → right-click → Open with → Google Docs) if you prefer a native Doc embed you can keep editing.

## Part 4 — How the progress data flows (for your records)

- **Where progress lives**: each participant's browser (`localStorage`), on their machine. Nothing is transmitted while they learn. Private by design; no accounts, no server.
- **The passport**: the **My Progress** page renders a plain-text completion summary (per-day %, quiz best scores and attempts, badges, streak). "Copy summary" puts it on their clipboard for chat/email — this works in every deployment.
- **The Sheet (Apps Script deployment only)**: "Submit to facilitator" sends that same text, at the participant's explicit click, to `submitPassport()` in `Code.gs`, which appends `timestamp | work email | passport` to your Sheet. The email comes from their Workspace sign-in, so submissions are attributable without asking names.
- **Reading the data**: one row per submission (people may submit multiple times — take each person's latest row). The passport is fixed-format text, so the workshop team can paste the column into any AI tool and ask for a readiness summary table — a nicely meta first demo.
- **Privacy notes for your announcement**: progress is stored only in the participant's own browser; nothing is shared unless they press Submit; clearing browser data resets progress (the daily "copy your summary" habit is the safety net).

## Troubleshooting

| Symptom | Fix |
|---|---|
| Embed shows blank / refuses to load | Confirm the `/exec` URL opens directly in a tab first. Make sure `Code.gs` kept `setXFrameOptionsMode(ALLOWALL)` and access is "Anyone within organization". |
| "Progress can't be saved" banner appears | Some browsers restrict storage inside embeds. Progress still works within the visit; tell participants to use "Copy summary" (or open the `/exec` URL in its own tab, where storage persists normally). |
| Submit button missing | It only appears when the page is served by Apps Script — not on local files or other hosts. Re-check you're on the `/exec` URL. |
| Submit fails with an error | `SHEET_ID` empty or the Sheet was deleted/moved. Fix `Code.gs`, deploy a new version. |
| Fonts look plain | The corporate network may block Google Fonts; the design falls back to system fonts by design and stays fully usable. |
| Authorization warning during deploy | Normal for a first-run Apps Script using Sheets. It runs as you, inside your Workspace. |
