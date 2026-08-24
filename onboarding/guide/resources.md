# 🔗 All resources / 全教材リスト

Every card says why it’s worth your time. Links open in a new tab. If a link is blocked on your network, the summary on the card carries the key idea.

それぞれのカードに「なぜ読む価値があるか」を記載しています。リンクは新しいタブで開きます。社内ネットワークでリンクが開けない場合も、カードの要約で要点がわかります。

## Day 1 — What am I actually working with? / この相棒は、いったい何者？

- ⭐ [Large Language Models explained briefly — 3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm) · Video · 9 min
  - 大規模言語モデルをやさしく解説 — 3Blue1Brown
  - The single best 9 minutes on how LLMs actually work: prediction, training, and why they sometimes make things up. No math, all pictures.
  - LLMの仕組み（予測・学習・なぜ時々でたらめを言うのか）を学べる最高の9分間。数式なし、図解だけで理解できます。
- ⭐ [AI agents explained: build your first agent in 8 minutes — Google Cloud Tech](https://www.youtube.com/watch?v=Zqno_vux6d8) · Video · 9 min
  - AIエージェント入門：8分で最初のエージェントを作る — Google Cloud Tech
  - Shows the leap from “answers questions” to “decides and acts.” Watch for the ideas — the coding demo uses Google’s toolkit, but the logic applies to Copilot and Claude Code too.
  - 「質問に答えるAI」から「判断して行動するAI」への飛躍がわかります。デモはGoogle製ツールですが、考え方はCopilotやClaude Codeにもそのまま通用します。
- [Software Is Changing (Again) — Andrej Karpathy](https://www.youtube.com/watch?v=LCEmiRjPEtQ) · Video · 40 min
  - ソフトウェアは（再び）変わる — Andrej Karpathy
  - A famous AI researcher argues that plain English is the new programming language — literally a case for why YOU can now build software. Great motivation with your evening tea.
  - 著名なAI研究者が「英語（自然言語）こそ新しいプログラミング言語だ」と語る講演。まさに「あなたにもソフトウェアが作れる」根拠です。夜のお茶のお供にどうぞ。
- ⭐ [How Claude Code works — official docs](https://code.claude.com/docs/en/how-claude-code-works) · Docs · 20 min
  - Claude Codeの仕組み — 公式ドキュメント
  - The clearest plain-language tour of the agent loop: gather context → take action → verify. Explains what the “model” vs the “harness” vs “tools” are — with diagrams.
  - エージェントループ（情報収集→行動→検証）を最も平易に解説した公式ページ。「モデル」「ハーネス」「ツール」の違いが図解でわかります。

## Day 2 — Talking to it well / 上手な頼み方

- ⭐ [Best practices for prompt engineering for 2026 — Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering) · Article · 20 min
  - 2026年版プロンプトエンジニアリングのベストプラクティス — Anthropic
  - The up-to-date guide. Core rules: be explicit, explain why, be specific, show examples. Also retires older advice you may find in 2023-era blog posts.
  - 最新版のプロンプト指南書。「明確に・理由を添えて・具体的に・例を見せる」の4原則に加え、古い記事に残る時代遅れのテクニックも整理してくれます。
- ⭐ [Context engineering vs prompt engineering — Google Cloud Tech](https://www.youtube.com/watch?v=BBPQYtR7oUk) · Video · 10 min
  - コンテキストエンジニアリング vs プロンプトエンジニアリング — Google Cloud Tech
  - Why writing bigger prompts won’t fix your AI — and what to do instead. Bridges today’s two halves: how you ask, and what the AI can see.
  - 「プロンプトを長くしても解決しない理由」と、その代わりにやるべきこと。「どう頼むか」と「AIに何を見せるか」という今日の2つのテーマをつなぐ動画です。
- [Effective context engineering for AI agents — Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · Article · 25 min
  - AIエージェントのための効果的なコンテキストエンジニアリング — Anthropic
  - The essay that named the discipline. Introduces “context rot” — why long sessions degrade — and the fixes: compaction, note-taking, splitting work.
  - この分野を定義した記事。セッションが長くなると精度が落ちる「コンテキストの劣化（context rot）」と、その対策（圧縮・メモ書き・作業分割）を解説します。
- [Prompt engineering for Copilot Chat — GitHub Docs](https://docs.github.com/en/copilot/concepts/prompt-engineering-for-copilot-chat) · Docs · 10 min
  - Copilot Chatのプロンプトエンジニアリング — GitHub Docs
  - Copilot-specific habits: start general then get specific, give examples, break big asks into steps, and keep your chat history tidy.
  - Copilot特有のコツ集。「大枠から具体へ」「例を示す」「大きな依頼は分割」「チャット履歴を整理」など、すぐ使える習慣が学べます。
- [Custom instructions in VS Code — official docs](https://code.visualstudio.com/docs/agent-customization/custom-instructions) · Docs · 15 min
  - VS Codeのカスタム指示 — 公式ドキュメント
  - How to give Copilot standing instructions it applies to every request — including reading the same CLAUDE.md file Claude Code uses. One file, both tools.
  - Copilotに毎回自動で適用される「常設の指示」を与える方法。Claude Codeと同じCLAUDE.mdも読んでくれるので、1つのファイルで両ツールに効きます。
- [GitHub Skills: Scale institutional knowledge using Copilot Spaces](https://github.com/skills/scale-institutional-knowledge-using-copilot-spaces) · Hands-on · 30 min
  - GitHub Skills演習：Copilot Spacesでナレッジを共有する
  - A guided exercise where you feed a team’s process documents into a Copilot Space and watch it answer like a veteran colleague. All in the browser, no installs.
  - チームの業務文書をCopilot Spaceに取り込み、ベテラン社員のように答えさせる体験演習。ブラウザだけで完結し、インストール不要です。

## Day 3 — Make a thing / 何かを作ってみる

- ⭐ [Not all AI-assisted programming is vibe coding — Simon Willison](https://simonwillison.net/2025/Mar/19/vibe-coding/) · Article · 10 min
  - AI支援プログラミングのすべてがバイブコーディングではない — Simon Willison
  - The essay that defined “vibe coding”: building software without reading the code. Fun, fair, and clear about when that’s fine — and when it isn’t.
  - 「バイブコーディング＝コードを読まずにソフトを作ること」を定義した記事。それが許される場面と危ない場面を、ユーモアを交えて明快に語ります。
- [Vibe coding and agentic engineering are getting closer — Simon Willison](https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering/) · Article · 10 min
  - バイブコーディングとエージェンティックエンジニアリングの接近 — Simon Willison
  - The 2026 follow-up: tools got so reliable the line blurred — and the hard part moved upstream, to describing what you actually want. (That’s your superpower.)
  - 2026年の続編。ツールの信頼性が上がって境界線は曖昧になり、難所は「何を作りたいかを言語化すること」に移りました。それこそ皆さんの得意分野です。
- ⭐ [Claude Code quickstart — official docs](https://code.claude.com/docs/en/quickstart) · Docs · 20 min
  - Claude Codeクイックスタート — 公式ドキュメント
  - The 8-step first session: install, log in, ask about a project, make a change, let it drive git. Read it now; do it when your tools arrive.
  - 初回セッションの8ステップ（インストール→ログイン→質問→変更→gitまで）。今は読むだけでOK、ツールが揃ったら実践しましょう。
- [Never used a terminal? Start here — official guide](https://code.claude.com/docs/en/terminal-guide) · Docs · 15 min
  - ターミナルが初めての方へ — 公式ガイド
  - A gentle, judgment-free intro to the black window with the blinking cursor. Ten minutes here removes 90% of day-one anxiety.
  - 黒い画面と点滅カーソルへの、やさしく安心な入門。ここに10分使うだけで、初日の不安の9割が消えます。
- [AI language models in VS Code — official docs](https://code.visualstudio.com/docs/agent-customization/language-models) · Docs · 10 min
  - VS CodeのAI言語モデル — 公式ドキュメント
  - What the model picker in Copilot actually does, what “Auto” chooses for you, and when switching models is worth it.
  - Copilotのモデル選択メニューの意味、「Auto」が何を選んでいるのか、モデルを切り替える価値がある場面がわかります。
- [GitHub Skills: Getting started with GitHub Copilot](https://github.com/skills/getting-started-with-github-copilot) · Hands-on · 60 min
  - GitHub Skills演習：GitHub Copilot入門
  - Hands-on in a browser-based VS Code (Codespace) — nothing to install. You’ll chat with Copilot, generate code, and open your first pull request.
  - ブラウザ版VS Code（Codespace）で行うハンズオン。インストール不要でCopilotとの対話、コード生成、初めてのプルリクエストまで体験できます。

## Day 4 — How do I know it’s right? / それ、本当に合ってる？

- ⭐ [Best practices for Claude Code — official docs](https://code.claude.com/docs/en/best-practices) · Docs · 40 min
  - Claude Codeベストプラクティス — 公式ドキュメント
  - The playbook. If you read only two sections, read “Avoid common failure patterns” and “Let Claude interview you” — both will save you hours in the hackathon.
  - 決定版プレイブック。時間がなければ「よくある失敗パターン」と「Claudeにインタビューさせる」の2節だけでも。ハッカソンで数時間の節約になります。
- [Spec-driven development — GitHub Spec Kit docs](https://github.github.io/spec-kit/) · Docs · 20 min
  - 仕様駆動開発（SDD） — GitHub Spec Kitドキュメント
  - The idea in one line: write the spec first, and the spec becomes the source of truth the AI builds from. Read for the concept — the tool itself is optional.
  - 要点は一行：「先に仕様を書けば、仕様がAIの拠り所になる」。考え方を学ぶための読み物で、ツール自体の導入は任意です。
- [Subagents — official docs](https://code.claude.com/docs/en/sub-agents) · Docs · 10 min
  - サブエージェント — 公式ドキュメント
  - What a subagent is (a helper with its own fresh memory), why that keeps your main session sharp, and the one-liner to use one today.
  - サブエージェント（独立した記憶を持つアシスタント）とは何か、なぜ本体のセッションが鈍らないのか、今日から使える一言の頼み方まで。

## Day 5 — Ready for launch 🚀 / 出発進行 🚀

- ⭐ [What is the Model Context Protocol? — official site](https://modelcontextprotocol.io/) · Docs · 8 min
  - Model Context Protocol（MCP）とは — 公式サイト
  - The official intro with the famous analogy: MCP is a USB-C port for AI — one standard plug that connects your agent to calendars, databases, and design tools.
  - 有名な例えで学ぶ公式入門：「MCPはAIのUSB-Cポート」。1つの標準規格で、エージェントをカレンダーやデータベース、デザインツールにつなげます。
- ⭐ [MCP vs API: why traditional APIs are failing AI agents — Google Cloud Tech](https://www.youtube.com/watch?v=185XGEMefgc) · Video · 13 min
  - MCP vs API：従来のAPIがAIエージェントに向かない理由 — Google Cloud Tech
  - Why agents need a different kind of plug than traditional software — with real examples of agents connecting to Gmail, Notion, and Jira without custom code.
  - なぜエージェントには従来と違う「接続口」が必要なのか。GmailやNotion、Jiraへコードなしでつながる実例つきで解説します。
- [Agent Skills — the open standard](https://agentskills.io/) · Docs · 10 min
  - Agent Skills — オープン標準
  - A skill is just a folder with an instruction file — and the same skill works in Claude Code, Copilot, and 20+ other tools. This is how your know-how becomes a shared team asset.
  - スキルの正体は「指示ファイル入りのフォルダ」。同じスキルがClaude CodeでもCopilotでも20以上のツールで動きます。あなたのノウハウをチーム資産に変える仕組みです。
- ⭐ [Claude Code 101 — Claude Academy (free certificate)](https://academy.claude.com/courses/claude-code-101) · Course · 60 min
  - Claude Code 101 — Claude Academy（無料修了証つき）
  - The official 1-hour course: 12 short lessons covering everything from this week — the loop, CLAUDE.md, context, skills, subagents, MCP — plus a quiz and a certificate to show off.
  - 公式の1時間コース。今週学んだ内容（ループ、CLAUDE.md、コンテキスト、スキル、サブエージェント、MCP）を12レッスンで総復習。クイズと自慢できる修了証つきです。
- [GitHub Skills catalog — keep learning](https://learn.github.com/skills) · Hands-on · 10 min
  - GitHub Skillsカタログ — 学びを続ける
  - The menu of free, hands-on GitHub exercises for after the workshop: MCP with Copilot, customizing Copilot, working with the coding agent, and more.
  - ワークショップ後も学び続けるための無料ハンズオン演習カタログ。CopilotでのMCP活用、Copilotのカスタマイズ、コーディングエージェントなど盛りだくさん。

## 🧗 Level-Up track / レベルアップ・トラック

Finished a day early? These optional deep-dives take you from “I understand skills and subagents” to “I can build them.” Perfect pre-reading for workshop week 1 — zero pressure, all bragging rights.

その日の学習が早く終わった方へ。スキルやサブエージェントを「理解した」から「作れる」へ引き上げる、任意の深掘りコースです。ワークショップ第1週の予習に最適。プレッシャーはゼロ、自慢する権利だけが手に入ります。

- ⭐ [Introduction to agent skills — Claude Academy](https://academy.claude.com/courses/introduction-to-agent-skills) · Course · 60 min
  - エージェントスキル入門 — Claude Academy
  - From using skills to building and sharing them across a team — the standardization superpower. The course that turns your best prompt into a reusable tool.
  - スキルを「使う」から「作って配る」へ。あなたの最高のプロンプトを、チームで再利用できるツールに変える講座です。標準化の必殺技。
- ⭐ [Introduction to subagents — Claude Academy](https://academy.claude.com/courses/introduction-to-subagents) · Course · 45 min
  - サブエージェント入門 — Claude Academy
  - Create specialized helpers with their own memory and tools — and learn when NOT to use them. 4 lessons, 45 minutes.
  - 専用の記憶とツールを持つ特化型アシスタントの作り方と、「使うべきでない場面」の見極め方。4レッスン・45分。
- [Skill mini-tutorials (3–4 min each) — Claude Academy](https://academy.claude.com/tutorials) · Article · 20 min
  - スキルのミニチュートリアル（各3〜4分） — Claude Academy
  - Six bite-size written tutorials: what skills are, creating your first one, multi-file skills, sharing, troubleshooting. Perfect coffee-break reading.
  - 「スキルとは」「最初のスキル作成」「複数ファイル構成」「共有」「トラブル対応」など、一口サイズの読み物6本。コーヒー休憩のお供に最適。
- [GitHub Skills: Introduction to GitHub](https://github.com/skills/introduction-to-github) · Hands-on · 60 min
  - GitHub Skills演習：GitHub入門
  - Never touched GitHub? This no-prerequisites exercise teaches branch, commit, and pull request by doing — entirely in the browser.
  - GitHubが完全に初めての方へ。前提知識ゼロで、ブランチ・コミット・プルリクエストを実際に手を動かして学べるブラウザ演習です。
