# Day 3 · Build — Make a thing
## Day 3 · ビルド — 何かを作ってみる

> Meet your two tools, learn the model-picking rule, and (if you can) build something tiny and real.
> 2つの相棒ツールと出会い、モデル選びの原則を学び、（可能なら）小さくても本物を作る日。

⏱ Today: ~25 min reading · the rest is the most fun part of the week — building (or planning your build)
⏱ 今日の配分：読む約25分・残りは今週いちばん楽しい時間——作ること（またはその設計）

## Warm-up — 3 quick questions / ウォームアップ — 3問クイズ
*From memory, no notes — getting it wrong is part of learning! / ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！*

**W1. Day 2: what is the golden rule of prompting?**
**Day 2の復習：プロンプトの黄金律とは？**
1. Always write at least 100 words / 必ず100語以上書く
2. If a context-free colleague would be confused, so will the model / 事情を知らない同僚が戸惑うなら、モデルも戸惑う
3. Always use bullet points / 必ず箇条書きを使う
4. Start every prompt with “please” / 必ず「お願いします」で始める
<details><summary>Answer / 答え</summary>

**2.** The colleague test catches vagueness before the model does. It’s the cheapest quality check in AI.

「同僚テスト」はモデルより先に曖昧さを発見してくれます。AI活用における最安の品質チェックです。
</details>

**W2. Day 2: your session is long and the AI is getting confused. Best move?**
**Day 2の復習：セッションが長引きAIが混乱気味。ベストな一手は？**
1. Type louder (all caps) / 大文字で強く言う
2. Repeat the instructions a third time / 同じ指示を3回目も繰り返す
3. Ask for a summary, then continue in a fresh session / 要約させて、新しいセッションで続きをやる
4. Switch to a different AI and hope / 別のAIに乗り換えて祈る
<details><summary>Answer / 答え</summary>

**3.** Context rot doesn’t heal — it compounds. Summarize, start fresh, carry only what matters. (Rule of thumb: after two failed corrections, restart.)

コンテキストの劣化は自然回復せず、悪化する一方。要約して、新規セッションで、必要なものだけ持ち込む。（経験則：修正が2回失敗したら仕切り直し。）
</details>

**W3. Day 1: what turns a model into an agent?**
**Day 1の復習：モデルをエージェントに変えるものは？**
1. More training data / より多くの学習データ
2. Tools plus a loop (gather → act → verify) / ツールとループ（収集→行動→検証）
3. A bigger context window / より大きなコンテキストウィンドウ
4. A paid subscription / 有料プラン
<details><summary>Answer / 答え</summary>

**2.** Brain + hands + heartbeat: the model reasons, tools act, the loop keeps it honest until done.

頭脳＋手＋心臓の鼓動。モデルが考え、ツールが動き、ループが完了まで見届けます。
</details>

## 📖 Your two tools — and vibe coding, defined (12 min)
## 📖 2つの相棒 — そしてバイブコーディングの正体（約12分）

Your stack has two agentic tools. They share the same ideas (loop, context, permissions) but shine in different places: 
 
- **GitHub Copilot** lives inside VS Code and github.com. Chat with it about code you’re looking at, let Edit mode change files, or hand Agent mode a whole task. Friendly, visual, close to your files. Its standing memo is `copilot-instructions.md`; its team knowledge tool is Spaces. 
- **Claude Code** lives in the terminal — you type a request in plain language and it plans, edits, runs, and verifies across your whole project. It feels less like an editor feature and more like a capable colleague you brief. Its standing memo is `CLAUDE.md`; you’ll meet its skills and subagents on Days 4–5. 
 

A practical starting split: **Copilot for working in and around code you can see; Claude Code for delegating whole tasks.** You’ll develop your own taste in the workshop — both speak the same language you’re learning this week. 

Now, the phrase of the year: **vibe coding** — building software *without reading the code the AI writes*. You describe, it builds, you try it, you describe again. Is that bad? No — it’s *glorious*, for the right things: 
 
- **Vibe coding is perfect for:** prototypes, personal tools, hackathon demos, learning, exploring what’s possible. 
- **It is not for:** anything colleagues will rely on, anything touching real customer or patient data, anything that moves money. 
 

The skill isn’t avoiding vibe coding — it’s **knowing which mode you’re in**, and saying so out loud.

---

皆さんのツールスタックには2つのエージェント型ツールがあります。基本思想（ループ・コンテキスト・権限）は共通ですが、輝く場面が異なります： 
 
- **GitHub Copilot**はVS Codeとgithub.comの中に住んでいます。目の前のコードについてチャットし、Editモードにファイルを直させ、Agentモードにはタスクを丸ごと任せられます。親しみやすく、視覚的で、ファイルのすぐそばに。常設メモは`copilot-instructions.md`、チームの知識共有はSpacesです。 
- **Claude Code**はターミナルに住んでいます。普通の言葉で依頼を打ち込むと、プロジェクト全体を対象に計画・編集・実行・検証まで進めます。エディタの機能というより「ブリーフィングを渡せる有能な同僚」という感覚。常設メモは`CLAUDE.md`、スキルとサブエージェントはDay 4〜5で登場します。 
 

実用的な使い分けの出発点：**目の前のコードまわりの作業はCopilot、タスク丸ごとの委任はClaude Code。**細かい好みはワークショップで育てましょう——どちらも今週学んでいる「同じ言語」を話します。 

さて、今年の流行語：**バイブコーディング**——AIが書いたコードを*読まずに*ソフトを作ること。説明する、AIが作る、試す、また説明する。悪いこと？いいえ、適材適所なら*最高*です： 
 
- **バイブコーディングが最適：**試作品、個人用ツール、ハッカソンのデモ、学習、可能性の探索。 
- **不向き：**同僚が業務で頼るもの、本物の顧客・患者データに触れるもの、お金が動くもの。 
 

大切なスキルはバイブコーディングを避けることではなく、**今どちらのモードにいるかを自覚し、口に出して言える**ことです。

## 🛠 First ride with Copilot (in the browser) — OPTIONAL (45 min)
## 🛠 Copilot初乗車（ブラウザで完結） — 任意（約45分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Open the GitHub Skills exercise “Getting started with GitHub Copilot” from today’s materials — it gives you VS Code in the browser (a Codespace), nothing to install.
  - 今日の教材からGitHub Skills演習「GitHub Copilot入門」を開きます。ブラウザ内でVS Code（Codespace）が使えるので、インストール不要です。
- [ ] Follow the exercise: ask Copilot Chat about the sample project, then let it write and explain some code.
  - 演習に沿って、サンプルプロジェクトについてCopilot Chatに質問し、コードを書かせて説明もさせてみましょう。
- [ ] Apply yesterday’s skills: when a Copilot answer disappoints, upgrade your prompt (audience, format, why) and try again.
  - 昨日のスキルを実戦投入：Copilotの回答がいまいちなら、プロンプトを強化（読み手・形式・理由）して再挑戦。
- [ ] No Copilot license yet? Watch-and-read mode: open the exercise pages and note what each step would teach you — the flow itself is the lesson.
  - Copilotライセンスがまだの方は「読む観る」モードで：演習ページを開き、各ステップが何を教えているかメモしましょう。流れそのものが教材です。

**You’re done when…** You’ve had a real conversation with an AI about real code — or know exactly what that conversation looks like.
**完了の目安…** 本物のコードについてAIと本物の対話をしました——または、その対話がどんなものか正確に説明できるようになりました。

## 📖 Choosing your engine (model selection without the jargon) (10 min)
## 📖 エンジンの選び方（専門用語ぬきのモデル選択）（約10分）

Copilot has a model picker; Claude Code has a `/model` command. Model names change every few months — so don’t memorize models, memorize **the rule**: 
 
- **Start with the default.** The default model (or Copilot’s “Auto”) handles most work well. This is the right choice ~80% of the time. 
- **Escalate only on visible struggle.** If the model keeps missing on a genuinely hard problem — tangled logic, subtle tradeoffs — switch to the more powerful tier. Rule of thumb: escalate when a wrong answer costs more than the extra seconds. 
- **Downgrade for bulk.** Hundreds of small, simple items (labels, one-line summaries)? A lighter, faster model does it cheaper and quicker. 
 

Two more dials worth knowing exist (you don’t need them yet): **thinking effort** — how long the model reasons before answering — and per-task model settings. The workshop will show these live. 

One more Day-3 essential: **git, the save button of software**. Think of it as unlimited snapshots of your project: commit after each working step, and you can always return to a good state. The lovely news for non-engineers — *agents speak git fluently*. “Commit my changes with a sensible message” is a perfectly good instruction. You need the concept, not the commands.

---

Copilotにはモデル選択メニュー、Claude Codeには`/model`コマンドがあります。モデル名は数か月ごとに変わるので、覚えるべきはモデル名ではなく**原則**です： 
 
- **まず標準（デフォルト）で。**標準モデル（またはCopilotの「Auto」）でほとんどの作業は十分。約8割はこれが正解です。 
- **明らかに苦戦したときだけ上位へ。**本当に難しい問題——絡んだロジック、微妙なトレードオフ——で外し続けるなら、上位モデルに切り替え。目安：「誤答のコストが追加の数秒より高い」なら格上げ。 
- **大量の単純作業は軽量モデルへ。**数百件のラベル付けや一行要約なら、軽くて速いモデルのほうが安くて速い。 
 

知っておくと良い調整つまみがあと2つ（今は使わなくてOK）：**思考の深さ（effort）**——回答前にどれだけ考えるか——と、タスクごとのモデル設定。ワークショップで実演があります。 

Day 3のもう一つの必修：**git＝ソフトウェアのセーブボタン**。プロジェクトの無制限スナップショットだと考えてください。動く状態になるたびにコミットすれば、いつでも良い状態に戻れます。そして非エンジニアに朗報——*エージェントはgitがペラペラ*です。「変更を適切なメッセージでコミットして」で立派に通じます。必要なのはコマンドではなく概念です。

## 🛠 Build something tiny (or write its blueprint) — OPTIONAL (35 min)
## 🛠 小さな何かを作る（またはその設計図を書く） — 任意（約35分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Pick something delightfully small: a lunch-spot picker for your team, a meeting-cost timer, a “which template do I need?” helper. Small enough to finish, real enough to show.
  - 気持ちよく小さいお題を選びます：チームのランチ抽選機、会議コストタイマー、「どのテンプレを使う？」案内係。完成できるほど小さく、見せられる程度に本物を。
- [ ] Write the one-paragraph description: what it does, who uses it, what it looks like when working. Add 3 concrete checks (“clicking Spin shows a restaurant name”).
  - 1段落の依頼文を書きます：何をするか、誰が使うか、動いている状態とは。具体的なチェックを3つ添えて（例：「Spinを押すと店名が表示される」）。
- [ ] With tools: hand the paragraph to Copilot Agent mode or Claude Code and ask for a single HTML file. Try it in your browser. Iterate twice.
  - ツールがあれば：その段落をCopilotのAgentモードかClaude Codeに渡し、HTMLファイル1枚で作ってもらいます。ブラウザで動かし、2回ほど改良を。
- [ ] Without tools: your paragraph IS the deliverable — polish it with Day 2 skills. You’ll feed it to an agent on Day 4 or in the workshop, and you’re already ahead.
  - ツールがなければ：その段落こそが成果物。Day 2のスキルで磨き上げましょう。Day 4かワークショップでエージェントに渡せば、もう一歩リードです。

**You’re done when…** Either a tiny working thing exists, or a crisp buildable description does. Both count — the description is the harder skill anyway.
**完了の目安…** 小さく動くものが存在するか、明快で実装可能な依頼文が存在するか。どちらも合格——むしろ難しいのは依頼文のほうです。

> 🚦 Street smart #3 — If you didn’t read the code, it’s a prototype. Label it that way, and never let a prototype touch real customer or patient data.
> 🚦 街の歩き方 その3 — コードを読んでいないなら、それは試作品。そう明記して、試作品には本物の顧客・患者データを決して触れさせないこと。

## Today’s study materials / 今日の教材

| | Resource / 教材 | Type / 種別 | Time / 時間 |
|---|---|---|---|
| ⭐ | [Not all AI-assisted programming is vibe coding — Simon Willison](https://simonwillison.net/2025/Mar/19/vibe-coding/)<br/>AI支援プログラミングのすべてがバイブコーディングではない — Simon Willison | Article / 記事 | 10 min |
|  | [Vibe coding and agentic engineering are getting closer — Simon Willison](https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering/)<br/>バイブコーディングとエージェンティックエンジニアリングの接近 — Simon Willison | Article / 記事 | 10 min |
| ⭐ | [Claude Code quickstart — official docs](https://code.claude.com/docs/en/quickstart)<br/>Claude Codeクイックスタート — 公式ドキュメント | Docs / ドキュメント | 20 min |
|  | [Never used a terminal? Start here — official guide](https://code.claude.com/docs/en/terminal-guide)<br/>ターミナルが初めての方へ — 公式ガイド | Docs / ドキュメント | 15 min |
|  | [AI language models in VS Code — official docs](https://code.visualstudio.com/docs/agent-customization/language-models)<br/>VS CodeのAI言語モデル — 公式ドキュメント | Docs / ドキュメント | 10 min |
|  | [GitHub Skills: Getting started with GitHub Copilot](https://github.com/skills/getting-started-with-github-copilot)<br/>GitHub Skills演習：GitHub Copilot入門 | Hands-on / 演習 | 60 min |

- **Not all AI-assisted programming is vibe coding — Simon Willison** — The essay that defined “vibe coding”: building software without reading the code. Fun, fair, and clear about when that’s fine — and when it isn’t.
  - 「バイブコーディング＝コードを読まずにソフトを作ること」を定義した記事。それが許される場面と危ない場面を、ユーモアを交えて明快に語ります。
- **Vibe coding and agentic engineering are getting closer — Simon Willison** — The 2026 follow-up: tools got so reliable the line blurred — and the hard part moved upstream, to describing what you actually want. (That’s your superpower.)
  - 2026年の続編。ツールの信頼性が上がって境界線は曖昧になり、難所は「何を作りたいかを言語化すること」に移りました。それこそ皆さんの得意分野です。
- **Claude Code quickstart — official docs** — The 8-step first session: install, log in, ask about a project, make a change, let it drive git. Read it now; do it when your tools arrive.
  - 初回セッションの8ステップ（インストール→ログイン→質問→変更→gitまで）。今は読むだけでOK、ツールが揃ったら実践しましょう。
- **Never used a terminal? Start here — official guide** — A gentle, judgment-free intro to the black window with the blinking cursor. Ten minutes here removes 90% of day-one anxiety.
  - 黒い画面と点滅カーソルへの、やさしく安心な入門。ここに10分使うだけで、初日の不安の9割が消えます。
- **AI language models in VS Code — official docs** — What the model picker in Copilot actually does, what “Auto” chooses for you, and when switching models is worth it.
  - Copilotのモデル選択メニューの意味、「Auto」が何を選んでいるのか、モデルを切り替える価値がある場面がわかります。
- **GitHub Skills: Getting started with GitHub Copilot** — Hands-on in a browser-based VS Code (Codespace) — nothing to install. You’ll chat with Copilot, generate code, and open your first pull request.
  - ブラウザ版VS Code（Codespace）で行うハンズオン。インストール不要でCopilotとの対話、コード生成、初めてのプルリクエストまで体験できます。

## Checkpoint quiz — 5 questions / チェックポイント・クイズ — 5問

**Q1. “Vibe coding” means…**
**「バイブコーディング」の意味は…**
1. Coding with music on / 音楽を聴きながらコーディングすること
2. Building software without reading the code the AI writes / AIが書いたコードを読まずにソフトを作ること
3. Using multiple AIs at once / 複数のAIを同時に使うこと
4. Coding very quickly / とても速くコーディングすること
<details><summary>Answer / 答え</summary>

**2.** Simon Willison’s definition. It’s a fantastic mode for prototypes and demos — as long as you know you’re in it and label the result accordingly.

Simon Willisonによる定義です。試作やデモには最高のモード——ただし自分がそのモードにいると自覚し、成果物にそう明記することが条件です。
</details>

**Q2. A hackathon prototype your team vibe-coded should NEVER…**
**バイブコーディングで作ったハッカソン試作品が、絶対にやってはいけないことは…**
1. Use bright colors / 派手な色を使う
2. Touch real customer or patient data / 本物の顧客・患者データに触れる
3. Be shown to managers / 上司に見せる
4. Run in a browser / ブラウザで動く
<details><summary>Answer / 答え</summary>

**2.** Unreviewed code + real personal data is the one combination that’s always off the table. Invent sample data — all the learning, none of the risk.

「未レビューのコード×本物の個人データ」だけは常に禁じ手。ダミーデータを作りましょう——学びは全部、リスクはゼロです。
</details>

**Q3. The model-selection rule of thumb:**
**モデル選択の経験則は？**
1. Always use the most powerful model available / 常に最強のモデルを使う
2. Default first; escalate on visible struggle; lighter models for bulk simple work / まず標準。明らかに苦戦したら上位へ。大量の単純作業は軽量モデルで
3. Pick the newest model name / 最も新しい名前のモデルを選ぶ
4. Change models every hour for freshness / 鮮度のため1時間ごとにモデルを替える
<details><summary>Answer / 答え</summary>

**2.** Strongest ≠ best for the job: it costs more time and money on easy tasks. Match the engine to the road; escalate when a wrong answer costs more than the wait.

最強＝最適ではありません。簡単な作業では時間もコストも無駄に。道に合ったエンジンを選び、「誤答のコストが待ち時間より高い」ときだけ格上げを。
</details>

**Q4. For a non-engineer, git is best thought of as…**
**非エンジニアにとって、gitの最良の捉え方は…**
1. A programming language to learn later / いつか学ぶプログラミング言語
2. A save button with unlimited restore points — and the agent can operate it for you / 無制限の復元ポイント付きセーブボタン——しかもエージェントが代わりに操作してくれる
3. A social network for programmers / プログラマー向けSNS
4. Something only IT is allowed to use / IT部門だけが使えるもの
<details><summary>Answer / 答え</summary>

**2.** Concept over commands: commit when things work, and you can always go back. “Commit my changes with a sensible message” is a valid instruction to your agent.

コマンドより概念。動いたらコミット、いつでも戻れる。「変更を適切なメッセージでコミットして」はエージェントへの立派な指示です。
</details>

**Q5. Copilot vs Claude Code — a fair starting split is:**
**CopilotとClaude Codeの使い分け、妥当な出発点は？**
1. Copilot for code you’re looking at; Claude Code for delegating whole tasks / 目の前のコードまわりはCopilot、タスク丸ごとの委任はClaude Code
2. Copilot for mornings, Claude Code for afternoons / 午前はCopilot、午後はClaude Code
3. They are the same product with different names / 同じ製品の別名
4. Claude Code is only for professional engineers / Claude Codeはプロのエンジニア専用
<details><summary>Answer / 答え</summary>

**1.** In-editor, visual, close to the file: Copilot. Brief-a-colleague, whole-task delegation: Claude Code. Same concepts power both — which is why this week transfers to both.

エディタ内で視覚的に、ファイルのそばで：Copilot。同僚へのブリーフィングのようにタスクを丸ごと：Claude Code。根っこの概念は共通——だから今週の学びは両方に効くのです。
</details>

## 🚉 Station summary / 駅のまとめ

Two tools, one language: Copilot lives near your files; Claude Code takes whole-task briefs in the terminal. Vibe coding — building without reading the code — is glorious for prototypes and forbidden near real personal data; know which mode you’re in. Models: default first, escalate on struggle, downgrade for bulk. Git is your save button, and the agent presses it for you.

2つのツール、1つの言語：Copilotはファイルのそばに、Claude Codeはターミナルでタスク丸ごとの依頼を受けます。バイブコーディング（コードを読まずに作る）は試作には最高、本物の個人データのそばでは禁止——今どちらのモードかを自覚すること。モデルは「まず標準、苦戦したら上位、大量作業は軽量」。gitはセーブボタン、押すのはエージェントに任せられます。

## 🎁 Hackathon souvenir / ハッカソンへのお土産

Souvenir: a one-paragraph build description of your hackathon idea — what it does, who uses it, and 3 checks that prove it works. This paragraph IS your Day 4 raw material.

お土産：ハッカソン案の「1段落の依頼文」——何をするものか、誰が使うか、動いた証拠となるチェック3つ。この段落がそのままDay 4の材料になります。
