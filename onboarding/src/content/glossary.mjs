// Bilingual glossary. tier: 1 LLM basics · 2 Working with AI · 3 Agents · 4 Configuration · 5 Connect & care
// Definitions condensed from the official Claude platform & Claude Code glossaries.

export const glossary = [
  // ── Tier 1: LLM basics ─────────────────────────────────────────────
  { id: 'llm', tier: 1,
    term: { en: 'LLM (large language model)', ja: 'LLM（大規模言語モデル）' },
    def: {
      en: 'An AI model trained on vast amounts of text that can write, answer, summarize, and reason. Claude and the models behind Copilot are LLMs.',
      ja: '膨大なテキストで学習したAIモデル。文章作成・質問応答・要約・推論ができます。ClaudeもCopilotの中身もLLMです。',
    } },
  { id: 'token', tier: 1,
    term: { en: 'Token', ja: 'トークン' },
    def: {
      en: 'The small unit of text a model reads and writes — roughly 3–4 English characters. Everything the model sees and says is counted in tokens. Japanese text often uses more tokens per sentence.',
      ja: 'モデルが読み書きする最小単位。英語で約3〜4文字分です。モデルの入出力はすべてトークンで数えられ、日本語は英語より多くのトークンを使いがちです。',
    } },
  { id: 'context-window', tier: 1,
    term: { en: 'Context window', ja: 'コンテキストウィンドウ' },
    def: {
      en: 'The model’s working memory: everything it can “see” right now — your messages, files it read, its own replies. It’s big but finite, and quality drops as it fills.',
      ja: 'モデルの作業記憶。あなたのメッセージ、読み込んだファイル、モデル自身の返答など「今見えているすべて」です。大容量ですが有限で、埋まるほど精度が落ちます。',
    } },
  { id: 'hallucination', tier: 1,
    term: { en: 'Hallucination', ja: 'ハルシネーション（幻覚）' },
    def: {
      en: 'When a model states something false with total confidence — a made-up fact, citation, or software package name. The cure is verification, not trust.',
      ja: 'モデルが誤った内容を自信満々に述べること。存在しない事実・出典・ソフトウェア名を作り出すこともあります。対策は「信頼」ではなく「検証」です。',
    } },
  { id: 'inference', tier: 1,
    term: { en: 'Inference', ja: '推論（インファレンス）' },
    def: {
      en: 'The moment a trained model runs on your input and produces output. Training happened months ago in a datacenter; inference happens every time you press Enter.',
      ja: '学習済みモデルが入力を処理して出力を生む瞬間のこと。学習は過去にデータセンターで済んでおり、推論はEnterを押すたびに起きています。',
    } },
  { id: 'training', tier: 1,
    term: { en: 'Training vs prompting', ja: '学習とプロンプトの違い' },
    def: {
      en: 'Training bakes knowledge into the model (done by AI labs). Prompting supplies knowledge at the moment of use (done by you). You will do the second, never the first.',
      ja: '学習は知識をモデルに焼き込む工程（AI企業の仕事）。プロンプトは使う瞬間に知識を渡す行為（あなたの仕事）。皆さんが行うのは後者だけです。',
    } },
  { id: 'temperature', tier: 1,
    term: { en: 'Temperature', ja: '温度（Temperature）' },
    def: {
      en: 'A dial for randomness. High = more creative and varied; low = more predictable. Even at zero, output isn’t perfectly identical every time.',
      ja: 'ランダムさの調整つまみ。高いと創造的で多様に、低いと安定的になります。ゼロにしても毎回まったく同じ出力になるわけではありません。',
    } },
  { id: 'rag', tier: 1,
    term: { en: 'RAG (retrieval-augmented generation)', ja: 'RAG（検索拡張生成）' },
    def: {
      en: 'A pattern where the AI first looks up relevant documents, then answers using them — like an open-book exam instead of memory alone.',
      ja: 'AIがまず関連文書を検索し、それを参照して回答する方式。記憶だけに頼らない「持ち込み可の試験」のようなものです。',
    } },

  // ── Tier 2: Working with AI ────────────────────────────────────────
  { id: 'prompt', tier: 2,
    term: { en: 'Prompt', ja: 'プロンプト' },
    def: {
      en: 'The instruction you give the AI. The golden rule: if a new colleague would be confused by it, so will the model.',
      ja: 'AIへの指示文。黄金律は「その指示で新人の同僚が戸惑うなら、モデルも戸惑う」です。',
    } },
  { id: 'system-prompt', tier: 2,
    term: { en: 'System prompt', ja: 'システムプロンプト' },
    def: {
      en: 'Standing instructions that set the AI’s role and rules for a whole session, separate from your messages. Products set these behind the scenes.',
      ja: 'セッション全体でAIの役割やルールを定める常設の指示。あなたのメッセージとは別枠で、製品側が裏で設定しています。',
    } },
  { id: 'few-shot', tier: 2,
    term: { en: 'Few-shot examples', ja: 'フューショット（例示）' },
    def: {
      en: 'Showing 2–5 examples of what you want instead of describing it. Often the fastest way to control format, tone, and structure.',
      ja: '望む出力の例を2〜5個見せる手法。形式・トーン・構成をコントロールする最速の方法であることが多いです。',
    } },
  { id: 'prompt-eng', tier: 2,
    term: { en: 'Prompt engineering', ja: 'プロンプトエンジニアリング' },
    def: {
      en: 'The craft of writing effective instructions: clear, specific, with context and examples. One skill among several — not magic words.',
      ja: '効果的な指示文を書く技術。明確に、具体的に、背景と例を添えて。魔法の呪文ではなく、複数あるスキルの一つです。',
    } },
  { id: 'context-eng', tier: 2,
    term: { en: 'Context engineering', ja: 'コンテキストエンジニアリング' },
    def: {
      en: 'The bigger discipline: curating everything the model sees — instructions, files, history, tools — keeping only the smallest set of high-value information.',
      ja: 'より大きな視点の技術。指示・ファイル・履歴・ツールなどモデルが見るすべてを厳選し、価値の高い最小限の情報だけを残します。',
    } },
  { id: 'context-rot', tier: 2,
    term: { en: 'Context rot', ja: 'コンテキストの劣化' },
    def: {
      en: 'The quality drop that creeps in as a session gets long and cluttered. Fix: start fresh conversations per task, and summarize instead of accumulating.',
      ja: 'セッションが長く散らかるほど忍び寄る精度低下。対策は、タスクごとに新しい会話を始めること、溜め込まず要約することです。',
    } },
  { id: 'chain-of-thought', tier: 2,
    term: { en: 'Extended thinking / chain of thought', ja: '拡張思考（Chain of Thought）' },
    def: {
      en: 'The model reasoning step-by-step before answering. More thinking = better answers on hard problems, at the cost of time.',
      ja: 'モデルが回答前に段階的に推論すること。考える量を増やすほど難問への回答は良くなりますが、時間はかかります。',
    } },
  { id: 'structured-output', tier: 2,
    term: { en: 'Structured output', ja: '構造化出力' },
    def: {
      en: 'Asking for results in a fixed format — a table, a template, a JSON form — so they’re predictable, comparable, and usable by the next step. A standardization superpower.',
      ja: '結果を決まった形式（表・テンプレート・JSONなど）で出させること。予測可能で比較でき、次の工程にそのまま渡せます。標準化の強力な武器です。',
    } },
  { id: 'eval', tier: 2,
    term: { en: 'Eval (evaluation)', ja: '評価（Eval）' },
    def: {
      en: 'A repeatable test of AI output quality: define what “good” means, write test cases, check results against them. Think “taste test with a checklist.”',
      ja: 'AI出力の品質を測る再現可能なテスト。「良い」の定義を決め、テストケースを書き、結果を照合します。「チェックリスト付きの味見」です。',
    } },

  // ── Tier 3: Agents ─────────────────────────────────────────────────
  { id: 'agent', tier: 3,
    term: { en: 'AI agent', ja: 'AIエージェント' },
    def: {
      en: 'An AI that doesn’t just answer — it decides and acts: reads files, runs commands, checks results, and keeps going until the job is done.',
      ja: '答えるだけでなく「判断して行動する」AI。ファイルを読み、コマンドを実行し、結果を確かめ、完了まで作業を続けます。',
    } },
  { id: 'agentic-loop', tier: 3,
    term: { en: 'The agentic loop', ja: 'エージェンティック・ループ' },
    def: {
      en: 'The heartbeat of every agent: gather context → take action → verify results → repeat. You can interrupt at any point.',
      ja: 'すべてのエージェントの心臓部：情報収集 → 行動 → 結果の検証 → 繰り返し。いつでも途中で割り込めます。',
    } },
  { id: 'harness', tier: 3,
    term: { en: 'Harness', ja: 'ハーネス' },
    def: {
      en: 'The machinery around the model that makes it an agent: file access, command execution, permissions, memory. Claude Code is a harness; Claude is the model inside it.',
      ja: 'モデルをエージェントに変える周辺装置。ファイルアクセス、コマンド実行、権限管理、記憶など。Claude Codeがハーネスで、Claudeはその中のモデルです。',
    } },
  { id: 'tool', tier: 3,
    term: { en: 'Tool / tool call', ja: 'ツール／ツール呼び出し' },
    def: {
      en: 'An action the agent can take: read a file, edit code, run a command, search the web. Tools are what turn “text in, text out” into real work.',
      ja: 'エージェントが実行できる操作。ファイルを読む、コードを編集する、コマンドを実行する、Web検索するなど。ツールこそが「文章のやりとり」を「実作業」に変えます。',
    } },
  { id: 'workflow-vs-agent', tier: 3,
    term: { en: 'Workflow vs agent', ja: 'ワークフローとエージェント' },
    def: {
      en: 'A workflow follows steps a human predefined; an agent chooses its own steps as it goes. Workflows are cheaper and predictable — use agents for open-ended problems.',
      ja: 'ワークフローは人間が事前に決めた手順どおりに動き、エージェントは進みながら自分で手順を選びます。定型作業はワークフロー、答えの形が見えない問題はエージェント向きです。',
    } },
  { id: 'turn-session', tier: 3,
    term: { en: 'Turn & session', ja: 'ターンとセッション' },
    def: {
      en: 'A turn = one complete response (possibly many tool calls). A session = one conversation with its own context window. New task → new session is a healthy habit.',
      ja: 'ターン＝1回の完全な応答（複数のツール実行を含むことも）。セッション＝独自のコンテキストウィンドウを持つ1つの会話。「新しいタスクは新しいセッションで」が健康的な習慣です。',
    } },
  { id: 'subagent', tier: 3,
    term: { en: 'Subagent', ja: 'サブエージェント' },
    def: {
      en: 'A helper agent with its own fresh memory that does a side-job (research, review) and reports back a summary — keeping your main conversation clean.',
      ja: '独立した記憶を持つ補助エージェント。調査やレビューなどの別作業をこなし、要約だけを持ち帰るため、本体の会話が散らかりません。',
    } },
  { id: 'verification-loop', tier: 3,
    term: { en: 'Verification loop', ja: '検証ループ' },
    def: {
      en: 'Giving the agent a check it can run — a test, a rule, an expected result — so it iterates until the check passes instead of stopping when things merely look done.',
      ja: 'エージェントに実行可能なチェック（テスト、ルール、期待値）を渡すこと。「できたように見える」で止まらず、チェックが通るまで自走してくれます。',
    } },
  { id: 'multi-agent', tier: 3,
    term: { en: 'Multi-agent system', ja: 'マルチエージェントシステム' },
    def: {
      en: 'Several agents cooperating — one plans, others execute, one reviews. Powerful for big jobs; overkill for small ones.',
      ja: '複数のエージェントの協働。1体が計画し、他が実行し、別の1体がレビューする形など。大きな仕事には強力ですが、小さな仕事には過剰です。',
    } },
  { id: 'model-selection', tier: 3,
    term: { en: 'Model selection', ja: 'モデル選択' },
    def: {
      en: 'Choosing which brain to use. Rule of thumb: start with the default; escalate to a stronger model only when it visibly struggles; use lighter models for bulk, simple work.',
      ja: 'どの「頭脳」を使うかの選択。経験則：まず標準モデルで始め、明らかに苦戦したら上位モデルへ。大量の単純作業には軽量モデルを。',
    } },

  // ── Tier 4: Configuration ──────────────────────────────────────────
  { id: 'claude-md', tier: 4,
    term: { en: 'CLAUDE.md', ja: 'CLAUDE.md' },
    def: {
      en: 'A file of standing instructions loaded at the start of every session — project rules, conventions, “always do X.” Your persistent memo to the agent. Keep it short.',
      ja: '毎セッション開始時に読み込まれる常設指示ファイル。プロジェクトのルールや慣習、「必ずXすること」を書きます。エージェントへの常備メモ。短く保つのがコツです。',
    } },
  { id: 'custom-instructions', tier: 4,
    term: { en: 'Custom instructions (Copilot)', ja: 'カスタム指示（Copilot）' },
    def: {
      en: 'Copilot’s version of the standing memo: a markdown file (.github/copilot-instructions.md) automatically added to every chat request. Copilot can read CLAUDE.md too.',
      ja: 'Copilot版の常備メモ。マークダウンファイル（.github/copilot-instructions.md）が全チャットに自動で添付されます。CopilotはCLAUDE.mdも読めます。',
    } },
  { id: 'skill', tier: 4,
    term: { en: 'Skill', ja: 'スキル' },
    def: {
      en: 'A folder with an instruction file (SKILL.md) that teaches the agent a reusable capability — your team’s recipe card. Loaded only when relevant, and works across Claude Code, Copilot, and 20+ tools.',
      ja: '指示ファイル（SKILL.md）入りのフォルダで、エージェントに再利用可能な能力を教えるもの。チームのレシピカードです。必要なときだけ読み込まれ、Claude CodeでもCopilotでも20以上のツールで動きます。',
    } },
  { id: 'progressive-disclosure', tier: 4,
    term: { en: 'Progressive disclosure', ja: '段階的開示' },
    def: {
      en: 'Why skills scale: the agent sees only each skill’s one-line description until a task matches — then loads the full instructions. Many skills, almost zero cost.',
      ja: 'スキルが増えても重くならない理由。エージェントは普段各スキルの1行説明だけを見ており、タスクが合致したときだけ全文を読み込みます。',
    } },
  { id: 'hook', tier: 4,
    term: { en: 'Hook', ja: 'フック' },
    def: {
      en: 'An automatic rule that fires at fixed moments (e.g. “before every file edit, run this check”). Instructions are requests; hooks are enforcement.',
      ja: '決まったタイミングで自動発動するルール（例：「ファイル編集前に必ずこのチェックを実行」）。指示は“お願い”、フックは“強制”です。',
    } },
  { id: 'plugin', tier: 4,
    term: { en: 'Plugin', ja: 'プラグイン' },
    def: {
      en: 'A bundle of skills, hooks, and connections packaged as one installable unit — how a team shares a whole toolkit at once.',
      ja: 'スキル・フック・接続設定をひとまとめにした配布パッケージ。チームがツール一式を一度に共有する方法です。',
    } },
  { id: 'permission-mode', tier: 4,
    term: { en: 'Permission mode', ja: '権限モード' },
    def: {
      en: 'How much freedom the agent has: ask before every action, auto-accept edits, plan-only (read but never change), and more. You are always in charge of the dial.',
      ja: 'エージェントの自由度の設定。毎回確認、編集は自動承認、計画のみ（読むだけで変更しない）など。つまみを握るのは常にあなたです。',
    } },
  { id: 'plan-mode', tier: 4,
    term: { en: 'Plan mode', ja: 'プランモード' },
    def: {
      en: 'A mode where the agent researches and proposes a plan without touching your files. Approve the plan, then let it build. Great for anything non-trivial.',
      ja: 'ファイルに一切触れず、調査して計画だけを提案するモード。計画を承認してから実装させます。少しでも複雑な作業に最適です。',
    } },
  { id: 'checkpoint', tier: 4,
    term: { en: 'Checkpoint / rewind', ja: 'チェックポイント／巻き戻し' },
    def: {
      en: 'A restore point saved at each of your prompts. If an experiment goes sideways, rewind and try a different approach. It makes bold experiments safe.',
      ja: 'プロンプトごとに保存される復元ポイント。実験が失敗したら巻き戻して別の方法を試せます。大胆な試行錯誤を安全にする仕組みです。',
    } },
  { id: 'memory', tier: 4,
    term: { en: 'Auto memory', ja: '自動メモリー' },
    def: {
      en: 'Notes the agent writes for itself across sessions — things it learned about your project and preferences. The agent-written cousin of CLAUDE.md.',
      ja: 'エージェントがセッションをまたいで自分用に書き溜めるメモ。プロジェクトやあなたの好みについての学びが蓄積されます。CLAUDE.mdの「エージェント執筆版」です。',
    } },

  // ── Tier 5: Connect & care ─────────────────────────────────────────
  { id: 'mcp', tier: 5,
    term: { en: 'MCP (Model Context Protocol)', ja: 'MCP（モデルコンテキストプロトコル）' },
    def: {
      en: 'An open standard that connects AI tools to outside systems — “a USB-C port for AI.” One plug standard for calendars, databases, docs, and more.',
      ja: 'AIツールを外部システムにつなぐオープン標準。「AIのUSB-Cポート」と呼ばれ、カレンダーもデータベースも文書も同じ規格でつながります。',
    } },
  { id: 'mcp-server', tier: 5,
    term: { en: 'MCP server', ja: 'MCPサーバー' },
    def: {
      en: 'One “device” you plug in via MCP: a program that gives your agent tools for a specific system (e.g. Notion, GitHub). Only plug in servers you trust.',
      ja: 'MCPで接続する「デバイス」1つ分。特定のシステム（Notion、GitHubなど）用のツールをエージェントに提供するプログラムです。信頼できるものだけ接続しましょう。',
    } },
  { id: 'prompt-injection', tier: 5,
    term: { en: 'Prompt injection', ja: 'プロンプトインジェクション' },
    def: {
      en: 'Hostile instructions hidden inside content the agent reads (a web page, a file) trying to redirect it. Why agents ask permission — and why you review before approving.',
      ja: 'エージェントが読むコンテンツ（Webページやファイル）に仕込まれた、動作を乗っ取ろうとする悪意ある指示。エージェントが許可を求める理由であり、承認前に内容を確認すべき理由です。',
    } },
  { id: 'slopsquatting', tier: 5,
    term: { en: 'Package hallucination', ja: 'パッケージ・ハルシネーション' },
    def: {
      en: 'When AI invents a software package name that doesn’t exist — which attackers sometimes pre-register. Rule: never install something you haven’t seen exists for real.',
      ja: 'AIが実在しないソフトウェアパッケージ名を作り出す現象。攻撃者がその名前を先回りして登録することも。「実在を確認していないものはインストールしない」が鉄則です。',
    } },
  { id: 'vibe-coding', tier: 5,
    term: { en: 'Vibe coding', ja: 'バイブコーディング' },
    def: {
      en: 'Building software without reading the code the AI writes. Fantastic for prototypes and personal tools; not for things others will depend on. Know which mode you’re in.',
      ja: 'AIが書いたコードを読まずにソフトを作ること。試作品や個人用ツールには最高ですが、他の人が頼りにするものには不向き。今どちらのモードかを自覚するのが大切です。',
    } },
];
