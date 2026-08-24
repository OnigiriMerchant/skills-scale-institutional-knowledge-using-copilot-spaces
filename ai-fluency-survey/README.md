# AI Fluency Survey — pre-workshop & hackathon

A ready-to-build questionnaire for assessing colleagues' AI fluency before an AI training
workshop and hackathon. Designed for a **mixed, mostly non-technical audience** and written
as a build spec for **Monday.com WorkForms**: every question lists the exact Monday field
type, the answer options, and (where applicable) the scoring points.

**Files**

| File | What it is |
|---|---|
| [`survey-questions.md`](survey-questions.md) | The full question bank: intro copy, all 20 questions with Monday field types, options, and points. The 10 questions tagged **[Short]** form the short version on their own. |
| `README.md` (this file) | How to use the results, how to build the form in Monday, and how to score. |
| [`handover/START-HERE.md`](handover/START-HERE.md) | **Organizer's step-by-step guide** — nine plain-language steps to set up, launch, score, and analyze the survey from a work laptop. Start here. |
| [`handover/`](handover/) | Automation handover for an AI coding assistant: build the WorkForm via the Monday.com API, score responses automatically, AI-analyze the results. The assistant starts at [`handover/HANDOVER.md`](handover/HANDOVER.md). The manual build steps below remain the no-code fallback. |

---

## Two versions, one question bank

| | Short | Medium (recommended) |
|---|---|---|
| Questions | 10 (the **[Short]**-tagged ones) | 20 (all) |
| Time to complete | ~5 min | ~8–10 min |
| Scored questions | 8 (max **27 points**) | 12 (max **37 points**) |
| Best when | You're worried about response rate | You want hackathon team-building and project ideas out of the same survey |

**Recommendation: use the medium version.** Since you're running both a workshop *and* a
hackathon, the extra 10 questions earn their keep: they surface who has built things with AI
before (for balancing teams), what role people want to play, and — via the open question about
tasks people would love to hand off — a ready-made backlog of hackathon project ideas.
If you expect survey fatigue, fall back to the short version; it still scores and segments.

---

## Proposed approach: one survey, three uses

You asked for a recommendation on what to do with the results. Use the same survey for all
three of these — they don't compete:

### 1. Segment people into fluency levels

Score the responses (key below) and group people into three bands:

| Band | Short version | Medium version | Meaning |
|---|---|---|---|
| 🌱 **Explorer** | 0–9 | 0–12 | Little or no hands-on AI use yet. Needs fundamentals: what AI is, what it's good at, first prompts. |
| 🔧 **Practitioner** | 10–18 | 13–24 | Uses AI sometimes, with basic habits. Needs technique: better prompting, iteration, verification, workflows. |
| 🚀 **Power User** | 19–27 | 25–37 | Regular, deliberate use. Needs stretch material: agents, automation, building things — and can anchor hackathon teams. |

Use the bands to:
- **Tailor workshop tracks** — or, if it's one track, pitch the level at your actual median
  and prepare stretch/support material for the tails.
- **Build balanced hackathon teams** — sort everyone by score and snake-draft into teams
  (1st team gets ranks 1, 8, 9, 16…; 2nd gets 2, 7, 10, 15…), then adjust using the
  role-preference question (Q18) so every team has an ideas person and a builder.

### 2. Shape the workshop content

The unscored questions are your agenda-planning input:
- **Q15 (topics)** — rank topics by votes; the top 3–4 become your core modules.
- **Q16 (barriers)** and **Q14 (policy awareness)** — if "unclear if it's allowed" or
  "privacy worries" score high, add a dedicated "safe use at our company" segment; it's the
  cheapest fluency unlock there is.
- **Q19 (task you'd hand off)** — cluster the answers into themes; these become hackathon
  project prompts that people are already motivated to build.

### 3. Baseline for before/after

Re-run **only the 12 scored questions** 4–6 weeks after the workshop (keep the wording
byte-for-byte identical). Compare average score and band distribution before vs. after —
that's your training-impact story for leadership in one chart.

---

## Building it in Monday.com WorkForms

1. Create a new **WorkForm** (Add → Form, or the WorkForms app). It creates a linked board
   where each response lands as an item.
2. Add questions in the order given in `survey-questions.md`, using the field type noted on
   each question:
   - **Single select** → becomes a Status column on the board
   - **Multi select** → becomes a Dropdown column
   - **Rating** → Rating column (set max = 5)
   - **Long answer** → Long Text column
   - Name / Email → the dedicated Name and Email fields
3. Mark all **scored** questions as *Required*; leave open-text questions optional.
4. Paste the intro copy from `survey-questions.md` into the form's description.
5. Turn **off** "multiple submissions per person" if available on your plan, and share the
   form link.

### Scoring the responses

Monday forms don't auto-score, so pick one of these:

- **Easiest (recommended): export to Excel.** Board menu → Export to Excel, then apply the
  points from the scoring key in `survey-questions.md` with lookup formulas. Five minutes of
  setup, works for the multi-select "breadth" questions too.
- **Inside Monday:** add a Formula column per scored single-select question, mapping each
  label to its points, then a total Formula column. Example for Q2 (frequency):

  ```
  IF({Q2} = "Daily — it's part of how I work", 4,
  IF({Q2} = "A few times a week", 3,
  IF({Q2} = "A few times a month", 2,
  IF({Q2} = "Tried it once or twice", 1, 0))))
  ```

  The two multi-select breadth questions (Q3, Q4) and the vocabulary check (Q8) are scored
  by *how many* options were picked — that's awkward in Monday formulas, so score those
  three by eye (the key is a simple count) or in the Excel export.

---

## Survey admin notes

- **Anonymity:** the survey collects names — needed for team formation and tailoring. Say so
  in the intro (copy provided) and keep raw responses within the organizing team.
- **Timing:** send it 1–2 weeks before the workshop, with a reminder at the halfway point.
- **Honesty framing matters:** the intro explicitly says "this is not a test." Without that,
  people overstate fluency and your median lands too high.
