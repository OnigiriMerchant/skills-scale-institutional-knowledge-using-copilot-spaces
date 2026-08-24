# Scoring specification

Deterministic rules for `tools/score.py`. The authoritative per-question data
(option→point maps, thresholds, band cutoffs) lives in `question-bank.json`;
this file defines the algorithm, edge cases, and test cases.

## Scoring methods

Each scored question declares one `scoring.method`:

| Method | Questions | Rule |
|---|---|---|
| `map` | Q2, Q5, Q6, Q9, Q10, Q11, Q12, Q13 | Points = `scoring.map[selected label]`. Label matching must be exact after Unicode NFC normalization and whitespace trim (option texts contain em dashes and curly apostrophes — never compare against ASCII approximations). |
| `count` | Q3, Q4, Q8 | Count selected options, excluding any listed in `scoring.exclude_options`. Walk `thresholds` top-down; first entry where count ≥ `min_selected` gives the points. |
| `stars_minus_one` | Q7 | Points = rating value − 1 (rating 1–5 → 0–4 pts). |

## Totals and bands

- Total = sum of points over scored questions present in the built version
  (8 questions / max 27 for short; 12 questions / max 37 for medium).
- Band from `meta.versions[version].bands` (inclusive ranges). Version comes
  from `data/form-manifest.json`, never guessed from the data.

## Edge cases (all must be handled)

1. **"None" + other options both selected** (Q3/Q4/Q8): the excluded option
   is simply ignored in the count — the other selections still score. Add a
   note to `Flags (auto)`: "contradictory none-selection on Qn".
2. **Missing answer on a scored question** (shouldn't happen — they're
   required — but forms and APIs have failure modes): score 0 for that
   question and flag "missing answer Qn: review manually".
3. **Unrecognized label** (e.g. someone edited the form options after
   launch): score 0, flag "unknown option on Qn: '<label>'", and exit with a
   non-zero warning count at the end — this means the form drifted from the
   question bank and needs investigating.
4. **Rating 0 / empty rating**: treat as missing (case 2).
5. **Duplicate submissions from the same email**: score all, flag all but
   the latest as "duplicate of item <id>", and use only the latest in
   exports marked `is_latest: true`.
6. **Test items**: any respondent whose name starts with `TEST` is scored
   but marked `is_test: true` and excluded from cohort statistics.

## Inconsistency flags (data quality, not score changes)

Emit to `Flags (auto)` — these inform the human/AI review, they never alter
points:

- Q2 = "Never used one" but Q3 count > 0 → "says never used, lists tools"
- Q7 ≥ 4 stars but Q5 = "I haven't written a prompt yet" → "high confidence,
  no prompting experience"
- Q2 = "Daily…" but Q4 count = 0 → "daily use, no use cases"

## Golden test cases

These exact answer sets must produce these exact results (medium version):

**Case A — power user.** Q2 "Daily — it's part of how I work" (4), Q3 select
5 real tools (3), Q4 select 6 real uses (3), Q5 "I build and reuse
structured prompts…" (4), Q6 "Break the task into steps…" (4), Q7 = 5 stars
(4), Q8 select 5 terms (3), Q9 "Yes, involving code or APIs" (3), Q10
verify-important (2), Q11 draft-then-check (2), Q12 "Always…" (3), Q13
generic-paragraph (2). **Total 37 → 🚀 Power User.**

**Case B — explorer.** Q2 "Never used one" (0), Q3 "None of these" (0), Q4
"I haven't really used AI yet" (0), Q5 haven't-written (0), Q6
haven't-used-enough (0), Q7 = 1 star (0), Q8 "None of these yet" (0), Q9
no-chatting-only (0), Q10 verify-important (2), Q11 wouldn't-know (0), Q12
haven't-used (0), Q13 generic-paragraph (2). **Total 4 → 🌱 Explorer.**

**Case C — practitioner with contradiction.** Q2 "A few times a month" (2),
Q3 = ChatGPT + "None of these" (1 pt + flag), Q4 two real uses (1), Q5
add-context (2), Q6 reworded (2), Q7 = 3 stars (2), Q8 two terms (1), Q9
tinkered (1), Q10 verify-important (2), Q11 draft-then-check (2), Q12
sometimes (1), Q13 generic-paragraph (2). **Total 19 → 🔧 Practitioner,
one flag.**

## Reading Monday column values

- SingleSelect answers arrive as status column values — use the `text` field
  of `column_values` for the label.
- MultiSelect answers arrive as dropdown column values — `text` is a
  comma-joined string; prefer parsing the JSON `value` field for exact
  labels, since option labels themselves contain commas (e.g. "AI features
  inside everyday tools (e.g. Monday.com AI, Notion AI, Canva, Grammarly)").
  Splitting `text` on commas is a known bug source here.
- Rating arrives as a numeric value inside the JSON `value`.
- Map columns to questions via the manifest's question↔column mapping, not
  by title guessing.
