// UI chrome strings — every user-visible label in both languages.
// Rendered via the bi() helper into <span class="en">/<span class="ja"> pairs.

export const ui = {
  appTitle: { en: 'AI Onboarding Express', ja: 'AIオンボーディング特急' },
  appSubtitle: {
    en: 'Your 5-day journey into agentic AI — before the Roche Japan workshop',
    ja: 'ロシュ・ジャパンのワークショップに向けた、5日間のエージェンティックAIの旅',
  },
  heroCta: { en: 'Start Day 1', ja: 'Day 1 を始める' },
  heroResume: { en: 'Resume Day {n}', ja: 'Day {n} を再開する' },
  heroDone: { en: 'Journey complete! Review any station', ja: '全行程クリア！どの駅でも復習できます' },
  heroMeta: {
    en: '5 days · about 2 hours a day · learn at your own pace',
    ja: '5日間・1日あたり約2時間・自分のペースで学べます',
  },

  nav: {
    home: { en: 'Home', ja: 'ホーム' },
    glossary: { en: 'Glossary', ja: '用語集' },
    resources: { en: 'Resources', ja: '教材リスト' },
    gates: { en: 'Checklist', ja: 'チェックリスト' },
    levelup: { en: 'Level-Up', ja: 'レベルアップ' },
    export: { en: 'My Progress', ja: 'マイ進捗' },
  },

  lang: { en: 'EN', ja: '日本語' },

  board: {
    title: { en: 'Departures', ja: '発車案内' },
    line: { en: 'Onboarding Line — 5 stations', ja: 'オンボーディング線 — 全5駅' },
    day: { en: 'Day', ja: 'Day' },
    minutes: { en: 'min', ja: '分' },
    start: { en: 'Board', ja: '乗車する' },
    review: { en: 'Review', ja: '復習する' },
    continue: { en: 'Continue', ja: '続きから' },
    done: { en: 'Arrived', ja: '到着済み' },
    statusNew: { en: 'Now boarding', ja: 'まもなく発車' },
    statusEnRoute: { en: 'En route', ja: '乗車中' },
    statusDone: { en: 'Arrived', ja: '到着' },
    colStation: { en: 'Station', ja: '駅' },
    colTime: { en: 'Time', ja: '所要' },
    colStatus: { en: 'Status', ja: '状況' },
  },
  sign: {
    prevStation: { en: 'Start', ja: 'スタート' },
    nextStation: { en: 'Hackathon', ja: 'ハッカソン' },
  },

  day: {
    warmupTitle: { en: 'Warm-up — 3 quick questions', ja: 'ウォームアップ — 3問クイズ' },
    warmupHint: {
      en: 'From memory, no notes — getting it wrong is part of learning!',
      ja: 'ノートを見ずに記憶で答えてみましょう。間違えるのも学習のうちです！',
    },
    conceptLabel: { en: 'Concept', ja: 'コンセプト' },
    labLabel: { en: 'Hands-on mission', ja: 'ハンズオン・ミッション' },
    optional: { en: 'OPTIONAL', ja: '任意' },
    optionalHint: {
      en: 'No tools installed yet? Skip freely — you’ll do this in the workshop.',
      ja: 'ツールが未設定でもOK。スキップしても、ワークショップで実践できます。',
    },
    streetSmarts: { en: 'AI street smarts', ja: 'AIの街の歩き方' },
    resourcesTitle: { en: 'Today’s study materials', ja: '今日の教材' },
    quizTitle: { en: 'Checkpoint quiz — 5 questions', ja: 'チェックポイント・クイズ — 5問' },
    summaryTitle: { en: 'Station summary', ja: '駅のまとめ' },
    artifactTitle: { en: 'Hackathon souvenir', ja: 'ハッカソンへのお土産' },
    minutesRead: { en: 'min', ja: '分' },
    markDone: { en: 'Mark as done', ja: '完了にする' },
    markedDone: { en: 'Done ✓', ja: '完了 ✓' },
    prevDay: { en: 'Previous station', ja: '前の駅へ' },
    nextDay: { en: 'Next station', ja: '次の駅へ' },
    steps: { en: 'Steps', ja: '手順' },
    doneWhen: { en: 'You’re done when…', ja: '完了の目安…' },
  },

  quiz: {
    start: { en: 'Start quiz', ja: 'クイズを始める' },
    retake: { en: 'Try again', ja: 'もう一度挑戦' },
    next: { en: 'Next question', ja: '次の問題へ' },
    finish: { en: 'See my score', ja: '結果を見る' },
    correct: { en: 'Correct!', ja: '正解！' },
    incorrect: { en: 'Not quite —', ja: '惜しい！' },
    question: { en: 'Question', ja: '問題' },
    of: { en: 'of', ja: '/' },
    best: { en: 'Best score', ja: 'ベストスコア' },
    attempts: { en: 'attempts', ja: '回挑戦' },
    score0: { en: 'A brave first run — retakes are free!', ja: '果敢な挑戦でした。何度でも再挑戦できます！' },
    score1: { en: 'Good effort — review the explanations and try again.', ja: 'いい調子です。解説を読んでもう一度どうぞ。' },
    score2: { en: 'Nice! You’ve got most of it.', ja: 'ナイス！ほぼマスターしています。' },
    score3: { en: 'Perfect score — station master level! 🎉', ja: '全問正解 — 駅長レベルです！🎉' },
  },

  street: {
    green: { en: 'Green — go ahead', ja: '青 — OK、進もう' },
    yellow: { en: 'Yellow — pause & think', ja: '黄 — 一時停止して考えよう' },
    red: { en: 'Red — stop', ja: '赤 — ストップ' },
    intro: {
      en: 'Six everyday scenarios. Pick a signal for each — no pass mark, just street smarts. Your workshop facilitators will cover the full company picture.',
      ja: '日常の6つのシナリオに信号で答えましょう。合格ラインはありません。会社の正式なルールはワークショップで詳しく学びます。',
    },
  },

  glossary: {
    search: { en: 'Search terms…', ja: '用語を検索…' },
    flipHint: { en: 'Tap a card to flip it', ja: 'カードをタップすると裏返ります' },
    all: { en: 'All', ja: 'すべて' },
    tiers: [
      { en: 'LLM basics', ja: 'LLMの基礎' },
      { en: 'Working with AI', ja: 'AIとの対話' },
      { en: 'Agents', ja: 'エージェント' },
      { en: 'Configuration', ja: '設定・拡張' },
      { en: 'Connect & care', ja: '接続と心得' },
    ],
    empty: { en: 'No terms match your search.', ja: '該当する用語が見つかりません。' },
  },

  resources: {
    intro: {
      en: 'Every card says why it’s worth your time. Links open in a new tab. If a link is blocked on your network, the summary on the card carries the key idea.',
      ja: 'それぞれのカードに「なぜ読む価値があるか」を記載しています。リンクは新しいタブで開きます。社内ネットワークでリンクが開けない場合も、カードの要約で要点がわかります。',
    },
    filterAll: { en: 'All days', ja: '全日程' },
    topPick: { en: 'TOP PICK', ja: 'イチオシ' },
    levelupBadge: { en: 'LEVEL-UP', ja: 'レベルアップ' },
    formats: {
      video: { en: 'Video', ja: '動画' },
      doc: { en: 'Docs', ja: 'ドキュメント' },
      article: { en: 'Article', ja: '記事' },
      course: { en: 'Course', ja: 'コース' },
      exercise: { en: 'Hands-on', ja: '演習' },
    },
    levels: [
      { en: 'Beginner-friendly', ja: '初心者向け' },
      { en: 'Comfortable', ja: '慣れてきたら' },
      { en: 'Stretch', ja: 'チャレンジ' },
    ],
  },

  levelup: {
    title: { en: 'Level-Up track', ja: 'レベルアップ・トラック' },
    intro: {
      en: 'Finished a day early? These optional deep-dives take you from “I understand skills and subagents” to “I can build them.” Perfect pre-reading for workshop week 1 — zero pressure, all bragging rights.',
      ja: 'その日の学習が早く終わった方へ。スキルやサブエージェントを「理解した」から「作れる」へ引き上げる、任意の深掘りコースです。ワークショップ第1週の予習に最適。プレッシャーはゼロ、自慢する権利だけが手に入ります。',
    },
    unlockHint: {
      en: 'Recommended after Day 4 — the concepts will click much faster.',
      ja: 'Day 4 の学習後がおすすめ。概念がすっと頭に入ります。',
    },
  },

  gates: {
    intro: {
      en: 'Seven badges on the road to hackathon-ready. Tick what you’ve done — this is your personal checklist, not a test.',
      ja: 'ハッカソン準備完了までの7つのバッジ。できたものにチェックを入れましょう。これはテストではなく、あなた専用のチェックリストです。',
    },
    progress: { en: 'items done', ja: '項目完了' },
  },

  exportView: {
    title: { en: 'My progress passport', ja: 'マイ進捗パスポート' },
    intro: {
      en: 'Copy your completion summary and share it with your facilitator (e.g. by email or chat). Your progress lives only in this browser — copy it at the end of each day so nothing is lost.',
      ja: '修了サマリーをコピーして、ファシリテーターにメールやチャットで共有しましょう。進捗はこのブラウザ内にのみ保存されるため、毎日終わりにコピーしておくと安心です。',
    },
    nameLabel: { en: 'Your name', ja: 'お名前' },
    namePlaceholder: { en: 'e.g. Hanako Yamada', ja: '例：山田 花子' },
    copy: { en: 'Copy summary', ja: 'サマリーをコピー' },
    copied: { en: 'Copied to clipboard!', ja: 'クリップボードにコピーしました！' },
    submit: { en: 'Submit to facilitator', ja: 'ファシリテーターに送信' },
    submitted: { en: 'Submitted — thank you!', ja: '送信しました — ありがとうございます！' },
    submitFailed: {
      en: 'Could not submit — please use “Copy summary” and send it by chat or email instead.',
      ja: '送信できませんでした。「サマリーをコピー」でコピーして、チャットかメールで送ってください。',
    },
    submitHint: {
      en: 'Sends your summary above to the facilitator’s collection sheet. Nothing is sent until you press it.',
      ja: '上のサマリーをファシリテーターの集計シートに送信します。ボタンを押すまで何も送信されません。',
    },
    copyFallback: {
      en: 'Select the text below and press Ctrl+C (Cmd+C on Mac).',
      ja: '下のテキストを選択して Ctrl+C（Macは Cmd+C）でコピーしてください。',
    },
    overall: { en: 'Overall progress', ja: '全体の進捗' },
  },

  progress: {
    overall: { en: 'Journey progress', ja: '旅の進捗' },
    dayOf: { en: 'Day {a} of 5', ja: '5日中 {a}日目' },
    streak: { en: 'day streak', ja: '日連続' },
    banner: {
      en: 'Heads-up: progress can’t be saved in this view. Copy your summary from “My Progress” before closing!',
      ja: 'ご注意：この画面では進捗を保存できません。閉じる前に「マイ進捗」からサマリーをコピーしてください！',
    },
    encourage: [
      { en: 'Every journey starts with one station.', ja: 'どんな旅も、最初の一駅から。' },
      { en: '1 of 5 done — the map is starting to make sense!', ja: '5分の1クリア — 地図が見えてきました！' },
      { en: '2 of 5 done — you now know more about agents than most people.', ja: '5分の2クリア — もう大半の人よりエージェントに詳しくなりました。' },
      { en: 'Past halfway! Day 3 is where builders are born.', ja: '折り返し地点を通過！Day 3 はビルダー誕生の日です。' },
      { en: '4 of 5 — one station to go. The hackathon is getting nervous.', ja: '5分の4 — 残り1駅。ハッカソンが緊張し始めています。' },
      { en: 'All 5 stations cleared. See you at the workshop, builder! 🚀', ja: '全5駅クリア！ワークショップで会いましょう、ビルダーさん！🚀' },
    ],
  },

  celebrate: {
    dayDone: { en: 'Station cleared!', ja: '駅をクリア！' },
    allDone: { en: 'Journey complete!', ja: '全行程クリア！' },
  },

  footer: {
    disclaimer: {
      en: 'A self-learning pre-read for the Roche Japan citizen developer workshop. Company policies, licenses, and compliance are covered by your facilitators during the workshop itself.',
      ja: 'ロシュ・ジャパン シチズンデベロッパー・ワークショップの事前学習用教材です。社内ポリシー・ライセンス・コンプライアンスについては、ワークショップ本編でファシリテーターがご案内します。',
    },
    print: {
      en: 'Prefer paper? A printable guide lives in the repository (onboarding/guide/).',
      ja: '紙で読みたい方へ：印刷用ガイドがリポジトリ（onboarding/guide/）にあります。',
    },
  },
};
