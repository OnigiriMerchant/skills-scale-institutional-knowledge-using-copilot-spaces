# Day 4 · Discernment — How do I know it’s right?
## Day 4 · ディサーンメント — それ、本当に合ってる？

> Plan before you build, verify before you trust — the day that separates power users from lucky users.
> 作る前に計画し、信じる前に検証する。パワーユーザーと「たまたまうまくいった人」を分ける日。

⏱ Today: ~30 min reading · the rest is the interview lab — the single highest-value exercise of the week
⏱ 今日の配分：読む約30分・残りはインタビュー実習——今週いちばん価値のある演習です

## Warm-up — 3 quick questions / ウォームアップ — 3問クイズ
*From memory, no notes — getting it wrong is part of learning! / ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！*

**W1. Day 3: when is vibe coding perfectly fine?**
**Day 3の復習：バイブコーディングが全く問題ない場面は？**
1. Never — always read every line / 常にダメ——全行読むべき
2. Prototypes, personal tools, and demos with sample data / 試作品・個人用ツール・ダミーデータのデモ
3. Anything, as long as it runs / 動きさえすれば何でも
4. Only on Fridays / 金曜日のみ
<details><summary>Answer / 答え</summary>

**2.** Prototype freely, with invented data. The line: things others rely on, or real personal data — those need review.

ダミーデータでの試作は自由自在に。境界線は「他人が頼るもの」と「本物の個人データ」——そこからはレビューが必要です。
</details>

**W2. Day 2: what is the CLAUDE.md “sticky note” test for every line?**
**Day 2の復習：CLAUDE.mdの各行に課す「付箋テスト」とは？**
1. Is it grammatically correct? / 文法的に正しいか？
2. Would removing it change the AI’s behavior? If not, cut it / 消したらAIの挙動が変わるか？変わらないなら削除
3. Is it longer than 10 words? / 10語より長いか？
4. Was it approved by a manager? / 上司の承認を得たか？
<details><summary>Answer / 答え</summary>

**2.** Short survives; bloat gets ignored. Every line must earn its place on the sticky note.

短ければ生き残り、肥大化すれば無視されます。付箋の上の一行一行に、存在価値を証明させましょう。
</details>

**W3. Day 1: “the agent stops when the work LOOKS done” — why does that matter?**
**Day 1の復習：「エージェントは仕事が“できたように見えた”ら止まる」——なぜ重要？**
1. It means agents are lazy / エージェントが怠け者だという意味だから
2. Without a check to run, plausible-looking is the only finish line it has / 実行できるチェックがなければ、「それらしく見える」が唯一のゴールになるから
3. It only affects slow computers / 遅いPCだけの問題だから
4. It is a bug that will be fixed / いずれ修正されるバグだから
<details><summary>Answer / 答え</summary>

**2.** Exactly today’s theme: give it a real finish line — a test, a rule, an expected result — and it will iterate until it truly crosses it.

まさに今日のテーマ。本物のゴールライン——テスト、ルール、期待値——を渡せば、本当に越えるまで自走してくれます。
</details>

## 📖 Plan first, build second (and let the AI interview you) (12 min)
## 📖 まず計画、それから実装（AIにインタビューさせよう）（約12分）

Professional agentic work follows a rhythm: **explore → plan → build → save**. Let the agent read and understand first, agree on a plan, *then* let it build, and commit when it works. Both your tools support this natively — Claude Code even has a **plan mode** where it can read everything but change nothing until you approve its plan. 

When to bother planning? Simple: **if you could describe the change in one sentence, skip the plan.** For everything bigger, the plan is where you catch misunderstandings while they’re still cheap. 

Now the crown jewel of the week — the **interview pattern**. Instead of you writing a specification (hard!), have the AI interview you (easy — you just answer questions about your own idea, your home turf). Copy-paste this, adapted from the official docs: 

`I want to build [your idea]. Interview me in detail: ask about the users, the workflow, edge cases, concerns, and tradeoffs. Don’t ask obvious questions — dig into the hard parts I might not have considered. Keep interviewing until we’ve covered everything, then write a complete spec to SPEC.md.` 

The result is a **spec**: a written description of what to build, what’s out of scope, and how to verify it works. The good-spec test, straight from the docs: it names the parts involved, says what is *out* of scope, and **ends with a verification step**. 

Then the pro move: **take the spec to a fresh session** (or a teammate, or a different tool) to build from. The spec — not the chat history — becomes the source of truth. That’s the whole idea the industry calls *spec-driven development*, and it’s why your domain expertise beats coding experience at a hackathon: **the bottleneck has moved from writing code to describing what you actually want.**

---

プロのエージェント活用にはリズムがあります：**探索 → 計画 → 実装 → 保存**。まずエージェントに読ませて理解させ、計画に合意してから作らせ、動いたらコミット。どちらのツールもこの流れを標準サポートしており、Claude Codeには「読めるが、承認まで一切変更できない」**プランモード**まであります。 

いつ計画するべきか？シンプルです：**変更を一文で説明できるなら、計画は省略してよし。**それより大きいものはすべて、誤解がまだ安上がりなうちに計画段階で捕まえましょう。 

そして今週の最重要テクニック——**インタビューパターン**。あなたが仕様書を書く（難しい！）のではなく、AIにあなたをインタビューさせるのです（簡単——自分のアイデアについて質問に答えるだけ。ホームグラウンドです）。公式ドキュメント由来のこの文面をコピペしてください： 

`[あなたのアイデア]を作りたい。私に詳しくインタビューして：ユーザー、業務の流れ、例外ケース、懸念点、トレードオフについて質問して。当たり前の質問ではなく、私が見落としていそうな難所を掘り下げて。すべてカバーできたら、完全な仕様書をSPEC.mdに書いて。` 

成果物が**仕様書（スペック）**：何を作るか、何を作らないか、どう検証するかを書いた文書です。良い仕様書のテストも公式から：関係する部品を名指しし、対象*外*を明記し、**検証手順で締めくくられている**こと。 

仕上げのプロ技：**その仕様書を新しいセッションに持ち込んで**実装させます（チームメイトや別ツールでも可）。チャット履歴ではなく仕様書が「真実の源」になる——これが業界で*仕様駆動開発（SDD）*と呼ばれる考え方です。ハッカソンで業務知識がコーディング経験に勝る理由もここにあります：**ボトルネックはコードを書くことから、「本当に欲しいものを言語化すること」に移った**のです。

## 🛠 The interview — turn your idea into a spec — OPTIONAL (30 min)
## 🛠 インタビュー実習 — アイデアを仕様書に変える — 任意（約30分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Open any AI chat (claude.ai works great — no installs needed). Have your Day-3 one-paragraph description ready.
  - AIチャットを開きます（claude.aiが最適。インストール不要です）。Day 3で書いた1段落の依頼文を手元に。
- [ ] Paste the interview prompt from today’s concept block, with your idea in the blank. Answer honestly — you are the world expert on this problem.
  - 今日のコンセプトにあったインタビュー用プロンプトに自分のアイデアを入れて貼り付けます。正直に答えましょう——この課題の世界一の専門家はあなたです。
- [ ] Push back at least once (“actually, that assumption is wrong because…”). Watch the spec get better every time you do.
  - 最低1回は反論を（「いや、その前提は違う。なぜなら…」）。反論のたびに仕様書が良くなるのを実感してください。
- [ ] Save the final SPEC.md text. Check it against the good-spec test: parts named? out-of-scope stated? verification step at the end?
  - 完成したSPEC.mdのテキストを保存。良い仕様書テストで確認を：部品は名指しされている？対象外は明記？最後に検証手順はある？

**You’re done when…** A spec exists that a stranger (or an agent) could build from without asking you a single question. That document is worth more than a day of coding.
**完了の目安…** 見知らぬ人（またはエージェント）が、あなたに一切質問せずに実装できる仕様書ができました。この一枚は丸一日のコーディングより価値があります。

## 📖 Trust, but verify — your reliability instruments (12 min)
## 📖 信頼せよ、されど検証せよ — 信頼性の道具箱（約12分）

The docs put it perfectly: *the agent stops when the work looks done — without a check it can run, you become the verification loop*. So the #1 habit: **always give the AI a way to prove it worked**. “Build X, then verify that clicking Spin shows a restaurant name” beats “build X” every single time. And ask for **evidence, not assertions**: “show me the output of the check,” not “did it work?” 

Your reliability toolbox — four instruments, all usable this week: 
 
- **Checks in the prompt.** End every build request with “…then verify that [concrete result].” Free, instant, powerful. 
- **Structured outputs.** Demand a fixed format — a table with named columns, a template, a checklist. Structured results are comparable, reviewable, and instantly reveal what’s missing. This is standardization magic for teams: same format in, same format out, every time, no matter who asks. 
- **Fresh-context review.** An AI reviewing code in the same session is biased toward work it just wrote (sound familiar? Proofreading your own email…). Open a *new* session — or a subagent — and ask it to find problems. Fresh eyes, honest review. 
- **Subagents.** Helpers with their own clean memory. “Use a subagent to research X and report back a summary” keeps your main session’s desk tidy while the side-work happens elsewhere. Skills’ teammate — you’ll meet the full standardization family tomorrow. 
 

Finally, the five classic failure patterns — recognize them and you’re ahead of most engineers: 
 
- **The kitchen-sink session** — five unrelated tasks, one bloated chat. Fix: new task, new session. 
- **Correcting over and over** — each failed fix pollutes the desk further. Fix: after two failed corrections, restart with a better brief. 
- **The over-stuffed sticky note** — a bloated CLAUDE.md that gets ignored. Fix: prune ruthlessly. 
- **The trust-then-verify gap** — shipping what you never checked. Fix: if you can’t verify it, don’t ship it. 
- **The infinite exploration** — letting the agent read the world before starting. Fix: scope narrowly; point it at what matters.

---

公式ドキュメントの至言：*エージェントは仕事が「できたように見えた」ところで止まる——実行できるチェックがなければ、検証ループはあなた自身になる*。だから習慣その1：**AIには常に「動いた証明の方法」を渡す**こと。「Xを作って」より「Xを作って、Spinを押すと店名が表示されることを確認して」が毎回勝ちます。そして**主張ではなく証拠**を求めましょう：「動いた？」ではなく「チェックの出力を見せて」。 

信頼性の道具箱——今週から使える4つの道具： 
 
- **プロンプト内チェック。**すべての依頼を「…そして[具体的な結果]を検証して」で締める。無料・即効・強力。 
- **構造化出力。**固定形式を要求する——列名つきの表、テンプレート、チェックリスト。構造化された結果は比較でき、レビューでき、抜けが一目でわかります。チームの標準化には魔法のような効果：誰が頼んでも、同じ形式で入って同じ形式で出てくる。 
- **新しい文脈でのレビュー。**同じセッション内のAIは、直前に自分が書いたものに甘くなります（心当たりは？自分のメールの校正…）。*新しい*セッション——またはサブエージェント——を開いて、問題探しを頼みましょう。新鮮な目、正直なレビュー。 
- **サブエージェント。**まっさらな記憶を持つ助っ人。「サブエージェントでXを調査して、要約だけ報告して」と頼めば、本体のデスクは散らからず、別働隊が動いてくれます。スキルの相棒——標準化ファミリーの全貌は明日登場します。 
 

最後に、古典的な5つの失敗パターン。見抜ければ、並のエンジニアより一歩先です： 
 
- **ごった煮セッション** — 無関係な5タスクを1つの肥大チャットで。対策：新タスクは新セッション。 
- **修正の無限ループ** — 失敗した修正のたびにデスクが汚れる。対策：修正2回失敗で、より良い依頼文から仕切り直し。 
- **パンパンの付箋** — 肥大化して無視されるCLAUDE.md。対策：容赦なく剪定。 
- **検証なき信頼** — 確認していないものを出荷。対策：検証できないなら、出さない。 
- **果てなき探索** — 開始前に世界中を読ませてしまう。対策：範囲を絞り、重要な場所を指し示す。

## 🛠 Red-team your own spec — OPTIONAL (25 min)
## 🛠 自分の仕様書をレッドチームせよ — 任意（約25分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Open a FRESH chat session (that’s the point). Paste your SPEC.md from the previous lab.
  - 「新しい」チャットセッションを開きます（そこがポイント）。先ほどのSPEC.mdを貼り付けます。
- [ ] Ask: “Act as a critical reviewer. Find the 3 biggest gaps or risks in this spec. Only flag things that would affect whether it works — no nitpicks.”
  - 依頼：「批判的なレビュアーとして、この仕様書の最大のギャップ・リスクを3つ挙げて。動作に影響することだけを指摘し、些末な指摘は不要」。
- [ ] Then practice structured output: “Now produce a test checklist as a table with columns: #, action, expected result.”
  - 続けて構造化出力の練習：「テストチェックリストを表で作って。列は：番号、操作、期待される結果」。
- [ ] Fold the best findings back into your spec. Notice how the fresh session critiqued things the first session never mentioned.
  - 良い指摘を仕様書に反映しましょう。最初のセッションが一言も触れなかった問題を、新しいセッションが指摘したことに注目。

**You’re done when…** Your spec survived an adversarial review and now carries a structured test checklist. You just did professional-grade quality work — without writing a line of code.
**完了の目安…** 仕様書が敵対的レビューを生き延び、構造化されたテストチェックリストまで備えました。コードを1行も書かずに、プロ級の品質管理をやり遂げたのです。

> 🚦 Street smart #4 — Feeling fast isn’t being fast. In one famous study, developers using AI felt 20% faster while actually being slower. Measure with a check, not a vibe.
> 🚦 街の歩き方 その4 — 「速い気がする」と「実際に速い」は別物。有名な研究では、AIを使った開発者は「20%速くなった」と感じながら実際は遅くなっていました。体感ではなくチェックで測りましょう。

## Today’s study materials / 今日の教材

| | Resource / 教材 | Type / 種別 | Time / 時間 |
|---|---|---|---|
| ⭐ | [Best practices for Claude Code — official docs](https://code.claude.com/docs/en/best-practices)<br/>Claude Codeベストプラクティス — 公式ドキュメント | Docs / ドキュメント | 40 min |
|  | [Spec-driven development — GitHub Spec Kit docs](https://github.github.io/spec-kit/)<br/>仕様駆動開発（SDD） — GitHub Spec Kitドキュメント | Docs / ドキュメント | 20 min |
|  | [Subagents — official docs](https://code.claude.com/docs/en/sub-agents)<br/>サブエージェント — 公式ドキュメント | Docs / ドキュメント | 10 min |

- **Best practices for Claude Code — official docs** — The playbook. If you read only two sections, read “Avoid common failure patterns” and “Let Claude interview you” — both will save you hours in the hackathon.
  - 決定版プレイブック。時間がなければ「よくある失敗パターン」と「Claudeにインタビューさせる」の2節だけでも。ハッカソンで数時間の節約になります。
- **Spec-driven development — GitHub Spec Kit docs** — The idea in one line: write the spec first, and the spec becomes the source of truth the AI builds from. Read for the concept — the tool itself is optional.
  - 要点は一行：「先に仕様を書けば、仕様がAIの拠り所になる」。考え方を学ぶための読み物で、ツール自体の導入は任意です。
- **Subagents — official docs** — What a subagent is (a helper with its own fresh memory), why that keeps your main session sharp, and the one-liner to use one today.
  - サブエージェント（独立した記憶を持つアシスタント）とは何か、なぜ本体のセッションが鈍らないのか、今日から使える一言の頼み方まで。

## Checkpoint quiz — 5 questions / チェックポイント・クイズ — 5問

**Q1. The #1 verification habit is:**
**検証の習慣その1は？**
1. Ask “are you sure?” after every answer / 毎回「本当に？」と聞き返す
2. Give the AI a concrete check it can run, and ask for the evidence / AIに実行できる具体的なチェックを渡し、証拠を出させる
3. Only use AI for unimportant work / 重要でない作業にだけAIを使う
4. Read the AI’s reasoning very carefully / AIの思考過程を熟読する
<details><summary>Answer / 答え</summary>

**2.** “Are you sure?” invites another fluent guess. A runnable check — “verify clicking Spin shows a name, show me the output” — turns looks-done into is-done.

「本当に？」は、もう一つの流暢な推測を招くだけ。実行できるチェック——「Spinで店名が出ることを確認し、出力を見せて」——が「できたように見える」を「できた」に変えます。
</details>

**Q2. Why review work in a FRESH session?**
**レビューを「新しい」セッションでやる理由は？**
1. Fresh sessions are faster / 新しいセッションは速いから
2. The same session is biased toward the work it just produced / 同じセッションは、直前に自分が作ったものに甘くなるから
3. Old sessions expire after an hour / 古いセッションは1時間で期限切れになるから
4. It saves subscription costs / 利用料の節約になるから
<details><summary>Answer / 答え</summary>

**2.** Same reason you can’t proofread your own email: the context that produced the work defends the work. Fresh eyes — new session or subagent — give honest reviews.

自分のメールを自分で校正できないのと同じ理由。作った文脈は、作ったものを擁護します。新鮮な目——新セッションかサブエージェント——が正直なレビューをくれます。
</details>

**Q3. The interview pattern is powerful for non-engineers because…**
**インタビューパターンが非エンジニアに強力な理由は…**
1. It requires no thinking / 何も考えなくていいから
2. Answering questions about your own domain is your home turf — the AI turns answers into a spec / 自分の業務領域についての質問に答えるのはホームグラウンドで、AIが回答を仕様書に変換してくれるから
3. It skips the planning phase / 計画フェーズを省略できるから
4. It works without any AI / AIなしでも機能するから
<details><summary>Answer / 答え</summary>

**2.** Writing a spec is hard; answering expert questions about your own problem is easy. The pattern converts your domain expertise — the thing you have most of — into the artifact agents need most.

仕様書を書くのは難しい。でも自分の課題について専門家として質問に答えるのは簡単。このパターンは、あなたが最も豊富に持つ業務知識を、エージェントが最も必要とする成果物に変換します。
</details>

**Q4. A good spec always ends with…**
**良い仕様書が必ず末尾に備えるものは…**
1. A thank-you note / お礼の言葉
2. A list of nice-to-have features / あったら嬉しい機能のリスト
3. A verification step — how to prove it works end-to-end / 検証手順——端から端まで動く証明の方法
4. The project budget / プロジェクト予算
<details><summary>Answer / 答え</summary>

**3.** Parts named, out-of-scope stated, verification at the end. That last step is what lets an agent — or a teammate — know when they’re actually finished.

部品を名指し、対象外を明記、最後に検証手順。この最後の一歩があるから、エージェントも（チームメイトも）「本当に完了した」瞬間がわかるのです。
</details>

**Q5. You’ve corrected the AI twice and it’s still wrong. The playbook says:**
**AIを2回修正してもまだ間違っている。定石は？**
1. Correct it a third, fourth, fifth time — persistence wins / 3回目、4回目、5回目——粘り勝ちを狙う
2. Start a fresh session with a better-written brief / より良く書いた依頼文で、新しいセッションから仕切り直す
3. Give up on AI for this task / このタスクでのAI活用は諦める
4. Switch to a more expensive model immediately / 即座に高価なモデルへ切り替える
<details><summary>Answer / 答え</summary>

**2.** Every failed correction adds clutter to the desk, making the next attempt worse — that’s the “correcting over and over” failure pattern. Two strikes → fresh session, better brief.

失敗した修正は毎回デスクを散らかし、次の試行をさらに悪化させます——これが「修正の無限ループ」という失敗パターン。2ストライクで新セッション＆より良い依頼文へ。
</details>

## 🚉 Station summary / 駅のまとめ

Rhythm: explore → plan → build → save (skip the plan only for one-sentence changes). The interview pattern converts your domain expertise into a spec — parts named, out-of-scope stated, verification at the end — and a fresh session builds from it. Verify with instruments, not vibes: checks in the prompt, structured outputs, fresh-context review, subagents. And know the five failure patterns by sight.

リズムは「探索→計画→実装→保存」（計画を省くのは一文で説明できる変更だけ）。インタビューパターンが業務知識を仕様書に変え——部品の名指し、対象外の明記、末尾の検証手順——新しいセッションがそれを実装します。検証は体感でなく道具で：プロンプト内チェック、構造化出力、新文脈レビュー、サブエージェント。そして5つの失敗パターンを一目で見抜けるように。

## 🎁 Hackathon souvenir / ハッカソンへのお土産

Souvenir: a real SPEC.md for your hackathon idea, written by an AI interviewing YOU. Teams with a spec finish hackathons; teams without one finish arguments.

お土産：AIがあなたにインタビューして書き上げた、ハッカソン案の本物のSPEC.md。仕様書のあるチームはハッカソンを完走し、ないチームは口論を完走します。
