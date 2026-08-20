# AI Fluency Survey — question bank

Build spec for Monday.com WorkForms. The **medium version is all 20 questions** below, in this
order. The **short version is only the 10 questions tagged `[Short]`** (same order, same
wording). Points in ⟨angle brackets⟩ are for scoring — they never appear on the form itself.

**Legend:** `[Short]` = included in the short version · **Scored** = counts toward the fluency
score · *(Required)* = mark as required in the form

---

## Form intro copy

> **AI Fluency Check-in**
>
> Ahead of our AI training workshop and hackathon, we'd like a snapshot of where everyone is
> with AI tools today. This takes about 5–10 minutes.
>
> **This is not a test and there are no wrong answers.** Honest answers help us pitch the
> training at the right level, build balanced hackathon teams, and focus on what's actually
> useful to you. Your individual answers are only seen by the organizing team.

---

## About you — form fields (both versions)

| Field | Monday type | Notes |
|---|---|---|
| Name | **Name** field | *(Required)* |
| Work email | **Email** field | *(Required)* |
| Team / department | **Single select** | *(Required)* — customize the option list to your org chart |

---

## Section 1 · Your AI use today

### Q1. Where do you currently use AI tools the most?
**Single select** · *(Required)* · Medium only

- Mostly at work
- Mostly in my personal life
- Both about equally
- I don't really use AI tools yet

*Not scored — tells you whether personal fluency is failing to transfer into work, a classic
training opportunity.*

### Q2. How often do you use AI tools (like ChatGPT, Claude, Copilot, or Gemini)? `[Short]`
**Single select** · *(Required)* · **Scored**

- Never used one ⟨0⟩
- Tried it once or twice ⟨1⟩
- A few times a month ⟨2⟩
- A few times a week ⟨3⟩
- Daily — it's part of how I work ⟨4⟩

### Q3. Which of these have you used at least once? Select all that apply. `[Short]`
**Multi select** · *(Required)* · **Scored by count**

- ChatGPT
- Claude
- Microsoft Copilot or GitHub Copilot
- Google Gemini
- AI features inside everyday tools (e.g. Monday.com AI, Notion AI, Canva, Grammarly)
- Image, video, or audio generators (e.g. Midjourney, DALL·E, ElevenLabs)
- None of these

*Scoring: none ⟨0⟩ · 1–2 tools ⟨1⟩ · 3–4 tools ⟨2⟩ · 5+ tools ⟨3⟩*

### Q4. What kinds of things have you used AI for? Select all that apply. `[Short]`
**Multi select** · *(Required)* · **Scored by count**

- Writing or editing (emails, documents, posts)
- Summarizing long documents or meetings
- Brainstorming and idea generation
- Research or answering questions
- Analyzing data or spreadsheets
- Creating images, slides, or other visuals
- Automating repetitive tasks or workflows
- Writing code or formulas
- I haven't really used AI yet

*Scoring: none ⟨0⟩ · 1–2 uses ⟨1⟩ · 3–4 uses ⟨2⟩ · 5+ uses ⟨3⟩*

---

## Section 2 · Skills & know-how

### Q5. Which best describes how you write instructions (prompts) for an AI tool? `[Short]`
**Single select** · *(Required)* · **Scored**

- I haven't written a prompt yet ⟨0⟩
- I ask short questions and take whatever I get ⟨1⟩
- I add context or details when the first answer isn't right ⟨2⟩
- I usually give the AI a role, background context, examples, and the format I want ⟨3⟩
- I build and reuse structured prompts or templates for repeat tasks ⟨4⟩

### Q6. When an AI's answer isn't what you needed, what do you usually do? `[Short]`
**Single select** · *(Required)* · **Scored**

- I haven't used AI enough to say ⟨0⟩
- Give up and do the task myself ⟨1⟩
- Ask again, maybe reworded a little ⟨2⟩
- Refine my prompt — add context, examples, or constraints — until it's right ⟨3⟩
- Break the task into steps and guide the AI through them, or switch to a better tool ⟨4⟩

### Q7. How confident do you feel using AI tools in your day-to-day work? `[Short]`
**Rating (1–5 stars)** · *(Required)* · **Scored: stars minus 1** ⟨0–4⟩

### Q8. Which of these terms could you comfortably explain to a colleague? Select all that apply. `[Short]`
**Multi select** · *(Required)* · **Scored by count**

- Prompt
- Hallucination (when AI confidently makes things up)
- Large Language Model (LLM)
- AI agent
- Context window
- Fine-tuning or RAG
- None of these yet

*Scoring: none ⟨0⟩ · 1–2 terms ⟨1⟩ · 3–4 terms ⟨2⟩ · 5–6 terms ⟨3⟩*

### Q9. Have you ever built anything with AI beyond chatting with it?
**Single select** · *(Required)* · **Scored** · Medium only

- No, chatting is as far as I've gone ⟨0⟩
- I've tinkered — e.g. a custom GPT/project, or a saved prompt setup ⟨1⟩
- Yes, using no-code tools (automations, workflows, bots) ⟨2⟩
- Yes, involving code or APIs ⟨3⟩

*Also your single best signal for hackathon team balancing.*

---

## Section 3 · Judgment & safe use

### Q10. An AI chatbot gives you a confident, detailed answer full of facts and figures. What's the safest assumption? `[Short]`
**Single select** · *(Required)* · **Scored**

- If it sounds confident and detailed, it's almost certainly correct ⟨0⟩
- It's correct as long as I'm using a recent version of the tool ⟨0⟩
- It may contain made-up or outdated details, so I should verify anything important ⟨2⟩
- AI tools can't be used for factual questions at all ⟨1⟩

### Q11. You need to email a client, including pricing from our rate card. What's the best way to use AI?
**Single select** · *(Required)* · **Scored** · Medium only

- Ask AI to write it and send what it produces ⟨0⟩
- Ask AI to draft the structure and tone, then insert and double-check the pricing myself ⟨2⟩
- AI shouldn't be used for client emails at all ⟨1⟩
- I wouldn't know how to approach this ⟨0⟩

### Q12. When AI gives you facts you plan to use in real work, how often do you check them against another source?
**Single select** · *(Required)* · **Scored** · Medium only

- I haven't used AI for factual work ⟨0⟩
- Rarely — I generally trust the output ⟨0⟩
- Sometimes, if something feels off ⟨1⟩
- Usually ⟨2⟩
- Always, for anything that matters ⟨3⟩

### Q13. Which of these is generally safest to paste into a public AI chatbot?
**Single select** · *(Required)* · **Scored** · Medium only

- A client's name and their contract amounts ⟨0⟩
- A colleague's performance review ⟨0⟩
- A generic paragraph you wrote that contains no confidential information ⟨2⟩
- Anything — the chat is private ⟨0⟩

### Q14. Do you know what our company's guidelines say about using AI at work?
**Single select** · *(Required)* · Medium only

- Yes, I know them well
- I know they exist, but not the details
- I don't think we have any
- No idea

*Not scored — a high "no idea" rate means the workshop needs a policy segment.*

---

## Section 4 · The workshop & hackathon

### Q15. Which topics would be most valuable to you? Pick up to 3. `[Short]`
**Multi select** · *(Required)*

- AI basics: what it can and can't do
- Writing better prompts
- Using AI for writing and communication
- Using AI for analysis and spreadsheets
- Automating repetitive work
- AI features in tools we already use (including Monday.com)
- Using AI safely: privacy, data, and accuracy
- Building a small AI-powered project (hackathon prep)

### Q16. What holds you back from using AI more? Select all that apply.
**Multi select** · Medium only

- Not sure where to start
- Worried about accuracy or quality
- Privacy or confidentiality concerns
- Unclear whether it's allowed at work
- No time to learn it
- I tried it and the results weren't useful
- Nothing — I already use it plenty
- I'm not interested

### Q17. How excited are you about AI changing how we work?
**Rating (1–5 stars)** · *(Required)* · Medium only

*Not scored — cross-reference with fluency band: low-fluency + high-excitement people are
your quickest wins; low-excitement people need the "what's in it for me" framing.*

### Q18. In the hackathon, which roles appeal to you? Select all that apply.
**Multi select** · Medium only

- Coming up with the idea
- Building or configuring the solution
- Designing how it looks and feels
- Testing it and finding problems
- Presenting it to the group
- Organizing the team and keeping us on track
- Not sure yet

### Q19. Describe one repetitive or annoying task in your job that you'd love to hand off to AI.
**Long answer** · Optional · Medium only

*Cluster these into themes — they become hackathon project prompts people are already
motivated to build.*

### Q20. Anything you're hoping to get out of the workshop or hackathon — or any concerns? `[Short]`
**Long answer** · Optional

---

## Scoring key (recap)

| Question | Max points | In short version? |
|---|---|---|
| Q2 Frequency | 4 | ✔ |
| Q3 Tools tried | 3 | ✔ |
| Q4 Use cases | 3 | ✔ |
| Q5 Prompting style | 4 | ✔ |
| Q6 Iteration habits | 4 | ✔ |
| Q7 Confidence (stars − 1) | 4 | ✔ |
| Q8 Vocabulary | 3 | ✔ |
| Q9 Built beyond chat | 3 | — |
| Q10 Hallucination check | 2 | ✔ |
| Q11 Client email scenario | 2 | — |
| Q12 Verification habit | 3 | — |
| Q13 Data safety | 2 | — |
| **Total — short** | **27** | |
| **Total — medium** | **37** | |

| Band | Short | Medium |
|---|---|---|
| 🌱 Explorer | 0–9 | 0–12 |
| 🔧 Practitioner | 10–18 | 13–24 |
| 🚀 Power User | 19–27 | 25–37 |
