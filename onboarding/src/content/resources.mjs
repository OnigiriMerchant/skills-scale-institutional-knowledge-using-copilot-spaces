// Curated resource cards. All URLs verified August 2026.
// track: 'core' (inside the 10h) | 'levelup' (optional deep-dive)
// level: 1 beginner-friendly, 2 comfortable, 3 stretch · day: 1-5, 0 = level-up track

export const resources = [
  // ── Day 1 ──────────────────────────────────────────────────────────
  {
    id: 'res-3b1b-llm', day: 1, track: 'core', top: true,
    url: 'https://www.3blue1brown.com/lessons/mini-llm',
    title: { en: 'Large Language Models explained briefly — 3Blue1Brown', ja: '大規模言語モデルをやさしく解説 — 3Blue1Brown' },
    format: 'video', minutes: 9, level: 1,
    why: {
      en: 'The single best 9 minutes on how LLMs actually work: prediction, training, and why they sometimes make things up. No math, all pictures.',
      ja: 'LLMの仕組み（予測・学習・なぜ時々でたらめを言うのか）を学べる最高の9分間。数式なし、図解だけで理解できます。',
    },
  },
  {
    id: 'res-gct-agents', day: 1, track: 'core', top: true,
    url: 'https://www.youtube.com/watch?v=Zqno_vux6d8',
    title: { en: 'AI agents explained: build your first agent in 8 minutes — Google Cloud Tech', ja: 'AIエージェント入門：8分で最初のエージェントを作る — Google Cloud Tech' },
    format: 'video', minutes: 9, level: 1,
    why: {
      en: 'Shows the leap from “answers questions” to “decides and acts.” Watch for the ideas — the coding demo uses Google’s toolkit, but the logic applies to Copilot and Claude Code too.',
      ja: '「質問に答えるAI」から「判断して行動するAI」への飛躍がわかります。デモはGoogle製ツールですが、考え方はCopilotやClaude Codeにもそのまま通用します。',
    },
  },
  {
    id: 'res-karpathy', day: 1, track: 'core', top: false,
    url: 'https://www.youtube.com/watch?v=LCEmiRjPEtQ',
    title: { en: 'Software Is Changing (Again) — Andrej Karpathy', ja: 'ソフトウェアは（再び）変わる — Andrej Karpathy' },
    format: 'video', minutes: 40, level: 1,
    why: {
      en: 'A famous AI researcher argues that plain English is the new programming language — literally a case for why YOU can now build software. Great motivation with your evening tea.',
      ja: '著名なAI研究者が「英語（自然言語）こそ新しいプログラミング言語だ」と語る講演。まさに「あなたにもソフトウェアが作れる」根拠です。夜のお茶のお供にどうぞ。',
    },
  },
  {
    id: 'res-how-cc-works', day: 1, track: 'core', top: true,
    url: 'https://code.claude.com/docs/en/how-claude-code-works',
    title: { en: 'How Claude Code works — official docs', ja: 'Claude Codeの仕組み — 公式ドキュメント' },
    format: 'doc', minutes: 20, level: 1,
    why: {
      en: 'The clearest plain-language tour of the agent loop: gather context → take action → verify. Explains what the “model” vs the “harness” vs “tools” are — with diagrams.',
      ja: 'エージェントループ（情報収集→行動→検証）を最も平易に解説した公式ページ。「モデル」「ハーネス」「ツール」の違いが図解でわかります。',
    },
  },

  // ── Day 2 ──────────────────────────────────────────────────────────
  {
    id: 'res-prompt-2026', day: 2, track: 'core', top: true,
    url: 'https://claude.com/blog/best-practices-for-prompt-engineering',
    title: { en: 'Best practices for prompt engineering for 2026 — Anthropic', ja: '2026年版プロンプトエンジニアリングのベストプラクティス — Anthropic' },
    format: 'article', minutes: 20, level: 1,
    why: {
      en: 'The up-to-date guide. Core rules: be explicit, explain why, be specific, show examples. Also retires older advice you may find in 2023-era blog posts.',
      ja: '最新版のプロンプト指南書。「明確に・理由を添えて・具体的に・例を見せる」の4原則に加え、古い記事に残る時代遅れのテクニックも整理してくれます。',
    },
  },
  {
    id: 'res-gct-context', day: 2, track: 'core', top: true,
    url: 'https://www.youtube.com/watch?v=BBPQYtR7oUk',
    title: { en: 'Context engineering vs prompt engineering — Google Cloud Tech', ja: 'コンテキストエンジニアリング vs プロンプトエンジニアリング — Google Cloud Tech' },
    format: 'video', minutes: 10, level: 1,
    why: {
      en: 'Why writing bigger prompts won’t fix your AI — and what to do instead. Bridges today’s two halves: how you ask, and what the AI can see.',
      ja: '「プロンプトを長くしても解決しない理由」と、その代わりにやるべきこと。「どう頼むか」と「AIに何を見せるか」という今日の2つのテーマをつなぐ動画です。',
    },
  },
  {
    id: 'res-anthropic-context', day: 2, track: 'core', top: false,
    url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
    title: { en: 'Effective context engineering for AI agents — Anthropic', ja: 'AIエージェントのための効果的なコンテキストエンジニアリング — Anthropic' },
    format: 'article', minutes: 25, level: 2,
    why: {
      en: 'The essay that named the discipline. Introduces “context rot” — why long sessions degrade — and the fixes: compaction, note-taking, splitting work.',
      ja: 'この分野を定義した記事。セッションが長くなると精度が落ちる「コンテキストの劣化（context rot）」と、その対策（圧縮・メモ書き・作業分割）を解説します。',
    },
  },
  {
    id: 'res-copilot-prompt', day: 2, track: 'core', top: false,
    url: 'https://docs.github.com/en/copilot/concepts/prompt-engineering-for-copilot-chat',
    title: { en: 'Prompt engineering for Copilot Chat — GitHub Docs', ja: 'Copilot Chatのプロンプトエンジニアリング — GitHub Docs' },
    format: 'doc', minutes: 10, level: 1,
    why: {
      en: 'Copilot-specific habits: start general then get specific, give examples, break big asks into steps, and keep your chat history tidy.',
      ja: 'Copilot特有のコツ集。「大枠から具体へ」「例を示す」「大きな依頼は分割」「チャット履歴を整理」など、すぐ使える習慣が学べます。',
    },
  },
  {
    id: 'res-vscode-custom', day: 2, track: 'core', top: false,
    url: 'https://code.visualstudio.com/docs/agent-customization/custom-instructions',
    title: { en: 'Custom instructions in VS Code — official docs', ja: 'VS Codeのカスタム指示 — 公式ドキュメント' },
    format: 'doc', minutes: 15, level: 2,
    why: {
      en: 'How to give Copilot standing instructions it applies to every request — including reading the same CLAUDE.md file Claude Code uses. One file, both tools.',
      ja: 'Copilotに毎回自動で適用される「常設の指示」を与える方法。Claude Codeと同じCLAUDE.mdも読んでくれるので、1つのファイルで両ツールに効きます。',
    },
  },
  {
    id: 'res-spaces-exercise', day: 2, track: 'core', top: false,
    url: 'https://github.com/skills/scale-institutional-knowledge-using-copilot-spaces',
    title: { en: 'GitHub Skills: Scale institutional knowledge using Copilot Spaces', ja: 'GitHub Skills演習：Copilot Spacesでナレッジを共有する' },
    format: 'exercise', minutes: 30, level: 1,
    why: {
      en: 'A guided exercise where you feed a team’s process documents into a Copilot Space and watch it answer like a veteran colleague. All in the browser, no installs.',
      ja: 'チームの業務文書をCopilot Spaceに取り込み、ベテラン社員のように答えさせる体験演習。ブラウザだけで完結し、インストール不要です。',
    },
  },

  // ── Day 3 ──────────────────────────────────────────────────────────
  {
    id: 'res-willison-vibe', day: 3, track: 'core', top: true,
    url: 'https://simonwillison.net/2025/Mar/19/vibe-coding/',
    title: { en: 'Not all AI-assisted programming is vibe coding — Simon Willison', ja: 'AI支援プログラミングのすべてがバイブコーディングではない — Simon Willison' },
    format: 'article', minutes: 10, level: 1,
    why: {
      en: 'The essay that defined “vibe coding”: building software without reading the code. Fun, fair, and clear about when that’s fine — and when it isn’t.',
      ja: '「バイブコーディング＝コードを読まずにソフトを作ること」を定義した記事。それが許される場面と危ない場面を、ユーモアを交えて明快に語ります。',
    },
  },
  {
    id: 'res-willison-2026', day: 3, track: 'core', top: false,
    url: 'https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering/',
    title: { en: 'Vibe coding and agentic engineering are getting closer — Simon Willison', ja: 'バイブコーディングとエージェンティックエンジニアリングの接近 — Simon Willison' },
    format: 'article', minutes: 10, level: 1,
    why: {
      en: 'The 2026 follow-up: tools got so reliable the line blurred — and the hard part moved upstream, to describing what you actually want. (That’s your superpower.)',
      ja: '2026年の続編。ツールの信頼性が上がって境界線は曖昧になり、難所は「何を作りたいかを言語化すること」に移りました。それこそ皆さんの得意分野です。',
    },
  },
  {
    id: 'res-cc-quickstart', day: 3, track: 'core', top: true,
    url: 'https://code.claude.com/docs/en/quickstart',
    title: { en: 'Claude Code quickstart — official docs', ja: 'Claude Codeクイックスタート — 公式ドキュメント' },
    format: 'doc', minutes: 20, level: 1,
    why: {
      en: 'The 8-step first session: install, log in, ask about a project, make a change, let it drive git. Read it now; do it when your tools arrive.',
      ja: '初回セッションの8ステップ（インストール→ログイン→質問→変更→gitまで）。今は読むだけでOK、ツールが揃ったら実践しましょう。',
    },
  },
  {
    id: 'res-terminal', day: 3, track: 'core', top: false,
    url: 'https://code.claude.com/docs/en/terminal-guide',
    title: { en: 'Never used a terminal? Start here — official guide', ja: 'ターミナルが初めての方へ — 公式ガイド' },
    format: 'doc', minutes: 15, level: 1,
    why: {
      en: 'A gentle, judgment-free intro to the black window with the blinking cursor. Ten minutes here removes 90% of day-one anxiety.',
      ja: '黒い画面と点滅カーソルへの、やさしく安心な入門。ここに10分使うだけで、初日の不安の9割が消えます。',
    },
  },
  {
    id: 'res-vscode-models', day: 3, track: 'core', top: false,
    url: 'https://code.visualstudio.com/docs/agent-customization/language-models',
    title: { en: 'AI language models in VS Code — official docs', ja: 'VS CodeのAI言語モデル — 公式ドキュメント' },
    format: 'doc', minutes: 10, level: 2,
    why: {
      en: 'What the model picker in Copilot actually does, what “Auto” chooses for you, and when switching models is worth it.',
      ja: 'Copilotのモデル選択メニューの意味、「Auto」が何を選んでいるのか、モデルを切り替える価値がある場面がわかります。',
    },
  },
  {
    id: 'res-gh-skills-copilot', day: 3, track: 'core', top: false,
    url: 'https://github.com/skills/getting-started-with-github-copilot',
    title: { en: 'GitHub Skills: Getting started with GitHub Copilot', ja: 'GitHub Skills演習：GitHub Copilot入門' },
    format: 'exercise', minutes: 60, level: 1,
    why: {
      en: 'Hands-on in a browser-based VS Code (Codespace) — nothing to install. You’ll chat with Copilot, generate code, and open your first pull request.',
      ja: 'ブラウザ版VS Code（Codespace）で行うハンズオン。インストール不要でCopilotとの対話、コード生成、初めてのプルリクエストまで体験できます。',
    },
  },

  // ── Day 4 ──────────────────────────────────────────────────────────
  {
    id: 'res-cc-best', day: 4, track: 'core', top: true,
    url: 'https://code.claude.com/docs/en/best-practices',
    title: { en: 'Best practices for Claude Code — official docs', ja: 'Claude Codeベストプラクティス — 公式ドキュメント' },
    format: 'doc', minutes: 40, level: 2,
    why: {
      en: 'The playbook. If you read only two sections, read “Avoid common failure patterns” and “Let Claude interview you” — both will save you hours in the hackathon.',
      ja: '決定版プレイブック。時間がなければ「よくある失敗パターン」と「Claudeにインタビューさせる」の2節だけでも。ハッカソンで数時間の節約になります。',
    },
  },
  {
    id: 'res-speckit', day: 4, track: 'core', top: false,
    url: 'https://github.github.io/spec-kit/',
    title: { en: 'Spec-driven development — GitHub Spec Kit docs', ja: '仕様駆動開発（SDD） — GitHub Spec Kitドキュメント' },
    format: 'doc', minutes: 20, level: 2,
    why: {
      en: 'The idea in one line: write the spec first, and the spec becomes the source of truth the AI builds from. Read for the concept — the tool itself is optional.',
      ja: '要点は一行：「先に仕様を書けば、仕様がAIの拠り所になる」。考え方を学ぶための読み物で、ツール自体の導入は任意です。',
    },
  },
  {
    id: 'res-subagents-doc', day: 4, track: 'core', top: false,
    url: 'https://code.claude.com/docs/en/sub-agents',
    title: { en: 'Subagents — official docs', ja: 'サブエージェント — 公式ドキュメント' },
    format: 'doc', minutes: 10, level: 2,
    why: {
      en: 'What a subagent is (a helper with its own fresh memory), why that keeps your main session sharp, and the one-liner to use one today.',
      ja: 'サブエージェント（独立した記憶を持つアシスタント）とは何か、なぜ本体のセッションが鈍らないのか、今日から使える一言の頼み方まで。',
    },
  },

  // ── Day 5 ──────────────────────────────────────────────────────────
  {
    id: 'res-mcp-intro', day: 5, track: 'core', top: true,
    url: 'https://modelcontextprotocol.io/',
    title: { en: 'What is the Model Context Protocol? — official site', ja: 'Model Context Protocol（MCP）とは — 公式サイト' },
    format: 'doc', minutes: 8, level: 1,
    why: {
      en: 'The official intro with the famous analogy: MCP is a USB-C port for AI — one standard plug that connects your agent to calendars, databases, and design tools.',
      ja: '有名な例えで学ぶ公式入門：「MCPはAIのUSB-Cポート」。1つの標準規格で、エージェントをカレンダーやデータベース、デザインツールにつなげます。',
    },
  },
  {
    id: 'res-gct-mcp', day: 5, track: 'core', top: true,
    url: 'https://www.youtube.com/watch?v=185XGEMefgc',
    title: { en: 'MCP vs API: why traditional APIs are failing AI agents — Google Cloud Tech', ja: 'MCP vs API：従来のAPIがAIエージェントに向かない理由 — Google Cloud Tech' },
    format: 'video', minutes: 13, level: 1,
    why: {
      en: 'Why agents need a different kind of plug than traditional software — with real examples of agents connecting to Gmail, Notion, and Jira without custom code.',
      ja: 'なぜエージェントには従来と違う「接続口」が必要なのか。GmailやNotion、Jiraへコードなしでつながる実例つきで解説します。',
    },
  },
  {
    id: 'res-agentskills', day: 5, track: 'core', top: false,
    url: 'https://agentskills.io/',
    title: { en: 'Agent Skills — the open standard', ja: 'Agent Skills — オープン標準' },
    format: 'doc', minutes: 10, level: 2,
    why: {
      en: 'A skill is just a folder with an instruction file — and the same skill works in Claude Code, Copilot, and 20+ other tools. This is how your know-how becomes a shared team asset.',
      ja: 'スキルの正体は「指示ファイル入りのフォルダ」。同じスキルがClaude CodeでもCopilotでも20以上のツールで動きます。あなたのノウハウをチーム資産に変える仕組みです。',
    },
  },
  {
    id: 'res-cc101', day: 5, track: 'core', top: true,
    url: 'https://academy.claude.com/courses/claude-code-101',
    title: { en: 'Claude Code 101 — Claude Academy (free certificate)', ja: 'Claude Code 101 — Claude Academy（無料修了証つき）' },
    format: 'course', minutes: 60, level: 1,
    why: {
      en: 'The official 1-hour course: 12 short lessons covering everything from this week — the loop, CLAUDE.md, context, skills, subagents, MCP — plus a quiz and a certificate to show off.',
      ja: '公式の1時間コース。今週学んだ内容（ループ、CLAUDE.md、コンテキスト、スキル、サブエージェント、MCP）を12レッスンで総復習。クイズと自慢できる修了証つきです。',
    },
  },
  {
    id: 'res-gh-skills-catalog', day: 5, track: 'core', top: false,
    url: 'https://learn.github.com/skills',
    title: { en: 'GitHub Skills catalog — keep learning', ja: 'GitHub Skillsカタログ — 学びを続ける' },
    format: 'exercise', minutes: 10, level: 1,
    why: {
      en: 'The menu of free, hands-on GitHub exercises for after the workshop: MCP with Copilot, customizing Copilot, working with the coding agent, and more.',
      ja: 'ワークショップ後も学び続けるための無料ハンズオン演習カタログ。CopilotでのMCP活用、Copilotのカスタマイズ、コーディングエージェントなど盛りだくさん。',
    },
  },

  // ── Level-Up track (optional deep-dives) ───────────────────────────
  {
    id: 'res-lu-skills', day: 0, track: 'levelup', top: true,
    url: 'https://academy.claude.com/courses/introduction-to-agent-skills',
    title: { en: 'Introduction to agent skills — Claude Academy', ja: 'エージェントスキル入門 — Claude Academy' },
    format: 'course', minutes: 60, level: 2,
    why: {
      en: 'From using skills to building and sharing them across a team — the standardization superpower. The course that turns your best prompt into a reusable tool.',
      ja: 'スキルを「使う」から「作って配る」へ。あなたの最高のプロンプトを、チームで再利用できるツールに変える講座です。標準化の必殺技。',
    },
  },
  {
    id: 'res-lu-subagents', day: 0, track: 'levelup', top: true,
    url: 'https://academy.claude.com/courses/introduction-to-subagents',
    title: { en: 'Introduction to subagents — Claude Academy', ja: 'サブエージェント入門 — Claude Academy' },
    format: 'course', minutes: 45, level: 2,
    why: {
      en: 'Create specialized helpers with their own memory and tools — and learn when NOT to use them. 4 lessons, 45 minutes.',
      ja: '専用の記憶とツールを持つ特化型アシスタントの作り方と、「使うべきでない場面」の見極め方。4レッスン・45分。',
    },
  },
  {
    id: 'res-lu-skill-tuts', day: 0, track: 'levelup', top: false,
    url: 'https://academy.claude.com/tutorials',
    title: { en: 'Skill mini-tutorials (3–4 min each) — Claude Academy', ja: 'スキルのミニチュートリアル（各3〜4分） — Claude Academy' },
    format: 'article', minutes: 20, level: 2,
    why: {
      en: 'Six bite-size written tutorials: what skills are, creating your first one, multi-file skills, sharing, troubleshooting. Perfect coffee-break reading.',
      ja: '「スキルとは」「最初のスキル作成」「複数ファイル構成」「共有」「トラブル対応」など、一口サイズの読み物6本。コーヒー休憩のお供に最適。',
    },
  },
  {
    id: 'res-lu-intro-github', day: 0, track: 'levelup', top: false,
    url: 'https://github.com/skills/introduction-to-github',
    title: { en: 'GitHub Skills: Introduction to GitHub', ja: 'GitHub Skills演習：GitHub入門' },
    format: 'exercise', minutes: 60, level: 1,
    why: {
      en: 'Never touched GitHub? This no-prerequisites exercise teaches branch, commit, and pull request by doing — entirely in the browser.',
      ja: 'GitHubが完全に初めての方へ。前提知識ゼロで、ブランチ・コミット・プルリクエストを実際に手を動かして学べるブラウザ演習です。',
    },
  },
];
