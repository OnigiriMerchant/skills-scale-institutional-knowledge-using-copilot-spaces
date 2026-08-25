// Day 5 — Launch: MCP, skills, street smarts, and hackathon readiness

export const day5 = {
  id: 'day5', num: 5,
  station: { en: 'Launch', ja: 'ローンチ' },
  title: { en: 'Ready for launch 🚀', ja: '出発進行 🚀' },
  tagline: {
    en: 'Plug your agent into the world (MCP), turn know-how into shared skills, sharpen your street smarts — and pack for the hackathon.',
    ja: 'エージェントを世界につなぎ（MCP）、ノウハウを共有スキルに変え、街の歩き方を仕上げて——ハッカソンへ荷造りする日。',
  },
  minutes: 120,
  timeChip: {
    en: 'Today: ~25 min reading · ~15 min watching · the rest is the street-smarts quiz, your skill sketch, and packing for launch',
    ja: '今日の配分：読む約25分・観る約15分・残りは信号クイズ、スキルの設計、そして出発の荷造り',
  },
  streetTip: {
    en: 'Street smart #5 — MCP is a USB port for your agent: wonderful, and worth the same caution as any USB stick. Only plug in servers you trust.',
    ja: '街の歩き方 その5 — MCPはエージェントのUSBポート。素晴らしい反面、USBメモリと同じ用心を。信頼できるサーバーだけを接続しましょう。',
  },
  artifact: {
    en: 'Souvenir: your skill sketch + a 3-minute pitch outline. Then copy your progress passport and send it to your facilitator. See you at the workshop!',
    ja: 'お土産：スキルの設計メモと3分ピッチの構成案。最後に進捗パスポートをコピーしてファシリテーターへ送信。ワークショップで会いましょう！',
  },

  warmup: [
    {
      q: { en: 'Day 4: what makes the interview pattern produce a great spec?', ja: 'Day 4の復習：インタビューパターンが優れた仕様書を生む理由は？' },
      choices: [
        { en: 'The AI knows your business better than you', ja: 'AIはあなたよりあなたの業務に詳しいから' },
        { en: 'You answer expert questions about your own domain; the AI structures the answers', ja: 'あなたが自分の領域について専門家として答え、AIがそれを構造化するから' },
        { en: 'It skips all the difficult questions', ja: '難しい質問を全部飛ばすから' },
        { en: 'Specs write themselves with enough patience', ja: '根気があれば仕様書はひとりでに書けるから' },
      ],
      answer: 1,
      why: {
        en: 'Your expertise + the AI’s structure = a spec neither could write alone. That partnership is the heart of citizen development.',
        ja: 'あなたの専門知識×AIの構造化力＝どちらか片方では書けない仕様書。この協働こそシチズンデベロップメントの心臓部です。',
      },
    },
    {
      q: { en: 'Day 4: which of these is one of the five failure patterns?', ja: 'Day 4の復習：「5つの失敗パターン」に含まれるのはどれ？' },
      choices: [
        { en: 'Using AI on a Monday', ja: '月曜日にAIを使うこと' },
        { en: 'The kitchen-sink session — many unrelated tasks in one bloated chat', ja: 'ごった煮セッション——無関係なタスクを1つの肥大チャットに詰め込むこと' },
        { en: 'Asking too many questions', ja: '質問をしすぎること' },
        { en: 'Writing prompts in Japanese', ja: '日本語でプロンプトを書くこと' },
      ],
      answer: 1,
      why: {
        en: 'One bloated chat degrades everything in it. New task, new session — the cheapest performance upgrade in AI.',
        ja: '肥大化した1つのチャットは中身すべてを劣化させます。新タスクは新セッション——AI活用で最も安上がりな性能アップです。',
      },
    },
    {
      q: { en: 'Day 3 + 4 combined: the safest way to prototype boldly at the hackathon?', ja: 'Day 3・4の総合：ハッカソンで大胆かつ安全に試作するには？' },
      choices: [
        { en: 'Use real data but delete it afterwards', ja: '本物のデータを使い、あとで削除する' },
        { en: 'Invented sample data + a spec + verification checks', ja: 'ダミーデータ＋仕様書＋検証チェック' },
        { en: 'Only build things that don’t need data', ja: 'データ不要のものだけ作る' },
        { en: 'Let the most technical teammate handle everything', ja: '一番技術に強いメンバーに全部任せる' },
      ],
      answer: 1,
      why: {
        en: 'The champion combo: sample data removes the risk, the spec removes the confusion, the checks remove the doubt. Build boldly.',
        ja: '王者の組み合わせ：ダミーデータがリスクを消し、仕様書が混乱を消し、チェックが疑念を消す。堂々と大胆に作りましょう。',
      },
    },
  ],

  blocks: [
    {
      kind: 'concept', id: 'd5-mcp', minutes: 10, diagram: 'mcp',
      title: { en: 'Plug it in: MCP, the USB-C port for AI', ja: 'つなげよう：MCP、AIのUSB-Cポート' },
      body: {
        en: `<p>So far your agent has worked with what’s on its desk. But real work lives in <em>systems</em>: calendars, wikis, ticket trackers, databases. How does an agent reach them safely?</p>
<p>Meet <strong>MCP — the Model Context Protocol</strong>, an open standard the whole industry has adopted. The official analogy is perfect: <strong>MCP is a USB-C port for AI</strong>. Before USB, every device needed its own special cable; before MCP, every AI-to-system connection was custom work. Now: one standard plug.</p>
<ul>
<li>An <strong>MCP server</strong> is one “device” you plug in — a small program that gives your agent tools for one system: a Notion server, a GitHub server, a database server.</li>
<li>Plug one in, and your agent can suddenly <em>act</em> there: read pages, file tickets, query data — through the same permission system you already know.</li>
<li>Both your tools speak it: Claude Code (<code>/mcp</code> shows what’s connected) and Copilot in VS Code.</li>
</ul>
<p>Why agents needed a new kind of plug (the video in today’s materials shows this beautifully): traditional software interfaces were designed for programmers, with hundreds of precise endpoints. Agents work better with a small set of <em>discoverable, self-describing</em> tools they can reason about. MCP is that translation layer.</p>
<p>And the USB analogy carries the safety lesson for free: <strong>you wouldn’t plug a USB stick you found on the street into your laptop</strong>. Same rule here — only connect MCP servers from sources you trust, and let IT bless the list at work. That one habit is most of MCP security.</p>`,
        ja: `<p>ここまでエージェントは「デスクの上のもの」で働いてきました。しかし実際の仕事は<em>システム</em>の中にあります：カレンダー、社内Wiki、チケット管理、データベース。エージェントはどうやって安全にそこへ届くのでしょう？</p>
<p>登場するのが<strong>MCP（Model Context Protocol）</strong>——業界全体が採用したオープン標準です。公式の例えが秀逸：<strong>MCPはAIのUSB-Cポート</strong>。USB以前は機器ごとに専用ケーブルが必要でした。MCP以前は、AIとシステムの接続はすべて特注品でした。今は：標準プラグ1つ。</p>
<ul>
<li><strong>MCPサーバー</strong>は差し込む「デバイス」1つ分——特定のシステム用のツールをエージェントに提供する小さなプログラムです：Notionサーバー、GitHubサーバー、データベースサーバーなど。</li>
<li>1つ差し込めば、エージェントは急にそこで<em>行動</em>できるようになります：ページを読む、チケットを起票する、データを照会する——おなじみの権限システムを通して。</li>
<li>皆さんの両ツールが対応済み：Claude Code（<code>/mcp</code>で接続状況を表示）もVS CodeのCopilotも。</li>
</ul>
<p>なぜエージェントには新しい「プラグ」が必要だったのか（今日の動画が見事に説明しています）：従来のソフトウェア接続口はプログラマー向けに設計され、何百もの精密な口がありました。エージェントは、少数の<em>発見可能で自己説明的な</em>ツールのほうが上手に扱えます。MCPはその翻訳層です。</p>
<p>そしてUSBの例えは安全の教訓まで運んでくれます：<strong>道で拾ったUSBメモリをPCに挿す人はいませんよね</strong>。ここでも同じルール——信頼できる提供元のMCPサーバーだけを接続し、職場ではIT部門に承認リストを作ってもらうこと。この習慣ひとつでMCPセキュリティの大半はカバーできます。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd5-lab1', optional: true, guided: true, minutes: 15,
      title: { en: 'Window-shop the MCP world', ja: 'MCPの世界をウィンドウショッピング' },
      steps: [
        {
          en: 'Watch “MCP vs API” from today’s materials (13 min) — the Gmail/Notion/Jira examples make it click.',
          ja: '今日の教材から「MCP vs API」（13分）を視聴。Gmail・Notion・Jiraの実例で一気に腑に落ちます。',
        },
        {
          en: 'Skim the examples on modelcontextprotocol.io — notice how many tools you already use have servers.',
          ja: 'modelcontextprotocol.ioの実例をざっと眺めましょう。普段使っているツールの多くにサーバーがあることに気づくはず。',
        },
        {
          en: 'Write down the 2 systems from YOUR daily work you’d plug in first — and what you’d ask the agent to do there.',
          ja: '自分の日常業務から「最初につなぎたいシステム」を2つ書き出し、そこでエージェントに何を頼むかもメモしましょう。',
        },
      ],
      done: {
        en: 'You can name two MCP connections that would save you real time — that list is a hackathon idea generator.',
        ja: '実際に時間を節約できるMCP接続を2つ挙げられました。そのリストはハッカソンのアイデア発生器です。',
      },
    },
    {
      kind: 'concept', id: 'd5-skills', minutes: 12, diagram: null,
      title: { en: 'Standardize & scale: skills, your team’s recipe cards', ja: '標準化と拡張：スキルはチームのレシピカード' },
      body: {
        en: `<p>All week you’ve written good prompts and briefs. Here’s the final upgrade: <strong>stop re-typing your best ones</strong>. Package them.</p>
<p>A <strong>skill</strong> is astonishingly simple: <em>a folder with an instruction file</em> (SKILL.md) — plain-language directions, written once, that your agent applies automatically whenever a matching task appears. Your best prompt becomes a permanent capability:</p>
<ul>
<li>A regulatory reviewer’s document checklist → a <code>/doc-check</code> skill anyone can run.</li>
<li>A sales analyst’s monthly summary format → a skill that formats it the same way, every month, for everyone.</li>
<li>Your team’s writing style guide → a skill the agent applies without being asked.</li>
</ul>
<p>Three facts make skills the standardization tool of 2026:</p>
<ul>
<li><strong>It’s an open standard.</strong> The same skill folder works in Claude Code, GitHub Copilot, and 20+ other tools. Write once, use everywhere your team works.</li>
<li><strong>They’re free until needed</strong> (the trick is called <em>progressive disclosure</em>): the agent sees only each skill’s one-line description until a task matches — then loads the full recipe. A team can accumulate dozens of skills at almost zero cost.</li>
<li><strong>They’re readable.</strong> A skill is plain language in a text file. A non-engineer can open one, understand it, and improve it. <em>That means the people with the deepest process knowledge — you — can author the automation.</em></li>
</ul>
<p>Step back and see the family you’ve met this week — all answers to “how do I manage what the AI sees?”: <strong>CLAUDE.md</strong> (always-on briefing), <strong>skills</strong> (know-how loaded just-in-time), <strong>subagents</strong> (side-work in a separate room), <strong>structured outputs</strong> (predictable results), <strong>MCP</strong> (connections to real systems). Master the desk, and everything else follows.</p>
<p>Want to go deeper? The two Level-Up courses — <em>Introduction to agent skills</em> and <em>Introduction to subagents</em> — turn today’s understanding into hands-on building. Perfect between now and the workshop.</p>`,
        ja: `<p>今週ずっと、良いプロンプトと依頼文を書いてきました。最後のアップグレードはこれ：<strong>ベストな指示を、もう二度と打ち直さない</strong>。パッケージ化するのです。</p>
<p><strong>スキル</strong>の正体は驚くほどシンプル：<em>指示ファイル（SKILL.md）が入ったフォルダ</em>——一度書けば、合致するタスクが現れるたびにエージェントが自動で適用する、平易な言葉の手順書です。あなたのベストプロンプトが恒久的な能力になります：</p>
<ul>
<li>薬事担当者の文書チェックリスト → 誰でも実行できる<code>/doc-check</code>スキルに。</li>
<li>営業アナリストの月次サマリー書式 → 毎月・全員・同じ形式で出力するスキルに。</li>
<li>チームの文章スタイルガイド → 頼まなくても適用されるスキルに。</li>
</ul>
<p>スキルが2026年の標準化ツールである理由は3つ：</p>
<ul>
<li><strong>オープン標準であること。</strong>同じスキルフォルダがClaude Codeでも、GitHub Copilotでも、他の20以上のツールでも動きます。一度書けば、チームの働く場所すべてで使える。</li>
<li><strong>必要になるまでコストゼロ</strong>（<em>段階的開示</em>という仕組み）：エージェントは普段、各スキルの1行説明しか見ておらず、タスクが合致した瞬間にレシピ全文を読み込みます。チームは数十のスキルをほぼ無コストで蓄積できます。</li>
<li><strong>読めること。</strong>スキルはテキストファイルに書かれた平易な言葉。非エンジニアが開いて、理解して、改善できます。<em>つまり、業務プロセスを最も深く知る人——あなた——が自動化の作者になれるのです。</em></li>
</ul>
<p>一歩引いて、今週出会った家族を眺めましょう——すべて「AIに何を見せるかをどう管理する？」への答えです：<strong>CLAUDE.md</strong>（常時有効のブリーフィング）、<strong>スキル</strong>（必要な瞬間に読み込まれるノウハウ）、<strong>サブエージェント</strong>（別室での作業）、<strong>構造化出力</strong>（予測可能な結果）、<strong>MCP</strong>（実システムへの接続）。デスクを制する者が、すべてを制します。</p>
<p>もっと深く知りたい方へ：レベルアップ講座2本——<em>エージェントスキル入門</em>と<em>サブエージェント入門</em>——が今日の理解を実践スキルに変えてくれます。今からワークショップまでの期間にぴったりです。</p>`,
      },
    },
    {
      kind: 'lab', id: 'd5-lab2', optional: true, guided: false, minutes: 20,
      title: { en: 'Design a skill on paper (no tools needed)', ja: '紙の上でスキルを設計する（ツール不要）' },
      steps: [
        {
          en: 'Pick ONE repeatable task you personally do well — the thing colleagues ask you how to do. That expertise is skill fuel.',
          ja: '自分が得意な繰り返し作業を1つ選びます——同僚から「どうやってるの？」と聞かれるアレです。その熟練こそスキルの燃料。',
        },
        {
          en: 'Write its SKILL.md on paper or in notes: a name, a one-line description (“Use when…”), then the steps as you’d explain them to a smart new colleague.',
          ja: '紙かメモアプリにSKILL.mdを書きます：名前、1行の説明（「〜のときに使う」）、そして優秀な新人に説明するつもりで手順を。',
        },
        {
          en: 'Add one “always” rule and one “never” rule — the guardrails only an expert like you would know.',
          ja: '「必ず」ルールと「禁止」ルールを1つずつ追加。あなたのような熟練者にしか書けないガードレールです。',
        },
        {
          en: 'Keep it — in the workshop, turning this sketch into a real working skill is a 15-minute job. You’ll be the first in your team with a personal skill.',
          ja: '大切に保管を。ワークショップでこのメモを本物のスキルにするのは15分仕事。チーム初の「マイスキル」保有者になれます。',
        },
      ],
      done: {
        en: 'A named skill with a trigger, steps, and guardrails exists on paper. You just did real knowledge engineering — the exact thing the Copilot Spaces exercise was rehearsing.',
        ja: '名前・発動条件・手順・ガードレールを備えたスキルが紙の上に誕生。これぞ本物のナレッジエンジニアリング——Copilot Spaces演習で予行演習していたことの本番です。',
      },
    },
  ],

  resources: ['res-mcp-intro', 'res-gct-mcp', 'res-agentskills', 'res-cc101', 'res-gh-skills-catalog'],

  quiz: [
    {
      q: { en: 'MCP is best described as…', ja: 'MCPを最もよく表すのは…' },
      choices: [
        { en: 'A new AI model from Google', ja: 'Google製の新しいAIモデル' },
        { en: 'An open standard that connects AI tools to outside systems — a USB-C port for AI', ja: 'AIツールを外部システムにつなぐオープン標準——AIのUSB-Cポート' },
        { en: 'A programming language for agents', ja: 'エージェント用プログラミング言語' },
        { en: 'A paid plugin marketplace', ja: '有料プラグインストア' },
      ],
      answer: 1,
      why: {
        en: 'One standard plug instead of custom cables for every AI-to-system connection. Servers are the devices; your agent is the laptop.',
        ja: 'AIとシステムの接続ごとに特注ケーブルを作る時代は終わり、標準プラグ1つに。サーバーがデバイスで、エージェントがノートPCです。',
      },
    },
    {
      q: { en: 'The USB analogy carries a safety rule with it:', ja: 'USBの例えが運んでくる安全ルールとは？' },
      choices: [
        { en: 'Only use MCP on Fridays', ja: 'MCPは金曜日だけ使う' },
        { en: 'Only plug in servers from sources you trust', ja: '信頼できる提供元のサーバーだけを接続する' },
        { en: 'Never use more than one server', ja: 'サーバーは1つまでしか使わない' },
        { en: 'MCP is completely risk-free', ja: 'MCPは完全にリスクフリー' },
      ],
      answer: 1,
      why: {
        en: 'A found-on-the-street USB stick and an unknown MCP server deserve the same treatment. Trust the source, or don’t plug it in — and let IT bless the work list.',
        ja: '道で拾ったUSBメモリと素性不明のMCPサーバーの扱いは同じ。提供元を信頼できないなら挿さない——職場ではIT部門の承認リストを。',
      },
    },
    {
      q: { en: 'A skill is, physically…', ja: 'スキルの物理的な正体は…' },
      choices: [
        { en: 'A trained mini-AI model', ja: '学習済みのミニAIモデル' },
        { en: 'A folder with a plain-language instruction file', ja: '平易な言葉の指示ファイルが入ったフォルダ' },
        { en: 'A browser extension', ja: 'ブラウザ拡張機能' },
        { en: 'A subscription feature', ja: 'サブスクリプション機能' },
      ],
      answer: 1,
      why: {
        en: 'Just a folder with SKILL.md — which is exactly why non-engineers can read, write, and improve them. Your process knowledge is the hard part; the format is trivial.',
        ja: 'SKILL.md入りのフォルダ、それだけ。だからこそ非エンジニアが読めて、書けて、改善できます。難しいのは業務知識のほうで、形式は簡単なのです。',
      },
    },
    {
      q: { en: 'Why can a team pile up dozens of skills without slowing the AI down?', ja: 'チームが数十のスキルを溜めてもAIが遅くならない理由は？' },
      choices: [
        { en: 'Skills are stored in the cloud', ja: 'スキルはクラウド保存だから' },
        { en: 'Progressive disclosure: only one-line descriptions load until a task matches', ja: '段階的開示：タスクが合致するまで1行説明しか読み込まれないから' },
        { en: 'The AI reads faster every month', ja: 'AIの読む速度が毎月上がるから' },
        { en: 'Skills expire after 30 days', ja: 'スキルは30日で失効するから' },
      ],
      answer: 1,
      why: {
        en: 'The desk stays clean: a shelf of one-line labels, and the full recipe comes down only when needed. Dozens of skills, almost zero cost.',
        ja: 'デスクは散らからない仕組み：普段は1行ラベルの棚だけで、必要な瞬間にだけレシピ全文が降りてきます。数十のスキルでもコストはほぼゼロ。',
      },
    },
    {
      q: { en: 'The best hackathon team member is…', ja: 'ハッカソンで最高のチームメンバーとは…' },
      choices: [
        { en: 'Whoever has the most coding experience', ja: 'コーディング経験が最も長い人' },
        { en: 'Whoever brings a problem they deeply understand, a spec, and the habit of verifying', ja: '深く理解した課題と仕様書、そして検証の習慣を持ち込む人' },
        { en: 'Whoever types fastest', ja: 'タイピングが最速の人' },
        { en: 'Whoever stays up latest', ja: '一番遅くまで起きていられる人' },
      ],
      answer: 1,
      why: {
        en: 'The bottleneck moved from writing code to describing and verifying what you actually want. That’s domain expertise + this week’s habits — that’s you. 🚀',
        ja: 'ボトルネックは「コードを書くこと」から「望むものを言語化し、検証すること」へ移りました。業務知識×今週の習慣——つまり、あなたです。🚀',
      },
    },
  ],

  summary: {
    en: 'MCP is the USB-C port that plugs your agent into real systems — one standard, both your tools, one rule (trust the source). Skills turn your best know-how into readable, reusable recipe cards that work across Claude Code, Copilot, and beyond, staying free until needed via progressive disclosure. You leave with a problem, a spec, a skill sketch, and a pitch. The hackathon bottleneck is describing and verifying — your home turf. Ready for launch. 🚀',
    ja: 'MCPはエージェントを実システムにつなぐUSB-Cポート——標準は1つ、両ツール対応、ルールも1つ（提供元を信頼できるか）。スキルはあなたのノウハウを、読める・再利用できるレシピカードに変え、Claude CodeでもCopilotでも動き、段階的開示で必要になるまでコストゼロ。手元には課題・仕様書・スキル設計・ピッチが揃いました。ハッカソンのボトルネックは言語化と検証——あなたのホームグラウンドです。出発進行。🚀',
  },
};
