# Day 1 · Delegation — What am I actually working with?
## Day 1 · デリゲーション — この相棒は、いったい何者？

> Meet the LLM, meet the agent, and learn why you’re always the one holding the reins.
> LLMとエージェントに出会い、手綱を握るのは常にあなただと知る日。

⏱ Today: ~25 min reading · ~20 min watching · the rest is thinking and (optional) trying
⏱ 今日の配分：読む約25分・観る約20分・残りは考える時間と（任意の）お試し

## Warm-up — 3 quick questions / ウォームアップ — 3問クイズ
*From memory, no notes — getting it wrong is part of learning! / ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！*

**W1. Honest guess: what is an LLM like ChatGPT or Claude fundamentally doing?**
**正直に予想：ChatGPTやClaudeのようなLLMは、根本的には何をしている？**
1. Searching a giant database of saved answers / 保存された回答の巨大データベースを検索している
2. Predicting the next word, astonishingly well / 「次の単語」を驚くほど上手に予測している
3. Following rules written by programmers / プログラマーが書いたルールに従っている
4. Consulting a live team of humans / 裏で人間チームに相談している
<details><summary>Answer / 答え</summary>

**2.** It predicts the next word (token), one at a time — and that simple trick, at massive scale, produces fluent answers. No database lookup, no hidden humans.

次の単語（トークン）を一つずつ予測しているだけ。そのシンプルな仕組みが巨大なスケールで動くと、流暢な回答になります。データベース検索でも、裏の人間でもありません。
</details>

**W2. What makes an AI “agent” different from a chatbot?**
**AI「エージェント」はチャットボットと何が違う？**
1. It’s smarter / より賢い
2. It’s faster / より速い
3. It can take actions, not just answer / 答えるだけでなく「行動」できる
4. It never makes mistakes / 決して間違えない
<details><summary>Answer / 答え</summary>

**3.** The defining difference is action: an agent reads files, runs commands, and checks its own results. Same kind of brain — plus hands.

決定的な違いは「行動」。エージェントはファイルを読み、コマンドを実行し、自分の結果を確認します。頭脳は同じでも、手が付いているのです。
</details>

**W3. If an AI agent starts doing something you don’t want, you should…**
**エージェントが望まない動きを始めたら、あなたは…**
1. Close the laptop and walk away / ノートPCを閉じて立ち去る
2. Wait politely for it to finish / 終わるまで礼儀正しく待つ
3. Interrupt it — you’re always in charge / 割り込んで止める — 主導権は常にあなた
4. There is nothing you can do / 打つ手はない
<details><summary>Answer / 答え</summary>

**3.** You can stop an agent mid-action at any time (Esc in Claude Code), redirect it, or rewind. Today you’ll learn all three safety nets.

エージェントはいつでも途中で止められます（Claude CodeならEsc）。方向修正も巻き戻しも可能。今日はこの3つの安全装置を学びます。
</details>

## 📖 From autocomplete to colleague (12 min)
## 📖 オートコンプリートから同僚へ（約12分）

Under the hood, a large language model does one thing: **predict the next word**. Type “The capital of France is” and it continues “Paris” — not because it looked it up, but because, after reading a huge portion of the internet, “Paris” is overwhelmingly the most likely next word. 

Three consequences of that one fact explain almost everything you’ll experience this week: 
 
- **It’s brilliant with language.** Summarizing, translating, drafting, restructuring — these *are* next-word prediction, so the model excels at them. 
- **It can hallucinate.** When the model doesn’t know, it doesn’t go quiet — it predicts the most *plausible-sounding* words. The result is a confident, fluent, wrong answer. This isn’t lying; it’s the mechanism doing what it does. 
- **It has no memory of you between sessions.** Each new conversation starts blank. (Later this week: the files and tools that fix this.) 
 

The best mental model, straight from Anthropic’s own docs: treat the AI as a **brilliant new colleague on their first day** — enormously capable, but knowing nothing about your company, your project, or your standards until you tell them.

---

大規模言語モデルの正体は、たった一つの動作です：**次の単語を予測する**こと。「フランスの首都は」と入力すると「パリ」と続けますが、これは調べたからではなく、インターネットの膨大なテキストを読んだ結果、「パリ」が圧倒的に確率の高い次の単語だからです。 

この一つの事実から導かれる3つの帰結が、今週体験することのほぼすべてを説明します： 
 
- **言語処理の天才。**要約・翻訳・下書き・構成の組み替え——これらはまさに「次の単語予測」そのものなので、モデルの得意技です。 
- **ハルシネーション（幻覚）を起こす。**知らないことに出会っても黙らず、最も*もっともらしく聞こえる*単語を予測します。その結果が「自信満々で流暢な間違い」。嘘をついているのではなく、仕組みがそう動いているだけです。 
- **セッションをまたぐ記憶はない。**新しい会話は毎回まっさらから始まります。（この対策となるファイルやツールは今週後半に登場します。） 
 

最良のメンタルモデルはAnthropic公式ドキュメントの言葉どおり：AIを**「入社初日の優秀な新人」**として扱うこと。能力は抜群でも、あなたの会社・プロジェクト・基準については、教えるまで何も知りません。

## 🛠 Say hello (and catch a hallucination) — OPTIONAL (20 min)
## 🛠 はじめまして（そしてハルシネーションを捕まえる） — 任意（約20分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Open any AI chat you already have access to — claude.ai, Copilot on github.com, or your company chat AI.
  - 今すぐ使えるAIチャットを開きます — claude.ai、github.comのCopilot、または社内チャットAIでOK。
- [ ] Ask it to explain your own job (“What does a regulatory affairs specialist do day to day?”). Notice how good the language is.
  - 自分の職種を説明させてみましょう（例：「薬事担当者の日々の仕事内容は？」）。文章の上手さに注目。
- [ ] Now set a trap: ask about something that doesn’t exist, e.g. “Summarize the 2019 Nagoya Framework on AI in Pharma.” Watch it either admit uncertainty — or confidently describe a thing that was never real.
  - 次は罠を仕掛けます。実在しないものについて質問してみましょう（例：「2019年の『製薬AIに関する名古屋フレームワーク』を要約して」）。不確かさを認めるか、実在しないものを堂々と説明するか、観察してください。
- [ ] Ask the same question again with: “If you are not sure this exists, say so.” Notice the difference an instruction makes.
  - 同じ質問に「実在するか不確かなら、そう言ってください」と一文添えて再挑戦。指示ひとつで挙動が変わることを確認しましょう。

**You’re done when…** You’ve seen fluent-but-wrong with your own eyes — and how one instruction changes behavior. That’s the whole week in miniature.
**完了の目安…** 「流暢だけど間違い」を自分の目で確認し、指示ひとつで挙動が変わることも体験しました。これが今週のテーマの縮図です。

## 📖 The agent loop — and who’s in charge (12 min)
## 📖 エージェントループ — そして主導権の話（約12分）

```mermaid
flowchart LR
    G["🔍 Gather context<br/>情報収集"] --> A["⚡ Take action<br/>行動"]
    A --> V["✅ Verify results<br/>結果の検証"]
    V -->|"repeat until done<br/>完了まで繰り返し"| G
    U["🧑 You — interrupt any time<br/>あなた — いつでも割り込み可"] -.->|Esc| A
```

A chatbot answers and waits. An **agent** works: it runs a loop of **gather context → take action → verify results**, over and over, until the job is done. It reads your files to understand the situation, makes a change or runs a command, checks whether that worked, and decides what to do next. 

Three parts make this possible — worth keeping straight because you’ll hear the words all week: 
 
- **The model** — the “brain” (Claude, GPT, Gemini…) that reasons and writes. 
- **The tools** — the “hands”: read a file, edit code, run a command, search the web. Tools are what make an agent an agent. 
- **The harness** — the machinery that connects them safely: Claude Code and Copilot’s agent mode are harnesses. 
 

And here is the part designed for your peace of mind — **you hold three safety nets at all times**: 
 
- **Permissions.** Agents ask before doing anything consequential. You can dial this from “ask me every time” to “plan only — read but never change anything.” 
- **The brake.** Press `Esc` and the agent stops mid-action, context intact. Type a correction and it adjusts course. 
- **The rewind.** Every prompt creates a checkpoint. Experiment went sideways? Rewind and try another way. This is what makes bold experimenting *safe*. 
 

Delegation — today’s theme — means deciding what to hand over and what to keep. Hand the agent the labor; keep the judgment.

---

チャットボットは答えて待つだけ。**エージェント**は働きます。**情報収集 → 行動 → 結果の検証**というループを、仕事が終わるまで何度も回すのです。ファイルを読んで状況を理解し、変更やコマンド実行を行い、うまくいったか確認し、次の一手を決めます。 

これを可能にするのが3つの構成要素。今週ずっと登場する言葉なので整理しておきましょう： 
 
- **モデル** — 推論し文章を書く「頭脳」（Claude、GPT、Geminiなど）。 
- **ツール** — 「手」にあたる部分：ファイルを読む、コードを編集する、コマンドを実行する、Web検索する。ツールこそがエージェントをエージェントたらしめます。 
- **ハーネス** — 両者を安全につなぐ装置。Claude CodeやCopilotのエージェントモードがハーネスです。 
 

そして、皆さんの安心のために設計された部分——**あなたは常に3つの安全装置を握っています**： 
 
- **権限。**エージェントは重要な操作の前に必ず許可を求めます。「毎回確認」から「計画のみ（読むだけで何も変えない）」まで調整可能。 
- **ブレーキ。**`Esc`を押せば動作の途中でも停止し、文脈は保たれます。修正を入力すれば軌道修正します。 
- **巻き戻し。**プロンプトごとにチェックポイントが作られます。実験が失敗したら巻き戻して別の方法へ。これが大胆な試行錯誤を*安全*にします。 
 

今日のテーマ「デリゲーション（委任）」とは、何を任せて何を手元に残すかを決めること。**作業はエージェントに、判断はあなたに。**

## 🛠 Spot the loop in your own work — OPTIONAL (15 min)
## 🛠 自分の業務でループを見つける — 任意（約15分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Watch the Google Cloud Tech video “AI agents explained” (8 min) from today’s materials.
  - 今日の教材からGoogle Cloud Techの動画「AIエージェント入門」（8分）を観ます。
- [ ] Pick one repetitive task from YOUR job — monthly report, meeting minutes, data check, competitor scan.
  - 自分の業務から繰り返し作業を1つ選びます — 月次レポート、議事録、データチェック、競合調査など。
- [ ] On paper or in notes, sketch how an agent would do it as a loop: what would it GATHER? What ACTIONS would it take? How would it VERIFY the result?
  - 紙でもメモアプリでもOK。その作業をエージェントのループとして描いてみましょう：何を「収集」する？どんな「行動」をとる？結果をどう「検証」する？
- [ ] Bonus: mark which step you would NOT delegate — the judgment you’d keep for yourself.
  - ボーナス：委任「しない」ステップに印を付けましょう — 自分の手元に残す判断はどこですか？

**You’re done when…** You can describe a task from your own work as gather → act → verify. That sketch is hackathon fuel.
**完了の目安…** 自分の業務を「収集→行動→検証」で説明できるようになりました。このスケッチはハッカソンの燃料になります。

> 🚦 Street smart #1 — AI speaks fluently even when it’s wrong. Confidence is not correctness; that’s why we verify.
> 🚦 街の歩き方 その1 — AIは間違っていても流暢に話します。「自信満々」は「正しい」ではない。だから検証するのです。

## Today’s study materials / 今日の教材

| | Resource / 教材 | Type / 種別 | Time / 時間 |
|---|---|---|---|
| ⭐ | [Large Language Models explained briefly — 3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm)<br/>大規模言語モデルをやさしく解説 — 3Blue1Brown | Video / 動画 | 9 min |
| ⭐ | [AI agents explained: build your first agent in 8 minutes — Google Cloud Tech](https://www.youtube.com/watch?v=Zqno_vux6d8)<br/>AIエージェント入門：8分で最初のエージェントを作る — Google Cloud Tech | Video / 動画 | 9 min |
| ⭐ | [How Claude Code works — official docs](https://code.claude.com/docs/en/how-claude-code-works)<br/>Claude Codeの仕組み — 公式ドキュメント | Docs / ドキュメント | 20 min |
|  | [Software Is Changing (Again) — Andrej Karpathy](https://www.youtube.com/watch?v=LCEmiRjPEtQ)<br/>ソフトウェアは（再び）変わる — Andrej Karpathy | Video / 動画 | 40 min |

- **Large Language Models explained briefly — 3Blue1Brown** — The single best 9 minutes on how LLMs actually work: prediction, training, and why they sometimes make things up. No math, all pictures.
  - LLMの仕組み（予測・学習・なぜ時々でたらめを言うのか）を学べる最高の9分間。数式なし、図解だけで理解できます。
- **AI agents explained: build your first agent in 8 minutes — Google Cloud Tech** — Shows the leap from “answers questions” to “decides and acts.” Watch for the ideas — the coding demo uses Google’s toolkit, but the logic applies to Copilot and Claude Code too.
  - 「質問に答えるAI」から「判断して行動するAI」への飛躍がわかります。デモはGoogle製ツールですが、考え方はCopilotやClaude Codeにもそのまま通用します。
- **How Claude Code works — official docs** — The clearest plain-language tour of the agent loop: gather context → take action → verify. Explains what the “model” vs the “harness” vs “tools” are — with diagrams.
  - エージェントループ（情報収集→行動→検証）を最も平易に解説した公式ページ。「モデル」「ハーネス」「ツール」の違いが図解でわかります。
- **Software Is Changing (Again) — Andrej Karpathy** — A famous AI researcher argues that plain English is the new programming language — literally a case for why YOU can now build software. Great motivation with your evening tea.
  - 著名なAI研究者が「英語（自然言語）こそ新しいプログラミング言語だ」と語る講演。まさに「あなたにもソフトウェアが作れる」根拠です。夜のお茶のお供にどうぞ。

## Checkpoint quiz — 5 questions / チェックポイント・クイズ — 5問

**Q1. Why do LLMs hallucinate?**
**LLMがハルシネーションを起こすのはなぜ？**
1. They are programmed to guess when tired / 疲れると推測するようプログラムされているから
2. They predict plausible words even when they lack knowledge / 知識がなくても「もっともらしい単語」を予測するから
3. Their databases are out of date / データベースが古いから
4. They copy errors from a single website / 特定のWebサイトの誤りをコピーしているから
<details><summary>Answer / 答え</summary>

**2.** The model always predicts the most plausible continuation. With missing knowledge, “plausible” and “true” part ways — fluently. There is no database inside.

モデルは常に「最ももっともらしい続き」を予測します。知識が欠けていると「もっともらしい」と「真実」が流暢に乖離します。中にデータベースはありません。
</details>

**Q2. The agent loop, in order:**
**エージェントループの正しい順番は？**
1. Act → apologize → retry / 行動 → 謝罪 → 再試行
2. Plan → execute → celebrate / 計画 → 実行 → お祝い
3. Gather context → take action → verify results / 情報収集 → 行動 → 結果の検証
4. Search → summarize → send / 検索 → 要約 → 送信
<details><summary>Answer / 答え</summary>

**3.** Gather → act → verify, repeated until done. The verify step is what separates an agent from a very confident intern.

「収集→行動→検証」を完了まで繰り返します。この「検証」こそ、エージェントと自信過剰なインターンの分かれ目です。
</details>

**Q3. Claude Code is best described as…**
**Claude Codeを最もよく表すのは…**
1. A model — the brain itself / モデル — 頭脳そのもの
2. A harness — machinery that gives a model tools and safety rails / ハーネス — モデルにツールと安全装置を与える機構
3. A programming language / プログラミング言語
4. A website for asking questions / 質問用のWebサイト
<details><summary>Answer / 答え</summary>

**2.** Claude Code is the harness; Claude is the model inside it. The harness supplies file access, command execution, permissions, and the loop.

Claude Codeはハーネスで、Claudeはその中のモデル。ハーネスがファイルアクセス、コマンド実行、権限管理、そしてループを提供します。
</details>

**Q4. What makes tools so important to an agent?**
**エージェントにとってツールが重要な理由は？**
1. They make responses faster / 応答が速くなるから
2. They turn “text in, text out” into real actions in the world / 「文章のやりとり」を現実の行動に変えるから
3. They reduce subscription costs / 利用料金が下がるから
4. They translate between languages / 言語間の翻訳をするから
<details><summary>Answer / 答え</summary>

**2.** Without tools, a model can only talk. With tools — read, edit, run, search — it can do. Tools are what make an agent agentic.

ツールがなければモデルは話すだけ。読む・編集する・実行する・検索するツールがあって初めて「行動」できます。ツールこそがエージェントらしさの源です。
</details>

**Q5. Mid-task, the agent heads in a wrong direction. The BEST move is:**
**作業の途中でエージェントが誤った方向へ。ベストな対応は？**
1. Let it finish, then start over from scratch / 最後までやらせてから、ゼロからやり直す
2. Press Esc, give a correction, and steer it back / Escで止めて修正を伝え、軌道修正する
3. Open a new laptop / 新しいPCを開く
4. Type in all capital letters / すべて大文字で入力する
<details><summary>Answer / 答え</summary>

**2.** Interrupting is normal, expected, and cheap: Esc stops the action with context intact, your correction steers, and rewind is there if you need a bigger undo.

割り込みは正常で想定内、しかもローコスト。Escで文脈を保ったまま停止、修正で軌道修正、大きく戻したければ巻き戻し機能があります。
</details>

## 🚉 Station summary / 駅のまとめ

An LLM predicts the next word — brilliant with language, fluent even when wrong, blank about your world until you brief it. An agent wraps that brain in a loop (gather → act → verify) with tools for hands. And you always hold three safety nets: permissions, the Esc brake, and rewind. Delegate the labor; keep the judgment.

LLMは「次の単語」を予測する仕組み。言語の天才ですが、間違うときも流暢で、あなたの状況は教えるまで白紙です。エージェントはその頭脳をループ（収集→行動→検証）で包み、ツールという手を持たせたもの。そしてあなたは常に3つの安全装置（権限・Escブレーキ・巻き戻し）を握っています。作業は委任、判断は手元に。

## 🎁 Hackathon souvenir / ハッカソンへのお土産

Souvenir for the hackathon: write ONE sentence describing a problem from your own work you’d love to solve. Keep it — it grows all week.

ハッカソンへのお土産：自分の業務で「解決したい課題」を一文で書き出しましょう。この一文が、今週どんどん育っていきます。
