// Day 1 — Delegation: what am I actually working with?

export const day1 = {
  id: 'day1', num: 1,
  station: { en: 'Delegation', ja: 'デリゲーション' },
  title: { en: 'What am I actually working with?', ja: 'この相棒は、いったい何者？' },
  tagline: {
    en: 'Meet the LLM, meet the agent, and learn why you’re always the one holding the reins.',
    ja: 'LLMとエージェントに出会い、手綱を握るのは常にあなただと知る日。',
  },
  minutes: 120,
  timeChip: {
    en: 'Today: ~25 min reading · ~20 min watching · the rest is thinking and (optional) trying',
    ja: '今日の配分：読む約25分・観る約20分・残りは考える時間と（任意の）お試し',
  },
  streetTip: {
    en: 'Street smart #1 — AI speaks fluently even when it’s wrong. Confidence is not correctness; that’s why we verify.',
    ja: '街の歩き方 その1 — AIは間違っていても流暢に話します。「自信満々」は「正しい」ではない。だから検証するのです。',
  },
  artifact: {
    en: 'Souvenir for the hackathon: write ONE sentence describing a problem from your own work you’d love to solve. Keep it — it grows all week.',
    ja: 'ハッカソンへのお土産：自分の業務で「解決したい課題」を一文で書き出しましょう。この一文が、今週どんどん育っていきます。',
  },

  warmup: [
    {
      q: { en: 'Honest guess: what is an LLM like ChatGPT or Claude fundamentally doing?', ja: '正直に予想：ChatGPTやClaudeのようなLLMは、根本的には何をしている？' },
      choices: [
        { en: 'Searching a giant database of saved answers', ja: '保存された回答の巨大データベースを検索している' },
        { en: 'Predicting the next word, astonishingly well', ja: '「次の単語」を驚くほど上手に予測している' },
        { en: 'Following rules written by programmers', ja: 'プログラマーが書いたルールに従っている' },
        { en: 'Consulting a live team of humans', ja: '裏で人間チームに相談している' },
      ],
      answer: 1,
      why: {
        en: 'It predicts the next word (token), one at a time — and that simple trick, at massive scale, produces fluent answers. No database lookup, no hidden humans.',
        ja: '次の単語（トークン）を一つずつ予測しているだけ。そのシンプルな仕組みが巨大なスケールで動くと、流暢な回答になります。データベース検索でも、裏の人間でもありません。',
      },
    },
    {
      q: { en: 'What makes an AI “agent” different from a chatbot?', ja: 'AI「エージェント」はチャットボットと何が違う？' },
      choices: [
        { en: 'It’s smarter', ja: 'より賢い' },
        { en: 'It’s faster', ja: 'より速い' },
        { en: 'It can take actions, not just answer', ja: '答えるだけでなく「行動」できる' },
        { en: 'It never makes mistakes', ja: '決して間違えない' },
      ],
      answer: 2,
      why: {
        en: 'The defining difference is action: an agent reads files, runs commands, and checks its own results. Same kind of brain — plus hands.',
        ja: '決定的な違いは「行動」。エージェントはファイルを読み、コマンドを実行し、自分の結果を確認します。頭脳は同じでも、手が付いているのです。',
      },
    },
    {
      q: { en: 'If an AI agent starts doing something you don’t want, you should…', ja: 'エージェントが望まない動きを始めたら、あなたは…' },
      choices: [
        { en: 'Close the laptop and walk away', ja: 'ノートPCを閉じて立ち去る' },
        { en: 'Wait politely for it to finish', ja: '終わるまで礼儀正しく待つ' },
        { en: 'Interrupt it — you’re always in charge', ja: '割り込んで止める — 主導権は常にあなた' },
        { en: 'There is nothing you can do', ja: '打つ手はない' },
      ],
      answer: 2,
      why: {
        en: 'You can stop an agent mid-action at any time (Esc in Claude Code), redirect it, or rewind. Today you’ll learn all three safety nets.',
        ja: 'エージェントはいつでも途中で止められます（Claude CodeならEsc）。方向修正も巻き戻しも可能。今日はこの3つの安全装置を学びます。',
      },
    },
  ],

  blocks: [
    {
      kind: 'concept', id: 'd1-llm', minutes: 12, diagram: null,
      title: { en: 'From autocomplete to colleague', ja: 'オートコンプリートから同僚へ' },
      body: {
        en: `<p>Under the hood, a large language model does one thing: <strong>predict the next word</strong>. Type “The capital of France is” and it continues “Paris” — not because it looked it up, but because, after reading a huge portion of the internet, “Paris” is overwhelmingly the most likely next word.</p>
<p>Three consequences of that one fact explain almost everything you’ll experience this week:</p>
<ul>
<li><strong>It’s brilliant with language.</strong> Summarizing, translating, drafting, restructuring — these <em>are</em> next-word prediction, so the model excels at them.</li>
<li><strong>It can hallucinate.</strong> When the model doesn’t know, it doesn’t go quiet — it predicts the most <em>plausible-sounding</em> words. The result is a confident, fluent, wrong answer. This isn’t lying; it’s the mechanism doing what it does.</li>
<li><strong>It has no memory of you between sessions.</strong> Each new conversation starts blank. (Later this week: the files and tools that fix this.)</li>
</ul>
<p>The best mental model, straight from Anthropic’s own docs: treat the AI as a <strong>brilliant new colleague on their first day</strong> — enormously capable, but knowing nothing about your company, your project, or your standards until you tell them.</p>`,
        ja: `<p>大規模言語モデルの正体は、たった一つの動作です：<strong>次の単語を予測する</strong>こと。「フランスの首都は」と入力すると「パリ」と続けますが、これは調べたからではなく、インターネットの膨大なテキストを読んだ結果、「パリ」が圧倒的に確率の高い次の単語だからです。</p>
<p>この一つの事実から導かれる3つの帰結が、今週体験することのほぼすべてを説明します：</p>
<ul>
<li><strong>言語処理の天才。</strong>要約・翻訳・下書き・構成の組み替え——これらはまさに「次の単語予測」そのものなので、モデルの得意技です。</li>
<li><strong>ハルシネーション（幻覚）を起こす。</strong>知らないことに出会っても黙らず、最も<em>もっともらしく聞こえる</em>単語を予測します。その結果が「自信満々で流暢な間違い」。嘘をついているのではなく、仕組みがそう動いているだけです。</li>
<li><strong>セッションをまたぐ記憶はない。</strong>新しい会話は毎回まっさらから始まります。（この対策となるファイルやツールは今週後半に登場します。）</li>
</ul>
<p>最良のメンタルモデルはAnthropic公式ドキュメントの言葉どおり：AIを<strong>「入社初日の優秀な新人」</strong>として扱うこと。能力は抜群でも、あなたの会社・プロジェクト・基準については、教えるまで何も知りません。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd1-lab1', optional: true, guided: true, minutes: 20,
      title: { en: 'Say hello (and catch a hallucination)', ja: 'はじめまして（そしてハルシネーションを捕まえる）' },
      steps: [
        {
          en: 'Open any AI chat you already have access to — claude.ai, Copilot on github.com, or your company chat AI.',
          ja: '今すぐ使えるAIチャットを開きます — claude.ai、github.comのCopilot、または社内チャットAIでOK。',
        },
        {
          en: 'Ask it to explain your own job (“What does a regulatory affairs specialist do day to day?”). Notice how good the language is.',
          ja: '自分の職種を説明させてみましょう（例：「薬事担当者の日々の仕事内容は？」）。文章の上手さに注目。',
        },
        {
          en: 'Now set a trap: ask about something that doesn’t exist, e.g. “Summarize the 2019 Nagoya Framework on AI in Pharma.” Watch it either admit uncertainty — or confidently describe a thing that was never real.',
          ja: '次は罠を仕掛けます。実在しないものについて質問してみましょう（例：「2019年の『製薬AIに関する名古屋フレームワーク』を要約して」）。不確かさを認めるか、実在しないものを堂々と説明するか、観察してください。',
        },
        {
          en: 'Ask the same question again with: “If you are not sure this exists, say so.” Notice the difference an instruction makes.',
          ja: '同じ質問に「実在するか不確かなら、そう言ってください」と一文添えて再挑戦。指示ひとつで挙動が変わることを確認しましょう。',
        },
      ],
      done: {
        en: 'You’ve seen fluent-but-wrong with your own eyes — and how one instruction changes behavior. That’s the whole week in miniature.',
        ja: '「流暢だけど間違い」を自分の目で確認し、指示ひとつで挙動が変わることも体験しました。これが今週のテーマの縮図です。',
      },
    },
    {
      kind: 'concept', id: 'd1-loop', minutes: 12, diagram: ['loop', 'modes'],
      title: { en: 'The agent loop — and who’s in charge', ja: 'エージェントループ — そして主導権の話' },
      body: {
        en: `<p>A chatbot answers and waits. An <strong>agent</strong> works: it runs a loop of <strong>gather context → take action → verify results</strong>, over and over, until the job is done. It reads your files to understand the situation, makes a change or runs a command, checks whether that worked, and decides what to do next.</p>
<p>Three parts make this possible — worth keeping straight because you’ll hear the words all week:</p>
<ul>
<li><strong>The model</strong> — the “brain” (Claude, GPT, Gemini…) that reasons and writes.</li>
<li><strong>The tools</strong> — the “hands”: read a file, edit code, run a command, search the web. Tools are what make an agent an agent.</li>
<li><strong>The harness</strong> — the machinery that connects them safely: Claude Code and Copilot’s agent mode are harnesses.</li>
</ul>
<p>And here is the part designed for your peace of mind — <strong>you hold three safety nets at all times</strong>:</p>
<ul>
<li><strong>Permissions.</strong> Agents ask before doing anything consequential. You can dial this from “ask me every time” to “plan only — read but never change anything.”</li>
<li><strong>The brake.</strong> Press <code>Esc</code> and the agent stops mid-action, context intact. Type a correction and it adjusts course.</li>
<li><strong>The rewind.</strong> Every prompt creates a checkpoint. Experiment went sideways? Rewind and try another way. This is what makes bold experimenting <em>safe</em>.</li>
</ul>
<p>Delegation — today’s theme — means deciding what to hand over and what to keep. Hand the agent the labor; keep the judgment.</p>`,
        ja: `<p>チャットボットは答えて待つだけ。<strong>エージェント</strong>は働きます。<strong>情報収集 → 行動 → 結果の検証</strong>というループを、仕事が終わるまで何度も回すのです。ファイルを読んで状況を理解し、変更やコマンド実行を行い、うまくいったか確認し、次の一手を決めます。</p>
<p>これを可能にするのが3つの構成要素。今週ずっと登場する言葉なので整理しておきましょう：</p>
<ul>
<li><strong>モデル</strong> — 推論し文章を書く「頭脳」（Claude、GPT、Geminiなど）。</li>
<li><strong>ツール</strong> — 「手」にあたる部分：ファイルを読む、コードを編集する、コマンドを実行する、Web検索する。ツールこそがエージェントをエージェントたらしめます。</li>
<li><strong>ハーネス</strong> — 両者を安全につなぐ装置。Claude CodeやCopilotのエージェントモードがハーネスです。</li>
</ul>
<p>そして、皆さんの安心のために設計された部分——<strong>あなたは常に3つの安全装置を握っています</strong>：</p>
<ul>
<li><strong>権限。</strong>エージェントは重要な操作の前に必ず許可を求めます。「毎回確認」から「計画のみ（読むだけで何も変えない）」まで調整可能。</li>
<li><strong>ブレーキ。</strong><code>Esc</code>を押せば動作の途中でも停止し、文脈は保たれます。修正を入力すれば軌道修正します。</li>
<li><strong>巻き戻し。</strong>プロンプトごとにチェックポイントが作られます。実験が失敗したら巻き戻して別の方法へ。これが大胆な試行錯誤を<em>安全</em>にします。</li>
</ul>
<p>今日のテーマ「デリゲーション（委任）」とは、何を任せて何を手元に残すかを決めること。<strong>作業はエージェントに、判断はあなたに。</strong></p>`,
      },
    },
    {
      kind: 'lab', id: 'd1-lab2', optional: true, guided: false, minutes: 15,
      title: { en: 'Spot the loop in your own work', ja: '自分の業務でループを見つける' },
      steps: [
        {
          en: 'Watch the Google Cloud Tech video “AI agents explained” (8 min) from today’s materials.',
          ja: '今日の教材からGoogle Cloud Techの動画「AIエージェント入門」（8分）を観ます。',
        },
        {
          en: 'Pick one repetitive task from YOUR job — monthly report, meeting minutes, data check, competitor scan.',
          ja: '自分の業務から繰り返し作業を1つ選びます — 月次レポート、議事録、データチェック、競合調査など。',
        },
        {
          en: 'On paper or in notes, sketch how an agent would do it as a loop: what would it GATHER? What ACTIONS would it take? How would it VERIFY the result?',
          ja: '紙でもメモアプリでもOK。その作業をエージェントのループとして描いてみましょう：何を「収集」する？どんな「行動」をとる？結果をどう「検証」する？',
        },
        {
          en: 'Bonus: mark which step you would NOT delegate — the judgment you’d keep for yourself.',
          ja: 'ボーナス：委任「しない」ステップに印を付けましょう — 自分の手元に残す判断はどこですか？',
        },
      ],
      done: {
        en: 'You can describe a task from your own work as gather → act → verify. That sketch is hackathon fuel.',
        ja: '自分の業務を「収集→行動→検証」で説明できるようになりました。このスケッチはハッカソンの燃料になります。',
      },
    },
  ],

  resources: ['res-3b1b-llm', 'res-gct-agents', 'res-how-cc-works', 'res-karpathy'],

  quiz: [
    {
      q: { en: 'Why do LLMs hallucinate?', ja: 'LLMがハルシネーションを起こすのはなぜ？' },
      choices: [
        { en: 'They are programmed to guess when tired', ja: '疲れると推測するようプログラムされているから' },
        { en: 'They predict plausible words even when they lack knowledge', ja: '知識がなくても「もっともらしい単語」を予測するから' },
        { en: 'Their databases are out of date', ja: 'データベースが古いから' },
        { en: 'They copy errors from a single website', ja: '特定のWebサイトの誤りをコピーしているから' },
      ],
      answer: 1,
      why: {
        en: 'The model always predicts the most plausible continuation. With missing knowledge, “plausible” and “true” part ways — fluently. There is no database inside.',
        ja: 'モデルは常に「最ももっともらしい続き」を予測します。知識が欠けていると「もっともらしい」と「真実」が流暢に乖離します。中にデータベースはありません。',
      },
    },
    {
      q: { en: 'The agent loop, in order:', ja: 'エージェントループの正しい順番は？' },
      choices: [
        { en: 'Act → apologize → retry', ja: '行動 → 謝罪 → 再試行' },
        { en: 'Plan → execute → celebrate', ja: '計画 → 実行 → お祝い' },
        { en: 'Gather context → take action → verify results', ja: '情報収集 → 行動 → 結果の検証' },
        { en: 'Search → summarize → send', ja: '検索 → 要約 → 送信' },
      ],
      answer: 2,
      why: {
        en: 'Gather → act → verify, repeated until done. The verify step is what separates an agent from a very confident intern.',
        ja: '「収集→行動→検証」を完了まで繰り返します。この「検証」こそ、エージェントと自信過剰なインターンの分かれ目です。',
      },
    },
    {
      q: { en: 'Claude Code is best described as…', ja: 'Claude Codeを最もよく表すのは…' },
      choices: [
        { en: 'A model — the brain itself', ja: 'モデル — 頭脳そのもの' },
        { en: 'A harness — machinery that gives a model tools and safety rails', ja: 'ハーネス — モデルにツールと安全装置を与える機構' },
        { en: 'A programming language', ja: 'プログラミング言語' },
        { en: 'A website for asking questions', ja: '質問用のWebサイト' },
      ],
      answer: 1,
      why: {
        en: 'Claude Code is the harness; Claude is the model inside it. The harness supplies file access, command execution, permissions, and the loop.',
        ja: 'Claude Codeはハーネスで、Claudeはその中のモデル。ハーネスがファイルアクセス、コマンド実行、権限管理、そしてループを提供します。',
      },
    },
    {
      q: { en: 'What makes tools so important to an agent?', ja: 'エージェントにとってツールが重要な理由は？' },
      choices: [
        { en: 'They make responses faster', ja: '応答が速くなるから' },
        { en: 'They turn “text in, text out” into real actions in the world', ja: '「文章のやりとり」を現実の行動に変えるから' },
        { en: 'They reduce subscription costs', ja: '利用料金が下がるから' },
        { en: 'They translate between languages', ja: '言語間の翻訳をするから' },
      ],
      answer: 1,
      why: {
        en: 'Without tools, a model can only talk. With tools — read, edit, run, search — it can do. Tools are what make an agent agentic.',
        ja: 'ツールがなければモデルは話すだけ。読む・編集する・実行する・検索するツールがあって初めて「行動」できます。ツールこそがエージェントらしさの源です。',
      },
    },
    {
      q: { en: 'Mid-task, the agent heads in a wrong direction. The BEST move is:', ja: '作業の途中でエージェントが誤った方向へ。ベストな対応は？' },
      choices: [
        { en: 'Let it finish, then start over from scratch', ja: '最後までやらせてから、ゼロからやり直す' },
        { en: 'Press Esc, give a correction, and steer it back', ja: 'Escで止めて修正を伝え、軌道修正する' },
        { en: 'Open a new laptop', ja: '新しいPCを開く' },
        { en: 'Type in all capital letters', ja: 'すべて大文字で入力する' },
      ],
      answer: 1,
      why: {
        en: 'Interrupting is normal, expected, and cheap: Esc stops the action with context intact, your correction steers, and rewind is there if you need a bigger undo.',
        ja: '割り込みは正常で想定内、しかもローコスト。Escで文脈を保ったまま停止、修正で軌道修正、大きく戻したければ巻き戻し機能があります。',
      },
    },
  ],

  summary: {
    en: 'An LLM predicts the next word — brilliant with language, fluent even when wrong, blank about your world until you brief it. An agent wraps that brain in a loop (gather → act → verify) with tools for hands. And you always hold three safety nets: permissions, the Esc brake, and rewind. Delegate the labor; keep the judgment.',
    ja: 'LLMは「次の単語」を予測する仕組み。言語の天才ですが、間違うときも流暢で、あなたの状況は教えるまで白紙です。エージェントはその頭脳をループ（収集→行動→検証）で包み、ツールという手を持たせたもの。そしてあなたは常に3つの安全装置（権限・Escブレーキ・巻き戻し）を握っています。作業は委任、判断は手元に。',
  },
};
