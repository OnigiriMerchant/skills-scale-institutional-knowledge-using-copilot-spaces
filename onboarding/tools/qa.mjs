// Headless browser QA for the onboarding platform.
// Setup (once):  cd onboarding/tools && npm install && npx playwright install chromium
// Run:           node qa.mjs            (add --shots for screenshots in .tmp/shots)
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('playwright-core')); }

const HERE = dirname(fileURLToPath(import.meta.url));
const target = process.argv.slice(2).find((a) => !a.startsWith('--')) || join(HERE, '../dist/index.html');
const shots = process.argv.includes('--shots');
const outDir = join(HERE, '.tmp/shots');

const exe = process.env.PW_EXECUTABLE;
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const errors = [];
const fails = [];
const ok = (name, cond, detail = '') => {
  if (cond) console.log(`  ✓ ${name}`);
  else { console.log(`  ✗ ${name} ${detail}`); fails.push(name); }
};

async function newPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_CONNECTION_RESET') && !m.text().includes('ERR_INTERNET_DISCONNECTED')) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('file://' + target);
  await page.waitForTimeout(400);
  return { ctx, page };
}

// ── 1. basic render + navigation ─────────────────────────────────
{
  const { ctx, page } = await newPage();
  console.log('basic render:');
  ok('home view active', await page.locator('section[data-view="home"].active').count() === 1);
  ok('departures board has 5 rows', await page.locator('.tt-row').count() === 5);
  ok('nav has 11 destinations', await page.locator('#nav-tabs [data-nav]').count() === 11, String(await page.locator('#nav-tabs [data-nav]').count()));

  // language toggle
  await page.click('#lang-ja');
  ok('JA toggle sets data-lang', await page.getAttribute('#app', 'data-lang') === 'ja');
  const enVisible = await page.locator('.hero h1 .en').isVisible().catch(() => false);
  ok('EN spans hidden in JA mode', !enVisible);
  await page.click('#lang-en');

  // day view
  await page.click('#nav-tabs [data-nav="day1"]');
  await page.waitForTimeout(200);
  ok('day1 renders blocks', await page.locator('.block').count() >= 4);
  ok('loop diagram present', await page.locator('main [data-loop-step]').count() === 1);
  ok('modes rail present', await page.locator('main .rail-stop').count() === 4);

  // loop stepper
  await page.click('main [data-loop-step]');
  ok('loop stepper advances', await page.locator('main .loop-node.active').count() === 1);

  // modes rail
  await page.click('main .rail-stop[data-mode="2"]');
  ok('mode desc switches', await page.locator('main [data-mode-desc="2"]:not([hidden])').count() === 1);

  // mark a block done
  await page.click('.mark-btn >> nth=0');
  ok('mark button toggles', await page.locator('.mark-btn[aria-pressed="true"]').count() >= 1);

  // warmup quiz flow
  await page.click('.quiz [data-start] >> nth=0');
  for (let i = 0; i < 3; i++) {
    await page.click('.choice >> nth=0');
    await page.click('[data-next]');
  }
  ok('warmup quiz reaches result', await page.locator('.q-result .big').count() === 1);

  // localStorage persistence
  await page.reload();
  await page.waitForTimeout(400);
  await page.click('[data-nav="day1"]');
  ok('progress persists after reload', await page.locator('.mark-btn[aria-pressed="true"]').count() >= 1);

  // glossary
  await page.click('[data-nav="glossary"]');
  ok('glossary cards render', await page.locator('.g-card').count() >= 40, String(await page.locator('.g-card').count()));
  await page.fill('[data-gsearch]', 'MCP');
  await page.waitForTimeout(150);
  const found = await page.locator('.g-card').count();
  ok('glossary search filters', found >= 1 && found <= 4, String(found));
  await page.click('.g-card-inner >> nth=0');
  ok('glossary card flips', await page.locator('.g-card.flipped').count() === 1);

  // day2 context diagram
  await page.click('[data-nav="day2"]');
  await page.waitForTimeout(200);
  ok('context diagram present', await page.locator('main [data-ctx-slider]').count() === 1);
  await page.locator('main [data-ctx-slider]').fill('90');
  ok('context rot segments appear', await page.locator('main .ctx-seg.rot').count() >= 1);

  // day3 tools comparison
  await page.click('[data-nav="day3"]');
  ok('tools comparison present', await page.locator('main .tool-card').count() === 2);

  // day5 street quiz + mcp
  await page.click('[data-nav="day5"]');
  await page.waitForTimeout(200);
  ok('mcp diagram present', await page.locator('main .mcp-trust').count() >= 1);
  const streetQuizzes = await page.locator('.quiz').count();
  ok('day5 has 3 quizzes (warmup, street, checkpoint)', streetQuizzes === 3, String(streetQuizzes));
  // run street quiz
  await page.click('.quiz [data-start] >> nth=1');
  for (let i = 0; i < 6; i++) {
    await page.click('.signal >> nth=0');
    await page.click('[data-next]');
  }
  ok('street quiz completes', await page.locator('.q-result .big').count() >= 1);

  // gates
  await page.click('[data-nav="gates"]');
  ok('7 gates render', await page.locator('.gate').count() === 7);
  await page.click('.gate-items input >> nth=0');
  ok('gate checkbox updates pill', (await page.locator('[data-gate-pill] >> nth=0').textContent()).startsWith('1/'));

  // export
  await page.click('[data-nav="export"]');
  await page.fill('#pp-name', 'Test Taro');
  const preview = await page.locator('[data-preview]').textContent();
  ok('export preview contains name', preview.includes('Test Taro'));
  ok('export preview contains day lines', preview.includes('Day 5'));
  const submitVisible = await page.locator('[data-submit]').isVisible().catch(() => false);
  ok('submit button hidden outside Apps Script', !submitVisible);

  // resources view
  await page.click('[data-nav="resources"]');
  ok('resources view renders cards', await page.locator('.res-row').count() >= 25);
  const links = await page.locator('.res-row a[target="_blank"][rel*="noopener"]').count();
  ok('all resource links open in new tab', links >= 25, String(links));

  if (shots) {
    const fs = await import('node:fs');
    fs.mkdirSync(outDir, { recursive: true });
    await page.click('[data-nav="home"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: outDir + '/home-light.png', fullPage: false });
    await page.click('[data-nav="day1"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: outDir + '/day1-light.png', fullPage: false });
    await page.click('#lang-ja');
    await page.screenshot({ path: outDir + '/day1-ja.png', fullPage: false });
  }
  await ctx.close();
}

// ── 1b. nav clipping — the bug from the artifact comment ──────────
for (const width of [360, 768, 800, 1024, 1280]) {
  for (const lang of ['en', 'ja']) {
    const { ctx, page } = await newPage({ viewport: { width, height: 900 } });
    if (lang === 'ja') { await page.click('#lang-ja'); await page.waitForTimeout(150); }
    const clipped = await page.evaluate(() => {
      const bad = [];
      for (const el of document.querySelectorAll('#nav-tabs [data-nav]')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.right > document.documentElement.clientWidth + 1 || r.left < -1) {
          bad.push(el.dataset.nav + ` (${Math.round(r.left)}..${Math.round(r.right)})`);
        }
      }
      return bad;
    });
    ok(`nav fully visible @${width}px ${lang}`, clipped.length === 0, clipped.join(', '));
    // every destination actually reachable by clicking
    const navCount = await page.locator('#nav-tabs [data-nav]').count();
    ok(`nav has 11 destinations @${width}px ${lang}`, navCount === 11, String(navCount));
    const hs = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
    ok(`no horizontal scroll @${width}px ${lang}`, !hs);
    await ctx.close();
  }
}

// ── 2. dark mode ──────────────────────────────────────────────────
{
  const { ctx, page } = await newPage({ colorScheme: 'dark' });
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  ok('dark mode background applies', bg === 'rgb(14, 20, 31)', bg);
  if (shots) {
    await page.screenshot({ path: outDir + '/home-dark.png' });
    await page.click('[data-nav="day2"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: outDir + '/day2-dark.png' });
  }
  await ctx.close();
}

// ── 3. mobile (360px) ─────────────────────────────────────────────
{
  const { ctx, page } = await newPage({ viewport: { width: 360, height: 740 } });
  const hasHScroll = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  ok('no horizontal page scroll at 360px', !hasHScroll);
  await page.click('[data-nav="day4"]');
  await page.waitForTimeout(200);
  const hs2 = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  ok('day view fits 360px', !hs2);
  if (shots) await page.screenshot({ path: outDir + '/day4-mobile.png' });
  await ctx.close();
}

// ── 4. reduced motion ─────────────────────────────────────────────
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  const trainVisible = await page.locator('.train-dot').isVisible().catch(() => false);
  ok('train-dot hidden under reduced motion', !trainVisible);
  await ctx.close();
}

// ── 5. corrupt localStorage recovery ──────────────────────────────
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push('corrupt-ls: ' + String(e)));
  await page.addInitScript(() => { try { localStorage.setItem('roche-onboarding-v1', '{broken json!!'); } catch (e) {} });
  await page.goto('file://' + target);
  await page.waitForTimeout(400);
  ok('recovers from corrupt localStorage', await page.locator('.tt-row').count() === 5);
  await ctx.close();
}

console.log('');
if (errors.length) {
  console.log('console/page errors:');
  errors.slice(0, 10).forEach((e) => console.log('  ! ' + e));
}
console.log(errors.length === 0 ? '✓ zero console errors' : `✗ ${errors.length} console errors`);
console.log(fails.length === 0 && errors.length === 0 ? '\nALL QA CHECKS PASSED' : `\n${fails.length} CHECK(S) FAILED`);
await browser.close();
process.exit(fails.length || errors.length ? 1 : 0);
