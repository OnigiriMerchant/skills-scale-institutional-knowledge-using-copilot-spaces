// Day 3 — Build: make a thing

export const day3 = {
  id: 'day3', num: 3,
  station: { en: 'Build', ja: 'ビルド' },
  title: { en: 'Make a thing', ja: '何かを作ってみる' },
  tagline: {
    en: 'Meet your two tools, learn the model-picking rule, and (if you can) build something tiny and real.',
    ja: '2つの相棒ツールと出会い、モデル選びの原則を学び、（可能なら）小さくても本物を作る日。',
  },
  minutes: 120,
  timeChip: {
    en: 'Today: ~25 min reading · the rest is the most fun part of the week — building (or planning your build)',
    ja: '今日の配分：読む約25分・残りは今週いちばん楽しい時間——作ること（またはその設計）',
  },
  streetTip: {
    en: 'Street smart #3 — If you didn’t read the code, it’s a prototype. Label it that way, and never let a prototype touch real customer or patient data.',
    ja: '街の歩き方 その3 — コードを読んでいないなら、それは試作品。そう明記して、試作品には本物の顧客・患者データを決して触れさせないこと。',
  },
  artifact: {
    en: 'Souvenir: a one-paragraph build description of your hackathon idea — what it does, who uses it, and 3 checks that prove it works. This paragraph IS your Day 4 raw material.',
    ja: 'お土産：ハッカソン案の「1段落の依頼文」——何をするものか、誰が使うか、動いた証拠となるチェック3つ。この段落がそのままDay 4の材料になります。',
  },

  warmup: [
    {
      q: { en: 'Day 2: what is the golden rule of prompting?', ja: 'Day 2の復習：プロンプトの黄金律とは？' },
      choices: [
        { en: 'Always write at least 100 words', ja: '必ず100語以上書く' },
        { en: 'If a context-free colleague would be confused, so will the model', ja: '事情を知らない同僚が戸惑うなら、モデルも戸惑う' },
        { en: 'Always use bullet points', ja: '必ず箇条書きを使う' },
        { en: 'Start every prompt with “please”', ja: '必ず「お願いします」で始める' },
      ],
      answer: 1,
      why: {
        en: 'The colleague test catches vagueness before the model does. It’s the cheapest quality check in AI.',
        ja: '「同僚テスト」はモデルより先に曖昧さを発見してくれます。AI活用における最安の品質チェックです。',
      },
    },
    {
      q: { en: 'Day 2: your session is long and the AI is getting confused. Best move?', ja: 'Day 2の復習：セッションが長引きAIが混乱気味。ベストな一手は？' },
      choices: [
        { en: 'Type louder (all caps)', ja: '大文字で強く言う' },
        { en: 'Repeat the instructions a third time', ja: '同じ指示を3回目も繰り返す' },
        { en: 'Ask for a summary, then continue in a fresh session', ja: '要約させて、新しいセッションで続きをやる' },
        { en: 'Switch to a different AI and hope', ja: '別のAIに乗り換えて祈る' },
      ],
      answer: 2,
      why: {
        en: 'Context rot doesn’t heal — it compounds. Summarize, start fresh, carry only what matters. (Rule of thumb: after two failed corrections, restart.)',
        ja: 'コンテキストの劣化は自然回復せず、悪化する一方。要約して、新規セッションで、必要なものだけ持ち込む。（経験則：修正が2回失敗したら仕切り直し。）',
      },
    },
    {
      q: { en: 'Day 1: what turns a model into an agent?', ja: 'Day 1の復習：モデルをエージェントに変えるものは？' },
      choices: [
        { en: 'More training data', ja: 'より多くの学習データ' },
        { en: 'Tools plus a loop (gather → act → verify)', ja: 'ツールとループ（収集→行動→検証）' },
        { en: 'A bigger context window', ja: 'より大きなコンテキストウィンドウ' },
        { en: 'A paid subscription', ja: '有料プラン' },
      ],
      answer: 1,
      why: {
        en: 'Brain + hands + heartbeat: the model reasons, tools act, the loop keeps it honest until done.',
        ja: '頭脳＋手＋心臓の鼓動。モデルが考え、ツールが動き、ループが完了まで見届けます。',
      },
    },
  ],

  blocks: [
    {
      kind: 'concept', id: 'd3-tools', minutes: 12, diagram: 'tools',
      title: { en: 'Your two tools — and vibe coding, defined', ja: '2つの相棒 — そしてバイブコーディングの正体' },
      body: {
        en: `<p>Your stack has two agentic tools. They share the same ideas (loop, context, permissions) but shine in different places:</p>
<ul>
<li><strong>GitHub Copilot</strong> lives inside VS Code and github.com. Chat with it about code you’re looking at, let Edit mode change files, or hand Agent mode a whole task. Friendly, visual, close to your files. Its standing memo is <code>copilot-instructions.md</code>; its team knowledge tool is Spaces.</li>
<li><strong>Claude Code</strong> lives in the terminal — you type a request in plain language and it plans, edits, runs, and verifies across your whole project. It feels less like an editor feature and more like a capable colleague you brief. Its standing memo is <code>CLAUDE.md</code>; you’ll meet its skills and subagents on Days 4–5.</li>
</ul>
<p>A practical starting split: <strong>Copilot for working in and around code you can see; Claude Code for delegating whole tasks.</strong> You’ll develop your own taste in the workshop — both speak the same language you’re learning this week.</p>
<p>Now, the phrase of the year: <strong>vibe coding</strong> — building software <em>without reading the code the AI writes</em>. You describe, it builds, you try it, you describe again. Is that bad? No — it’s <em>glorious</em>, for the right things:</p>
<ul>
<li><strong>Vibe coding is perfect for:</strong> prototypes, personal tools, hackathon demos, learning, exploring what’s possible.</li>
<li><strong>It is not for:</strong> anything colleagues will rely on, anything touching real customer or patient data, anything that moves money.</li>
</ul>
<p>The skill isn’t avoiding vibe coding — it’s <strong>knowing which mode you’re in</strong>, and saying so out loud.</p>`,
        ja: `<p>皆さんのツールスタックには2つのエージェント型ツールがあります。基本思想（ループ・コンテキスト・権限）は共通ですが、輝く場面が異なります：</p>
<ul>
<li><strong>GitHub Copilot</strong>はVS Codeとgithub.comの中に住んでいます。目の前のコードについてチャットし、Editモードにファイルを直させ、Agentモードにはタスクを丸ごと任せられます。親しみやすく、視覚的で、ファイルのすぐそばに。常設メモは<code>copilot-instructions.md</code>、チームの知識共有はSpacesです。</li>
<li><strong>Claude Code</strong>はターミナルに住んでいます。普通の言葉で依頼を打ち込むと、プロジェクト全体を対象に計画・編集・実行・検証まで進めます。エディタの機能というより「ブリーフィングを渡せる有能な同僚」という感覚。常設メモは<code>CLAUDE.md</code>、スキルとサブエージェントはDay 4〜5で登場します。</li>
</ul>
<p>実用的な使い分けの出発点：<strong>目の前のコードまわりの作業はCopilot、タスク丸ごとの委任はClaude Code。</strong>細かい好みはワークショップで育てましょう——どちらも今週学んでいる「同じ言語」を話します。</p>
<p>さて、今年の流行語：<strong>バイブコーディング</strong>——AIが書いたコードを<em>読まずに</em>ソフトを作ること。説明する、AIが作る、試す、また説明する。悪いこと？いいえ、適材適所なら<em>最高</em>です：</p>
<ul>
<li><strong>バイブコーディングが最適：</strong>試作品、個人用ツール、ハッカソンのデモ、学習、可能性の探索。</li>
<li><strong>不向き：</strong>同僚が業務で頼るもの、本物の顧客・患者データに触れるもの、お金が動くもの。</li>
</ul>
<p>大切なスキルはバイブコーディングを避けることではなく、<strong>今どちらのモードにいるかを自覚し、口に出して言える</strong>ことです。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd3-lab1', optional: true, guided: true, minutes: 45,
      title: { en: 'First ride with Copilot (in the browser)', ja: 'Copilot初乗車（ブラウザで完結）' },
      steps: [
        {
          en: 'Open the GitHub Skills exercise “Getting started with GitHub Copilot” from today’s materials — it gives you VS Code in the browser (a Codespace), nothing to install.',
          ja: '今日の教材からGitHub Skills演習「GitHub Copilot入門」を開きます。ブラウザ内でVS Code（Codespace）が使えるので、インストール不要です。',
        },
        {
          en: 'Follow the exercise: ask Copilot Chat about the sample project, then let it write and explain some code.',
          ja: '演習に沿って、サンプルプロジェクトについてCopilot Chatに質問し、コードを書かせて説明もさせてみましょう。',
        },
        {
          en: 'Apply yesterday’s skills: when a Copilot answer disappoints, upgrade your prompt (audience, format, why) and try again.',
          ja: '昨日のスキルを実戦投入：Copilotの回答がいまいちなら、プロンプトを強化（読み手・形式・理由）して再挑戦。',
        },
        {
          en: 'No Copilot license yet? Watch-and-read mode: open the exercise pages and note what each step would teach you — the flow itself is the lesson.',
          ja: 'Copilotライセンスがまだの方は「読む観る」モードで：演習ページを開き、各ステップが何を教えているかメモしましょう。流れそのものが教材です。',
        },
      ],
      done: {
        en: 'You’ve had a real conversation with an AI about real code — or know exactly what that conversation looks like.',
        ja: '本物のコードについてAIと本物の対話をしました——または、その対話がどんなものか正確に説明できるようになりました。',
      },
    },
    {
      kind: 'concept', id: 'd3-models', minutes: 10, diagram: null,
      title: { en: 'Choosing your engine (model selection without the jargon)', ja: 'エンジンの選び方（専門用語ぬきのモデル選択）' },
      body: {
        en: `<p>Copilot has a model picker; Claude Code has a <code>/model</code> command. Model names change every few months — so don’t memorize models, memorize <strong>the rule</strong>:</p>
<ul>
<li><strong>Start with the default.</strong> The default model (or Copilot’s “Auto”) handles most work well. This is the right choice ~80% of the time.</li>
<li><strong>Escalate only on visible struggle.</strong> If the model keeps missing on a genuinely hard problem — tangled logic, subtle tradeoffs — switch to the more powerful tier. Rule of thumb: escalate when a wrong answer costs more than the extra seconds.</li>
<li><strong>Downgrade for bulk.</strong> Hundreds of small, simple items (labels, one-line summaries)? A lighter, faster model does it cheaper and quicker.</li>
</ul>
<p>Two more dials worth knowing exist (you don’t need them yet): <strong>thinking effort</strong> — how long the model reasons before answering — and per-task model settings. The workshop will show these live.</p>
<p>One more Day-3 essential: <strong>git, the save button of software</strong>. Think of it as unlimited snapshots of your project: commit after each working step, and you can always return to a good state. The lovely news for non-engineers — <em>agents speak git fluently</em>. “Commit my changes with a sensible message” is a perfectly good instruction. You need the concept, not the commands.</p>`,
        ja: `<p>Copilotにはモデル選択メニュー、Claude Codeには<code>/model</code>コマンドがあります。モデル名は数か月ごとに変わるので、覚えるべきはモデル名ではなく<strong>原則</strong>です：</p>
<ul>
<li><strong>まず標準（デフォルト）で。</strong>標準モデル（またはCopilotの「Auto」）でほとんどの作業は十分。約8割はこれが正解です。</li>
<li><strong>明らかに苦戦したときだけ上位へ。</strong>本当に難しい問題——絡んだロジック、微妙なトレードオフ——で外し続けるなら、上位モデルに切り替え。目安：「誤答のコストが追加の数秒より高い」なら格上げ。</li>
<li><strong>大量の単純作業は軽量モデルへ。</strong>数百件のラベル付けや一行要約なら、軽くて速いモデルのほうが安くて速い。</li>
</ul>
<p>知っておくと良い調整つまみがあと2つ（今は使わなくてOK）：<strong>思考の深さ（effort）</strong>——回答前にどれだけ考えるか——と、タスクごとのモデル設定。ワークショップで実演があります。</p>
<p>Day 3のもう一つの必修：<strong>git＝ソフトウェアのセーブボタン</strong>。プロジェクトの無制限スナップショットだと考えてください。動く状態になるたびにコミットすれば、いつでも良い状態に戻れます。そして非エンジニアに朗報——<em>エージェントはgitがペラペラ</em>です。「変更を適切なメッセージでコミットして」で立派に通じます。必要なのはコマンドではなく概念です。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd3-lab2', optional: true, guided: false, minutes: 35,
      title: { en: 'Build something tiny (or write its blueprint)', ja: '小さな何かを作る（またはその設計図を書く）' },
      steps: [
        {
          en: 'Pick something delightfully small: a lunch-spot picker for your team, a meeting-cost timer, a “which template do I need?” helper. Small enough to finish, real enough to show.',
          ja: '気持ちよく小さいお題を選びます：チームのランチ抽選機、会議コストタイマー、「どのテンプレを使う？」案内係。完成できるほど小さく、見せられる程度に本物を。',
        },
        {
          en: 'Write the one-paragraph description: what it does, who uses it, what it looks like when working. Add 3 concrete checks (“clicking Spin shows a restaurant name”).',
          ja: '1段落の依頼文を書きます：何をするか、誰が使うか、動いている状態とは。具体的なチェックを3つ添えて（例：「Spinを押すと店名が表示される」）。',
        },
        {
          en: 'With tools: hand the paragraph to Copilot Agent mode or Claude Code and ask for a single HTML file. Try it in your browser. Iterate twice.',
          ja: 'ツールがあれば：その段落をCopilotのAgentモードかClaude Codeに渡し、HTMLファイル1枚で作ってもらいます。ブラウザで動かし、2回ほど改良を。',
        },
        {
          en: 'Without tools: your paragraph IS the deliverable — polish it with Day 2 skills. You’ll feed it to an agent on Day 4 or in the workshop, and you’re already ahead.',
          ja: 'ツールがなければ：その段落こそが成果物。Day 2のスキルで磨き上げましょう。Day 4かワークショップでエージェントに渡せば、もう一歩リードです。',
        },
      ],
      done: {
        en: 'Either a tiny working thing exists, or a crisp buildable description does. Both count — the description is the harder skill anyway.',
        ja: '小さく動くものが存在するか、明快で実装可能な依頼文が存在するか。どちらも合格——むしろ難しいのは依頼文のほうです。',
      },
    },
  ],

  resources: ['res-willison-vibe', 'res-willison-2026', 'res-cc-quickstart', 'res-terminal', 'res-vscode-models', 'res-gh-skills-copilot'],

  quiz: [
    {
      q: { en: '“Vibe coding” means…', ja: '「バイブコーディング」の意味は…' },
      choices: [
        { en: 'Coding with music on', ja: '音楽を聴きながらコーディングすること' },
        { en: 'Building software without reading the code the AI writes', ja: 'AIが書いたコードを読まずにソフトを作ること' },
        { en: 'Using multiple AIs at once', ja: '複数のAIを同時に使うこと' },
        { en: 'Coding very quickly', ja: 'とても速くコーディングすること' },
      ],
      answer: 1,
      why: {
        en: 'Simon Willison’s definition. It’s a fantastic mode for prototypes and demos — as long as you know you’re in it and label the result accordingly.',
        ja: 'Simon Willisonによる定義です。試作やデモには最高のモード——ただし自分がそのモードにいると自覚し、成果物にそう明記することが条件です。',
      },
    },
    {
      q: { en: 'A hackathon prototype your team vibe-coded should NEVER…', ja: 'バイブコーディングで作ったハッカソン試作品が、絶対にやってはいけないことは…' },
      choices: [
        { en: 'Use bright colors', ja: '派手な色を使う' },
        { en: 'Touch real customer or patient data', ja: '本物の顧客・患者データに触れる' },
        { en: 'Be shown to managers', ja: '上司に見せる' },
        { en: 'Run in a browser', ja: 'ブラウザで動く' },
      ],
      answer: 1,
      why: {
        en: 'Unreviewed code + real personal data is the one combination that’s always off the table. Invent sample data — all the learning, none of the risk.',
        ja: '「未レビューのコード×本物の個人データ」だけは常に禁じ手。ダミーデータを作りましょう——学びは全部、リスクはゼロです。',
      },
    },
    {
      q: { en: 'The model-selection rule of thumb:', ja: 'モデル選択の経験則は？' },
      choices: [
        { en: 'Always use the most powerful model available', ja: '常に最強のモデルを使う' },
        { en: 'Default first; escalate on visible struggle; lighter models for bulk simple work', ja: 'まず標準。明らかに苦戦したら上位へ。大量の単純作業は軽量モデルで' },
        { en: 'Pick the newest model name', ja: '最も新しい名前のモデルを選ぶ' },
        { en: 'Change models every hour for freshness', ja: '鮮度のため1時間ごとにモデルを替える' },
      ],
      answer: 1,
      why: {
        en: 'Strongest ≠ best for the job: it costs more time and money on easy tasks. Match the engine to the road; escalate when a wrong answer costs more than the wait.',
        ja: '最強＝最適ではありません。簡単な作業では時間もコストも無駄に。道に合ったエンジンを選び、「誤答のコストが待ち時間より高い」ときだけ格上げを。',
      },
    },
    {
      q: { en: 'For a non-engineer, git is best thought of as…', ja: '非エンジニアにとって、gitの最良の捉え方は…' },
      choices: [
        { en: 'A programming language to learn later', ja: 'いつか学ぶプログラミング言語' },
        { en: 'A save button with unlimited restore points — and the agent can operate it for you', ja: '無制限の復元ポイント付きセーブボタン——しかもエージェントが代わりに操作してくれる' },
        { en: 'A social network for programmers', ja: 'プログラマー向けSNS' },
        { en: 'Something only IT is allowed to use', ja: 'IT部門だけが使えるもの' },
      ],
      answer: 1,
      why: {
        en: 'Concept over commands: commit when things work, and you can always go back. “Commit my changes with a sensible message” is a valid instruction to your agent.',
        ja: 'コマンドより概念。動いたらコミット、いつでも戻れる。「変更を適切なメッセージでコミットして」はエージェントへの立派な指示です。',
      },
    },
    {
      q: { en: 'Copilot vs Claude Code — a fair starting split is:', ja: 'CopilotとClaude Codeの使い分け、妥当な出発点は？' },
      choices: [
        { en: 'Copilot for code you’re looking at; Claude Code for delegating whole tasks', ja: '目の前のコードまわりはCopilot、タスク丸ごとの委任はClaude Code' },
        { en: 'Copilot for mornings, Claude Code for afternoons', ja: '午前はCopilot、午後はClaude Code' },
        { en: 'They are the same product with different names', ja: '同じ製品の別名' },
        { en: 'Claude Code is only for professional engineers', ja: 'Claude Codeはプロのエンジニア専用' },
      ],
      answer: 0,
      why: {
        en: 'In-editor, visual, close to the file: Copilot. Brief-a-colleague, whole-task delegation: Claude Code. Same concepts power both — which is why this week transfers to both.',
        ja: 'エディタ内で視覚的に、ファイルのそばで：Copilot。同僚へのブリーフィングのようにタスクを丸ごと：Claude Code。根っこの概念は共通——だから今週の学びは両方に効くのです。',
      },
    },
  ],

  summary: {
    en: 'Two tools, one language: Copilot lives near your files; Claude Code takes whole-task briefs in the terminal. Vibe coding — building without reading the code — is glorious for prototypes and forbidden near real personal data; know which mode you’re in. Models: default first, escalate on struggle, downgrade for bulk. Git is your save button, and the agent presses it for you.',
    ja: '2つのツール、1つの言語：Copilotはファイルのそばに、Claude Codeはターミナルでタスク丸ごとの依頼を受けます。バイブコーディング（コードを読まずに作る）は試作には最高、本物の個人データのそばでは禁止——今どちらのモードかを自覚すること。モデルは「まず標準、苦戦したら上位、大量作業は軽量」。gitはセーブボタン、押すのはエージェントに任せられます。',
  },
};
