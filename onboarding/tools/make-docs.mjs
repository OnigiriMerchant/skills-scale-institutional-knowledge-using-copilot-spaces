// Generates the deliverable documents (PDF + Word guide) from the content.
// Setup (once):  cd onboarding/tools && npm install && npx playwright install chromium
// Run:           node print.mjs && node make-docs.mjs
// Generates the deliverable documents from the onboarding content:
//   1. onboarding/dist/AI-Onboarding-Express-Guide.pdf  (chromium print of guide-print.html)
//   2. onboarding/dist/AI-Onboarding-Express-Guide.docx (docx-js from CONTENT)
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('playwright-core')); }
import { writeFileSync, mkdirSync } from 'node:fs';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, LevelFormat, ImageRun, PageBreak,
  BorderStyle, ShadingType,
} from 'docx';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { CONTENT: C } = await import(ROOT + '/src/content.mjs');
const OUT_PDF = ROOT + '/dist/AI-Onboarding-Express-Guide.pdf';
const OUT_DOCX = ROOT + '/dist/AI-Onboarding-Express-Guide.docx';
const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '.tmp/figs');
mkdirSync(SHOTS, { recursive: true });

// ── 1. PDF + figure PNGs via chromium ────────────────────────────────
const exe = process.env.PW_EXECUTABLE;
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const page = await (await browser.newContext()).newPage();
await page.goto('file://' + ROOT + '/dist/guide-print.html');
await page.waitForTimeout(500);
await page.pdf({ path: OUT_PDF, format: 'A4', printBackground: true, margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' } });
console.log('✓ PDF written');

// figure screenshots for the docx (loop, context, mcp — first occurrence each)
const figs = {};
const figEls = await page.locator('figure').all();
let idx = 0;
for (const fig of figEls) {
  const cap = await fig.locator('figcaption').textContent().catch(() => '');
  let key = null;
  if (/agent loop/i.test(cap)) key = 'loop';
  else if (/context window/i.test(cap)) key = 'context';
  else if (/MCP/i.test(cap)) key = 'mcp';
  if (key && !figs[key]) {
    const path = `${SHOTS}/${key}.png`;
    await fig.screenshot({ path, scale: 'device' });
    figs[key] = path;
  }
  idx++;
}
console.log('✓ figures:', Object.keys(figs).join(', '));
await browser.close();

// ── 2. DOCX ──────────────────────────────────────────────────────────
const INK = '16202E', INK2 = '46536A', MUTED = '6E7A92', ACCENT = '1E4FD8', WARN = 'A97300', GOOD = '00915A';
const DC = ['00915A', 'D96D14', '0B7DC2', '5B3EAF', 'D23A76'];

// inline parser for the constrained HTML subset (strong/em/code)
function inlineRuns(html, base = {}) {
  const runs = [];
  const tokens = html.split(/(<\/?(?:strong|em|code)>)/);
  let bold = false, ital = false, code = false;
  for (const tk of tokens) {
    if (tk === '<strong>') bold = true;
    else if (tk === '</strong>') bold = false;
    else if (tk === '<em>') ital = true;
    else if (tk === '</em>') ital = false;
    else if (tk === '<code>') code = true;
    else if (tk === '</code>') code = false;
    else if (tk) {
      const text = tk.replace(/<br\s*\/?>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');
      if (!text) continue;
      runs.push(new TextRun({
        text, bold: bold || base.bold, italics: ital,
        font: code ? 'Courier New' : undefined,
        shading: code ? { type: ShadingType.CLEAR, fill: 'EEF1F7' } : undefined,
        color: base.color, size: base.size,
      }));
    }
  }
  return runs;
}

let bulletInstance = 0;
// block-level parser: returns Paragraph[] for one language's body HTML
function bodyParas(html, opts = {}) {
  const paras = [];
  bulletInstance++;
  const blocks = html.match(/<p>[\s\S]*?<\/p>|<ul>[\s\S]*?<\/ul>|<ol>[\s\S]*?<\/ol>/g) || [];
  for (const b of blocks) {
    if (b.startsWith('<p>')) {
      paras.push(new Paragraph({ children: inlineRuns(b.slice(3, -4), opts), spacing: { after: 120 }, indent: opts.indent }));
    } else {
      const items = b.match(/<li>[\s\S]*?<\/li>/g) || [];
      for (const li of items) {
        paras.push(new Paragraph({
          children: inlineRuns(li.slice(4, -5), opts),
          numbering: { reference: 'bullets', level: 0, instance: bulletInstance },
          spacing: { after: 60 }, indent: opts.indent,
        }));
      }
    }
  }
  return paras;
}

const kicker = (text, color = MUTED) => new Paragraph({
  children: [new TextRun({ text: text.toUpperCase(), color, size: 15, bold: true, characterSpacing: 30 })],
  spacing: { before: 120, after: 60 },
});
const jaPara = (text, opts = {}) => new Paragraph({
  children: inlineRuns(text, { color: INK2, ...opts }),
  spacing: { after: opts.after ?? 120 },
  ...(opts.border ? { border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'C9D2E0' } }, indent: { left: 200 } } : {}),
});
import { readFileSync } from 'node:fs';
const imgP = (key, w, h) => figs[key] ? [new Paragraph({
  children: [new ImageRun({ type: 'png', data: readFileSync(figs[key]), transformation: { width: w, height: h } })],
  alignment: AlignmentType.CENTER, spacing: { before: 120, after: 120 },
})] : [];

const cell = (children, width, opts = {}) => new TableCell({
  children, width: { size: width, type: WidthType.DXA },
  shading: opts.fill ? { type: ShadingType.CLEAR, fill: opts.fill } : undefined,
  margins: { top: 80, bottom: 80, left: 120, right: 120 },
});
const textCell = (en, ja, width, opts = {}) => cell([
  new Paragraph({ children: inlineRuns(en, { bold: opts.bold }), spacing: { after: ja ? 40 : 0 } }),
  ...(ja ? [new Paragraph({ children: inlineRuns(ja, { color: INK2 }) })] : []),
], width, opts);

const kids = [];

// cover
kids.push(
  new Paragraph({ text: '', spacing: { before: 3000 } }),
  kicker(C.meta.program.en, MUTED),
  new Paragraph({ children: [new TextRun({ text: C.ui.appTitle.en, size: 64, bold: true })], alignment: AlignmentType.CENTER, spacing: { after: 120 } }),
  new Paragraph({ children: [new TextRun({ text: C.ui.appTitle.ja, size: 36, color: INK2 })], alignment: AlignmentType.CENTER, spacing: { after: 300 } }),
  new Paragraph({ children: [new TextRun({ text: C.ui.appSubtitle.en, size: 24 })], alignment: AlignmentType.CENTER, spacing: { after: 80 } }),
  new Paragraph({ children: [new TextRun({ text: C.ui.appSubtitle.ja, size: 22, color: INK2 })], alignment: AlignmentType.CENTER, spacing: { after: 400 } }),
  new Paragraph({ children: [new TextRun({ text: `${C.ui.heroMeta.en} ・ ${C.ui.heroMeta.ja}`, size: 18, color: MUTED })], alignment: AlignmentType.CENTER }),
  new Paragraph({ children: [new TextRun({ text: `v${C.meta.version} · ${C.meta.updated}`, size: 18, color: MUTED })], alignment: AlignmentType.CENTER }),
  new Paragraph({ children: [new PageBreak()] }),
);

const answerKey = [];
const quizParas = (qs, dayNum, prefix) => qs.flatMap((q, i) => {
  answerKey.push(`Day ${dayNum} ${prefix}${i + 1}: ${q.answer + 1}`);
  return [
    new Paragraph({ children: [new TextRun({ text: `${prefix}${i + 1}. `, bold: true }), ...inlineRuns(q.q.en)], spacing: { before: 160, after: 40 } }),
    jaPara(q.q.ja, { after: 60 }),
    ...q.choices.map((c, j) => new Paragraph({
      children: [new TextRun({ text: `${j + 1}. ` }), ...inlineRuns(c.en), new TextRun({ text: '　' }), ...inlineRuns(c.ja, { color: INK2 })],
      indent: { left: 400 }, spacing: { after: 30 },
    })),
    new Paragraph({
      children: [new TextRun({ text: `✔ ${q.answer + 1}. `, bold: true, color: GOOD }), ...inlineRuns(q.why.en)],
      indent: { left: 400 }, spacing: { before: 40, after: 20 },
    }),
    new Paragraph({ children: inlineRuns(q.why.ja, { color: INK2 }), indent: { left: 400 }, spacing: { after: 120 } }),
  ];
});

C.days.forEach((d, di) => {
  const c = DC[di];
  kids.push(
    new Paragraph({ children: [new TextRun({ text: `Day ${d.num} — ${d.title.en}`, bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true, spacing: { after: 40 } }),
    new Paragraph({ children: [new TextRun({ text: `${d.station.en} ・ ${d.station.ja} — ${d.title.ja}`, size: 24, color: c, bold: true })], spacing: { after: 80 } }),
    new Paragraph({ children: inlineRuns(d.tagline.en), spacing: { after: 40 } }),
    jaPara(d.tagline.ja),
    new Paragraph({ children: [new TextRun({ text: `≈${d.minutes} min ・ ${d.timeChip.en} ・ ${d.timeChip.ja}`, size: 18, color: MUTED })], spacing: { after: 160 } }),
    new Paragraph({ children: [new TextRun({ text: `${C.ui.day.warmupTitle.en} / ${C.ui.day.warmupTitle.ja}`, bold: true })], heading: HeadingLevel.HEADING_2 }),
    ...quizParas(d.warmup, d.num, 'W'),
  );
  for (const b of d.blocks) {
    const isLab = b.kind === 'lab';
    kids.push(new Paragraph({
      children: [
        new TextRun({ text: isLab ? 'MISSION (OPTIONAL / 任意) — ' : 'CONCEPT — ', bold: true, color: isLab ? WARN : c, size: 18 }),
        new TextRun({ text: `${b.title.en} / ${b.title.ja}`, bold: true }),
        new TextRun({ text: `　≈${b.minutes} min`, color: MUTED, size: 18 }),
      ],
      heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 80 },
    }));
    if (!isLab) {
      const dgs = Array.isArray(b.diagram) ? b.diagram : b.diagram ? [b.diagram] : [];
      for (const name of dgs) kids.push(...imgP(name, 560, name === 'context' ? 130 : 200));
      if (b.id === 'd3-tools') {
        kids.push(new Table({
          columnWidths: [2200, 3400, 3400],
          rows: [
            new TableRow({ children: [textCell('', '', 2200, { fill: 'EEF1F7' }), textCell('GitHub Copilot', '', 3400, { bold: true, fill: 'EEF1F7' }), textCell('Claude Code', '', 3400, { bold: true, fill: 'EEF1F7' })] }),
            new TableRow({ children: [textCell('Lives in / 住まい', '', 2200, { bold: true }), textCell('VS Code &amp; github.com', '', 3400), textCell('Terminal (+ VS Code, web, desktop)', '', 3400)] }),
            new TableRow({ children: [textCell('Standing memo / 常設メモ', '', 2200, { bold: true }), textCell('<code>copilot-instructions.md</code> (reads CLAUDE.md too)', '', 3400), textCell('<code>CLAUDE.md</code>', '', 3400)] }),
            new TableRow({ children: [textCell('Team knowledge / チームの知識', '', 2200, { bold: true }), textCell('Copilot Spaces', '', 3400), textCell('Skills &amp; MCP', '', 3400)] }),
            new TableRow({ children: [textCell('Shines at / 得意技', '', 2200, { bold: true }), textCell('Working around code you can see / 目の前のコード', '', 3400), textCell('Whole-task delegation / タスク丸ごと委任', '', 3400)] }),
          ],
        }), new Paragraph({ text: '', spacing: { after: 120 } }));
      }
      kids.push(...bodyParas(b.body.en));
      kids.push(...bodyParas(b.body.ja, { color: INK2 }));
    } else {
      b.steps.forEach((s, i) => {
        kids.push(new Paragraph({ children: [new TextRun({ text: `${i + 1}. `, bold: true, color: c }), ...inlineRuns(s.en)], spacing: { after: 30 }, indent: { left: 300 } }));
        kids.push(new Paragraph({ children: inlineRuns(s.ja, { color: INK2 }), indent: { left: 640 }, spacing: { after: 80 } }));
      });
      kids.push(
        new Paragraph({ children: [new TextRun({ text: `${C.ui.day.doneWhen.en} `, bold: true, color: GOOD }), ...inlineRuns(b.done.en)], spacing: { before: 80, after: 30 } }),
        jaPara(`${C.ui.day.doneWhen.ja} ${b.done.ja}`),
      );
    }
  }
  kids.push(
    new Paragraph({ children: [new TextRun({ text: d.streetTip.en, bold: true, color: WARN })], spacing: { before: 200, after: 30 }, border: { left: { style: BorderStyle.SINGLE, size: 18, color: WARN } }, indent: { left: 200 } }),
    jaPara(d.streetTip.ja, { border: true }),
    new Paragraph({ children: [new TextRun({ text: `${C.ui.day.resourcesTitle.en} / ${C.ui.day.resourcesTitle.ja}`, bold: true })], heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }),
  );
  for (const id of d.resources) {
    const r = C.resources.find((x) => x.id === id);
    kids.push(
      new Paragraph({ children: [new TextRun({ text: `${r.top ? '★ ' : ''}${r.title.en}`, bold: true }), new TextRun({ text: `　${C.ui.resources.formats[r.format].en} · ${r.minutes} min`, color: MUTED, size: 18 })], spacing: { before: 120, after: 20 } }),
      new Paragraph({ children: [new TextRun({ text: r.url, color: ACCENT, font: 'Courier New', size: 17 })], spacing: { after: 30 } }),
      new Paragraph({ children: inlineRuns(r.why.en), spacing: { after: 20 } }),
      jaPara(r.why.ja, { after: 80 }),
    );
  }
  kids.push(
    new Paragraph({ children: [new TextRun({ text: `${C.ui.day.quizTitle.en} / ${C.ui.day.quizTitle.ja}`, bold: true })], heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }),
    ...quizParas(d.quiz, d.num, 'Q'),
    new Paragraph({ children: [new TextRun({ text: `${C.ui.day.summaryTitle.en} / ${C.ui.day.summaryTitle.ja}`, bold: true })], heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }),
    new Paragraph({ children: inlineRuns(d.summary.en), spacing: { after: 40 } }),
    jaPara(d.summary.ja),
    new Paragraph({ children: [new TextRun({ text: `${C.ui.day.artifactTitle.en} / ${C.ui.day.artifactTitle.ja}: `, bold: true, color: c }), ...inlineRuns(d.artifact.en)], spacing: { before: 120, after: 30 } }),
    jaPara(d.artifact.ja),
  );
});

// street smarts
kids.push(new Paragraph({ children: [new TextRun({ text: 'AI street smarts / AIの街の歩き方', bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true }));
kids.push(new Paragraph({ children: inlineRuns(C.ui.street.intro.en), spacing: { after: 40 } }), jaPara(C.ui.street.intro.ja));
C.streetQuiz.forEach((s, i) => {
  answerKey.push(`Street S${i + 1}: ${s.answer}`);
  const sig = s.answer === 'green' ? 'GO / 青' : s.answer === 'yellow' ? 'PAUSE / 黄' : 'STOP / 赤';
  const sigColor = s.answer === 'green' ? GOOD : s.answer === 'yellow' ? WARN : 'C43D4B';
  kids.push(
    new Paragraph({ children: [new TextRun({ text: `S${i + 1}. `, bold: true }), ...inlineRuns(s.scenario.en)], spacing: { before: 160, after: 30 } }),
    jaPara(s.scenario.ja, { after: 60 }),
    new Paragraph({ children: [new TextRun({ text: `● ${sig} — `, bold: true, color: sigColor }), ...inlineRuns(s.why.en)], indent: { left: 400 }, spacing: { after: 20 } }),
    new Paragraph({ children: inlineRuns(s.why.ja, { color: INK2 }), indent: { left: 400 }, spacing: { after: 120 } }),
  );
});

// gates
kids.push(new Paragraph({ children: [new TextRun({ text: 'Hackathon badges / ハッカソン準備バッジ', bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true }));
kids.push(new Paragraph({ children: inlineRuns(C.ui.gates.intro.en), spacing: { after: 40 } }), jaPara(C.ui.gates.intro.ja));
for (const g of C.gates) {
  kids.push(
    new Paragraph({ children: [new TextRun({ text: `Gate ${g.num} — ${g.title.en} / ${g.title.ja}`, bold: true })], heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }),
    new Paragraph({ children: inlineRuns(g.desc.en), spacing: { after: 20 } }),
    jaPara(g.desc.ja, { after: 60 }),
  );
  for (const it of g.items) {
    kids.push(
      new Paragraph({ children: [new TextRun({ text: '☐  ' }), ...inlineRuns(it.text.en)], indent: { left: 300 }, spacing: { after: 20 } }),
      new Paragraph({ children: inlineRuns(it.text.ja, { color: INK2 }), indent: { left: 640 }, spacing: { after: 60 } }),
    );
  }
}

// glossary
kids.push(new Paragraph({ children: [new TextRun({ text: 'Glossary / 用語集', bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true }));
C.ui.glossary.tiers.forEach((tier, ti) => {
  kids.push(new Paragraph({ children: [new TextRun({ text: `${tier.en} / ${tier.ja}`, bold: true })], heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 80 } }));
  kids.push(new Table({
    columnWidths: [2600, 6400],
    rows: C.glossary.filter((x) => x.tier === ti + 1).map((x) => new TableRow({
      children: [
        textCell(`<strong>${x.term.en}</strong>`, x.term.ja, 2600),
        textCell(x.def.en, x.def.ja, 6400),
      ],
    })),
  }));
  kids.push(new Paragraph({ text: '', spacing: { after: 120 } }));
});

// level-up + answer key + facilitator
kids.push(new Paragraph({ children: [new TextRun({ text: `${C.ui.levelup.title.en} / ${C.ui.levelup.title.ja}`, bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true }));
kids.push(new Paragraph({ children: inlineRuns(C.ui.levelup.intro.en), spacing: { after: 40 } }), jaPara(C.ui.levelup.intro.ja));
for (const r of C.resources.filter((x) => x.track === 'levelup')) {
  kids.push(
    new Paragraph({ children: [new TextRun({ text: `${r.top ? '★ ' : ''}${r.title.en}`, bold: true }), new TextRun({ text: `　${C.ui.resources.formats[r.format].en} · ${r.minutes} min`, color: MUTED, size: 18 })], spacing: { before: 120, after: 20 } }),
    new Paragraph({ children: [new TextRun({ text: r.url, color: ACCENT, font: 'Courier New', size: 17 })], spacing: { after: 30 } }),
    new Paragraph({ children: inlineRuns(r.why.en), spacing: { after: 20 } }),
    jaPara(r.why.ja, { after: 80 }),
  );
}
kids.push(
  new Paragraph({ children: [new TextRun({ text: 'Answer key / 解答一覧', bold: true })], heading: HeadingLevel.HEADING_1, pageBreakBefore: true }),
  new Paragraph({ children: [new TextRun({ text: answerKey.join('  ·  '), size: 18, color: INK2 })], spacing: { after: 240 } }),
  new Paragraph({ children: [new TextRun({ text: 'For the facilitator', bold: true })], heading: HeadingLevel.HEADING_2 }),
  new Paragraph({ children: [new TextRun({ text: 'This pre-read deliberately stays light. Deferred to the facilitator-led workshop: tool provisioning & licenses, company AI acceptable-use policy and data classification, deeper security & compliance training, and regulated-system boundaries beyond hackathon prototypes. Collect each participant’s "progress passport" before day 1 (from the platform’s My Progress page, by copy-paste or the submission sheet).' })] }),
);

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 'Calibri', size: 21, color: INK }, paragraph: { spacing: { line: 300 } } },
      heading1: { run: { size: 34, bold: true, color: INK }, paragraph: { spacing: { before: 240, after: 120 } } },
      heading2: { run: { size: 25, bold: true, color: INK }, paragraph: { spacing: { before: 200, after: 80 } } },
    },
  },
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 220 } } } }],
    }],
  },
  sections: [{ properties: {}, children: kids }],
});

writeFileSync(OUT_DOCX, await Packer.toBuffer(doc));
console.log('✓ DOCX written');
