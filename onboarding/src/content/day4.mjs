// Day 4 — Discernment: how do I know it's right?

export const day4 = {
  id: 'day4', num: 4,
  station: { en: 'Discernment', ja: 'ディサーンメント' },
  title: { en: 'How do I know it’s right?', ja: 'それ、本当に合ってる？' },
  tagline: {
    en: 'Plan before you build, verify before you trust — the day that separates power users from lucky users.',
    ja: '作る前に計画し、信じる前に検証する。パワーユーザーと「たまたまうまくいった人」を分ける日。',
  },
  minutes: 120,
  timeChip: {
    en: 'Today: ~30 min reading · the rest is the interview lab — the single highest-value exercise of the week',
    ja: '今日の配分：読む約30分・残りはインタビュー実習——今週いちばん価値のある演習です',
  },
  streetTip: {
    en: 'Street smart #4 — Feeling fast isn’t being fast. In one famous study, developers using AI felt 20% faster while actually being slower. Measure with a check, not a vibe.',
    ja: '街の歩き方 その4 — 「速い気がする」と「実際に速い」は別物。有名な研究では、AIを使った開発者は「20%速くなった」と感じながら実際は遅くなっていました。体感ではなくチェックで測りましょう。',
  },
  artifact: {
    en: 'Souvenir: a real SPEC.md for your hackathon idea, written by an AI interviewing YOU. Teams with a spec finish hackathons; teams without one finish arguments.',
    ja: 'お土産：AIがあなたにインタビューして書き上げた、ハッカソン案の本物のSPEC.md。仕様書のあるチームはハッカソンを完走し、ないチームは口論を完走します。',
  },

  warmup: [
    {
      q: { en: 'Day 3: when is vibe coding perfectly fine?', ja: 'Day 3の復習：バイブコーディングが全く問題ない場面は？' },
      choices: [
        { en: 'Never — always read every line', ja: '常にダメ——全行読むべき' },
        { en: 'Prototypes, personal tools, and demos with sample data', ja: '試作品・個人用ツール・ダミーデータのデモ' },
        { en: 'Anything, as long as it runs', ja: '動きさえすれば何でも' },
        { en: 'Only on Fridays', ja: '金曜日のみ' },
      ],
      answer: 1,
      why: {
        en: 'Prototype freely, with invented data. The line: things others rely on, or real personal data — those need review.',
        ja: 'ダミーデータでの試作は自由自在に。境界線は「他人が頼るもの」と「本物の個人データ」——そこからはレビューが必要です。',
      },
    },
    {
      q: { en: 'Day 2: what is the CLAUDE.md “sticky note” test for every line?', ja: 'Day 2の復習：CLAUDE.mdの各行に課す「付箋テスト」とは？' },
      choices: [
        { en: 'Is it grammatically correct?', ja: '文法的に正しいか？' },
        { en: 'Would removing it change the AI’s behavior? If not, cut it', ja: '消したらAIの挙動が変わるか？変わらないなら削除' },
        { en: 'Is it longer than 10 words?', ja: '10語より長いか？' },
        { en: 'Was it approved by a manager?', ja: '上司の承認を得たか？' },
      ],
      answer: 1,
      why: {
        en: 'Short survives; bloat gets ignored. Every line must earn its place on the sticky note.',
        ja: '短ければ生き残り、肥大化すれば無視されます。付箋の上の一行一行に、存在価値を証明させましょう。',
      },
    },
    {
      q: { en: 'Day 1: “the agent stops when the work LOOKS done” — why does that matter?', ja: 'Day 1の復習：「エージェントは仕事が“できたように見えた”ら止まる」——なぜ重要？' },
      choices: [
        { en: 'It means agents are lazy', ja: 'エージェントが怠け者だという意味だから' },
        { en: 'Without a check to run, plausible-looking is the only finish line it has', ja: '実行できるチェックがなければ、「それらしく見える」が唯一のゴールになるから' },
        { en: 'It only affects slow computers', ja: '遅いPCだけの問題だから' },
        { en: 'It is a bug that will be fixed', ja: 'いずれ修正されるバグだから' },
      ],
      answer: 1,
      why: {
        en: 'Exactly today’s theme: give it a real finish line — a test, a rule, an expected result — and it will iterate until it truly crosses it.',
        ja: 'まさに今日のテーマ。本物のゴールライン——テスト、ルール、期待値——を渡せば、本当に越えるまで自走してくれます。',
      },
    },
  ],

  blocks: [
    {
      kind: 'concept', id: 'd4-plan', minutes: 12, diagram: null,
      title: { en: 'Plan first, build second (and let the AI interview you)', ja: 'まず計画、それから実装（AIにインタビューさせよう）' },
      body: {
        en: `<p>Professional agentic work follows a rhythm: <strong>explore → plan → build → save</strong>. Let the agent read and understand first, agree on a plan, <em>then</em> let it build, and commit when it works. Both your tools support this natively — Claude Code even has a <strong>plan mode</strong> where it can read everything but change nothing until you approve its plan.</p>
<p>When to bother planning? Simple: <strong>if you could describe the change in one sentence, skip the plan.</strong> For everything bigger, the plan is where you catch misunderstandings while they’re still cheap.</p>
<p>Now the crown jewel of the week — the <strong>interview pattern</strong>. Instead of you writing a specification (hard!), have the AI interview you (easy — you just answer questions about your own idea, your home turf). Copy-paste this, adapted from the official docs:</p>
<p><code>I want to build [your idea]. Interview me in detail: ask about the users, the workflow, edge cases, concerns, and tradeoffs. Don’t ask obvious questions — dig into the hard parts I might not have considered. Keep interviewing until we’ve covered everything, then write a complete spec to SPEC.md.</code></p>
<p>The result is a <strong>spec</strong>: a written description of what to build, what’s out of scope, and how to verify it works. The good-spec test, straight from the docs: it names the parts involved, says what is <em>out</em> of scope, and <strong>ends with a verification step</strong>.</p>
<p>Then the pro move: <strong>take the spec to a fresh session</strong> (or a teammate, or a different tool) to build from. The spec — not the chat history — becomes the source of truth. That’s the whole idea the industry calls <em>spec-driven development</em>, and it’s why your domain expertise beats coding experience at a hackathon: <strong>the bottleneck has moved from writing code to describing what you actually want.</strong></p>`,
        ja: `<p>プロのエージェント活用にはリズムがあります：<strong>探索 → 計画 → 実装 → 保存</strong>。まずエージェントに読ませて理解させ、計画に合意してから作らせ、動いたらコミット。どちらのツールもこの流れを標準サポートしており、Claude Codeには「読めるが、承認まで一切変更できない」<strong>プランモード</strong>まであります。</p>
<p>いつ計画するべきか？シンプルです：<strong>変更を一文で説明できるなら、計画は省略してよし。</strong>それより大きいものはすべて、誤解がまだ安上がりなうちに計画段階で捕まえましょう。</p>
<p>そして今週の最重要テクニック——<strong>インタビューパターン</strong>。あなたが仕様書を書く（難しい！）のではなく、AIにあなたをインタビューさせるのです（簡単——自分のアイデアについて質問に答えるだけ。ホームグラウンドです）。公式ドキュメント由来のこの文面をコピペしてください：</p>
<p><code>[あなたのアイデア]を作りたい。私に詳しくインタビューして：ユーザー、業務の流れ、例外ケース、懸念点、トレードオフについて質問して。当たり前の質問ではなく、私が見落としていそうな難所を掘り下げて。すべてカバーできたら、完全な仕様書をSPEC.mdに書いて。</code></p>
<p>成果物が<strong>仕様書（スペック）</strong>：何を作るか、何を作らないか、どう検証するかを書いた文書です。良い仕様書のテストも公式から：関係する部品を名指しし、対象<em>外</em>を明記し、<strong>検証手順で締めくくられている</strong>こと。</p>
<p>仕上げのプロ技：<strong>その仕様書を新しいセッションに持ち込んで</strong>実装させます（チームメイトや別ツールでも可）。チャット履歴ではなく仕様書が「真実の源」になる——これが業界で<em>仕様駆動開発（SDD）</em>と呼ばれる考え方です。ハッカソンで業務知識がコーディング経験に勝る理由もここにあります：<strong>ボトルネックはコードを書くことから、「本当に欲しいものを言語化すること」に移った</strong>のです。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd4-lab1', optional: true, guided: true, minutes: 30,
      title: { en: 'The interview — turn your idea into a spec', ja: 'インタビュー実習 — アイデアを仕様書に変える' },
      steps: [
        {
          en: 'Open any AI chat (claude.ai works great — no installs needed). Have your Day-3 one-paragraph description ready.',
          ja: 'AIチャットを開きます（claude.aiが最適。インストール不要です）。Day 3で書いた1段落の依頼文を手元に。',
        },
        {
          en: 'Paste the interview prompt from today’s concept block, with your idea in the blank. Answer honestly — you are the world expert on this problem.',
          ja: '今日のコンセプトにあったインタビュー用プロンプトに自分のアイデアを入れて貼り付けます。正直に答えましょう——この課題の世界一の専門家はあなたです。',
        },
        {
          en: 'Push back at least once (“actually, that assumption is wrong because…”). Watch the spec get better every time you do.',
          ja: '最低1回は反論を（「いや、その前提は違う。なぜなら…」）。反論のたびに仕様書が良くなるのを実感してください。',
        },
        {
          en: 'Save the final SPEC.md text. Check it against the good-spec test: parts named? out-of-scope stated? verification step at the end?',
          ja: '完成したSPEC.mdのテキストを保存。良い仕様書テストで確認を：部品は名指しされている？対象外は明記？最後に検証手順はある？',
        },
      ],
      done: {
        en: 'A spec exists that a stranger (or an agent) could build from without asking you a single question. That document is worth more than a day of coding.',
        ja: '見知らぬ人（またはエージェント）が、あなたに一切質問せずに実装できる仕様書ができました。この一枚は丸一日のコーディングより価値があります。',
      },
    },
    {
      kind: 'concept', id: 'd4-verify', minutes: 12, diagram: null,
      title: { en: 'Trust, but verify — your reliability instruments', ja: '信頼せよ、されど検証せよ — 信頼性の道具箱' },
      body: {
        en: `<p>The docs put it perfectly: <em>the agent stops when the work looks done — without a check it can run, you become the verification loop</em>. So the #1 habit: <strong>always give the AI a way to prove it worked</strong>. “Build X, then verify that clicking Spin shows a restaurant name” beats “build X” every single time. And ask for <strong>evidence, not assertions</strong>: “show me the output of the check,” not “did it work?”</p>
<p>Your reliability toolbox — four instruments, all usable this week:</p>
<ul>
<li><strong>Checks in the prompt.</strong> End every build request with “…then verify that [concrete result].” Free, instant, powerful.</li>
<li><strong>Structured outputs.</strong> Demand a fixed format — a table with named columns, a template, a checklist. Structured results are comparable, reviewable, and instantly reveal what’s missing. This is standardization magic for teams: same format in, same format out, every time, no matter who asks.</li>
<li><strong>Fresh-context review.</strong> An AI reviewing code in the same session is biased toward work it just wrote (sound familiar? Proofreading your own email…). Open a <em>new</em> session — or a subagent — and ask it to find problems. Fresh eyes, honest review.</li>
<li><strong>Subagents.</strong> Helpers with their own clean memory. “Use a subagent to research X and report back a summary” keeps your main session’s desk tidy while the side-work happens elsewhere. Skills’ teammate — you’ll meet the full standardization family tomorrow.</li>
</ul>
<p>Finally, the five classic failure patterns — recognize them and you’re ahead of most engineers:</p>
<ul>
<li><strong>The kitchen-sink session</strong> — five unrelated tasks, one bloated chat. Fix: new task, new session.</li>
<li><strong>Correcting over and over</strong> — each failed fix pollutes the desk further. Fix: after two failed corrections, restart with a better brief.</li>
<li><strong>The over-stuffed sticky note</strong> — a bloated CLAUDE.md that gets ignored. Fix: prune ruthlessly.</li>
<li><strong>The trust-then-verify gap</strong> — shipping what you never checked. Fix: if you can’t verify it, don’t ship it.</li>
<li><strong>The infinite exploration</strong> — letting the agent read the world before starting. Fix: scope narrowly; point it at what matters.</li>
</ul>`,
        ja: `<p>公式ドキュメントの至言：<em>エージェントは仕事が「できたように見えた」ところで止まる——実行できるチェックがなければ、検証ループはあなた自身になる</em>。だから習慣その1：<strong>AIには常に「動いた証明の方法」を渡す</strong>こと。「Xを作って」より「Xを作って、Spinを押すと店名が表示されることを確認して」が毎回勝ちます。そして<strong>主張ではなく証拠</strong>を求めましょう：「動いた？」ではなく「チェックの出力を見せて」。</p>
<p>信頼性の道具箱——今週から使える4つの道具：</p>
<ul>
<li><strong>プロンプト内チェック。</strong>すべての依頼を「…そして[具体的な結果]を検証して」で締める。無料・即効・強力。</li>
<li><strong>構造化出力。</strong>固定形式を要求する——列名つきの表、テンプレート、チェックリスト。構造化された結果は比較でき、レビューでき、抜けが一目でわかります。チームの標準化には魔法のような効果：誰が頼んでも、同じ形式で入って同じ形式で出てくる。</li>
<li><strong>新しい文脈でのレビュー。</strong>同じセッション内のAIは、直前に自分が書いたものに甘くなります（心当たりは？自分のメールの校正…）。<em>新しい</em>セッション——またはサブエージェント——を開いて、問題探しを頼みましょう。新鮮な目、正直なレビュー。</li>
<li><strong>サブエージェント。</strong>まっさらな記憶を持つ助っ人。「サブエージェントでXを調査して、要約だけ報告して」と頼めば、本体のデスクは散らからず、別働隊が動いてくれます。スキルの相棒——標準化ファミリーの全貌は明日登場します。</li>
</ul>
<p>最後に、古典的な5つの失敗パターン。見抜ければ、並のエンジニアより一歩先です：</p>
<ul>
<li><strong>ごった煮セッション</strong> — 無関係な5タスクを1つの肥大チャットで。対策：新タスクは新セッション。</li>
<li><strong>修正の無限ループ</strong> — 失敗した修正のたびにデスクが汚れる。対策：修正2回失敗で、より良い依頼文から仕切り直し。</li>
<li><strong>パンパンの付箋</strong> — 肥大化して無視されるCLAUDE.md。対策：容赦なく剪定。</li>
<li><strong>検証なき信頼</strong> — 確認していないものを出荷。対策：検証できないなら、出さない。</li>
<li><strong>果てなき探索</strong> — 開始前に世界中を読ませてしまう。対策：範囲を絞り、重要な場所を指し示す。</li>
</ul>`,
      },
    },
    {
      kind: 'lab', id: 'd4-lab2', optional: true, guided: false, minutes: 25,
      title: { en: 'Red-team your own spec', ja: '自分の仕様書をレッドチームせよ' },
      steps: [
        {
          en: 'Open a FRESH chat session (that’s the point). Paste your SPEC.md from the previous lab.',
          ja: '「新しい」チャットセッションを開きます（そこがポイント）。先ほどのSPEC.mdを貼り付けます。',
        },
        {
          en: 'Ask: “Act as a critical reviewer. Find the 3 biggest gaps or risks in this spec. Only flag things that would affect whether it works — no nitpicks.”',
          ja: '依頼：「批判的なレビュアーとして、この仕様書の最大のギャップ・リスクを3つ挙げて。動作に影響することだけを指摘し、些末な指摘は不要」。',
        },
        {
          en: 'Then practice structured output: “Now produce a test checklist as a table with columns: #, action, expected result.”',
          ja: '続けて構造化出力の練習：「テストチェックリストを表で作って。列は：番号、操作、期待される結果」。',
        },
        {
          en: 'Fold the best findings back into your spec. Notice how the fresh session critiqued things the first session never mentioned.',
          ja: '良い指摘を仕様書に反映しましょう。最初のセッションが一言も触れなかった問題を、新しいセッションが指摘したことに注目。',
        },
      ],
      done: {
        en: 'Your spec survived an adversarial review and now carries a structured test checklist. You just did professional-grade quality work — without writing a line of code.',
        ja: '仕様書が敵対的レビューを生き延び、構造化されたテストチェックリストまで備えました。コードを1行も書かずに、プロ級の品質管理をやり遂げたのです。',
      },
    },
  ],

  resources: ['res-cc-best', 'res-speckit', 'res-subagents-doc'],

  quiz: [
    {
      q: { en: 'The #1 verification habit is:', ja: '検証の習慣その1は？' },
      choices: [
        { en: 'Ask “are you sure?” after every answer', ja: '毎回「本当に？」と聞き返す' },
        { en: 'Give the AI a concrete check it can run, and ask for the evidence', ja: 'AIに実行できる具体的なチェックを渡し、証拠を出させる' },
        { en: 'Only use AI for unimportant work', ja: '重要でない作業にだけAIを使う' },
        { en: 'Read the AI’s reasoning very carefully', ja: 'AIの思考過程を熟読する' },
      ],
      answer: 1,
      why: {
        en: '“Are you sure?” invites another fluent guess. A runnable check — “verify clicking Spin shows a name, show me the output” — turns looks-done into is-done.',
        ja: '「本当に？」は、もう一つの流暢な推測を招くだけ。実行できるチェック——「Spinで店名が出ることを確認し、出力を見せて」——が「できたように見える」を「できた」に変えます。',
      },
    },
    {
      q: { en: 'Why review work in a FRESH session?', ja: 'レビューを「新しい」セッションでやる理由は？' },
      choices: [
        { en: 'Fresh sessions are faster', ja: '新しいセッションは速いから' },
        { en: 'The same session is biased toward the work it just produced', ja: '同じセッションは、直前に自分が作ったものに甘くなるから' },
        { en: 'Old sessions expire after an hour', ja: '古いセッションは1時間で期限切れになるから' },
        { en: 'It saves subscription costs', ja: '利用料の節約になるから' },
      ],
      answer: 1,
      why: {
        en: 'Same reason you can’t proofread your own email: the context that produced the work defends the work. Fresh eyes — new session or subagent — give honest reviews.',
        ja: '自分のメールを自分で校正できないのと同じ理由。作った文脈は、作ったものを擁護します。新鮮な目——新セッションかサブエージェント——が正直なレビューをくれます。',
      },
    },
    {
      q: { en: 'The interview pattern is powerful for non-engineers because…', ja: 'インタビューパターンが非エンジニアに強力な理由は…' },
      choices: [
        { en: 'It requires no thinking', ja: '何も考えなくていいから' },
        { en: 'Answering questions about your own domain is your home turf — the AI turns answers into a spec', ja: '自分の業務領域についての質問に答えるのはホームグラウンドで、AIが回答を仕様書に変換してくれるから' },
        { en: 'It skips the planning phase', ja: '計画フェーズを省略できるから' },
        { en: 'It works without any AI', ja: 'AIなしでも機能するから' },
      ],
      answer: 1,
      why: {
        en: 'Writing a spec is hard; answering expert questions about your own problem is easy. The pattern converts your domain expertise — the thing you have most of — into the artifact agents need most.',
        ja: '仕様書を書くのは難しい。でも自分の課題について専門家として質問に答えるのは簡単。このパターンは、あなたが最も豊富に持つ業務知識を、エージェントが最も必要とする成果物に変換します。',
      },
    },
    {
      q: { en: 'A good spec always ends with…', ja: '良い仕様書が必ず末尾に備えるものは…' },
      choices: [
        { en: 'A thank-you note', ja: 'お礼の言葉' },
        { en: 'A list of nice-to-have features', ja: 'あったら嬉しい機能のリスト' },
        { en: 'A verification step — how to prove it works end-to-end', ja: '検証手順——端から端まで動く証明の方法' },
        { en: 'The project budget', ja: 'プロジェクト予算' },
      ],
      answer: 2,
      why: {
        en: 'Parts named, out-of-scope stated, verification at the end. That last step is what lets an agent — or a teammate — know when they’re actually finished.',
        ja: '部品を名指し、対象外を明記、最後に検証手順。この最後の一歩があるから、エージェントも（チームメイトも）「本当に完了した」瞬間がわかるのです。',
      },
    },
    {
      q: { en: 'You’ve corrected the AI twice and it’s still wrong. The playbook says:', ja: 'AIを2回修正してもまだ間違っている。定石は？' },
      choices: [
        { en: 'Correct it a third, fourth, fifth time — persistence wins', ja: '3回目、4回目、5回目——粘り勝ちを狙う' },
        { en: 'Start a fresh session with a better-written brief', ja: 'より良く書いた依頼文で、新しいセッションから仕切り直す' },
        { en: 'Give up on AI for this task', ja: 'このタスクでのAI活用は諦める' },
        { en: 'Switch to a more expensive model immediately', ja: '即座に高価なモデルへ切り替える' },
      ],
      answer: 1,
      why: {
        en: 'Every failed correction adds clutter to the desk, making the next attempt worse — that’s the “correcting over and over” failure pattern. Two strikes → fresh session, better brief.',
        ja: '失敗した修正は毎回デスクを散らかし、次の試行をさらに悪化させます——これが「修正の無限ループ」という失敗パターン。2ストライクで新セッション＆より良い依頼文へ。',
      },
    },
  ],

  summary: {
    en: 'Rhythm: explore → plan → build → save (skip the plan only for one-sentence changes). The interview pattern converts your domain expertise into a spec — parts named, out-of-scope stated, verification at the end — and a fresh session builds from it. Verify with instruments, not vibes: checks in the prompt, structured outputs, fresh-context review, subagents. And know the five failure patterns by sight.',
    ja: 'リズムは「探索→計画→実装→保存」（計画を省くのは一文で説明できる変更だけ）。インタビューパターンが業務知識を仕様書に変え——部品の名指し、対象外の明記、末尾の検証手順——新しいセッションがそれを実装します。検証は体感でなく道具で：プロンプト内チェック、構造化出力、新文脈レビュー、サブエージェント。そして5つの失敗パターンを一目で見抜けるように。',
  },
};
