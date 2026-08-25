# 🚄 AI Onboarding Express — full guide / 完全版ガイド

_v1.0.0 · 2026-08_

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


---


# Day 2 · Description — Talking to it well
## Day 2 · ディスクリプション — 上手な頼み方

> Two zoom levels of one skill: how you ask (prompting) and what the AI can see (context).
> 一つのスキルを二つの倍率で：どう頼むか（プロンプト）と、AIに何が見えているか（コンテキスト）。

⏱ Today: ~30 min reading · ~10 min watching · the rest is rewriting prompts and (optional) hands-on
⏱ 今日の配分：読む約30分・観る約10分・残りはプロンプト書き換え練習と（任意の）ハンズオン

## Warm-up — 3 quick questions / ウォームアップ — 3問クイズ
*From memory, no notes — getting it wrong is part of learning! / ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！*

**W1. Yesterday: what is the agent loop?**
**昨日の復習：エージェントループとは？**
1. Ask → answer → thank / 質問 → 回答 → お礼
2. Gather context → take action → verify results / 情報収集 → 行動 → 結果の検証
3. Install → configure → run / インストール → 設定 → 実行
4. Copy → paste → pray / コピー → 貼り付け → 祈る
<details><summary>Answer / 答え</summary>

**2.** Gather → act → verify, until done. If this is automatic for you already — excellent, that’s the spaced repetition working.

「収集→行動→検証」を完了まで。すでに反射で答えられたなら素晴らしい——間隔反復学習が効いています。
</details>

**W2. Yesterday: why is a hallucinated answer dangerous?**
**昨日の復習：ハルシネーションの回答が危険な理由は？**
1. It’s written in poor grammar / 文法が乱れているから
2. It sounds just as confident as a correct one / 正しい回答と同じくらい自信満々に聞こえるから
3. It’s always about numbers / 必ず数字に関する誤りだから
4. It crashes the app / アプリがクラッシュするから
<details><summary>Answer / 答え</summary>

**2.** Wrong answers arrive in the same fluent, confident voice as right ones. Tone tells you nothing — verification does.

誤答は正答と同じ流暢で自信に満ちた口調でやってきます。口調からは何もわかりません。わかるのは検証だけです。
</details>

**W3. Yesterday: the “brilliant new colleague” mental model means…**
**昨日の復習：「優秀な新人」というメンタルモデルの意味は…**
1. The AI will learn your ways over time on its own / AIは放っておいても自然にやり方を覚える
2. Capable, but knows nothing about your world until you brief it / 有能だが、あなたの状況は説明するまで何も知らない
3. It should be supervised by HR / 人事部の監督が必要
4. It works best after a training period / 研修期間を経ると本領を発揮する
<details><summary>Answer / 答え</summary>

**2.** Every session is day one for the AI. Today you learn how to write the perfect briefing — and how to make parts of it permanent.

AIにとって毎セッションが「入社初日」。今日は完璧なブリーフィングの書き方と、その一部を恒久化する方法を学びます。
</details>

## 📖 Prompting like a pro (2026 edition) (12 min)
## 📖 プロのプロンプト術（2026年版）（約12分）

Prompting is not magic words. The current official guidance boils down to four habits: 
 
- **Be explicit.** Name the output you want: format, length, audience. “Summarize this” is a coin flip; “Summarize this in 3 bullets for a busy sales director” is a spec. 
- **Explain why.** Models generalize from motivation. “Keep it under 100 words *because it goes in a mobile push notification*” beats a bare word limit — the model now understands the spirit of the rule. 
- **Be specific about the situation.** Vague symptom, vague fix. “The March file crashes when I open the summary tab” beats “it’s broken.” 
- **Show examples.** Two or three examples of the output you want often beat a paragraph of description. Format, tone, structure — the model mirrors what it sees. 
 

The **golden rule**: show your prompt to a colleague with no context. If they’d be confused, the model will be too. 

One counter-lesson so you don’t become a prompt robot: **vague prompts are a legitimate tool for exploring**. “What would you improve in this document?” invites the model to surprise you. Precise for production, open for exploration. 

And a 2026 note: older blog posts push elaborate role-play and XML tags everywhere. Modern models need much less ceremony — start simple, add structure only when output quality demands it.

---

プロンプトは魔法の呪文ではありません。最新の公式ガイダンスは、次の4つの習慣に集約されます： 
 
- **明確に。**望む出力を指定する：形式、長さ、読み手。「これを要約して」は運まかせ。「多忙な営業部長向けに3行で要約して」は仕様書です。 
- **理由を添える。**モデルは動機から意図を汲み取ります。「100字以内で。*モバイルのプッシュ通知に載せるから*」は、単なる字数制限より効きます——ルールの精神まで伝わるからです。 
- **状況を具体的に。**症状が曖昧なら対処も曖昧に。「壊れています」より「3月のファイルで、サマリータブを開くと落ちます」。 
- **例を見せる。**望む出力の例を2〜3個見せるほうが、説明の段落より効果的なことがよくあります。形式・トーン・構成——モデルは見たものを鏡のように再現します。 
 

**黄金律**：そのプロンプトを、事情を知らない同僚に見せてみてください。同僚が戸惑うなら、モデルも戸惑います。 

プロンプトロボットにならないための逆の教えも一つ：**曖昧なプロンプトは「探索」の正当な道具**です。「この文書、どこを改善できますか？」はモデルに驚きの提案をさせる誘い水。本番は精密に、探索は開放的に。 

2026年の補足：古い記事には凝ったロールプレイやXMLタグの多用が載っていますが、現代のモデルにそこまでの儀式は不要です。シンプルに始めて、出力の質が求めるときだけ構造を足しましょう。

## 🛠 Prompt makeover studio — OPTIONAL (20 min)
## 🛠 プロンプト・メイクオーバー — 任意（約20分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Take these three weak prompts: ① “Make this email better” ② “Analyze this data” ③ “Write something about our new product”.
  - 弱いプロンプト3本を用意しました：①「このメールを良くして」②「このデータを分析して」③「新製品について何か書いて」。
- [ ] Rewrite each using the four habits: explicit output, a why, specific situation, and (for one of them) an example.
  - それぞれを4つの習慣で書き直しましょう：明確な出力指定、理由、具体的な状況、そして（どれか1本には）例を添える。
- [ ] If you have any AI chat: run the before AND after versions and compare. No tools? Compare with a neighbor’s rewrite tomorrow.
  - AIチャットが使えるなら、書き換え前と後の両方を実行して比較を。ツールがなければ、明日ほかの参加者の書き換えと見比べてみましょう。
- [ ] Save your best rewrite — you’ll reuse the pattern all week.
  - ベストの書き換えは保存を。このパターンは今週ずっと使い回せます。

**You’re done when…** Your rewrites name the audience, the format, and the why. You can feel the difference between a wish and a brief.
**完了の目安…** 書き換え後のプロンプトに「読み手・形式・理由」が入っていれば合格。「願望」と「依頼書」の違いを体感できたはずです。

## 📖 Context: the desk your AI works on (12 min)
## 📖 コンテキスト：AIの作業デスク（約12分）

```mermaid
flowchart TB
    subgraph W["Context window = the AI's desk / コンテキストウィンドウ＝AIのデスク"]
      M["Your messages / あなたのメッセージ"]
      F["Files it read / 読み込んだファイル"]
      R["Its own replies / AI自身の返答"]
    end
    C["📌 CLAUDE.md — the sticky note, reloaded every session<br/>付箋：毎セッション自動で再読込"] --> W
    W -->|"too full → context rot / 満杯→劣化"| X["🧹 New session + summary<br/>新セッション＋要約"]
```

Here is the single most important technical fact of the week: **the AI can only use what fits on its desk** — the *context window*. Your messages, files it read, its own replies: everything lands on that desk. The desk is big, but finite, and — crucially — **a crowded desk makes the AI measurably worse**. Engineers call the slow degradation of long, cluttered sessions *context rot*. 

That’s why *context engineering* — curating what the AI sees — has overtaken prompt-wordsmithing as the higher-leverage skill. The principle: **the smallest set of high-value information that gets the job done**. In practice, three habits: 
 
- **New task, new session.** Don’t pile unrelated work into one endless chat. 
- **Point, don’t dump.** Tell the agent *which* file or section matters instead of pasting everything you have. 
- **Summarize to continue.** When a session gets long, ask for a summary and carry that into a fresh chat. (Claude Code automates this as “compaction.”) 
 

But wait — if sessions keep resetting, how does the AI ever know your standing rules? Meet **the sticky note taped to the monitor**: a small file of permanent instructions loaded at the start of every session. 
 
- In Claude Code it’s called **CLAUDE.md** — project rules, conventions, “always/never” lists. Keep it short (the docs say: if removing a line changes nothing, cut it). 
- In Copilot it’s **custom instructions** (`.github/copilot-instructions.md`) — and Copilot in VS Code can read your CLAUDE.md too. **One briefing, both tools.** 
- **Copilot Spaces** takes the same idea team-wide: a shared bundle of documents that lets Copilot answer like your most experienced colleague. Feeding institutional knowledge to AI — remember that phrase for the hackathon.

---

今週いちばん重要な技術的事実です：**AIは「デスクの上に載っているもの」しか使えません**。このデスクが*コンテキストウィンドウ*。あなたのメッセージ、読み込んだファイル、AI自身の返答——すべてがこのデスクに載ります。デスクは広いですが有限で、しかも重要なことに、**散らかったデスクはAIの精度を目に見えて下げます**。長く散らかったセッションでじわじわ起きる劣化を、エンジニアは*コンテキストの劣化（context rot）*と呼びます。 

だからこそ、AIに見せるものを厳選する*コンテキストエンジニアリング*が、プロンプトの言い回し磨きより高レバレッジなスキルになりました。原則は**「仕事を完遂できる、価値の高い最小限の情報」**。実践は3つの習慣で： 
 
- **新しいタスクは新しいセッションで。**無関係な作業を一つの延々と続くチャットに積み上げない。 
- **全部渡さず、指し示す。**手持ちの資料を全部貼るのではなく、*どの*ファイル・どの箇所が重要かを伝える。 
- **要約してつなぐ。**セッションが長くなったら要約を作らせ、それを持って新しいチャットへ。（Claude Codeはこれを「コンパクション」として自動化しています。） 
 

でも待って——セッションが毎回リセットされるなら、AIはどうやって恒久ルールを知るの？ そこで登場するのが**「モニターに貼った付箋」**：毎セッション開始時に自動で読み込まれる、小さな常設指示ファイルです。 
 
- Claude Codeでは**CLAUDE.md**と呼びます——プロジェクトのルール、慣習、「必ず／禁止」リスト。短く保つのが鉄則（公式いわく：消しても挙動が変わらない行は削除）。 
- Copilotでは**カスタム指示**（`.github/copilot-instructions.md`）。しかもVS CodeのCopilotはCLAUDE.mdも読めます。**1つのブリーフィングで両方のツールに効く**のです。 
- **Copilot Spaces**は同じ発想のチーム版：文書をまとめて共有し、Copilotを「最古参の同僚」のように答えさせる仕組み。「組織の知をAIに与える」——ハッカソンで思い出したいフレーズです。

## 🛠 Feed an AI your team’s knowledge (Copilot Spaces) — OPTIONAL (30 min)
## 🛠 AIにチームの知識を教える（Copilot Spaces） — 任意（約30分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Open the GitHub Skills exercise “Scale institutional knowledge using Copilot Spaces” from today’s materials. It runs fully in the browser.
  - 今日の教材からGitHub Skills演習「Copilot Spacesでナレッジを共有する」を開きます。すべてブラウザ内で完結します。
- [ ] Follow Step 1: create a Space and load the sample company’s process documents into it.
  - ステップ1に従い、Spaceを作成してサンプル企業の業務プロセス文書を読み込ませます。
- [ ] Ask the Space questions a new team member would ask — watch it answer from the documents, not from the internet.
  - 新入りメンバーが聞きそうな質問をSpaceに投げてみましょう。インターネットではなく、文書に基づいて答える様子を観察してください。
- [ ] No Copilot access yet? Read the exercise’s step pages instead and note: which 3 documents from YOUR team would you load first?
  - Copilotがまだ使えない場合は、演習の手順ページを読むだけでもOK。「自分のチームなら最初にどの3文書を読み込ませるか」をメモしましょう。

**You’re done when…** You’ve seen (or can describe) how a pile of documents becomes a colleague you can question. That’s context engineering at team scale.
**完了の目安…** 文書の山が「質問できる同僚」に変わる様子を体験（または説明）できました。これがチーム規模のコンテキストエンジニアリングです。

> 🚦 Street smart #2 — New task, new chat. A cluttered conversation quietly makes the AI worse; a fresh one costs three seconds.
> 🚦 街の歩き方 その2 — 新しいタスクは新しいチャットで。散らかった会話はAIの精度を静かに下げます。新規チャットは3秒で作れます。

## Today’s study materials / 今日の教材

| | Resource / 教材 | Type / 種別 | Time / 時間 |
|---|---|---|---|
| ⭐ | [Best practices for prompt engineering for 2026 — Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering)<br/>2026年版プロンプトエンジニアリングのベストプラクティス — Anthropic | Article / 記事 | 20 min |
| ⭐ | [Context engineering vs prompt engineering — Google Cloud Tech](https://www.youtube.com/watch?v=BBPQYtR7oUk)<br/>コンテキストエンジニアリング vs プロンプトエンジニアリング — Google Cloud Tech | Video / 動画 | 10 min |
|  | [Effective context engineering for AI agents — Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)<br/>AIエージェントのための効果的なコンテキストエンジニアリング — Anthropic | Article / 記事 | 25 min |
|  | [Prompt engineering for Copilot Chat — GitHub Docs](https://docs.github.com/en/copilot/concepts/prompt-engineering-for-copilot-chat)<br/>Copilot Chatのプロンプトエンジニアリング — GitHub Docs | Docs / ドキュメント | 10 min |
|  | [Custom instructions in VS Code — official docs](https://code.visualstudio.com/docs/agent-customization/custom-instructions)<br/>VS Codeのカスタム指示 — 公式ドキュメント | Docs / ドキュメント | 15 min |
|  | [GitHub Skills: Scale institutional knowledge using Copilot Spaces](https://github.com/skills/scale-institutional-knowledge-using-copilot-spaces)<br/>GitHub Skills演習：Copilot Spacesでナレッジを共有する | Hands-on / 演習 | 30 min |

- **Best practices for prompt engineering for 2026 — Anthropic** — The up-to-date guide. Core rules: be explicit, explain why, be specific, show examples. Also retires older advice you may find in 2023-era blog posts.
  - 最新版のプロンプト指南書。「明確に・理由を添えて・具体的に・例を見せる」の4原則に加え、古い記事に残る時代遅れのテクニックも整理してくれます。
- **Context engineering vs prompt engineering — Google Cloud Tech** — Why writing bigger prompts won’t fix your AI — and what to do instead. Bridges today’s two halves: how you ask, and what the AI can see.
  - 「プロンプトを長くしても解決しない理由」と、その代わりにやるべきこと。「どう頼むか」と「AIに何を見せるか」という今日の2つのテーマをつなぐ動画です。
- **Effective context engineering for AI agents — Anthropic** — The essay that named the discipline. Introduces “context rot” — why long sessions degrade — and the fixes: compaction, note-taking, splitting work.
  - この分野を定義した記事。セッションが長くなると精度が落ちる「コンテキストの劣化（context rot）」と、その対策（圧縮・メモ書き・作業分割）を解説します。
- **Prompt engineering for Copilot Chat — GitHub Docs** — Copilot-specific habits: start general then get specific, give examples, break big asks into steps, and keep your chat history tidy.
  - Copilot特有のコツ集。「大枠から具体へ」「例を示す」「大きな依頼は分割」「チャット履歴を整理」など、すぐ使える習慣が学べます。
- **Custom instructions in VS Code — official docs** — How to give Copilot standing instructions it applies to every request — including reading the same CLAUDE.md file Claude Code uses. One file, both tools.
  - Copilotに毎回自動で適用される「常設の指示」を与える方法。Claude Codeと同じCLAUDE.mdも読んでくれるので、1つのファイルで両ツールに効きます。
- **GitHub Skills: Scale institutional knowledge using Copilot Spaces** — A guided exercise where you feed a team’s process documents into a Copilot Space and watch it answer like a veteran colleague. All in the browser, no installs.
  - チームの業務文書をCopilot Spaceに取り込み、ベテラン社員のように答えさせる体験演習。ブラウザだけで完結し、インストール不要です。

## Checkpoint quiz — 5 questions / チェックポイント・クイズ — 5問

**Q1. Which prompt will most likely get a useful result on the first try?**
**一発で使える結果が返ってきそうなプロンプトはどれ？**
1. “Improve this report” / 「このレポートを改善して」
2. “Fix the problems” / 「問題を直して」
3. “Rewrite this intro in 2 sentences for hospital pharmacists, friendly but formal — it opens our newsletter” / 「この導入文を、病院薬剤師向けに2文で、親しみやすく丁寧に書き直して。ニュースレターの冒頭に使います」
4. “Make it pop” / 「もっとパッと目を引く感じに」
<details><summary>Answer / 答え</summary>

**3.** It names the audience, the format, the tone, AND the why. The other three would confuse a human colleague too — remember the golden rule.

読み手・形式・トーン・理由がすべて入っています。他の3つは人間の同僚でも戸惑うはず——黄金律を思い出しましょう。
</details>

**Q2. Adding “because it will be read aloud by a screen reader” to a formatting request helps because…**
**書式の依頼に「スクリーンリーダーで読み上げられるため」と添えると効果的なのは、なぜ？**
1. Longer prompts always work better / 長いプロンプトは常に効果的だから
2. The model generalizes from the reason and applies the spirit of the rule / モデルが理由から意図を汲み、ルールの精神まで適用するから
3. It activates a special accessibility mode / 特別なアクセシビリティモードが起動するから
4. It makes the model reply faster / 返答が速くなるから
<details><summary>Answer / 答え</summary>

**2.** Motivation lets the model handle cases you didn’t list. It now knows WHY — so it avoids other read-aloud problems you never mentioned.

動機を伝えると、列挙していないケースにも対応してくれます。「なぜ」を知ったモデルは、あなたが書かなかった読み上げ上の問題まで避けるようになります。
</details>

**Q3. What is “context rot”?**
**「コンテキストの劣化（context rot）」とは？**
1. When your files get corrupted / ファイルが破損すること
2. Quality quietly degrading as a session grows long and cluttered / セッションが長く散らかるにつれ、静かに精度が落ちていくこと
3. The AI forgetting its training data / AIが学習データを忘れること
4. An expired software license / ソフトウェアライセンスの期限切れ
<details><summary>Answer / 答え</summary>

**2.** A crowded desk makes the AI worse — gradually and silently. The fix costs three seconds: a fresh session per task, carrying over only a summary.

散らかったデスクはAIの精度を、静かに徐々に下げます。対策は3秒：タスクごとに新しいセッションを開き、要約だけを持ち込むことです。
</details>

**Q4. What belongs in a CLAUDE.md file?**
**CLAUDE.mdに書くべき内容は？**
1. A complete history of the project / プロジェクトの完全な履歴
2. Short standing rules: conventions, always-dos, never-dos / 短い常設ルール：慣習、必ずやること、やらないこと
3. Your daily conversation logs / 日々の会話ログ
4. As much detail as possible, to be safe / 念のため、できる限り詳細に全部
<details><summary>Answer / 答え</summary>

**2.** It’s a sticky note, not a novel. Officially: bloated CLAUDE.md files cause the AI to ignore your actual instructions. If cutting a line changes nothing, cut it.

付箋であって小説ではありません。公式ドキュメント曰く、肥大化したCLAUDE.mdは肝心の指示を無視される原因に。消しても挙動が変わらない行は削除しましょう。
</details>

**Q5. Copilot Spaces is best described as…**
**Copilot Spacesを最もよく表すのは…**
1. A faster version of Copilot / Copilotの高速版
2. A shared bundle of team documents that Copilot answers from / チーム文書をまとめて共有し、Copilotがそれに基づいて答える仕組み
3. A video-calling feature / ビデオ会議機能
4. A place to store code backups / コードのバックアップ置き場
<details><summary>Answer / 答え</summary>

**2.** Load your team’s documents once, and everyone can question them like a veteran colleague. Institutional knowledge, made conversational.

チームの文書を一度読み込ませれば、全員がベテラン同僚のように質問できます。組織の知を、会話できる形に変える仕組みです。
</details>

## 🚉 Station summary / 駅のまとめ

Prompting: be explicit, explain why, be specific, show examples — and test against the golden rule (would a context-free colleague get it?). Context: the AI works on a finite desk; crowding degrades it. New task → new session; point, don’t dump; summarize to continue. Standing rules live in the sticky note — CLAUDE.md / custom instructions — and Copilot Spaces scales the idea to your whole team.

プロンプトは「明確に・理由を・具体的に・例を見せる」、そして黄金律（事情を知らない同僚に通じるか？）で検証。コンテキストは有限のデスクで、散らかると劣化します。新タスクは新セッション、全部渡さず指し示す、要約してつなぐ。恒久ルールは付箋——CLAUDE.md／カスタム指示——に書き、Copilot Spacesがそれをチーム全体に広げます。

## 🎁 Hackathon souvenir / ハッカソンへのお土産

Souvenir: write a 5-line mini CLAUDE.md for your hackathon idea — project name, who it helps, tone, one “always do”, one “never do”.

お土産：ハッカソン案のためのミニCLAUDE.md（5行）を書きましょう — プロジェクト名、誰の役に立つか、文体、「必ずやること」1つ、「やらないこと」1つ。


---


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


---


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


---


# Day 5 · Launch — Ready for launch 🚀
## Day 5 · ローンチ — 出発進行 🚀

> Plug your agent into the world (MCP), turn know-how into shared skills, sharpen your street smarts — and pack for the hackathon.
> エージェントを世界につなぎ（MCP）、ノウハウを共有スキルに変え、街の歩き方を仕上げて——ハッカソンへ荷造りする日。

⏱ Today: ~25 min reading · ~15 min watching · the rest is the street-smarts quiz, your skill sketch, and packing for launch
⏱ 今日の配分：読む約25分・観る約15分・残りは信号クイズ、スキルの設計、そして出発の荷造り

## Warm-up — 3 quick questions / ウォームアップ — 3問クイズ
*From memory, no notes — getting it wrong is part of learning! / ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！*

**W1. Day 4: what makes the interview pattern produce a great spec?**
**Day 4の復習：インタビューパターンが優れた仕様書を生む理由は？**
1. The AI knows your business better than you / AIはあなたよりあなたの業務に詳しいから
2. You answer expert questions about your own domain; the AI structures the answers / あなたが自分の領域について専門家として答え、AIがそれを構造化するから
3. It skips all the difficult questions / 難しい質問を全部飛ばすから
4. Specs write themselves with enough patience / 根気があれば仕様書はひとりでに書けるから
<details><summary>Answer / 答え</summary>

**2.** Your expertise + the AI’s structure = a spec neither could write alone. That partnership is the heart of citizen development.

あなたの専門知識×AIの構造化力＝どちらか片方では書けない仕様書。この協働こそシチズンデベロップメントの心臓部です。
</details>

**W2. Day 4: which of these is one of the five failure patterns?**
**Day 4の復習：「5つの失敗パターン」に含まれるのはどれ？**
1. Using AI on a Monday / 月曜日にAIを使うこと
2. The kitchen-sink session — many unrelated tasks in one bloated chat / ごった煮セッション——無関係なタスクを1つの肥大チャットに詰め込むこと
3. Asking too many questions / 質問をしすぎること
4. Writing prompts in Japanese / 日本語でプロンプトを書くこと
<details><summary>Answer / 答え</summary>

**2.** One bloated chat degrades everything in it. New task, new session — the cheapest performance upgrade in AI.

肥大化した1つのチャットは中身すべてを劣化させます。新タスクは新セッション——AI活用で最も安上がりな性能アップです。
</details>

**W3. Day 3 + 4 combined: the safest way to prototype boldly at the hackathon?**
**Day 3・4の総合：ハッカソンで大胆かつ安全に試作するには？**
1. Use real data but delete it afterwards / 本物のデータを使い、あとで削除する
2. Invented sample data + a spec + verification checks / ダミーデータ＋仕様書＋検証チェック
3. Only build things that don’t need data / データ不要のものだけ作る
4. Let the most technical teammate handle everything / 一番技術に強いメンバーに全部任せる
<details><summary>Answer / 答え</summary>

**2.** The champion combo: sample data removes the risk, the spec removes the confusion, the checks remove the doubt. Build boldly.

王者の組み合わせ：ダミーデータがリスクを消し、仕様書が混乱を消し、チェックが疑念を消す。堂々と大胆に作りましょう。
</details>

## 📖 Plug it in: MCP, the USB-C port for AI (10 min)
## 📖 つなげよう：MCP、AIのUSB-Cポート（約10分）

```mermaid
flowchart LR
    A["🤖 Your agent<br/>あなたのエージェント"] --- H(("MCP<br/>USB-C"))
    H --- S1["📅 Calendar / カレンダー"]
    H --- S2["📚 Wiki・Notion"]
    H --- S3["🗂 GitHub"]
    H --- S4["🗄 Database / データベース"]
    H -.- T["⚠️ Only plug in servers you trust<br/>信頼できるサーバーだけ接続"]
```

So far your agent has worked with what’s on its desk. But real work lives in *systems*: calendars, wikis, ticket trackers, databases. How does an agent reach them safely? 

Meet **MCP — the Model Context Protocol**, an open standard the whole industry has adopted. The official analogy is perfect: **MCP is a USB-C port for AI**. Before USB, every device needed its own special cable; before MCP, every AI-to-system connection was custom work. Now: one standard plug. 
 
- An **MCP server** is one “device” you plug in — a small program that gives your agent tools for one system: a Notion server, a GitHub server, a database server. 
- Plug one in, and your agent can suddenly *act* there: read pages, file tickets, query data — through the same permission system you already know. 
- Both your tools speak it: Claude Code (`/mcp` shows what’s connected) and Copilot in VS Code. 
 

Why agents needed a new kind of plug (the video in today’s materials shows this beautifully): traditional software interfaces were designed for programmers, with hundreds of precise endpoints. Agents work better with a small set of *discoverable, self-describing* tools they can reason about. MCP is that translation layer. 

And the USB analogy carries the safety lesson for free: **you wouldn’t plug a USB stick you found on the street into your laptop**. Same rule here — only connect MCP servers from sources you trust, and let IT bless the list at work. That one habit is most of MCP security.

---

ここまでエージェントは「デスクの上のもの」で働いてきました。しかし実際の仕事は*システム*の中にあります：カレンダー、社内Wiki、チケット管理、データベース。エージェントはどうやって安全にそこへ届くのでしょう？ 

登場するのが**MCP（Model Context Protocol）**——業界全体が採用したオープン標準です。公式の例えが秀逸：**MCPはAIのUSB-Cポート**。USB以前は機器ごとに専用ケーブルが必要でした。MCP以前は、AIとシステムの接続はすべて特注品でした。今は：標準プラグ1つ。 
 
- **MCPサーバー**は差し込む「デバイス」1つ分——特定のシステム用のツールをエージェントに提供する小さなプログラムです：Notionサーバー、GitHubサーバー、データベースサーバーなど。 
- 1つ差し込めば、エージェントは急にそこで*行動*できるようになります：ページを読む、チケットを起票する、データを照会する——おなじみの権限システムを通して。 
- 皆さんの両ツールが対応済み：Claude Code（`/mcp`で接続状況を表示）もVS CodeのCopilotも。 
 

なぜエージェントには新しい「プラグ」が必要だったのか（今日の動画が見事に説明しています）：従来のソフトウェア接続口はプログラマー向けに設計され、何百もの精密な口がありました。エージェントは、少数の*発見可能で自己説明的な*ツールのほうが上手に扱えます。MCPはその翻訳層です。 

そしてUSBの例えは安全の教訓まで運んでくれます：**道で拾ったUSBメモリをPCに挿す人はいませんよね**。ここでも同じルール——信頼できる提供元のMCPサーバーだけを接続し、職場ではIT部門に承認リストを作ってもらうこと。この習慣ひとつでMCPセキュリティの大半はカバーできます。

## 🛠 Window-shop the MCP world — OPTIONAL (15 min)
## 🛠 MCPの世界をウィンドウショッピング — 任意（約15分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Watch “MCP vs API” from today’s materials (13 min) — the Gmail/Notion/Jira examples make it click.
  - 今日の教材から「MCP vs API」（13分）を視聴。Gmail・Notion・Jiraの実例で一気に腑に落ちます。
- [ ] Skim the examples on modelcontextprotocol.io — notice how many tools you already use have servers.
  - modelcontextprotocol.ioの実例をざっと眺めましょう。普段使っているツールの多くにサーバーがあることに気づくはず。
- [ ] Write down the 2 systems from YOUR daily work you’d plug in first — and what you’d ask the agent to do there.
  - 自分の日常業務から「最初につなぎたいシステム」を2つ書き出し、そこでエージェントに何を頼むかもメモしましょう。

**You’re done when…** You can name two MCP connections that would save you real time — that list is a hackathon idea generator.
**完了の目安…** 実際に時間を節約できるMCP接続を2つ挙げられました。そのリストはハッカソンのアイデア発生器です。

## 📖 Standardize & scale: skills, your team’s recipe cards (12 min)
## 📖 標準化と拡張：スキルはチームのレシピカード（約12分）

All week you’ve written good prompts and briefs. Here’s the final upgrade: **stop re-typing your best ones**. Package them. 

A **skill** is astonishingly simple: *a folder with an instruction file* (SKILL.md) — plain-language directions, written once, that your agent applies automatically whenever a matching task appears. Your best prompt becomes a permanent capability: 
 
- A regulatory reviewer’s document checklist → a `/doc-check` skill anyone can run. 
- A sales analyst’s monthly summary format → a skill that formats it the same way, every month, for everyone. 
- Your team’s writing style guide → a skill the agent applies without being asked. 
 

Three facts make skills the standardization tool of 2026: 
 
- **It’s an open standard.** The same skill folder works in Claude Code, GitHub Copilot, and 20+ other tools. Write once, use everywhere your team works. 
- **They’re free until needed** (the trick is called *progressive disclosure*): the agent sees only each skill’s one-line description until a task matches — then loads the full recipe. A team can accumulate dozens of skills at almost zero cost. 
- **They’re readable.** A skill is plain language in a text file. A non-engineer can open one, understand it, and improve it. *That means the people with the deepest process knowledge — you — can author the automation.* 
 

Step back and see the family you’ve met this week — all answers to “how do I manage what the AI sees?”: **CLAUDE.md** (always-on briefing), **skills** (know-how loaded just-in-time), **subagents** (side-work in a separate room), **structured outputs** (predictable results), **MCP** (connections to real systems). Master the desk, and everything else follows. 

Want to go deeper? The two Level-Up courses — *Introduction to agent skills* and *Introduction to subagents* — turn today’s understanding into hands-on building. Perfect between now and the workshop.

---

今週ずっと、良いプロンプトと依頼文を書いてきました。最後のアップグレードはこれ：**ベストな指示を、もう二度と打ち直さない**。パッケージ化するのです。 

**スキル**の正体は驚くほどシンプル：*指示ファイル（SKILL.md）が入ったフォルダ*——一度書けば、合致するタスクが現れるたびにエージェントが自動で適用する、平易な言葉の手順書です。あなたのベストプロンプトが恒久的な能力になります： 
 
- 薬事担当者の文書チェックリスト → 誰でも実行できる`/doc-check`スキルに。 
- 営業アナリストの月次サマリー書式 → 毎月・全員・同じ形式で出力するスキルに。 
- チームの文章スタイルガイド → 頼まなくても適用されるスキルに。 
 

スキルが2026年の標準化ツールである理由は3つ： 
 
- **オープン標準であること。**同じスキルフォルダがClaude Codeでも、GitHub Copilotでも、他の20以上のツールでも動きます。一度書けば、チームの働く場所すべてで使える。 
- **必要になるまでコストゼロ**（*段階的開示*という仕組み）：エージェントは普段、各スキルの1行説明しか見ておらず、タスクが合致した瞬間にレシピ全文を読み込みます。チームは数十のスキルをほぼ無コストで蓄積できます。 
- **読めること。**スキルはテキストファイルに書かれた平易な言葉。非エンジニアが開いて、理解して、改善できます。*つまり、業務プロセスを最も深く知る人——あなた——が自動化の作者になれるのです。* 
 

一歩引いて、今週出会った家族を眺めましょう——すべて「AIに何を見せるかをどう管理する？」への答えです：**CLAUDE.md**（常時有効のブリーフィング）、**スキル**（必要な瞬間に読み込まれるノウハウ）、**サブエージェント**（別室での作業）、**構造化出力**（予測可能な結果）、**MCP**（実システムへの接続）。デスクを制する者が、すべてを制します。 

もっと深く知りたい方へ：レベルアップ講座2本——*エージェントスキル入門*と*サブエージェント入門*——が今日の理解を実践スキルに変えてくれます。今からワークショップまでの期間にぴったりです。

## 🛠 Design a skill on paper (no tools needed) — OPTIONAL (20 min)
## 🛠 紙の上でスキルを設計する（ツール不要） — 任意（約20分）
*No tools installed yet? Skip freely — you’ll do this in the workshop. / ツールが未設定でもOK。スキップしても、ワークショップで実践できます。*

- [ ] Pick ONE repeatable task you personally do well — the thing colleagues ask you how to do. That expertise is skill fuel.
  - 自分が得意な繰り返し作業を1つ選びます——同僚から「どうやってるの？」と聞かれるアレです。その熟練こそスキルの燃料。
- [ ] Write its SKILL.md on paper or in notes: a name, a one-line description (“Use when…”), then the steps as you’d explain them to a smart new colleague.
  - 紙かメモアプリにSKILL.mdを書きます：名前、1行の説明（「〜のときに使う」）、そして優秀な新人に説明するつもりで手順を。
- [ ] Add one “always” rule and one “never” rule — the guardrails only an expert like you would know.
  - 「必ず」ルールと「禁止」ルールを1つずつ追加。あなたのような熟練者にしか書けないガードレールです。
- [ ] Keep it — in the workshop, turning this sketch into a real working skill is a 15-minute job. You’ll be the first in your team with a personal skill.
  - 大切に保管を。ワークショップでこのメモを本物のスキルにするのは15分仕事。チーム初の「マイスキル」保有者になれます。

**You’re done when…** A named skill with a trigger, steps, and guardrails exists on paper. You just did real knowledge engineering — the exact thing the Copilot Spaces exercise was rehearsing.
**完了の目安…** 名前・発動条件・手順・ガードレールを備えたスキルが紙の上に誕生。これぞ本物のナレッジエンジニアリング——Copilot Spaces演習で予行演習していたことの本番です。

> 🚦 Street smart #5 — MCP is a USB port for your agent: wonderful, and worth the same caution as any USB stick. Only plug in servers you trust.
> 🚦 街の歩き方 その5 — MCPはエージェントのUSBポート。素晴らしい反面、USBメモリと同じ用心を。信頼できるサーバーだけを接続しましょう。

## Today’s study materials / 今日の教材

| | Resource / 教材 | Type / 種別 | Time / 時間 |
|---|---|---|---|
| ⭐ | [What is the Model Context Protocol? — official site](https://modelcontextprotocol.io/)<br/>Model Context Protocol（MCP）とは — 公式サイト | Docs / ドキュメント | 8 min |
| ⭐ | [MCP vs API: why traditional APIs are failing AI agents — Google Cloud Tech](https://www.youtube.com/watch?v=185XGEMefgc)<br/>MCP vs API：従来のAPIがAIエージェントに向かない理由 — Google Cloud Tech | Video / 動画 | 13 min |
|  | [Agent Skills — the open standard](https://agentskills.io/)<br/>Agent Skills — オープン標準 | Docs / ドキュメント | 10 min |
| ⭐ | [Claude Code 101 — Claude Academy (free certificate)](https://academy.claude.com/courses/claude-code-101)<br/>Claude Code 101 — Claude Academy（無料修了証つき） | Course / コース | 60 min |
|  | [GitHub Skills catalog — keep learning](https://learn.github.com/skills)<br/>GitHub Skillsカタログ — 学びを続ける | Hands-on / 演習 | 10 min |

- **What is the Model Context Protocol? — official site** — The official intro with the famous analogy: MCP is a USB-C port for AI — one standard plug that connects your agent to calendars, databases, and design tools.
  - 有名な例えで学ぶ公式入門：「MCPはAIのUSB-Cポート」。1つの標準規格で、エージェントをカレンダーやデータベース、デザインツールにつなげます。
- **MCP vs API: why traditional APIs are failing AI agents — Google Cloud Tech** — Why agents need a different kind of plug than traditional software — with real examples of agents connecting to Gmail, Notion, and Jira without custom code.
  - なぜエージェントには従来と違う「接続口」が必要なのか。GmailやNotion、Jiraへコードなしでつながる実例つきで解説します。
- **Agent Skills — the open standard** — A skill is just a folder with an instruction file — and the same skill works in Claude Code, Copilot, and 20+ other tools. This is how your know-how becomes a shared team asset.
  - スキルの正体は「指示ファイル入りのフォルダ」。同じスキルがClaude CodeでもCopilotでも20以上のツールで動きます。あなたのノウハウをチーム資産に変える仕組みです。
- **Claude Code 101 — Claude Academy (free certificate)** — The official 1-hour course: 12 short lessons covering everything from this week — the loop, CLAUDE.md, context, skills, subagents, MCP — plus a quiz and a certificate to show off.
  - 公式の1時間コース。今週学んだ内容（ループ、CLAUDE.md、コンテキスト、スキル、サブエージェント、MCP）を12レッスンで総復習。クイズと自慢できる修了証つきです。
- **GitHub Skills catalog — keep learning** — The menu of free, hands-on GitHub exercises for after the workshop: MCP with Copilot, customizing Copilot, working with the coding agent, and more.
  - ワークショップ後も学び続けるための無料ハンズオン演習カタログ。CopilotでのMCP活用、Copilotのカスタマイズ、コーディングエージェントなど盛りだくさん。

## Checkpoint quiz — 5 questions / チェックポイント・クイズ — 5問

**Q1. MCP is best described as…**
**MCPを最もよく表すのは…**
1. A new AI model from Google / Google製の新しいAIモデル
2. An open standard that connects AI tools to outside systems — a USB-C port for AI / AIツールを外部システムにつなぐオープン標準——AIのUSB-Cポート
3. A programming language for agents / エージェント用プログラミング言語
4. A paid plugin marketplace / 有料プラグインストア
<details><summary>Answer / 答え</summary>

**2.** One standard plug instead of custom cables for every AI-to-system connection. Servers are the devices; your agent is the laptop.

AIとシステムの接続ごとに特注ケーブルを作る時代は終わり、標準プラグ1つに。サーバーがデバイスで、エージェントがノートPCです。
</details>

**Q2. The USB analogy carries a safety rule with it:**
**USBの例えが運んでくる安全ルールとは？**
1. Only use MCP on Fridays / MCPは金曜日だけ使う
2. Only plug in servers from sources you trust / 信頼できる提供元のサーバーだけを接続する
3. Never use more than one server / サーバーは1つまでしか使わない
4. MCP is completely risk-free / MCPは完全にリスクフリー
<details><summary>Answer / 答え</summary>

**2.** A found-on-the-street USB stick and an unknown MCP server deserve the same treatment. Trust the source, or don’t plug it in — and let IT bless the work list.

道で拾ったUSBメモリと素性不明のMCPサーバーの扱いは同じ。提供元を信頼できないなら挿さない——職場ではIT部門の承認リストを。
</details>

**Q3. A skill is, physically…**
**スキルの物理的な正体は…**
1. A trained mini-AI model / 学習済みのミニAIモデル
2. A folder with a plain-language instruction file / 平易な言葉の指示ファイルが入ったフォルダ
3. A browser extension / ブラウザ拡張機能
4. A subscription feature / サブスクリプション機能
<details><summary>Answer / 答え</summary>

**2.** Just a folder with SKILL.md — which is exactly why non-engineers can read, write, and improve them. Your process knowledge is the hard part; the format is trivial.

SKILL.md入りのフォルダ、それだけ。だからこそ非エンジニアが読めて、書けて、改善できます。難しいのは業務知識のほうで、形式は簡単なのです。
</details>

**Q4. Why can a team pile up dozens of skills without slowing the AI down?**
**チームが数十のスキルを溜めてもAIが遅くならない理由は？**
1. Skills are stored in the cloud / スキルはクラウド保存だから
2. Progressive disclosure: only one-line descriptions load until a task matches / 段階的開示：タスクが合致するまで1行説明しか読み込まれないから
3. The AI reads faster every month / AIの読む速度が毎月上がるから
4. Skills expire after 30 days / スキルは30日で失効するから
<details><summary>Answer / 答え</summary>

**2.** The desk stays clean: a shelf of one-line labels, and the full recipe comes down only when needed. Dozens of skills, almost zero cost.

デスクは散らからない仕組み：普段は1行ラベルの棚だけで、必要な瞬間にだけレシピ全文が降りてきます。数十のスキルでもコストはほぼゼロ。
</details>

**Q5. The best hackathon team member is…**
**ハッカソンで最高のチームメンバーとは…**
1. Whoever has the most coding experience / コーディング経験が最も長い人
2. Whoever brings a problem they deeply understand, a spec, and the habit of verifying / 深く理解した課題と仕様書、そして検証の習慣を持ち込む人
3. Whoever types fastest / タイピングが最速の人
4. Whoever stays up latest / 一番遅くまで起きていられる人
<details><summary>Answer / 答え</summary>

**2.** The bottleneck moved from writing code to describing and verifying what you actually want. That’s domain expertise + this week’s habits — that’s you. 🚀

ボトルネックは「コードを書くこと」から「望むものを言語化し、検証すること」へ移りました。業務知識×今週の習慣——つまり、あなたです。🚀
</details>

## 🚉 Station summary / 駅のまとめ

MCP is the USB-C port that plugs your agent into real systems — one standard, both your tools, one rule (trust the source). Skills turn your best know-how into readable, reusable recipe cards that work across Claude Code, Copilot, and beyond, staying free until needed via progressive disclosure. You leave with a problem, a spec, a skill sketch, and a pitch. The hackathon bottleneck is describing and verifying — your home turf. Ready for launch. 🚀

MCPはエージェントを実システムにつなぐUSB-Cポート——標準は1つ、両ツール対応、ルールも1つ（提供元を信頼できるか）。スキルはあなたのノウハウを、読める・再利用できるレシピカードに変え、Claude CodeでもCopilotでも動き、段階的開示で必要になるまでコストゼロ。手元には課題・仕様書・スキル設計・ピッチが揃いました。ハッカソンのボトルネックは言語化と検証——あなたのホームグラウンドです。出発進行。🚀

## 🎁 Hackathon souvenir / ハッカソンへのお土産

Souvenir: your skill sketch + a 3-minute pitch outline. Then copy your progress passport and send it to your facilitator. See you at the workshop!

お土産：スキルの設計メモと3分ピッチの構成案。最後に進捗パスポートをコピーしてファシリテーターへ送信。ワークショップで会いましょう！


---





# Appendix: answer key / 解答一覧

(For print readers — on-screen readers can use the fold-out answers.)

- Day 1 W1: 2
- Day 1 W2: 3
- Day 1 W3: 3
- Day 1 Q1: 2
- Day 1 Q2: 3
- Day 1 Q3: 2
- Day 1 Q4: 2
- Day 1 Q5: 2
- Day 2 W1: 2
- Day 2 W2: 2
- Day 2 W3: 2
- Day 2 Q1: 3
- Day 2 Q2: 2
- Day 2 Q3: 2
- Day 2 Q4: 2
- Day 2 Q5: 2
- Day 3 W1: 2
- Day 3 W2: 3
- Day 3 W3: 2
- Day 3 Q1: 2
- Day 3 Q2: 2
- Day 3 Q3: 2
- Day 3 Q4: 2
- Day 3 Q5: 1
- Day 4 W1: 2
- Day 4 W2: 2
- Day 4 W3: 2
- Day 4 Q1: 2
- Day 4 Q2: 2
- Day 4 Q3: 2
- Day 4 Q4: 3
- Day 4 Q5: 2
- Day 5 W1: 2
- Day 5 W2: 2
- Day 5 W3: 2
- Day 5 Q1: 2
- Day 5 Q2: 2
- Day 5 Q3: 2
- Day 5 Q4: 2
- Day 5 Q5: 2
- Street S1: green
- Street S2: red
- Street S3: yellow
- Street S4: yellow
- Street S5: red
- Street S6: green
