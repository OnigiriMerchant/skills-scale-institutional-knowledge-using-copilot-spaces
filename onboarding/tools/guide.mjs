// Bilingual markdown guide generator (Option A). Called by build.mjs.
// Never hand-edit guide/*.md — regenerate with: node onboarding/tools/build.mjs

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Convert the constrained HTML subset used in content bodies to markdown.
function md(html) {
  return html
    .replace(/\s*\n\s*/g, ' ')
    .replace(/<p>/g, '\n\n').replace(/<\/p>/g, '')
    .replace(/<ul>/g, '\n').replace(/<\/ul>/g, '\n')
    .replace(/<ol>/g, '\n').replace(/<\/ol>/g, '\n')
    .replace(/<li>/g, '\n- ').replace(/<\/li>/g, '')
    .replace(/<strong>/g, '**').replace(/<\/strong>/g, '**')
    .replace(/<em>/g, '*').replace(/<\/em>/g, '*')
    .replace(/<code>/g, '`').replace(/<\/code>/g, '`')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const DIAGRAMS = {
  loop: `\`\`\`mermaid
flowchart LR
    G["🔍 Gather context<br/>情報収集"] --> A["⚡ Take action<br/>行動"]
    A --> V["✅ Verify results<br/>結果の検証"]
    V -->|"repeat until done<br/>完了まで繰り返し"| G
    U["🧑 You — interrupt any time<br/>あなた — いつでも割り込み可"] -.->|Esc| A
\`\`\``,
  context: `\`\`\`mermaid
flowchart TB
    subgraph W["Context window = the AI's desk / コンテキストウィンドウ＝AIのデスク"]
      M["Your messages / あなたのメッセージ"]
      F["Files it read / 読み込んだファイル"]
      R["Its own replies / AI自身の返答"]
    end
    C["📌 CLAUDE.md — the sticky note, reloaded every session<br/>付箋：毎セッション自動で再読込"] --> W
    W -->|"too full → context rot / 満杯→劣化"| X["🧹 New session + summary<br/>新セッション＋要約"]
\`\`\``,
  mcp: `\`\`\`mermaid
flowchart LR
    A["🤖 Your agent<br/>あなたのエージェント"] --- H(("MCP<br/>USB-C"))
    H --- S1["📅 Calendar / カレンダー"]
    H --- S2["📚 Wiki・Notion"]
    H --- S3["🗂 GitHub"]
    H --- S4["🗄 Database / データベース"]
    H -.- T["⚠️ Only plug in servers you trust<br/>信頼できるサーバーだけ接続"]
\`\`\``,
};

export function emitGuide(C, root) {
  const dir = join(root, 'guide');
  mkdirSync(dir, { recursive: true });
  const files = [];
  const write = (name, text) => {
    writeFileSync(join(dir, name), text.trim() + '\n');
    files.push(name);
  };

  const answerKey = []; // collected for the print appendix

  // ── per-day pages ──────────────────────────────────────────────
  const dayPages = C.days.map((d) => {
    const lines = [];
    lines.push(`# Day ${d.num} · ${d.station.en} — ${d.title.en}`);
    lines.push(`## Day ${d.num} · ${d.station.ja} — ${d.title.ja}`);
    lines.push('');
    lines.push(`> ${d.tagline.en}`);
    lines.push(`> ${d.tagline.ja}`);
    lines.push('');
    lines.push(`⏱ ${d.timeChip.en}`);
    lines.push(`⏱ ${d.timeChip.ja}`);
    lines.push('');

    // warm-up
    lines.push(`## ${C.ui.day.warmupTitle.en} / ${C.ui.day.warmupTitle.ja}`);
    lines.push(`*${C.ui.day.warmupHint.en} / ${C.ui.day.warmupHint.ja}*`);
    lines.push('');
    d.warmup.forEach((q, i) => {
      lines.push(`**W${i + 1}. ${q.q.en}**`);
      lines.push(`**${q.q.ja}**`);
      q.choices.forEach((c, j) => lines.push(`${j + 1}. ${c.en} / ${c.ja}`));
      lines.push(`<details><summary>Answer / 答え</summary>`);
      lines.push('');
      lines.push(`**${q.answer + 1}.** ${q.why.en}`);
      lines.push('');
      lines.push(`${q.why.ja}`);
      lines.push(`</details>`);
      lines.push('');
      answerKey.push(`Day ${d.num} W${i + 1}: ${q.answer + 1}`);
    });

    // blocks
    for (const b of d.blocks) {
      if (b.kind === 'concept') {
        lines.push(`## 📖 ${b.title.en} (${b.minutes} min)`);
        lines.push(`## 📖 ${b.title.ja}（約${b.minutes}分）`);
        lines.push('');
        const dgs = Array.isArray(b.diagram) ? b.diagram : b.diagram ? [b.diagram] : [];
        for (const name of dgs) {
          if (DIAGRAMS[name]) {
            lines.push(DIAGRAMS[name]);
            lines.push('');
          }
        }
        lines.push(md(b.body.en));
        lines.push('');
        lines.push('---');
        lines.push('');
        lines.push(md(b.body.ja));
        lines.push('');
      } else {
        lines.push(`## 🛠 ${b.title.en} — ${C.ui.day.optional.en} (${b.minutes} min)`);
        lines.push(`## 🛠 ${b.title.ja} — ${C.ui.day.optional.ja}（約${b.minutes}分）`);
        lines.push(`*${C.ui.day.optionalHint.en} / ${C.ui.day.optionalHint.ja}*`);
        lines.push('');
        b.steps.forEach((s) => {
          lines.push(`- [ ] ${s.en}`);
          lines.push(`  - ${s.ja}`);
        });
        lines.push('');
        lines.push(`**${C.ui.day.doneWhen.en}** ${b.done.en}`);
        lines.push(`**${C.ui.day.doneWhen.ja}** ${b.done.ja}`);
        lines.push('');
      }
    }

    // street tip
    lines.push(`> 🚦 ${d.streetTip.en}`);
    lines.push(`> 🚦 ${d.streetTip.ja}`);
    lines.push('');

    // resources
    lines.push(`## ${C.ui.day.resourcesTitle.en} / ${C.ui.day.resourcesTitle.ja}`);
    lines.push('');
    lines.push('| | Resource / 教材 | Type / 種別 | Time / 時間 |');
    lines.push('|---|---|---|---|');
    for (const id of d.resources) {
      const r = C.resources.find((x) => x.id === id);
      const star = r.top ? '⭐' : '';
      lines.push(`| ${star} | [${r.title.en}](${r.url})<br/>${r.title.ja} | ${C.ui.resources.formats[r.format].en} / ${C.ui.resources.formats[r.format].ja} | ${r.minutes} min |`);
    }
    lines.push('');
    for (const id of d.resources) {
      const r = C.resources.find((x) => x.id === id);
      lines.push(`- **${r.title.en}** — ${r.why.en}`);
      lines.push(`  - ${r.why.ja}`);
    }
    lines.push('');

    // checkpoint quiz
    lines.push(`## ${C.ui.day.quizTitle.en} / ${C.ui.day.quizTitle.ja}`);
    lines.push('');
    d.quiz.forEach((q, i) => {
      lines.push(`**Q${i + 1}. ${q.q.en}**`);
      lines.push(`**${q.q.ja}**`);
      q.choices.forEach((c, j) => lines.push(`${j + 1}. ${c.en} / ${c.ja}`));
      lines.push(`<details><summary>Answer / 答え</summary>`);
      lines.push('');
      lines.push(`**${q.answer + 1}.** ${q.why.en}`);
      lines.push('');
      lines.push(`${q.why.ja}`);
      lines.push(`</details>`);
      lines.push('');
      answerKey.push(`Day ${d.num} Q${i + 1}: ${q.answer + 1}`);
    });

    // summary + artifact
    lines.push(`## 🚉 ${C.ui.day.summaryTitle.en} / ${C.ui.day.summaryTitle.ja}`);
    lines.push('');
    lines.push(d.summary.en);
    lines.push('');
    lines.push(d.summary.ja);
    lines.push('');
    lines.push(`## 🎁 ${C.ui.day.artifactTitle.en} / ${C.ui.day.artifactTitle.ja}`);
    lines.push('');
    lines.push(d.artifact.en);
    lines.push('');
    lines.push(d.artifact.ja);
    return lines.join('\n');
  });

  dayPages.forEach((page, i) => write(`day-${i + 1}.md`, page));

  // ── street-smarts quiz (Day 5 companion) ───────────────────────
  {
    const l = [];
    l.push('# 🚦 AI street smarts — mini-quiz / AIの街の歩き方 — ミニクイズ');
    l.push('');
    l.push(C.ui.street.intro.en);
    l.push('');
    l.push(C.ui.street.intro.ja);
    l.push('');
    C.streetQuiz.forEach((s, i) => {
      l.push(`**S${i + 1}. ${s.scenario.en}**`);
      l.push(`**${s.scenario.ja}**`);
      l.push('');
      l.push(`🟢 ${C.ui.street.green.en} / ${C.ui.street.green.ja} · 🟡 ${C.ui.street.yellow.en} / ${C.ui.street.yellow.ja} · 🔴 ${C.ui.street.red.en} / ${C.ui.street.red.ja}`);
      l.push(`<details><summary>Answer / 答え</summary>`);
      l.push('');
      const sig = s.answer === 'green' ? '🟢' : s.answer === 'yellow' ? '🟡' : '🔴';
      l.push(`${sig} ${s.why.en}`);
      l.push('');
      l.push(s.why.ja);
      l.push(`</details>`);
      l.push('');
      answerKey.push(`Street S${i + 1}: ${s.answer}`);
    });
    write('street-smarts.md', l.join('\n'));
  }

  // ── glossary ───────────────────────────────────────────────────
  {
    const l = ['# 📖 Glossary / 用語集', ''];
    C.ui.glossary.tiers.forEach((tier, ti) => {
      l.push(`## ${tier.en} / ${tier.ja}`);
      l.push('');
      l.push('| Term / 用語 | Meaning / 意味 |');
      l.push('|---|---|');
      for (const g of C.glossary.filter((x) => x.tier === ti + 1)) {
        l.push(`| **${g.term.en}**<br/>**${g.term.ja}** | ${g.def.en}<br/><br/>${g.def.ja} |`);
      }
      l.push('');
    });
    write('glossary.md', l.join('\n'));
  }

  // ── resources ──────────────────────────────────────────────────
  {
    const l = ['# 🔗 All resources / 全教材リスト', ''];
    l.push(C.ui.resources.intro.en);
    l.push('');
    l.push(C.ui.resources.intro.ja);
    l.push('');
    for (let dnum = 1; dnum <= 5; dnum++) {
      const day = C.days[dnum - 1];
      l.push(`## Day ${dnum} — ${day.title.en} / ${day.title.ja}`);
      l.push('');
      for (const r of C.resources.filter((x) => x.day === dnum)) {
        l.push(`- ${r.top ? '⭐ ' : ''}[${r.title.en}](${r.url}) · ${C.ui.resources.formats[r.format].en} · ${r.minutes} min`);
        l.push(`  - ${r.title.ja}`);
        l.push(`  - ${r.why.en}`);
        l.push(`  - ${r.why.ja}`);
      }
      l.push('');
    }
    l.push(`## 🧗 ${C.ui.levelup.title.en} / ${C.ui.levelup.title.ja}`);
    l.push('');
    l.push(C.ui.levelup.intro.en);
    l.push('');
    l.push(C.ui.levelup.intro.ja);
    l.push('');
    for (const r of C.resources.filter((x) => x.track === 'levelup')) {
      l.push(`- ${r.top ? '⭐ ' : ''}[${r.title.en}](${r.url}) · ${C.ui.resources.formats[r.format].en} · ${r.minutes} min`);
      l.push(`  - ${r.title.ja}`);
      l.push(`  - ${r.why.en}`);
      l.push(`  - ${r.why.ja}`);
    }
    write('resources.md', l.join('\n'));
  }

  // ── gates ──────────────────────────────────────────────────────
  {
    const l = ['# 🎖 Hackathon-readiness badges / ハッカソン準備バッジ', ''];
    l.push(C.ui.gates.intro.en);
    l.push('');
    l.push(C.ui.gates.intro.ja);
    l.push('');
    for (const g of C.gates) {
      l.push(`## ${g.badge} Gate ${g.num}: ${g.title.en} / ${g.title.ja}`);
      l.push('');
      l.push(`${g.desc.en}`);
      l.push('');
      l.push(`${g.desc.ja}`);
      l.push('');
      for (const it of g.items) {
        l.push(`- [ ] ${it.text.en}`);
        l.push(`  - ${it.text.ja}`);
      }
      l.push('');
    }
    write('hackathon-gates.md', l.join('\n'));
  }

  // ── guide README (index + facilitator appendix) ────────────────
  {
    const l = [];
    l.push('# 🚄 AI Onboarding Express — printable guide / 印刷用ガイド');
    l.push('');
    l.push(`> ${C.meta.program.en}`);
    l.push(`> ${C.meta.program.ja}`);
    l.push('');
    l.push('This folder is the **printable / offline companion** to the interactive platform. Same content, generated from the same source. **Do not edit these files by hand** — run `node onboarding/tools/build.mjs` after changing `onboarding/src/content/`.');
    l.push('');
    l.push('このフォルダは、インタラクティブ版と同じ内容の**印刷・オフライン用ガイド**です。同一ソースから自動生成されています。**手動で編集しないでください**——`onboarding/src/content/` を変更後、`node onboarding/tools/build.mjs` を実行してください。');
    l.push('');
    l.push('## Reading order / 読む順番');
    l.push('');
    for (let i = 1; i <= 5; i++) {
      const d = C.days[i - 1];
      l.push(`${i}. [Day ${i} — ${d.title.en} / ${d.title.ja}](day-${i}.md) (~${d.minutes} min)`);
    }
    l.push('6. [AI street smarts mini-quiz / AIの街の歩き方](street-smarts.md)');
    l.push('7. [Hackathon badges / ハッカソン準備バッジ](hackathon-gates.md)');
    l.push('8. [Glossary / 用語集](glossary.md) · [All resources / 全教材](resources.md)');
    l.push('');
    l.push('One file with everything, for printing: [FULL-GUIDE.md](FULL-GUIDE.md)');
    l.push('');
    l.push('---');
    l.push('');
    l.push('## For the facilitator (not part of the participant flow)');
    l.push('');
    l.push('This pre-read deliberately keeps things light and fun. The following are **intentionally deferred to the facilitator-led workshop** so participants are not overwhelmed before day one:');
    l.push('');
    l.push('- Tool provisioning & licenses (Copilot tier, Claude Code access, VS Code install rights)');
    l.push('- Company AI acceptable-use policy, data classification, and approved-tool guidance');
    l.push('- Deeper security & compliance training (the pre-read only builds friendly "street smarts" instincts)');
    l.push('- GxP / regulated-system boundaries for anything beyond hackathon prototypes');
    l.push('');
    l.push('Suggested facilitator actions before workshop day 1: confirm licenses, share the sanctioned-tools list, and collect each participant\'s copied "progress passport" from the platform\'s My Progress page.');
    write('README.md', l.join('\n'));
  }

  // ── FULL-GUIDE (concatenation + answer appendix) ───────────────
  {
    const parts = [];
    parts.push('# 🚄 AI Onboarding Express — full guide / 完全版ガイド');
    parts.push('');
    parts.push(`_v${C.meta.version} · ${C.meta.updated}_`);
    parts.push('');
    dayPages.forEach((p) => { parts.push(p); parts.push('\n\n---\n\n'); });
    parts.push('\n\n');
    parts.push('# Appendix: answer key / 解答一覧');
    parts.push('');
    parts.push('(For print readers — on-screen readers can use the fold-out answers.)');
    parts.push('');
    for (const a of answerKey) parts.push(`- ${a}`);
    write('FULL-GUIDE.md', parts.join('\n'));
  }

  return files;
}
