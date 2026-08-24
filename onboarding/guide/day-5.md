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
