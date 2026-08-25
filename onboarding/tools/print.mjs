#!/usr/bin/env node
// Emits dist/guide-print.html — a print-optimized (A4) bilingual document
// rendered from the same CONTENT source. Used to produce the PDF/Word guide.
// Zero dependencies; fonts fall back to system faces (incl. IPA Gothic for JA).

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT as C } from '../src/content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const pair = (s, tag = 'div') => `<${tag} class="pair"><span class="p-en">${s.en}</span><span class="p-ja" lang="ja">${s.ja}</span></${tag}>`;
const body2 = (s) => `<div class="rich">${s.en}</div><div class="rich ja-block" lang="ja">${s.ja}</div>`;

const DC = ['#00915A', '#D96D14', '#0B7DC2', '#5B3EAF', '#D23A76'];

// ── static print diagrams ────────────────────────────────────────────
const DG = {
  loop: `<figure><svg viewBox="0 0 660 220" style="max-width:640px">
  <defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#46536A"/></marker></defs>
  <circle cx="115" cy="88" r="50" fill="#fff" stroke="${DC[2]}" stroke-width="4"/>
  <text x="115" y="84" text-anchor="middle" font-size="15" font-weight="600">Gather</text>
  <text x="115" y="102" text-anchor="middle" font-size="11" lang="ja">情報収集</text>
  <circle cx="330" cy="88" r="50" fill="#fff" stroke="${DC[1]}" stroke-width="4"/>
  <text x="330" y="84" text-anchor="middle" font-size="15" font-weight="600">Act</text>
  <text x="330" y="102" text-anchor="middle" font-size="11" lang="ja">行動</text>
  <circle cx="545" cy="88" r="50" fill="#fff" stroke="${DC[0]}" stroke-width="4"/>
  <text x="545" y="84" text-anchor="middle" font-size="15" font-weight="600">Verify</text>
  <text x="545" y="102" text-anchor="middle" font-size="11" lang="ja">検証</text>
  <g stroke="#46536A" stroke-width="2" fill="none">
    <line x1="169" y1="88" x2="274" y2="88" marker-end="url(#pa)"/>
    <line x1="384" y1="88" x2="489" y2="88" marker-end="url(#pa)"/>
    <path d="M 545 142 C 545 200, 115 200, 117 145" marker-end="url(#pa)"/>
  </g>
  <text x="330" y="216" text-anchor="middle" font-size="11" fill="#46536A">repeat until done — interrupt any time (Esc) / 完了まで繰り返し — いつでも割り込み可（Esc）</text>
</svg><figcaption>The agent loop / エージェンティック・ループ</figcaption></figure>`,

  context: `<figure><svg viewBox="0 0 660 150" style="max-width:640px">
  <rect x="10" y="20" width="640" height="46" rx="8" fill="none" stroke="#C9D2E0" stroke-width="1.5"/>
  <rect x="16" y="26" width="58" height="34" rx="4" fill="${DC[0]}"/>
  <rect x="78" y="26" width="58" height="34" rx="4" fill="${DC[2]}" opacity="0.35"/>
  <rect x="140" y="26" width="58" height="34" rx="4" fill="${DC[1]}" opacity="0.35"/>
  <rect x="202" y="26" width="58" height="34" rx="4" fill="${DC[3]}" opacity="0.35"/>
  <rect x="264" y="26" width="58" height="34" rx="4" fill="${DC[2]}"/>
  <rect x="326" y="26" width="58" height="34" rx="4" fill="${DC[1]}"/>
  <rect x="388" y="26" width="58" height="34" rx="4" fill="${DC[3]}"/>
  <rect x="450" y="26" width="58" height="34" rx="4" fill="none" stroke="#C9D2E0" stroke-dasharray="4 3"/>
  <rect x="512" y="26" width="58" height="34" rx="4" fill="none" stroke="#C9D2E0" stroke-dasharray="4 3"/>
  <rect x="574" y="26" width="58" height="34" rx="4" fill="none" stroke="#C9D2E0" stroke-dasharray="4 3"/>
  <text x="45" y="86" text-anchor="middle" font-size="10">CLAUDE.md</text>
  <text x="170" y="86" text-anchor="middle" font-size="10" fill="#46536A">early details fading = context rot / 劣化</text>
  <text x="360" y="86" text-anchor="middle" font-size="10" fill="#46536A">recent / 直近</text>
  <text x="541" y="86" text-anchor="middle" font-size="10" fill="#46536A">free / 空き</text>
  <text x="330" y="118" text-anchor="middle" font-size="11" fill="#46536A">The context window is a finite desk — the sticky note (CLAUDE.md) is reloaded every session.</text>
  <text x="330" y="136" text-anchor="middle" font-size="11" fill="#46536A" lang="ja">コンテキストウィンドウは有限のデスク。付箋（CLAUDE.md）は毎セッション再読込されます。</text>
</svg><figcaption>Context window &amp; context rot / コンテキストウィンドウと劣化</figcaption></figure>`,

  mcp: `<figure><svg viewBox="0 0 660 250" style="max-width:640px">
  <line x1="330" y1="125" x2="120" y2="52" stroke="${DC[2]}" stroke-width="2.5"/>
  <line x1="330" y1="125" x2="120" y2="200" stroke="${DC[1]}" stroke-width="2.5"/>
  <line x1="330" y1="125" x2="540" y2="52" stroke="${DC[3]}" stroke-width="2.5"/>
  <line x1="330" y1="125" x2="540" y2="200" stroke="${DC[4]}" stroke-width="2.5"/>
  <rect x="60" y="28" width="120" height="44" rx="6" fill="#fff" stroke="${DC[2]}" stroke-width="2.5"/>
  <text x="120" y="55" text-anchor="middle" font-size="12" font-weight="600">Calendar / カレンダー</text>
  <rect x="60" y="178" width="120" height="44" rx="6" fill="#fff" stroke="${DC[1]}" stroke-width="2.5"/>
  <text x="120" y="205" text-anchor="middle" font-size="12" font-weight="600">Wiki / Notion</text>
  <rect x="480" y="28" width="120" height="44" rx="6" fill="#fff" stroke="${DC[3]}" stroke-width="2.5"/>
  <text x="540" y="55" text-anchor="middle" font-size="12" font-weight="600">GitHub</text>
  <rect x="480" y="178" width="120" height="44" rx="6" fill="#fff" stroke="${DC[4]}" stroke-width="2.5"/>
  <text x="540" y="205" text-anchor="middle" font-size="12" font-weight="600">Database / DB</text>
  <circle cx="330" cy="125" r="42" fill="#1E4FD8"/>
  <text x="330" y="122" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">MCP</text>
  <text x="330" y="139" text-anchor="middle" font-size="9" fill="#fff">USB-C for AI</text>
  <rect x="262" y="202" width="136" height="36" rx="6" fill="#fff" stroke="#46536A" stroke-width="2"/>
  <text x="330" y="225" text-anchor="middle" font-size="12" font-weight="600">Your agent / エージェント</text>
  <line x1="330" y1="202" x2="330" y2="168" stroke="#46536A" stroke-width="2.5"/>
</svg><figcaption>MCP — one standard port; only plug in servers you trust / 標準ポートは1つ。信頼できるサーバーだけ接続</figcaption></figure>`,
};
DG.modes = ''; // covered in prose for print
DG.tools = ''; // rendered as a table below where referenced

const TOOLS_TABLE = `<table class="cmp"><thead><tr><th></th><th>GitHub Copilot</th><th>Claude Code</th></tr></thead><tbody>
<tr><td>Lives in / 住まい</td><td>VS Code &amp; github.com</td><td>Terminal (+ VS Code, web, desktop)</td></tr>
<tr><td>Feels like / 感覚</td><td>A helpful pair at your elbow / 隣に座る相棒</td><td>A colleague you brief / ブリーフィングを渡せる同僚</td></tr>
<tr><td>Standing memo / 常設メモ</td><td><code>copilot-instructions.md</code> (reads CLAUDE.md too)</td><td><code>CLAUDE.md</code></td></tr>
<tr><td>Team knowledge / チームの知識</td><td>Copilot Spaces</td><td>Skills &amp; MCP</td></tr>
<tr><td>Shines at / 得意技</td><td>Working around code you can see / 目の前のコード</td><td>Whole-task delegation / タスク丸ごと委任</td></tr>
</tbody></table>`;

// ── document assembly ────────────────────────────────────────────────
const parts = [];
const answerKey = [];

parts.push(`<header class="cover">
  <div class="kicker">${esc(C.meta.program.en)}<br><span lang="ja">${esc(C.meta.program.ja)}</span></div>
  <h1>${C.ui.appTitle.en}<br><span lang="ja">${C.ui.appTitle.ja}</span></h1>
  <p class="sub">${C.ui.appSubtitle.en}<br><span lang="ja">${C.ui.appSubtitle.ja}</span></p>
  <p class="meta">${C.ui.heroMeta.en} ・ <span lang="ja">${C.ui.heroMeta.ja}</span><br>v${C.meta.version} · ${C.meta.updated}</p>
</header>`);

// TOC
parts.push(`<nav class="toc"><h2>Contents / 目次</h2><ol>` +
  C.days.map((d) => `<li>Day ${d.num} — ${d.title.en} / <span lang="ja">${d.title.ja}</span></li>`).join('') +
  `<li>AI street smarts / <span lang="ja">AIの街の歩き方</span></li>
   <li>Hackathon badges / <span lang="ja">ハッカソン準備バッジ</span></li>
   <li>Glossary / <span lang="ja">用語集</span></li>
   <li>All resources / <span lang="ja">全教材</span></li>
   <li>Answer key / <span lang="ja">解答一覧</span></li></ol></nav>`);

const quizBlock = (qs, dayNum, prefix) => qs.map((q, i) => {
  answerKey.push(`Day ${dayNum} ${prefix}${i + 1}: ${q.answer + 1}`);
  return `<div class="q">
    <p class="q-t"><strong>${prefix}${i + 1}.</strong> ${q.q.en}<br><span lang="ja">${q.q.ja}</span></p>
    <ol class="q-c">${q.choices.map((c) => `<li>${c.en} / <span lang="ja">${c.ja}</span></li>`).join('')}</ol>
    <div class="q-a"><strong>✔ ${q.answer + 1}.</strong> ${q.why.en}<br><span lang="ja">${q.why.ja}</span></div>
  </div>`;
}).join('');

C.days.forEach((d, di) => {
  const c = DC[di];
  parts.push(`<section class="day" style="--dc:${c}">
    <div class="day-head">
      <span class="roundel" style="border-color:${c};color:${c}">${d.num}</span>
      <div>
        <div class="kicker" style="color:${c}">DAY ${d.num} / 5 — ${d.station.en} ・ ${d.station.ja}</div>
        <h2>${d.title.en}<br><span lang="ja">${d.title.ja}</span></h2>
        ${pair(d.tagline, 'p')}
        <p class="meta">≈${d.minutes} min ・ ${d.timeChip.en}<br><span lang="ja">${d.timeChip.ja}</span></p>
      </div>
    </div>
    <h3>${C.ui.day.warmupTitle.en} / <span lang="ja">${C.ui.day.warmupTitle.ja}</span></h3>
    ${quizBlock(d.warmup, d.num, 'W')}
    ${d.blocks.map((b) => {
      if (b.kind === 'concept') {
        const dgs = (Array.isArray(b.diagram) ? b.diagram : b.diagram ? [b.diagram] : []).map((n) => DG[n] || '').join('');
        const extra = b.id === 'd3-tools' ? TOOLS_TABLE : '';
        return `<h3><span class="tag">CONCEPT</span> ${b.title.en} / <span lang="ja">${b.title.ja}</span> <span class="min">≈${b.minutes} min</span></h3>${dgs}${extra}${body2(b.body)}`;
      }
      return `<h3><span class="tag lab">MISSION · OPTIONAL / 任意</span> ${b.title.en} / <span lang="ja">${b.title.ja}</span> <span class="min">≈${b.minutes} min</span></h3>
        <ol class="steps">${b.steps.map((s) => `<li>${s.en}<br><span lang="ja">${s.ja}</span></li>`).join('')}</ol>
        <div class="done">${C.ui.day.doneWhen.en} ${b.done.en}<br><span lang="ja">${C.ui.day.doneWhen.ja} ${b.done.ja}</span></div>`;
    }).join('')}
    <div class="tip">${d.streetTip.en}<br><span lang="ja">${d.streetTip.ja}</span></div>
    <h3>${C.ui.day.resourcesTitle.en} / <span lang="ja">${C.ui.day.resourcesTitle.ja}</span></h3>
    <ul class="res">${d.resources.map((id) => {
      const r = C.resources.find((x) => x.id === id);
      return `<li>${r.top ? '★ ' : ''}<strong>${r.title.en}</strong> — ${C.ui.resources.formats[r.format].en}, ${r.minutes} min<br>
        <span class="url">${r.url}</span><br>${r.why.en}<br><span lang="ja">${r.why.ja}</span></li>`;
    }).join('')}</ul>
    <h3>${C.ui.day.quizTitle.en} / <span lang="ja">${C.ui.day.quizTitle.ja}</span></h3>
    ${quizBlock(d.quiz, d.num, 'Q')}
    <h3>${C.ui.day.summaryTitle.en} / <span lang="ja">${C.ui.day.summaryTitle.ja}</span></h3>
    ${pair(d.summary, 'p')}
    <div class="souvenir"><strong>${C.ui.day.artifactTitle.en} / <span lang="ja">${C.ui.day.artifactTitle.ja}</span></strong><br>${d.artifact.en}<br><span lang="ja">${d.artifact.ja}</span></div>
  </section>`);
});

// street smarts
parts.push(`<section class="day"><h2>AI street smarts / <span lang="ja">AIの街の歩き方</span></h2>
  ${pair(C.ui.street.intro, 'p')}
  ${C.streetQuiz.map((s, i) => {
    answerKey.push(`Street S${i + 1}: ${s.answer}`);
    const sig = s.answer === 'green' ? '🟢 GO / 青' : s.answer === 'yellow' ? '🟡 PAUSE / 黄' : '🔴 STOP / 赤';
    return `<div class="q"><p class="q-t"><strong>S${i + 1}.</strong> ${s.scenario.en}<br><span lang="ja">${s.scenario.ja}</span></p>
      <div class="q-a"><strong>${sig}</strong> — ${s.why.en}<br><span lang="ja">${s.why.ja}</span></div></div>`;
  }).join('')}</section>`);

// gates
parts.push(`<section class="day"><h2>Hackathon badges / <span lang="ja">ハッカソン準備バッジ</span></h2>
  ${pair(C.ui.gates.intro, 'p')}
  ${C.gates.map((g) => `<h3>Gate ${g.num} — ${g.title.en} / <span lang="ja">${g.title.ja}</span></h3>
    ${pair(g.desc, 'p')}
    <ul class="check">${g.items.map((it) => `<li>☐ ${it.text.en}<br><span lang="ja">${it.text.ja}</span></li>`).join('')}</ul>`).join('')}</section>`);

// glossary
parts.push(`<section class="day"><h2>Glossary / <span lang="ja">用語集</span></h2>` +
  C.ui.glossary.tiers.map((tier, ti) => `<h3>${tier.en} / <span lang="ja">${tier.ja}</span></h3>
    <table class="gl"><tbody>${C.glossary.filter((g) => g.tier === ti + 1).map((g) =>
      `<tr><td><strong>${g.term.en}</strong><br><span lang="ja">${g.term.ja}</span></td><td>${g.def.en}<br><span lang="ja">${g.def.ja}</span></td></tr>`).join('')}</tbody></table>`).join('') +
  `</section>`);

// level-up + all resources
parts.push(`<section class="day"><h2>${C.ui.levelup.title.en} / <span lang="ja">${C.ui.levelup.title.ja}</span></h2>
  ${pair(C.ui.levelup.intro, 'p')}
  <ul class="res">${C.resources.filter((r) => r.track === 'levelup').map((r) =>
    `<li>${r.top ? '★ ' : ''}<strong>${r.title.en}</strong> — ${C.ui.resources.formats[r.format].en}, ${r.minutes} min<br><span class="url">${r.url}</span><br>${r.why.en}<br><span lang="ja">${r.why.ja}</span></li>`).join('')}</ul>
  </section>`);

// answer key + facilitator note
parts.push(`<section class="day"><h2>Answer key / <span lang="ja">解答一覧</span></h2>
  <p class="meta">${answerKey.join(' · ')}</p>
  <h2>For the facilitator</h2>
  <p>This pre-read deliberately stays light. Deferred to the facilitator-led workshop: tool provisioning &amp; licenses, company AI acceptable-use policy and data classification, deeper security &amp; compliance training, and regulated-system boundaries beyond hackathon prototypes. Collect each participant's "progress passport" before day 1 (from the platform's My Progress page, by copy-paste or the submission sheet).</p>
</section>`);

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AI Onboarding Express — Guide</title>
<style>
@page { size: A4; margin: 18mm 16mm; }
* { box-sizing: border-box; }
body { font-family: "Helvetica Neue", Arial, "IPAPGothic", "IPAGothic", "Noto Sans CJK JP", sans-serif;
  color: #16202E; font-size: 10.5pt; line-height: 1.55; margin: 0; }
[lang="ja"] { color: #46536A; }
h1 { font-size: 26pt; margin: 0.4em 0; line-height: 1.25; }
h2 { font-size: 15pt; margin: 1.2em 0 0.5em; border-bottom: 2px solid #16202E; padding-bottom: 4px; }
h3 { font-size: 11.5pt; margin: 1.2em 0 0.4em; }
.cover { text-align: center; padding: 90px 0 30px; page-break-after: always; }
.cover .sub { font-size: 12pt; }
.kicker { font-size: 8pt; letter-spacing: 0.14em; text-transform: uppercase; color: #6E7A92; font-weight: 600; }
.toc { page-break-after: always; }
.toc ol li { margin: 4px 0; }
.meta { color: #6E7A92; font-size: 9pt; }
.day { page-break-before: always; }
.day-head { display: flex; gap: 14px; align-items: flex-start; border-left: 4px solid var(--dc, #16202E); padding-left: 14px; margin-bottom: 12px; }
.roundel { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px;
  border: 3px solid; border-radius: 50%; font-weight: 700; font-size: 14pt; flex: none; margin-top: 4px; }
.tag { font-size: 7.5pt; letter-spacing: 0.1em; color: #fff; background: var(--dc, #16202E); border-radius: 3px; padding: 2px 7px; vertical-align: middle; }
.tag.lab { background: #A97300; }
.min { color: #6E7A92; font-size: 8.5pt; font-weight: 400; }
.rich { max-width: none; }
.rich p { margin: 0.5em 0; }
.rich ul, .rich ol { margin: 0.4em 0; padding-left: 1.4em; }
.ja-block { border-left: 2px solid #C9D2E0; padding-left: 12px; margin: 0.8em 0 1.2em; }
.pair .p-ja { display: block; color: #46536A; }
code { font-family: "Courier New", monospace; font-size: 9pt; background: #EEF1F7; padding: 0 3px; border-radius: 3px; }
.q { border: 1px solid #DDE3EE; border-radius: 6px; padding: 10px 14px; margin: 8px 0; page-break-inside: avoid; }
.q-t { margin: 0 0 6px; }
.q-c { margin: 0 0 8px; padding-left: 1.5em; }
.q-c li { margin: 2px 0; }
.q-a { border-top: 1px dashed #C9D2E0; padding-top: 7px; font-size: 9.5pt; }
.steps li { margin: 5px 0; }
.done { border-left: 3px solid #00915A; padding-left: 12px; margin: 8px 0; font-size: 9.5pt; }
.tip { border-left: 3px solid #A97300; background: #FBF5E4; padding: 10px 14px; margin: 14px 0; page-break-inside: avoid; }
.res li { margin: 8px 0; }
.url { font-family: "Courier New", monospace; font-size: 8.5pt; color: #1E4FD8; word-break: break-all; }
.souvenir { border: 1px solid #DDE3EE; border-left: 4px solid var(--dc, #16202E); border-radius: 4px; padding: 10px 14px; margin-top: 14px; page-break-inside: avoid; }
figure { margin: 14px 0; text-align: center; page-break-inside: avoid; }
figcaption { font-size: 8.5pt; color: #6E7A92; margin-top: 4px; }
table { border-collapse: collapse; width: 100%; margin: 10px 0; }
.gl td, .cmp td, .cmp th { border: 1px solid #DDE3EE; padding: 6px 9px; vertical-align: top; font-size: 9.5pt; text-align: left; }
.cmp th { background: #EEF1F7; }
.gl tr, .cmp tr { page-break-inside: avoid; }
.check { list-style: none; padding-left: 0.4em; }
.check li { margin: 5px 0; }
</style></head><body>
${parts.join('\n')}
</body></html>`;

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/guide-print.html'), html);
console.log(`✓ dist/guide-print.html ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
