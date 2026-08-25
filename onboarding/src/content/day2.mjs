// Day 2 — Description: talking to it well (prompting + context engineering)

export const day2 = {
  id: 'day2', num: 2,
  station: { en: 'Description', ja: 'ディスクリプション' },
  title: { en: 'Talking to it well', ja: '上手な頼み方' },
  tagline: {
    en: 'Two zoom levels of one skill: how you ask (prompting) and what the AI can see (context).',
    ja: '一つのスキルを二つの倍率で：どう頼むか（プロンプト）と、AIに何が見えているか（コンテキスト）。',
  },
  minutes: 120,
  timeChip: {
    en: 'Today: ~30 min reading · ~10 min watching · the rest is rewriting prompts and (optional) hands-on',
    ja: '今日の配分：読む約30分・観る約10分・残りはプロンプト書き換え練習と（任意の）ハンズオン',
  },
  streetTip: {
    en: 'Street smart #2 — New task, new chat. A cluttered conversation quietly makes the AI worse; a fresh one costs three seconds.',
    ja: '街の歩き方 その2 — 新しいタスクは新しいチャットで。散らかった会話はAIの精度を静かに下げます。新規チャットは3秒で作れます。',
  },
  artifact: {
    en: 'Souvenir: write a 5-line mini CLAUDE.md for your hackathon idea — project name, who it helps, tone, one “always do”, one “never do”.',
    ja: 'お土産：ハッカソン案のためのミニCLAUDE.md（5行）を書きましょう — プロジェクト名、誰の役に立つか、文体、「必ずやること」1つ、「やらないこと」1つ。',
  },

  warmup: [
    {
      q: { en: 'Yesterday: what is the agent loop?', ja: '昨日の復習：エージェントループとは？' },
      choices: [
        { en: 'Ask → answer → thank', ja: '質問 → 回答 → お礼' },
        { en: 'Gather context → take action → verify results', ja: '情報収集 → 行動 → 結果の検証' },
        { en: 'Install → configure → run', ja: 'インストール → 設定 → 実行' },
        { en: 'Copy → paste → pray', ja: 'コピー → 貼り付け → 祈る' },
      ],
      answer: 1,
      why: {
        en: 'Gather → act → verify, until done. If this is automatic for you already — excellent, that’s the spaced repetition working.',
        ja: '「収集→行動→検証」を完了まで。すでに反射で答えられたなら素晴らしい——間隔反復学習が効いています。',
      },
    },
    {
      q: { en: 'Yesterday: why is a hallucinated answer dangerous?', ja: '昨日の復習：ハルシネーションの回答が危険な理由は？' },
      choices: [
        { en: 'It’s written in poor grammar', ja: '文法が乱れているから' },
        { en: 'It sounds just as confident as a correct one', ja: '正しい回答と同じくらい自信満々に聞こえるから' },
        { en: 'It’s always about numbers', ja: '必ず数字に関する誤りだから' },
        { en: 'It crashes the app', ja: 'アプリがクラッシュするから' },
      ],
      answer: 1,
      why: {
        en: 'Wrong answers arrive in the same fluent, confident voice as right ones. Tone tells you nothing — verification does.',
        ja: '誤答は正答と同じ流暢で自信に満ちた口調でやってきます。口調からは何もわかりません。わかるのは検証だけです。',
      },
    },
    {
      q: { en: 'Yesterday: the “brilliant new colleague” mental model means…', ja: '昨日の復習：「優秀な新人」というメンタルモデルの意味は…' },
      choices: [
        { en: 'The AI will learn your ways over time on its own', ja: 'AIは放っておいても自然にやり方を覚える' },
        { en: 'Capable, but knows nothing about your world until you brief it', ja: '有能だが、あなたの状況は説明するまで何も知らない' },
        { en: 'It should be supervised by HR', ja: '人事部の監督が必要' },
        { en: 'It works best after a training period', ja: '研修期間を経ると本領を発揮する' },
      ],
      answer: 1,
      why: {
        en: 'Every session is day one for the AI. Today you learn how to write the perfect briefing — and how to make parts of it permanent.',
        ja: 'AIにとって毎セッションが「入社初日」。今日は完璧なブリーフィングの書き方と、その一部を恒久化する方法を学びます。',
      },
    },
  ],

  blocks: [
    {
      kind: 'concept', id: 'd2-prompting', minutes: 12, diagram: null,
      title: { en: 'Prompting like a pro (2026 edition)', ja: 'プロのプロンプト術（2026年版）' },
      body: {
        en: `<p>Prompting is not magic words. The current official guidance boils down to four habits:</p>
<ul>
<li><strong>Be explicit.</strong> Name the output you want: format, length, audience. “Summarize this” is a coin flip; “Summarize this in 3 bullets for a busy sales director” is a spec.</li>
<li><strong>Explain why.</strong> Models generalize from motivation. “Keep it under 100 words <em>because it goes in a mobile push notification</em>” beats a bare word limit — the model now understands the spirit of the rule.</li>
<li><strong>Be specific about the situation.</strong> Vague symptom, vague fix. “The March file crashes when I open the summary tab” beats “it’s broken.”</li>
<li><strong>Show examples.</strong> Two or three examples of the output you want often beat a paragraph of description. Format, tone, structure — the model mirrors what it sees.</li>
</ul>
<p>The <strong>golden rule</strong>: show your prompt to a colleague with no context. If they’d be confused, the model will be too.</p>
<p>One counter-lesson so you don’t become a prompt robot: <strong>vague prompts are a legitimate tool for exploring</strong>. “What would you improve in this document?” invites the model to surprise you. Precise for production, open for exploration.</p>
<p>And a 2026 note: older blog posts push elaborate role-play and XML tags everywhere. Modern models need much less ceremony — start simple, add structure only when output quality demands it.</p>`,
        ja: `<p>プロンプトは魔法の呪文ではありません。最新の公式ガイダンスは、次の4つの習慣に集約されます：</p>
<ul>
<li><strong>明確に。</strong>望む出力を指定する：形式、長さ、読み手。「これを要約して」は運まかせ。「多忙な営業部長向けに3行で要約して」は仕様書です。</li>
<li><strong>理由を添える。</strong>モデルは動機から意図を汲み取ります。「100字以内で。<em>モバイルのプッシュ通知に載せるから</em>」は、単なる字数制限より効きます——ルールの精神まで伝わるからです。</li>
<li><strong>状況を具体的に。</strong>症状が曖昧なら対処も曖昧に。「壊れています」より「3月のファイルで、サマリータブを開くと落ちます」。</li>
<li><strong>例を見せる。</strong>望む出力の例を2〜3個見せるほうが、説明の段落より効果的なことがよくあります。形式・トーン・構成——モデルは見たものを鏡のように再現します。</li>
</ul>
<p><strong>黄金律</strong>：そのプロンプトを、事情を知らない同僚に見せてみてください。同僚が戸惑うなら、モデルも戸惑います。</p>
<p>プロンプトロボットにならないための逆の教えも一つ：<strong>曖昧なプロンプトは「探索」の正当な道具</strong>です。「この文書、どこを改善できますか？」はモデルに驚きの提案をさせる誘い水。本番は精密に、探索は開放的に。</p>
<p>2026年の補足：古い記事には凝ったロールプレイやXMLタグの多用が載っていますが、現代のモデルにそこまでの儀式は不要です。シンプルに始めて、出力の質が求めるときだけ構造を足しましょう。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd2-lab1', optional: true, guided: true, minutes: 20,
      title: { en: 'Prompt makeover studio', ja: 'プロンプト・メイクオーバー' },
      steps: [
        {
          en: 'Take these three weak prompts: ① “Make this email better” ② “Analyze this data” ③ “Write something about our new product”.',
          ja: '弱いプロンプト3本を用意しました：①「このメールを良くして」②「このデータを分析して」③「新製品について何か書いて」。',
        },
        {
          en: 'Rewrite each using the four habits: explicit output, a why, specific situation, and (for one of them) an example.',
          ja: 'それぞれを4つの習慣で書き直しましょう：明確な出力指定、理由、具体的な状況、そして（どれか1本には）例を添える。',
        },
        {
          en: 'If you have any AI chat: run the before AND after versions and compare. No tools? Compare with a neighbor’s rewrite tomorrow.',
          ja: 'AIチャットが使えるなら、書き換え前と後の両方を実行して比較を。ツールがなければ、明日ほかの参加者の書き換えと見比べてみましょう。',
        },
        {
          en: 'Save your best rewrite — you’ll reuse the pattern all week.',
          ja: 'ベストの書き換えは保存を。このパターンは今週ずっと使い回せます。',
        },
      ],
      done: {
        en: 'Your rewrites name the audience, the format, and the why. You can feel the difference between a wish and a brief.',
        ja: '書き換え後のプロンプトに「読み手・形式・理由」が入っていれば合格。「願望」と「依頼書」の違いを体感できたはずです。',
      },
    },
    {
      kind: 'concept', id: 'd2-context', minutes: 12, diagram: 'context',
      title: { en: 'Context: the desk your AI works on', ja: 'コンテキスト：AIの作業デスク' },
      body: {
        en: `<p>Here is the single most important technical fact of the week: <strong>the AI can only use what fits on its desk</strong> — the <em>context window</em>. Your messages, files it read, its own replies: everything lands on that desk. The desk is big, but finite, and — crucially — <strong>a crowded desk makes the AI measurably worse</strong>. Engineers call the slow degradation of long, cluttered sessions <em>context rot</em>.</p>
<p>That’s why <em>context engineering</em> — curating what the AI sees — has overtaken prompt-wordsmithing as the higher-leverage skill. The principle: <strong>the smallest set of high-value information that gets the job done</strong>. In practice, three habits:</p>
<ul>
<li><strong>New task, new session.</strong> Don’t pile unrelated work into one endless chat.</li>
<li><strong>Point, don’t dump.</strong> Tell the agent <em>which</em> file or section matters instead of pasting everything you have.</li>
<li><strong>Summarize to continue.</strong> When a session gets long, ask for a summary and carry that into a fresh chat. (Claude Code automates this as “compaction.”)</li>
</ul>
<p>But wait — if sessions keep resetting, how does the AI ever know your standing rules? Meet <strong>the sticky note taped to the monitor</strong>: a small file of permanent instructions loaded at the start of every session.</p>
<ul>
<li>In Claude Code it’s called <strong>CLAUDE.md</strong> — project rules, conventions, “always/never” lists. Keep it short (the docs say: if removing a line changes nothing, cut it).</li>
<li>In Copilot it’s <strong>custom instructions</strong> (<code>.github/copilot-instructions.md</code>) — and Copilot in VS Code can read your CLAUDE.md too. <strong>One briefing, both tools.</strong></li>
<li><strong>Copilot Spaces</strong> takes the same idea team-wide: a shared bundle of documents that lets Copilot answer like your most experienced colleague. Feeding institutional knowledge to AI — remember that phrase for the hackathon.</li>
</ul>`,
        ja: `<p>今週いちばん重要な技術的事実です：<strong>AIは「デスクの上に載っているもの」しか使えません</strong>。このデスクが<em>コンテキストウィンドウ</em>。あなたのメッセージ、読み込んだファイル、AI自身の返答——すべてがこのデスクに載ります。デスクは広いですが有限で、しかも重要なことに、<strong>散らかったデスクはAIの精度を目に見えて下げます</strong>。長く散らかったセッションでじわじわ起きる劣化を、エンジニアは<em>コンテキストの劣化（context rot）</em>と呼びます。</p>
<p>だからこそ、AIに見せるものを厳選する<em>コンテキストエンジニアリング</em>が、プロンプトの言い回し磨きより高レバレッジなスキルになりました。原則は<strong>「仕事を完遂できる、価値の高い最小限の情報」</strong>。実践は3つの習慣で：</p>
<ul>
<li><strong>新しいタスクは新しいセッションで。</strong>無関係な作業を一つの延々と続くチャットに積み上げない。</li>
<li><strong>全部渡さず、指し示す。</strong>手持ちの資料を全部貼るのではなく、<em>どの</em>ファイル・どの箇所が重要かを伝える。</li>
<li><strong>要約してつなぐ。</strong>セッションが長くなったら要約を作らせ、それを持って新しいチャットへ。（Claude Codeはこれを「コンパクション」として自動化しています。）</li>
</ul>
<p>でも待って——セッションが毎回リセットされるなら、AIはどうやって恒久ルールを知るの？ そこで登場するのが<strong>「モニターに貼った付箋」</strong>：毎セッション開始時に自動で読み込まれる、小さな常設指示ファイルです。</p>
<ul>
<li>Claude Codeでは<strong>CLAUDE.md</strong>と呼びます——プロジェクトのルール、慣習、「必ず／禁止」リスト。短く保つのが鉄則（公式いわく：消しても挙動が変わらない行は削除）。</li>
<li>Copilotでは<strong>カスタム指示</strong>（<code>.github/copilot-instructions.md</code>）。しかもVS CodeのCopilotはCLAUDE.mdも読めます。<strong>1つのブリーフィングで両方のツールに効く</strong>のです。</li>
<li><strong>Copilot Spaces</strong>は同じ発想のチーム版：文書をまとめて共有し、Copilotを「最古参の同僚」のように答えさせる仕組み。「組織の知をAIに与える」——ハッカソンで思い出したいフレーズです。</li>
</ul>`,
      },
    },
    {
      kind: 'lab', id: 'd2-lab2', optional: true, guided: false, minutes: 30,
      title: { en: 'Feed an AI your team’s knowledge (Copilot Spaces)', ja: 'AIにチームの知識を教える（Copilot Spaces）' },
      steps: [
        {
          en: 'Open the GitHub Skills exercise “Scale institutional knowledge using Copilot Spaces” from today’s materials. It runs fully in the browser.',
          ja: '今日の教材からGitHub Skills演習「Copilot Spacesでナレッジを共有する」を開きます。すべてブラウザ内で完結します。',
        },
        {
          en: 'Follow Step 1: create a Space and load the sample company’s process documents into it.',
          ja: 'ステップ1に従い、Spaceを作成してサンプル企業の業務プロセス文書を読み込ませます。',
        },
        {
          en: 'Ask the Space questions a new team member would ask — watch it answer from the documents, not from the internet.',
          ja: '新入りメンバーが聞きそうな質問をSpaceに投げてみましょう。インターネットではなく、文書に基づいて答える様子を観察してください。',
        },
        {
          en: 'No Copilot access yet? Read the exercise’s step pages instead and note: which 3 documents from YOUR team would you load first?',
          ja: 'Copilotがまだ使えない場合は、演習の手順ページを読むだけでもOK。「自分のチームなら最初にどの3文書を読み込ませるか」をメモしましょう。',
        },
      ],
      done: {
        en: 'You’ve seen (or can describe) how a pile of documents becomes a colleague you can question. That’s context engineering at team scale.',
        ja: '文書の山が「質問できる同僚」に変わる様子を体験（または説明）できました。これがチーム規模のコンテキストエンジニアリングです。',
      },
    },
  ],

  resources: ['res-prompt-2026', 'res-gct-context', 'res-anthropic-context', 'res-copilot-prompt', 'res-vscode-custom', 'res-spaces-exercise'],

  quiz: [
    {
      q: { en: 'Which prompt will most likely get a useful result on the first try?', ja: '一発で使える結果が返ってきそうなプロンプトはどれ？' },
      choices: [
        { en: '“Improve this report”', ja: '「このレポートを改善して」' },
        { en: '“Fix the problems”', ja: '「問題を直して」' },
        { en: '“Rewrite this intro in 2 sentences for hospital pharmacists, friendly but formal — it opens our newsletter”', ja: '「この導入文を、病院薬剤師向けに2文で、親しみやすく丁寧に書き直して。ニュースレターの冒頭に使います」' },
        { en: '“Make it pop”', ja: '「もっとパッと目を引く感じに」' },
      ],
      answer: 2,
      why: {
        en: 'It names the audience, the format, the tone, AND the why. The other three would confuse a human colleague too — remember the golden rule.',
        ja: '読み手・形式・トーン・理由がすべて入っています。他の3つは人間の同僚でも戸惑うはず——黄金律を思い出しましょう。',
      },
    },
    {
      q: { en: 'Adding “because it will be read aloud by a screen reader” to a formatting request helps because…', ja: '書式の依頼に「スクリーンリーダーで読み上げられるため」と添えると効果的なのは、なぜ？' },
      choices: [
        { en: 'Longer prompts always work better', ja: '長いプロンプトは常に効果的だから' },
        { en: 'The model generalizes from the reason and applies the spirit of the rule', ja: 'モデルが理由から意図を汲み、ルールの精神まで適用するから' },
        { en: 'It activates a special accessibility mode', ja: '特別なアクセシビリティモードが起動するから' },
        { en: 'It makes the model reply faster', ja: '返答が速くなるから' },
      ],
      answer: 1,
      why: {
        en: 'Motivation lets the model handle cases you didn’t list. It now knows WHY — so it avoids other read-aloud problems you never mentioned.',
        ja: '動機を伝えると、列挙していないケースにも対応してくれます。「なぜ」を知ったモデルは、あなたが書かなかった読み上げ上の問題まで避けるようになります。',
      },
    },
    {
      q: { en: 'What is “context rot”?', ja: '「コンテキストの劣化（context rot）」とは？' },
      choices: [
        { en: 'When your files get corrupted', ja: 'ファイルが破損すること' },
        { en: 'Quality quietly degrading as a session grows long and cluttered', ja: 'セッションが長く散らかるにつれ、静かに精度が落ちていくこと' },
        { en: 'The AI forgetting its training data', ja: 'AIが学習データを忘れること' },
        { en: 'An expired software license', ja: 'ソフトウェアライセンスの期限切れ' },
      ],
      answer: 1,
      why: {
        en: 'A crowded desk makes the AI worse — gradually and silently. The fix costs three seconds: a fresh session per task, carrying over only a summary.',
        ja: '散らかったデスクはAIの精度を、静かに徐々に下げます。対策は3秒：タスクごとに新しいセッションを開き、要約だけを持ち込むことです。',
      },
    },
    {
      q: { en: 'What belongs in a CLAUDE.md file?', ja: 'CLAUDE.mdに書くべき内容は？' },
      choices: [
        { en: 'A complete history of the project', ja: 'プロジェクトの完全な履歴' },
        { en: 'Short standing rules: conventions, always-dos, never-dos', ja: '短い常設ルール：慣習、必ずやること、やらないこと' },
        { en: 'Your daily conversation logs', ja: '日々の会話ログ' },
        { en: 'As much detail as possible, to be safe', ja: '念のため、できる限り詳細に全部' },
      ],
      answer: 1,
      why: {
        en: 'It’s a sticky note, not a novel. Officially: bloated CLAUDE.md files cause the AI to ignore your actual instructions. If cutting a line changes nothing, cut it.',
        ja: '付箋であって小説ではありません。公式ドキュメント曰く、肥大化したCLAUDE.mdは肝心の指示を無視される原因に。消しても挙動が変わらない行は削除しましょう。',
      },
    },
    {
      q: { en: 'Copilot Spaces is best described as…', ja: 'Copilot Spacesを最もよく表すのは…' },
      choices: [
        { en: 'A faster version of Copilot', ja: 'Copilotの高速版' },
        { en: 'A shared bundle of team documents that Copilot answers from', ja: 'チーム文書をまとめて共有し、Copilotがそれに基づいて答える仕組み' },
        { en: 'A video-calling feature', ja: 'ビデオ会議機能' },
        { en: 'A place to store code backups', ja: 'コードのバックアップ置き場' },
      ],
      answer: 1,
      why: {
        en: 'Load your team’s documents once, and everyone can question them like a veteran colleague. Institutional knowledge, made conversational.',
        ja: 'チームの文書を一度読み込ませれば、全員がベテラン同僚のように質問できます。組織の知を、会話できる形に変える仕組みです。',
      },
    },
  ],

  summary: {
    en: 'Prompting: be explicit, explain why, be specific, show examples — and test against the golden rule (would a context-free colleague get it?). Context: the AI works on a finite desk; crowding degrades it. New task → new session; point, don’t dump; summarize to continue. Standing rules live in the sticky note — CLAUDE.md / custom instructions — and Copilot Spaces scales the idea to your whole team.',
    ja: 'プロンプトは「明確に・理由を・具体的に・例を見せる」、そして黄金律（事情を知らない同僚に通じるか？）で検証。コンテキストは有限のデスクで、散らかると劣化します。新タスクは新セッション、全部渡さず指し示す、要約してつなぐ。恒久ルールは付箋——CLAUDE.md／カスタム指示——に書き、Copilot Spacesがそれをチーム全体に広げます。',
  },
};
