// Hackathon-readiness gates — framed as achievement badges, not compliance.
// Hands-on items are aspirational: fine to complete during workshop week 1.

export const gates = [
  {
    id: 'gate0', num: 0, badge: '🎒',
    title: { en: 'Packed & ready', ja: '旅支度' },
    desc: {
      en: 'The travel kit. Some items need IT support — totally fine to finish these during workshop week 1.',
      ja: '旅の持ち物リスト。IT部門のサポートが要る項目もあります。ワークショップ第1週に完了でも全く問題ありません。',
    },
    items: [
      { id: 'g0-vscode', text: { en: 'VS Code installed and opens', ja: 'VS Codeをインストールし、起動できる' } },
      { id: 'g0-github', text: { en: 'GitHub account exists and I can sign in', ja: 'GitHubアカウントを持っていて、サインインできる' } },
      { id: 'g0-copilot', text: { en: 'Copilot appears in VS Code (icon in the sidebar)', ja: 'VS CodeにCopilotが表示される（サイドバーにアイコンがある）' } },
      { id: 'g0-claude', text: { en: 'Claude Code installed — `claude --version` prints a version', ja: 'Claude Codeをインストール済み — `claude --version` でバージョンが表示される' } },
      { id: 'g0-terminal', text: { en: 'I can open a terminal and move into a folder (cd)', ja: 'ターミナルを開いてフォルダに移動（cd）できる' } },
    ],
  },
  {
    id: 'gate1', num: 1, badge: '👋',
    title: { en: 'First contact', ja: 'ファーストコンタクト' },
    desc: {
      en: 'You’ve met the tools and lived to tell the tale.',
      ja: 'ツールとの初対面を無事に済ませました。',
    },
    items: [
      { id: 'g1-copilot-chat', text: { en: 'Asked Copilot Chat a question and got a useful answer', ja: 'Copilot Chatに質問して、役立つ回答を得た' } },
      { id: 'g1-claude-session', text: { en: 'Started a Claude Code session and asked “what does this project do?”', ja: 'Claude Codeのセッションを開始し、「このプロジェクトは何をする？」と質問した' } },
      { id: 'g1-self-teach', text: { en: 'Asked the tool to explain one of its own features', ja: 'ツール自身の機能について、ツールに説明させた' } },
      { id: 'g1-esc', text: { en: 'Stopped the agent mid-run (Esc) and redirected it', ja: '実行中のエージェントを停止（Esc）して、方向修正した' } },
      { id: 'g1-rewind', text: { en: 'Undid something with rewind / checkpoints', ja: '巻き戻し（rewind／チェックポイント）で変更を取り消した' } },
    ],
  },
  {
    id: 'gate2', num: 2, badge: '🎛️',
    title: { en: 'Hands on the controls', ja: 'コントロール習得' },
    desc: {
      en: 'You can steer: context, memory files, and modes.',
      ja: 'コンテキスト、メモファイル、モードを乗りこなせます。',
    },
    items: [
      { id: 'g2-modes', text: { en: 'Can name what plan mode is for, in one sentence', ja: 'プランモードの用途を一言で説明できる' } },
      { id: 'g2-claudemd', text: { en: 'Created a CLAUDE.md (or read one and understood it)', ja: 'CLAUDE.mdを作成した（または読んで理解した）' } },
      { id: 'g2-context', text: { en: 'Know when to start a fresh session and why it helps', ja: '新しいセッションを始めるべきタイミングと、その理由がわかる' } },
      { id: 'g2-spaces', text: { en: 'Tried Copilot Spaces (or watched the exercise walkthrough)', ja: 'Copilot Spacesを試した（または演習の流れを確認した）' } },
    ],
  },
  {
    id: 'gate3', num: 3, badge: '🔨',
    title: { en: 'Maker', ja: 'メイカー' },
    desc: {
      en: 'You built a real thing, however tiny.',
      ja: 'どんなに小さくても、本物の「何か」を作りました。',
    },
    items: [
      { id: 'g3-built', text: { en: 'Built a tiny working thing from a one-paragraph description', ja: '1段落の説明文から、動く小さなものを作った' } },
      { id: 'g3-ran', text: { en: 'It runs, and I can show someone', ja: 'それが動き、人に見せられる' } },
      { id: 'g3-explain', text: { en: 'Can explain in my own words one part the AI wrote', ja: 'AIが書いた部分のうち1つを、自分の言葉で説明できる' } },
      { id: 'g3-model', text: { en: 'Know the model rule: default first, escalate only on visible struggle', ja: 'モデル選択の原則を知っている：まず標準、明らかに苦戦したら上位へ' } },
    ],
  },
  {
    id: 'gate4', num: 4, badge: '🔍',
    title: { en: 'Quality inspector', ja: '品質検査官' },
    desc: {
      en: 'You know how to check the work — the skill that separates pros from vibes.',
      ja: '成果物の検証方法を知っています。プロと「なんとなく」を分けるスキルです。',
    },
    items: [
      { id: 'g4-spec', text: { en: 'Ran the “interview me, then write a spec” pattern (or read how it works)', ja: '「インタビューして仕様書を書いて」パターンを実践した（または仕組みを理解した）' } },
      { id: 'g4-verify', text: { en: 'Can state today’s #1 rule: give the AI a check it can run', ja: '最重要ルールを言える：AIには「実行できるチェック」を渡す' } },
      { id: 'g4-fresh', text: { en: 'Know why review works better in a fresh session', ja: 'レビューは新しいセッションでやるほうが良い理由がわかる' } },
      { id: 'g4-failures', text: { en: 'Can name two of the five common failure patterns', ja: '「よくある5つの失敗パターン」のうち2つを挙げられる' } },
    ],
  },
  {
    id: 'gate5', num: 5, badge: '🧭',
    title: { en: 'Street smart', ja: '街の歩き方マスター' },
    desc: {
      en: 'Good instincts for using AI wisely. (The full company picture comes in the workshop.)',
      ja: 'AIを賢く使う直感が身につきました。（会社の正式ルールはワークショップで学びます。）',
    },
    items: [
      { id: 'g5-quiz', text: { en: 'Took the AI street smarts mini-quiz', ja: '「AIの街の歩き方」ミニクイズに挑戦した' } },
      { id: 'g5-paste', text: { en: 'Know the pause-first rule for sensitive info in prompts', ja: '機密情報をプロンプトに入れる前に一呼吸置くルールを知っている' } },
      { id: 'g5-verify-facts', text: { en: 'Know that confident ≠ correct: verify facts, citations, and package names', ja: '「自信満々＝正しい」ではないと知っている：事実・出典・パッケージ名は検証する' } },
    ],
  },
  {
    id: 'gate6', num: 6, badge: '🚀',
    title: { en: 'Cleared for launch', ja: '出発進行' },
    desc: {
      en: 'The hackathon sees you coming and is a little nervous.',
      ja: 'ハッカソンがあなたの接近に気づいて、少し緊張しています。',
    },
    items: [
      { id: 'g6-problem', text: { en: 'Picked a real problem from my own work I’d love to solve', ja: '自分の業務から「解決したい本物の課題」を1つ選んだ' } },
      { id: 'g6-oneliner', text: { en: 'Can say it in one sentence: who it helps and what changes', ja: 'それを一文で言える：誰の役に立ち、何が変わるのか' } },
      { id: 'g6-pitch', text: { en: 'Sketched a 3-minute pitch (even just bullet points)', ja: '3分ピッチの構成を描いた（箇条書きだけでもOK）' } },
      { id: 'g6-team', text: { en: 'Know my team superpower: domain expert, storyteller, builder, or organizer', ja: 'チームでの自分の強みがわかる：業務のプロ、語り部、ビルダー、まとめ役' } },
      { id: 'g6-export', text: { en: 'Copied my progress passport and sent it to the facilitator', ja: '進捗パスポートをコピーして、ファシリテーターに送った' } },
    ],
  },
];
