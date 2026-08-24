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
