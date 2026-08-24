# START HERE — your step-by-step guide

Everything below is what **you** do, in order. The AI assistant on your work
laptop does the technical work; you mostly copy-paste and approve. Times are
rough estimates.

---

## Before you start — what you need (5 min check)

- [ ] Your work laptop with **VS Code** and **GitHub Copilot** installed
  (with the **Claude Opus 5** model available in Copilot's model picker)
- [ ] Access to **github.com** and to this repository
- [ ] Your **Monday.com** account open in a browser

You do NOT need to know Python, Git, or APIs — the assistant handles that.

---

## Step 1 — Put the project on your work laptop (5 min)

1. Open **VS Code**.
2. Menu **Terminal → New Terminal**, then paste these two lines and press
   Enter after each:

   ```
   git clone https://github.com/OnigiriMerchant/skills-scale-institutional-knowledge-using-copilot-spaces.git
   cd skills-scale-institutional-knowledge-using-copilot-spaces && git checkout claude/ai-fluency-survey-dtmbi1
   ```

3. Menu **File → Open Folder…** and open the
   `skills-scale-institutional-knowledge-using-copilot-spaces` folder.

✅ **You're done when:** the folder is open in VS Code and you can see
`ai-fluency-survey` in the file list on the left.

> If `git clone` is blocked on your work network: on github.com open the
> repo, switch to branch `claude/ai-fluency-survey-dtmbi1`, click **Code →
> Download ZIP**, unzip, and open that folder in VS Code instead.

---

## Step 2 — Get your Monday.com API token (2 min)

1. In Monday.com, click your **avatar** (profile picture).
2. Choose **Developers**. A new tab opens.
3. Go to **My access tokens** → **Show** → **Copy**.

✅ **You're done when:** you have a long token copied to your clipboard.

---

## Step 3 — Put the token in a .env file (2 min)

1. In VS Code's file list, open
   `ai-fluency-survey/handover/env.example`.
2. Copy its contents.
3. Create a new file named exactly **`.env`** in the **top level** of the
   project folder (same level as `README.md`): right-click the empty area at
   the bottom of the file list → **New File** → type `.env`.
4. Paste, then put your token directly after `MONDAY_API_TOKEN=` (no spaces,
   no quotes). Save.

✅ **You're done when:** `.env` exists and contains
`MONDAY_API_TOKEN=eyJhb...` (your long token).

⚠️ Never share this file or paste the token into chats or emails. It is
already set up to stay out of Git.

---

## Step 4 — Let the AI build the survey form (15–30 min, mostly waiting)

1. Open **Copilot Chat** in VS Code (chat icon in the sidebar, or
   `Ctrl+Alt+I` / `Cmd+Shift+I`).
2. At the bottom of the chat panel, set the mode to **Agent** and the model
   to **Claude Opus 5**.
3. Paste this message and send it:

   > Read `ai-fluency-survey/handover/HANDOVER.md` and the files it
   > references, then implement Phase 1 and Phase 2: set up the tooling and
   > build the medium version of the WorkForm from `question-bank.json`. My
   > Monday.com API token is in `.env`. Ask me for our real department list
   > before building. When the form exists, run Phase 3 verification and
   > give me the form URL plus anything that doesn't match the spec. Don't
   > share or publish anything; the form link goes only to me.

4. It will ask you for your **department/team list** — type your company's
   real teams, separated by commas.
5. It will ask permission to run commands as it works — review and
   **approve**. If anything errors, just tell it what you saw; it has all
   the specs it needs to fix things.

✅ **You're done when:** Copilot gives you a **form URL** and says the
verification passed.

---

## Step 5 — Test it yourself before sharing (10 min)

1. Open the form URL in your browser. Read it top to bottom — check the
   questions look right and your department list is correct.
2. Fill it in once as a test. Use the name **TEST Jose** (starting with
   `TEST` is how the scoring knows to ignore it in the statistics).
3. In Monday.com, open the new board — your test response should be there.
4. Back in Copilot Chat, send:

   > Run the scoring (Phase 4) and show me my test response's score and band.

✅ **You're done when:** your test response shows a score and a band
(🌱/🔧/🚀) on the Monday board.

---

## Step 6 — Send it to your colleagues (5 min)

Copy the form link into email/Teams/Slack. Suggested message:

> **Subject: 10 minutes before our AI workshop 🧭**
>
> Hi all — ahead of our AI training workshop and hackathon, please fill in
> this short check-in: **[form link]**. Takes ~10 minutes, it's not a test,
> and there are no wrong answers — honest answers help us make the sessions
> genuinely useful and build good hackathon teams. Please complete it by
> **[date]**. Thanks!

Best timing: send 1–2 weeks before the workshop; nudge non-responders at
the halfway point.

---

## Step 7 — When responses are in: score everyone (2 min)

In Copilot Chat, send:

> Run the scoring (Phase 4) on all responses.

✅ **You're done when:** every row on the Monday board has a Score and Band,
and the file `ai-fluency-survey/data/responses_scored.json` exists.

---

## Step 8 — Get the AI analysis report (10 min)

1. In Copilot Chat, **attach** these two files (paperclip / "Add context"):
   - `ai-fluency-survey/data/responses_scored.json`
   - `ai-fluency-survey/handover/ai-analysis-prompt.md`
2. Send:

   > Produce the analysis report defined in ai-analysis-prompt.md from the
   > attached responses.

✅ **You get:** a report with the fluency picture of your cohort, a
recommended workshop agenda, hackathon project ideas clustered from the
open answers, a balanced team proposal, and a list of people worth a
follow-up chat.

---

## Step 9 — After the workshop (optional, later)

To measure improvement, send in Copilot Chat:

> Set up the post-workshop re-run (Phase 6): a fresh form with only the 12
> scored questions, identical wording.

Share that new link after the training, score it the same way, then attach
**both** scored JSON files to the analysis prompt — the report will include
the before/after comparison.

---

## If anything goes wrong

Tell Copilot exactly what you saw ("this command failed with this message",
"the form is missing question 7") and ask it to fix it. All the specs it
needs are in `ai-fluency-survey/handover/`. Nothing in this project can
break your Monday account — worst case, delete the created board and form
in Monday and run Step 4 again.
