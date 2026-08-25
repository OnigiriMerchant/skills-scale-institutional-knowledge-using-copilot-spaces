#!/usr/bin/env node
// Assembler for the Roche Japan AI onboarding.
// Zero dependencies. Emits:
//   dist/index.html    — full document (GitHub Pages)
//   dist/artifact.html — wrapperless body (Claude Artifact)
//   guide/*.md         — bilingual printable guide
// Validates the content object first; any failure aborts the build.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT } from '../src/content.mjs';
import { emitGuide } from './guide.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// ── 1. Validate ──────────────────────────────────────────────────────

const errors = [];

// Every {en, ja} pair must have both non-empty strings.
function walk(node, path) {
  if (node == null) return;
  if (Array.isArray(node)) return node.forEach((v, i) => walk(v, `${path}[${i}]`));
  if (typeof node !== 'object') return;
  const keys = Object.keys(node);
  if (keys.includes('en') || keys.includes('ja')) {
    for (const lang of ['en', 'ja']) {
      if (typeof node[lang] !== 'string' || !node[lang].trim()) {
        errors.push(`missing/empty "${lang}" at ${path}`);
      }
    }
    return; // leaves of the bilingual tree
  }
  for (const k of keys) walk(node[k], `${path}.${k}`);
}
walk(CONTENT, 'CONTENT');

// Quiz answers in range; resource references resolve; ids unique.
const resIds = new Set(CONTENT.resources.map((r) => r.id));
if (resIds.size !== CONTENT.resources.length) errors.push('duplicate resource ids');

for (const day of CONTENT.days) {
  for (const list of [day.warmup, day.quiz]) {
    for (const q of list) {
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) {
        errors.push(`${day.id}: quiz answer index out of range`);
      }
    }
  }
  if (day.warmup.length !== 3) errors.push(`${day.id}: expected 3 warmup questions, got ${day.warmup.length}`);
  if (day.quiz.length !== 5) errors.push(`${day.id}: expected 5 checkpoint questions, got ${day.quiz.length}`);
  for (const id of day.resources) {
    if (!resIds.has(id)) errors.push(`${day.id}: unknown resource id "${id}"`);
  }
}
for (const s of CONTENT.streetQuiz) {
  if (!['green', 'yellow', 'red'].includes(s.answer)) errors.push(`street quiz ${s.id}: bad answer "${s.answer}"`);
}
if (CONTENT.streetQuiz.length !== 6) errors.push(`expected 6 street-smarts scenarios, got ${CONTENT.streetQuiz.length}`);
for (const g of CONTENT.glossary) {
  if (!(g.tier >= 1 && g.tier <= 5)) errors.push(`glossary ${g.id}: tier out of range`);
}
if (CONTENT.gates.length !== 7) errors.push(`expected 7 gates, got ${CONTENT.gates.length}`);

if (errors.length) {
  console.error(`✗ content validation failed (${errors.length}):`);
  for (const e of errors.slice(0, 40)) console.error('  - ' + e);
  process.exit(1);
}

// ── 2. Assemble HTML ─────────────────────────────────────────────────

const css = read('src/styles.css');
const bodyHtml = read('src/body.html');
const appJs = read('src/app.js');

const title = '<title>AI Onboarding Express</title>';
const fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+JP:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap">';
const contentScript = `<script>window.CONTENT = ${JSON.stringify(CONTENT)};</script>`;

// Wrapperless variant for the Claude Artifact (title near the top).
const inner = [
  title,
  fonts,
  `<style>\n${css}\n</style>`,
  bodyHtml,
  contentScript,
  `<script>\n${appJs}\n</script>`,
].join('\n');

// Full document for GitHub Pages.
const fullDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A bilingual 5-day self-learning journey into agentic AI — pre-read for the Roche Japan citizen developer workshop.">
${title}
${fonts}
<style>
${css}
</style>
</head>
<body>
${bodyHtml}
${contentScript}
<script>
${appJs}
</script>
</body>
</html>`;

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/index.html'), fullDoc);
writeFileSync(join(root, 'dist/artifact.html'), inner);

// ── 3. Guide ─────────────────────────────────────────────────────────

const guideFiles = emitGuide(CONTENT, root);

// ── 4. Report ────────────────────────────────────────────────────────

const kb = (s) => (Buffer.byteLength(s, 'utf8') / 1024).toFixed(0) + ' KB';
console.log('✓ content valid');
console.log(`✓ dist/index.html    ${kb(fullDoc)}`);
console.log(`✓ dist/artifact.html ${kb(inner)}`);
for (const f of guideFiles) console.log(`✓ guide/${f}`);
const coreMin = CONTENT.resources.filter((r) => r.track === 'core').reduce((a, r) => a + r.minutes, 0);
console.log(`ℹ core resource time: ${Math.floor(coreMin / 60)}h${coreMin % 60 ? String(coreMin % 60).padStart(2, '0') : ''} · resources: ${CONTENT.resources.length} · glossary: ${CONTENT.glossary.length} terms`);
