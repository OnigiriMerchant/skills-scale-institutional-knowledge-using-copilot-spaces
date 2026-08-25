/* AI Onboarding Express — application logic.
   Vanilla JS, no dependencies. Reads window.CONTENT (injected at build time). */
(() => {
  'use strict';
  const C = window.CONTENT;
  const app = document.getElementById('app');
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── state (localStorage with in-memory fallback) ─────────────── */
  const KEY = 'roche-onboarding-v1';
  let storageOk = true;
  let state = { v: 1, lang: null, name: '', checks: {}, quiz: {}, visited: {}, streak: 0, lastDay: '' };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.v === 1) state = Object.assign(state, parsed);
    }
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    storageOk = false;
  }
  function save() {
    if (!storageOk) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { storageOk = false; showBanner(); }
  }
  function showBanner() {
    const b = document.getElementById('storage-banner');
    b.innerHTML = bi(C.ui.progress.banner);
    b.hidden = false;
  }
  if (!storageOk) showBanner();

  /* ── i18n ─────────────────────────────────────────────────────── */
  function bi(s, block) {
    const tag = block ? 'div' : 'span';
    return `<${tag} class="en">${s.en}</${tag}><${tag} class="ja" lang="ja">${s.ja}</${tag}>`;
  }
  function t(s) { return s[state.lang] || s.en; }
  function setLang(lang) {
    state.lang = lang;
    app.setAttribute('data-lang', lang);
    $('#lang-en').setAttribute('aria-pressed', String(lang === 'en'));
    $('#lang-ja').setAttribute('aria-pressed', String(lang === 'ja'));
    save();
  }
  $('#lang-en').addEventListener('click', () => setLang('en'));
  $('#lang-ja').addEventListener('click', () => setLang('ja'));
  setLang(state.lang || ((navigator.language || '').toLowerCase().startsWith('ja') ? 'ja' : 'en'));

  /* ── streak ───────────────────────────────────────────────────── */
  function touchActivity() {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (state.lastDay === today) return;
    const y = new Date(d.getTime() - 86400000);
    const yest = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
    state.streak = state.lastDay === yest ? (state.streak || 0) + 1 : 1;
    state.lastDay = today;
    save();
  }

  /* ── progress model ───────────────────────────────────────────── */
  function dayItems(d) {
    const items = [];
    for (const b of d.blocks) items.push(`${d.id}:block:${b.id}`);
    for (const r of d.resources) items.push(`${d.id}:res:${r}`);
    items.push(`${d.id}:quizdone:warmup`);
    items.push(`${d.id}:quizdone:checkpoint`);
    if (d.num === 5) items.push(`${d.id}:quizdone:street`);
    return items;
  }
  function itemDone(id) {
    if (id.includes(':quizdone:')) {
      const [dayId, , which] = id.split(':');
      const key = which === 'street' ? 'street' : `${dayId}:${which}`;
      return !!(state.quiz[key] && state.quiz[key].attempts > 0);
    }
    return !!state.checks[id];
  }
  function dayPct(d) {
    const items = dayItems(d);
    const done = items.filter(itemDone).length;
    return Math.round((done / items.length) * 100);
  }
  function overallPct() {
    return Math.round(C.days.reduce((a, d) => a + dayPct(d), 0) / C.days.length);
  }
  function daysCompleted() { return C.days.filter((d) => dayPct(d) === 100).length; }
  function currentDayNum() {
    for (const d of C.days) if (dayPct(d) < 100) return d.num;
    return 5;
  }

  /* ── small components ─────────────────────────────────────────── */
  function roundel(num, color, done, size) {
    return `<span class="roundel ${size || ''} ${done ? 'done' : ''}" style="--rc:${color}" aria-hidden="true">${num}</span>`;
  }
  function ring(pct, size, color, showText) {
    const r = (size - 8) / 2, c = 2 * Math.PI * r;
    const off = c * (1 - pct / 100);
    return `<span class="ring" style="--rgc:${color}"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${pct}%">
      <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="4"/>
      <circle class="val" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="4" stroke-linecap="round"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
      ${showText ? `<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="${size * 0.24}">${pct}</text>` : ''}
    </svg></span>`;
  }

  /* ── navigation ───────────────────────────────────────────────── */
  const VIEWS = ['home', 'day1', 'day2', 'day3', 'day4', 'day5', 'glossary', 'resources', 'gates', 'levelup', 'export'];
  let activeView = 'home';

  function renderNav() {
    const nav = $('#nav-tabs');
    const link = (view, label) =>
      `<button type="button" class="nav-link" data-nav="${view}" aria-current="${activeView === view}">${bi(label)}</button>`;
    // the line itself is the day navigation
    let line = '<div class="line-nav" role="group" aria-label="Days">';
    C.days.forEach((d, i) => {
      const pct = dayPct(d);
      if (i > 0) line += `<span class="seg ${dayPct(C.days[i - 1]) === 100 ? 'filled' : ''}"></span>`;
      line += `<button type="button" class="stop" data-nav="day${d.num}" aria-current="${activeView === 'day' + d.num}"
        aria-label="${t(C.ui.board.day)} ${d.num} — ${t(d.title)} (${pct}%)">
        ${roundel(d.num, `var(--d${d.num})`, pct === 100, 'sm')}</button>`;
    });
    line += '</div>';
    nav.innerHTML = [
      link('home', C.ui.nav.home),
      line,
      '<span class="nav-divider" aria-hidden="true"></span>',
      link('glossary', C.ui.nav.glossary),
      link('resources', C.ui.nav.resources),
      link('gates', C.ui.nav.gates),
      link('levelup', C.ui.nav.levelup),
      link('export', C.ui.nav.export),
    ].join('');
    $$('[data-nav]', nav).forEach((b) => b.addEventListener('click', () => show(b.dataset.nav)));
    $('#overall-pct').textContent = `${overallPct()}%`;
  }

  function show(view) {
    if (!VIEWS.includes(view)) view = 'home';
    activeView = view;
    const isDay = view.startsWith('day');
    $$('section[data-view]').forEach((s) => s.classList.remove('active'));
    const section = $(`section[data-view="${isDay ? 'day' : view}"]`);
    section.classList.add('active');
    if (view === 'home') renderHome(section);
    else if (isDay) renderDay(section, Number(view.slice(3)));
    else if (view === 'glossary') renderGlossary(section);
    else if (view === 'resources') renderResources(section);
    else if (view === 'gates') renderGates(section);
    else if (view === 'levelup') renderLevelup(section);
    else if (view === 'export') renderExport(section);
    renderNav();
    try { if (('#/' + view) !== location.hash) history.replaceState(null, '', '#/' + view); } catch (e) { /* sandboxed */ }
    try { window.scrollTo({ top: 0 }); } catch (e) { /* noop */ }
  }
  window.addEventListener('hashchange', () => {
    const v = (location.hash || '').replace(/^#\//, '');
    if (VIEWS.includes(v) && v !== activeView) show(v);
  });

  /* ── toast + confetti ─────────────────────────────────────────── */
  let toastTimer;
  function toast(biStr) {
    const el = $('#toast');
    el.innerHTML = bi(biStr);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function confetti() {
    if (reduceMotion) return;
    const canvas = $('#celebration-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = innerWidth; canvas.height = innerHeight;
    const colors = ['--d1', '--d2', '--d3', '--d4', '--d5', '--accent'].map((v) =>
      getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#1E4FD8');
    const parts = Array.from({ length: 130 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 240,
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 4,
      s: Math.random() * 7 + 4,
      c: colors[Math.floor(Math.random() * colors.length)],
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.65);
        ctx.restore();
      }
      if (++frames < 110) requestAnimationFrame(tick);
      else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.width = canvas.height = 0; }
    })();
  }

  function setCheck(id, val, dayNum) {
    const before = dayNum ? dayPct(C.days[dayNum - 1]) : 0;
    state.checks[id] = val;
    if (!val) delete state.checks[id];
    touchActivity();
    save();
    if (dayNum) {
      const after = dayPct(C.days[dayNum - 1]);
      if (before < 100 && after === 100) {
        confetti();
        toast(daysCompleted() === 5 ? C.ui.celebrate.allDone : C.ui.celebrate.dayDone);
      }
    }
    renderNav();
  }

  /* ── quiz engine ──────────────────────────────────────────────── */
  function mountQuiz(container, opts) {
    // opts: {questions, key, variant: 'mc'|'street', title, hint, dayNum}
    const div = document.createElement('div');
    div.className = 'quiz';
    container.appendChild(div);
    const rec = () => state.quiz[opts.key] || { best: 0, last: 0, attempts: 0 };

    function head() {
      const r = rec();
      const scoreTxt = r.attempts
        ? `${bi(C.ui.quiz.best)}: ${r.best}/${opts.questions.length} · ${r.attempts} ${bi(C.ui.quiz.attempts)}`
        : '';
      return `<div class="q-head"><h2>${bi(opts.title)}</h2><span class="q-score">${scoreTxt}</span></div>
        ${opts.hint ? `<div class="opt-hint">${bi(opts.hint)}</div>` : ''}`;
    }

    function startScreen() {
      const r = rec();
      div.innerHTML = head() + `<button type="button" class="btn primary" data-start>${bi(r.attempts ? C.ui.quiz.retake : C.ui.quiz.start)}</button>`;
      $('[data-start]', div).addEventListener('click', run);
    }

    function run() {
      let i = 0, score = 0;
      const order = opts.questions.map((q) => {
        if (opts.variant === 'street') return null;
        const idx = q.choices.map((_, k) => k);
        for (let a = idx.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [idx[a], idx[b]] = [idx[b], idx[a]]; }
        return idx;
      });

      function question() {
        const q = opts.questions[i];
        let choicesHtml;
        if (opts.variant === 'street') {
          choicesHtml = `<div class="signals">
            <button type="button" class="signal" data-sig="green"><span class="lamp"></span>${bi(C.ui.street.green)}</button>
            <button type="button" class="signal" data-sig="yellow"><span class="lamp"></span>${bi(C.ui.street.yellow)}</button>
            <button type="button" class="signal" data-sig="red"><span class="lamp"></span>${bi(C.ui.street.red)}</button>
          </div>`;
        } else {
          choicesHtml = `<div class="choices">` + order[i].map((origIdx) =>
            `<button type="button" class="choice" data-c="${origIdx}">${bi(q.choices[origIdx])}</button>`).join('') + `</div>`;
        }
        div.innerHTML = head() +
          `<div class="q-progress">${bi(C.ui.quiz.question)} ${i + 1} ${bi(C.ui.quiz.of)} ${opts.questions.length}</div>
           <div class="q-text">${bi(opts.variant === 'street' ? q.scenario : q.q)}</div>
           ${choicesHtml}<div data-fb></div>`;

        const answerBtns = opts.variant === 'street' ? $$('.signal', div) : $$('.choice', div);
        answerBtns.forEach((btn) => btn.addEventListener('click', () => {
          const pick = opts.variant === 'street' ? btn.dataset.sig : Number(btn.dataset.c);
          const correct = pick === q.answer;
          if (correct) score++;
          answerBtns.forEach((b) => {
            b.disabled = true;
            const val = opts.variant === 'street' ? b.dataset.sig : Number(b.dataset.c);
            if (val === q.answer) b.classList.add('correct');
            else if (b === btn && !correct) b.classList.add('wrong');
          });
          $('[data-fb]', div).innerHTML =
            `<div class="q-feedback ${correct ? '' : 'bad'}"><span class="verdict">${bi(correct ? C.ui.quiz.correct : C.ui.quiz.incorrect)}</span> ${bi(q.why)}</div>
             <button type="button" class="btn primary" data-next>${bi(i + 1 < opts.questions.length ? C.ui.quiz.next : C.ui.quiz.finish)}</button>`;
          $('[data-next]', div).addEventListener('click', () => {
            i++;
            if (i < opts.questions.length) question(); else finish();
          });
          $('[data-next]', div).focus();
        }));
      }

      function finish() {
        const r = rec();
        const isNew = !r.attempts;
        state.quiz[opts.key] = { best: Math.max(r.best, score), last: score, attempts: r.attempts + 1 };
        touchActivity();
        save();
        const n = opts.questions.length;
        const ratio = score / n;
        const msg = ratio === 1 ? C.ui.quiz.score3 : ratio >= 0.7 ? C.ui.quiz.score2 : ratio >= 0.4 ? C.ui.quiz.score1 : C.ui.quiz.score0;
        div.innerHTML = head() + `<div class="q-result">
            <div class="big">${score}/${n}</div>
            <div class="msg">${bi(msg)}</div>
            <button type="button" class="btn" data-retake>${bi(C.ui.quiz.retake)}</button>
          </div>`;
        $('[data-retake]', div).addEventListener('click', run);
        if (ratio === 1) confetti();
        if (isNew && opts.dayNum) {
          const d = C.days[opts.dayNum - 1];
          if (dayPct(d) === 100) { confetti(); toast(daysCompleted() === 5 ? C.ui.celebrate.allDone : C.ui.celebrate.dayDone); }
        }
        renderNav();
      }

      question();
    }

    startScreen();
  }

  /* ── diagrams ─────────────────────────────────────────────────── */
  function cloneDiagram(name) {
    const src = document.getElementById('dg-' + name);
    if (!src) return null;
    const el = src.cloneNode(true);
    el.removeAttribute('id');
    return el;
  }
  const LOOP_CAPTIONS = [
    { en: 'Gather: it reads files, asks questions, searches — building an accurate picture before touching anything.', ja: '収集：ファイルを読み、質問し、検索する——手を付ける前に正確な全体像を作ります。' },
    { en: 'Act: it edits a file or runs a command — one concrete step, under your permission settings.', ja: '行動：ファイルを編集し、コマンドを実行する——あなたの権限設定のもとで、具体的な一歩を。' },
    { en: 'Verify: did it actually work? Tests, checks, re-reading — the result feeds the next lap.', ja: '検証：本当にうまくいった？テスト・チェック・読み直し——その結果が次の周回の材料になります。' },
  ];
  function wireLoop(el) {
    let phase = -1;
    const cap = $('[data-loop-caption]', el);
    const step = () => {
      phase = (phase + 1) % 3;
      $$('.loop-node', el).forEach((n) => n.classList.toggle('active', Number(n.dataset.phase) === phase));
      cap.innerHTML = bi(LOOP_CAPTIONS[phase]);
    };
    $('[data-loop-step]', el).addEventListener('click', step);
    step();
  }
  const CTX_CAPTIONS = {
    low: { en: 'Plenty of room — responses stay sharp.', ja: '余裕たっぷり——回答は切れ味抜群です。' },
    mid: { en: 'Filling up — still fine. Stay focused on one task per session.', ja: '埋まってきましたが、まだ大丈夫。1セッション1タスクを意識しましょう。' },
    high: { en: 'Context rot territory: early details are fading. Summarize and start fresh (/compact, /clear). Note the sticky note survives!', ja: '劣化ゾーン：初期の内容が霞んでいます。要約して新しいセッションへ（/compact・/clear）。付箋（CLAUDE.md）は生き残ることに注目！' },
  };
  function wireCtx(el) {
    const bar = $('[data-ctx-bar]', el);
    const slider = $('[data-ctx-slider]', el);
    const cap = $('[data-ctx-caption]', el);
    const segColors = ['var(--d1)', 'var(--d3)', 'var(--d2)', 'var(--d4)', 'var(--d3)', 'var(--d2)', 'var(--d4)', 'var(--d3)', 'var(--d2)', 'var(--d4)'];
    function paint() {
      const v = Number(slider.value);
      const filled = Math.round(v / 10);
      bar.innerHTML = segColors.map((c, k) => {
        if (k >= filled) return '<span class="ctx-seg empty"></span>';
        const rot = v > 70 && k > 0 && k <= Math.floor((v - 65) / 10) ? ' rot' : '';
        return `<span class="ctx-seg${rot}" style="background:${c}"></span>`;
      }).join('');
      cap.innerHTML = bi(v > 70 ? CTX_CAPTIONS.high : v > 40 ? CTX_CAPTIONS.mid : CTX_CAPTIONS.low);
    }
    slider.addEventListener('input', paint);
    paint();
  }
  function wireModes(el) {
    $$('.rail-stop', el).forEach((btn) => btn.addEventListener('click', () => {
      $$('.rail-stop', el).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      $$('[data-mode-desc]', el).forEach((d) => { d.hidden = d.dataset.modeDesc !== btn.dataset.mode; });
    }));
  }
  function insertDiagram(container, name) {
    const el = cloneDiagram(name);
    if (!el) return;
    container.appendChild(el);
    if (name === 'loop') wireLoop(el);
    else if (name === 'context') wireCtx(el);
    else if (name === 'modes') wireModes(el);
  }

  /* ── resource row ─────────────────────────────────────────────── */
  function resRow(r, dayNum) {
    const checkId = dayNum ? `day${dayNum}:res:${r.id}` : null;
    const checked = checkId && state.checks[checkId] ? 'checked' : '';
    const color = r.day >= 1 && r.day <= 5 ? `var(--d${r.day})` : 'var(--d4)';
    const meta = [
      `<b>${t(C.ui.resources.formats[r.format]).toUpperCase()}</b>`,
      `${r.minutes} MIN`,
      t(C.ui.resources.levels[r.level - 1]).toUpperCase(),
      r.top ? `<span class="star">★ ${t(C.ui.resources.topPick)}</span>` : '',
      r.track === 'levelup' ? t(C.ui.resources.levelupBadge) : '',
    ].filter(Boolean).join(' · ');
    return `<div class="res-row" style="--dc:${color};--kc:${color}">
      <div class="r-title"><a href="${r.url}" target="_blank" rel="noopener noreferrer">${bi(r.title)} ↗</a></div>
      <div class="r-why">${bi(r.why)}</div>
      <div class="r-meta kicker">${meta}</div>
      ${checkId ? `<label class="r-check"><input type="checkbox" data-check="${checkId}" ${checked}> ${bi(C.ui.day.markedDone)}</label>` : ''}
    </div>`;
  }
  function wireDayChecks(section) {
    $$('input[data-check]', section).forEach((cb) => cb.addEventListener('change', () => {
      const m = cb.dataset.check.match(/^day(\d)/);
      setCheck(cb.dataset.check, cb.checked, m ? Number(m[1]) : null);
    }));
  }

  /* ── home view ────────────────────────────────────────────────── */
  function lineMapSvg() {
    const W = 640, y = 40;
    const xs = [56, 188, 320, 452, 584];
    let out = `<svg viewBox="0 0 ${W} 92" role="img" aria-label="Line map of the 5 days">`;
    out += `<line x1="${xs[0]}" y1="${y}" x2="${xs[4]}" y2="${y}" stroke="var(--border)" stroke-width="5"/>`;
    const doneCount = daysCompleted();
    if (doneCount > 0) {
      out += `<line x1="${xs[0]}" y1="${y}" x2="${xs[Math.min(doneCount, 4)]}" y2="${y}" stroke="var(--accent)" stroke-width="5"/>`;
    }
    C.days.forEach((d, i) => {
      const pct = dayPct(d);
      const fill = pct === 100 ? `var(--d${d.num})` : 'var(--surface)';
      out += `<circle cx="${xs[i]}" cy="${y}" r="14" fill="${fill}" stroke="var(--d${d.num})" stroke-width="4"/>`;
      if (pct === 100) out += `<path d="M ${xs[i] - 5} ${y} l 3.5 4 l 7 -8" stroke="var(--surface)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      out += `<text x="${xs[i]}" y="${y + 36}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink-2)" font-family="var(--font-mono)">${d.num}</text>`;
      out += `<text x="${xs[i]}" y="${y - 26}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--muted)"><tspan class="en">${d.station.en}</tspan><tspan class="ja" lang="ja">${d.station.ja}</tspan></text>`;
    });
    return out + '</svg>';
  }

  function renderHome(section) {
    const done = daysCompleted();
    const cur = currentDayNum();
    const allDone = done === 5;
    const started = overallPct() > 0;
    const ctaLabel = allDone ? bi(C.ui.heroDone)
      : started ? bi(C.ui.heroResume).replace('{n}', cur)
      : bi(C.ui.heroCta);
    const statusOf = (pct) => pct === 100
      ? `<span class="tt-status done">${bi(C.ui.board.statusDone)}</span>`
      : pct > 0
        ? `<span class="tt-status enroute">${bi(C.ui.board.statusEnRoute)}</span>`
        : `<span class="tt-status new">${bi(C.ui.board.statusNew)}</span>`;

    section.innerHTML = `
      <div class="hero">
        <span class="kicker">${bi(C.meta.program)}</span>
        <div class="ekimeihyo">
          <div class="plate">
            <h1>${bi(C.ui.appTitle)}</h1>
            <div class="romaji"><span class="en" lang="ja">${C.ui.appTitle.ja}</span><span class="ja">AI ONBOARDING EXPRESS</span></div>
          </div>
          <div class="band">
            <span class="tick">← ${bi(C.ui.sign.prevStation)}</span>
            <span class="tick">${bi(C.ui.sign.nextStation)} →</span>
          </div>
        </div>
        <p class="tagline">${bi(C.ui.appSubtitle)}</p>
        <p class="meta kicker">${bi(C.ui.heroMeta)}</p>
        <div class="cta-row">
          <button type="button" class="btn primary" data-nav-go="day${cur}">${ctaLabel} →</button>
          <button type="button" class="link-btn" data-nav-go="gates">${bi(C.ui.nav.gates)}</button>
        </div>
        <div class="linemap">${lineMapSvg()}<div class="train-dot" data-train aria-hidden="true"></div></div>
      </div>
      <div class="cheer">
        ${ring(overallPct(), 42, 'var(--accent)', true)}
        <span>${bi(C.ui.progress.encourage[done])}</span>
        ${state.streak > 1 ? `<span class="streak">${state.streak} ${t(C.ui.progress.streak).toUpperCase()}</span>` : ''}
      </div>
      <div class="timetable">
        <div class="tt-caption"><h2>${bi(C.ui.board.title)}</h2><span class="kicker">${bi(C.ui.board.line)}</span></div>
        <div class="tt-head">
          <span></span>
          <span class="kicker">${bi(C.ui.board.colStation)}</span>
          <span class="kicker">${bi(C.ui.board.colTime)}</span>
          <span class="kicker">${bi(C.ui.board.colStatus)}</span>
          <span></span>
        </div>
        ${C.days.map((d) => {
          const pct = dayPct(d);
          const btnLabel = pct === 100 ? C.ui.board.review : pct > 0 ? C.ui.board.continue : C.ui.board.start;
          return `<div class="tt-row" style="--dc:var(--d${d.num})">
            ${roundel(d.num, `var(--d${d.num})`, pct === 100)}
            <div>
              <div class="t-line-name">${bi(d.station)}</div>
              <div class="t-station">${bi(d.title)}</div>
              <div class="t-tag">${bi(d.tagline)}</div>
            </div>
            <span class="t-time">≈${d.minutes} MIN</span>
            ${statusOf(pct)}
            <div class="t-action"><button type="button" class="link-btn" data-nav-go="day${d.num}">${bi(btnLabel)} →</button></div>
          </div>`;
        }).join('')}
      </div>`;
    $$('[data-nav-go]', section).forEach((b) => b.addEventListener('click', () => show(b.dataset.navGo)));
    // the little train
    if (!reduceMotion) {
      const map = $('.linemap', section);
      const dot = $('[data-train]', section);
      const place = () => {
        const rect = map.getBoundingClientRect();
        dot.style.setProperty('--ride-x', (rect.width * 0.86) + 'px');
        dot.style.left = (rect.width * 0.05) + 'px';
        dot.style.top = (rect.height * 0.27) + 'px'; // rides just above the track
      };
      place();
      dot.classList.add('go');
      window.addEventListener('resize', place);
    }
  }

  /* ── day view ─────────────────────────────────────────────────── */
  function renderDay(section, num) {
    const d = C.days[num - 1];
    state.visited[d.id] = true;
    touchActivity();
    save();
    section.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.setProperty('--dc', `var(--d${num})`);
    wrap.style.setProperty('--kc', `var(--d${num})`);
    section.appendChild(wrap);

    wrap.innerHTML = `
      <div class="day-hero">
        ${roundel(num, `var(--d${num})`, dayPct(d) === 100, 'lg')}
        <div>
          <span class="kicker"><b>${bi(C.ui.board.day)} ${num} / 5 — ${bi(d.station)}</b></span>
          <h1>${bi(d.title)}</h1>
          <p class="tagline">${bi(d.tagline)}</p>
          <span class="kicker">≈${d.minutes} MIN · ${bi(d.timeChip)}</span>
        </div>
      </div>
      <div data-slot="warmup"></div>
      <div data-slot="blocks"></div>
      <div class="street-tip">${bi(d.streetTip, true)}</div>
      <div data-slot="street"></div>
      <div class="sect-head"><h2>${bi(C.ui.day.resourcesTitle)}</h2><span class="kicker">${d.resources.length} · ${d.resources.reduce((a, id) => a + C.resources.find((r) => r.id === id).minutes, 0)} MIN</span></div>
      <div class="res-list">${d.resources.map((id) => resRow(C.resources.find((r) => r.id === id), num)).join('')}</div>
      <div data-slot="quiz"></div>
      <div class="sect-head"><h2>${bi(C.ui.day.summaryTitle)}</h2></div>
      <div class="body" style="max-width:70ch">${bi(d.summary, true)}</div>
      <div class="souvenir">
        <span class="kicker"><b>${bi(C.ui.day.artifactTitle)}</b></span>
        ${bi(d.artifact, true)}
      </div>
      <div class="day-nav">
        ${num > 1 ? `<button type="button" class="btn" data-nav-go="day${num - 1}">← ${bi(C.ui.day.prevDay)}</button>` : '<span></span>'}
        ${num < 5 ? `<button type="button" class="btn primary" data-nav-go="day${num + 1}">${bi(C.ui.day.nextDay)} →</button>`
                  : `<button type="button" class="btn primary" data-nav-go="export">${bi(C.ui.nav.export)} →</button>`}
      </div>`;

    // warm-up quiz
    mountQuiz($('[data-slot="warmup"]', wrap), {
      questions: d.warmup, key: `${d.id}:warmup`, variant: 'mc',
      title: C.ui.day.warmupTitle, hint: C.ui.day.warmupHint, dayNum: num,
    });

    // blocks
    const blocksSlot = $('[data-slot="blocks"]', wrap);
    for (const b of d.blocks) {
      const el = document.createElement('div');
      el.className = 'block';
      const isLab = b.kind === 'lab';
      const checkId = `${d.id}:block:${b.id}`;
      const pressed = state.checks[checkId] ? 'true' : 'false';
      const kind = isLab
        ? `${t(C.ui.day.labLabel)}${b.optional ? ' · ' + t(C.ui.day.optional) : ''}`
        : t(C.ui.day.conceptLabel);
      el.innerHTML = `
        <div class="block-head">
          <span class="kicker"><b>${kind.toUpperCase()}</b></span>
          <h2>${bi(b.title)}</h2>
          <span class="kicker">≈${b.minutes} MIN</span>
        </div>
        ${isLab && b.optional ? `<div class="opt-hint">${bi(C.ui.day.optionalHint)}</div>` : ''}
        <div data-dgs></div>
        ${isLab
          ? `<ol class="lab-steps">${b.steps.map((s, i) => `<li><span class="n">${i + 1}</span><span>${bi(s)}</span></li>`).join('')}</ol>
             <div class="done-when"><strong>${bi(C.ui.day.doneWhen)}</strong> ${bi(b.done)}</div>`
          : `<div class="body">${bi(b.body, true)}</div>`}
        <button type="button" class="mark-btn" data-mark="${checkId}" aria-pressed="${pressed}">
          <span class="box">✓</span>
          <span data-mark-label>${state.checks[checkId] ? bi(C.ui.day.markedDone) : bi(C.ui.day.markDone)}</span>
        </button>`;
      blocksSlot.appendChild(el);
      const dgSlot = $('[data-dgs]', el);
      const dgs = Array.isArray(b.diagram) ? b.diagram : b.diagram ? [b.diagram] : [];
      for (const name of dgs) insertDiagram(dgSlot, name);
      const markBtn = $('[data-mark]', el);
      markBtn.addEventListener('click', () => {
        const now = markBtn.getAttribute('aria-pressed') !== 'true';
        markBtn.setAttribute('aria-pressed', String(now));
        $('[data-mark-label]', markBtn).innerHTML = now ? bi(C.ui.day.markedDone) : bi(C.ui.day.markDone);
        setCheck(checkId, now, num);
      });
    }

    // street-smarts quiz (Day 5)
    if (num === 5) {
      const streetSlot = $('[data-slot="street"]', wrap);
      const intro = document.createElement('div');
      intro.innerHTML = `<div class="sect-head"><h2>${bi(C.ui.day.streetSmarts)}</h2></div>
        <div class="body" style="max-width:70ch">${bi(C.ui.street.intro, true)}</div>`;
      streetSlot.appendChild(intro);
      mountQuiz(streetSlot, {
        questions: C.streetQuiz, key: 'street', variant: 'street',
        title: C.ui.day.streetSmarts, dayNum: 5,
      });
    }

    // checkpoint quiz
    mountQuiz($('[data-slot="quiz"]', wrap), {
      questions: d.quiz, key: `${d.id}:checkpoint`, variant: 'mc',
      title: C.ui.day.quizTitle, dayNum: num,
    });

    wireDayChecks(wrap);
    $$('[data-nav-go]', wrap).forEach((b) => b.addEventListener('click', () => show(b.dataset.navGo)));
  }

  /* ── glossary view ────────────────────────────────────────────── */
  const TIER_COLORS = ['var(--d1)', 'var(--d3)', 'var(--d2)', 'var(--d4)', 'var(--d5)'];
  function renderGlossary(section) {
    section.innerHTML = `
      <h1 class="view-title">${bi(C.ui.nav.glossary)}</h1>
      <p class="view-sub">${bi(C.ui.glossary.flipHint)}</p>
      <div class="g-controls">
        <input type="search" class="g-search" data-gsearch aria-label="Search glossary">
        <div class="g-tiers">
          <button type="button" class="g-tier" data-gtier="0" aria-pressed="true">${bi(C.ui.glossary.all)}</button>
          ${C.ui.glossary.tiers.map((tier, i) => `<button type="button" class="g-tier" data-gtier="${i + 1}" aria-pressed="false">${bi(tier)}</button>`).join('')}
        </div>
      </div>
      <div class="g-grid" data-ggrid></div>
      <p class="view-sub" data-gempty hidden>${bi(C.ui.glossary.empty)}</p>`;
    const search = $('[data-gsearch]', section);
    search.placeholder = t(C.ui.glossary.search);
    let tier = 0;
    function paint() {
      const q = search.value.trim().toLowerCase();
      const grid = $('[data-ggrid]', section);
      const items = C.glossary.filter((g) =>
        (tier === 0 || g.tier === tier) &&
        (!q || g.term.en.toLowerCase().includes(q) || g.term.ja.includes(q) || g.def.en.toLowerCase().includes(q) || g.def.ja.includes(q)));
      grid.innerHTML = items.map((g) => `
        <div class="g-card" data-gid="${g.id}">
          <button type="button" class="g-card-inner" style="--tc:${TIER_COLORS[g.tier - 1]};--kc:${TIER_COLORS[g.tier - 1]};border:0;background:transparent;padding:0;text-align:left;width:100%">
            <span class="g-face front">
              <span class="kicker"><b>${bi(C.ui.glossary.tiers[g.tier - 1])}</b></span>
              <span class="g-term">${bi(g.term)}</span>
              <span class="g-hint kicker">${bi(C.ui.glossary.flipHint)}</span>
            </span>
            <span class="g-face back">
              <span class="g-term" style="font-size:0.9rem">${bi(g.term)}</span>
              <span class="g-def">${bi(g.def)}</span>
            </span>
          </button>
        </div>`).join('');
      $('[data-gempty]', section).hidden = items.length > 0;
      $$('.g-card', grid).forEach((card) => {
        $('.g-card-inner', card).addEventListener('click', () => card.classList.toggle('flipped'));
      });
    }
    search.addEventListener('input', paint);
    $$('[data-gtier]', section).forEach((b) => b.addEventListener('click', () => {
      tier = Number(b.dataset.gtier);
      $$('[data-gtier]', section).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paint();
    }));
    paint();
  }

  /* ── resources view ───────────────────────────────────────────── */
  function renderResources(section) {
    section.innerHTML = `
      <h1 class="view-title">${bi(C.ui.nav.resources)}</h1>
      <p class="view-sub">${bi(C.ui.resources.intro)}</p>
      ${C.days.map((d) => `
        <div class="sect-head" style="--dc:var(--d${d.num});--kc:var(--d${d.num})">
          <h2>${bi(C.ui.board.day)} ${d.num} — ${bi(d.title)}</h2>
        </div>
        <div class="res-list">${C.resources.filter((r) => r.day === d.num).map((r) => resRow(r, d.num)).join('')}</div>`).join('')}
      <div class="sect-head" style="--kc:var(--d4)"><h2>${bi(C.ui.levelup.title)}</h2></div>
      <div class="res-list">${C.resources.filter((r) => r.track === 'levelup').map((r) => resRow(r, null)).join('')}</div>`;
    wireDayChecks(section);
  }

  /* ── gates view ───────────────────────────────────────────────── */
  function renderGates(section) {
    section.innerHTML = `
      <h1 class="view-title">${bi(C.ui.nav.gates)}</h1>
      <p class="view-sub">${bi(C.ui.gates.intro)}</p>
      ${C.gates.map((g) => {
        const done = g.items.filter((it) => state.checks[`gate:${it.id}`]).length;
        return `<div class="gate ${done === g.items.length ? 'complete' : ''}" data-gate="${g.id}">
          <div class="gate-head">
            <span class="gate-num">${done === g.items.length ? '✓' : g.num}</span>
            <h2>Gate ${g.num} — ${bi(g.title)}</h2>
            <span class="kicker" data-gate-pill>${done}/${g.items.length} ${bi(C.ui.gates.progress)}</span>
          </div>
          <p class="gate-desc">${bi(g.desc)}</p>
          <ul class="gate-items">
            ${g.items.map((it) => `<li><label><input type="checkbox" data-gatecheck="gate:${it.id}" data-gateid="${g.id}" ${state.checks[`gate:${it.id}`] ? 'checked' : ''}><span>${bi(it.text)}</span></label></li>`).join('')}
          </ul>
        </div>`;
      }).join('')}`;
    $$('input[data-gatecheck]', section).forEach((cb) => cb.addEventListener('change', () => {
      state.checks[cb.dataset.gatecheck] = cb.checked;
      if (!cb.checked) delete state.checks[cb.dataset.gatecheck];
      touchActivity();
      save();
      const g = C.gates.find((x) => x.id === cb.dataset.gateid);
      const gateEl = $(`[data-gate="${g.id}"]`, section);
      const done = g.items.filter((it) => state.checks[`gate:${it.id}`]).length;
      $('[data-gate-pill]', gateEl).textContent = `${done}/${g.items.length} ${t(C.ui.gates.progress)}`;
      const complete = done === g.items.length;
      const wasComplete = gateEl.classList.contains('complete');
      gateEl.classList.toggle('complete', complete);
      $('.gate-num', gateEl).textContent = complete ? '✓' : g.num;
      if (complete && !wasComplete) { confetti(); toast(C.ui.celebrate.dayDone); }
    }));
  }

  /* ── level-up view ────────────────────────────────────────────── */
  function renderLevelup(section) {
    section.innerHTML = `
      <h1 class="view-title">${bi(C.ui.levelup.title)}</h1>
      <div class="lu-intro">
        <div>${bi(C.ui.levelup.intro, true)}</div>
        <div class="hint">${bi(C.ui.levelup.unlockHint)}</div>
      </div>
      <div class="res-list">${C.resources.filter((r) => r.track === 'levelup').map((r) => resRow(r, null)).join('')}</div>`;
  }

  /* ── export view ──────────────────────────────────────────────── */
  function exportText() {
    const lines = [];
    lines.push('=== AI Onboarding Express — Completion Summary / 修了サマリー ===');
    lines.push(`Name / 氏名: ${state.name || '____________'}`);
    lines.push(`Date / 日付: ${new Date().toISOString().slice(0, 10)}   v${C.meta.version}`);
    lines.push(`Overall / 全体: ${overallPct()}%`);
    lines.push('');
    for (const d of C.days) {
      const w = state.quiz[`${d.id}:warmup`];
      const q = state.quiz[`${d.id}:checkpoint`];
      const blocksDone = d.blocks.filter((b) => state.checks[`${d.id}:block:${b.id}`]).length;
      const resDone = d.resources.filter((r) => state.checks[`${d.id}:res:${r}`]).length;
      lines.push(
        `Day ${d.num} ${d.station.en.padEnd(12)} ${String(dayPct(d)).padStart(3)}% | ` +
        `Warmup ${w ? `${w.best}/3` : '—'} | Quiz ${q ? `${q.best}/5 (${q.attempts}x)` : '—'} | ` +
        `Blocks ${blocksDone}/${d.blocks.length} | Materials ${resDone}/${d.resources.length}`
      );
    }
    const s = state.quiz.street;
    lines.push(`Street smarts / 信号クイズ: ${s ? `${s.best}/6` : '—'}`);
    const gatesDone = C.gates.map((g) => `${g.num}${g.items.every((it) => state.checks[`gate:${it.id}`]) ? '✓' : '·'}`).join(' ');
    lines.push(`Badges / バッジ: ${gatesDone}`);
    if (state.streak > 1) lines.push(`Streak / 連続学習: ${state.streak} days`);
    lines.push('');
    lines.push('Generated by AI Onboarding Express (personal progress, stored only in my browser)');
    return lines.join('\n');
  }
  function renderExport(section) {
    section.innerHTML = `
      <h1 class="view-title">${bi(C.ui.exportView.title)}</h1>
      <p class="view-sub">${bi(C.ui.exportView.intro)}</p>
      <div class="export-card">
        <div style="display:flex;align-items:center;gap:14px">
          ${ring(overallPct(), 58, 'var(--accent)', true)}
          <strong>${bi(C.ui.exportView.overall)}</strong>
        </div>
        <div class="name-row">
          <label for="pp-name"><strong>${bi(C.ui.exportView.nameLabel)}</strong></label>
          <input type="text" id="pp-name" value="${state.name.replace(/"/g, '&quot;')}">
        </div>
        <pre class="export-pre" data-preview></pre>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <button type="button" class="btn primary" data-copy>${bi(C.ui.exportView.copy)}</button>
          <span class="copy-ok" data-copyok hidden>✓ ${bi(C.ui.exportView.copied)}</span>
        </div>
        <div data-submit-zone hidden style="margin-top:14px;padding-top:14px;border-top:1px solid var(--hairline)">
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <button type="button" class="btn" data-submit>${bi(C.ui.exportView.submit)}</button>
            <span class="copy-ok" data-submitok hidden>✓ ${bi(C.ui.exportView.submitted)}</span>
            <span data-submiterr hidden style="color:var(--bad);font-size:0.88rem">${bi(C.ui.exportView.submitFailed)}</span>
          </div>
          <p class="opt-hint" style="margin-top:8px">${bi(C.ui.exportView.submitHint)}</p>
        </div>
        <div class="export-fallback" data-fallback hidden>
          <p>${bi(C.ui.exportView.copyFallback)}</p>
          <textarea readonly></textarea>
        </div>
      </div>`;
    const nameInput = $('#pp-name', section);
    nameInput.placeholder = t(C.ui.exportView.namePlaceholder);
    const preview = $('[data-preview]', section);
    const paint = () => { preview.textContent = exportText(); };
    nameInput.addEventListener('input', () => { state.name = nameInput.value; save(); paint(); });
    $('[data-copy]', section).addEventListener('click', async () => {
      const text = exportText();
      const ok = $('[data-copyok]', section);
      const showOk = () => { ok.hidden = false; setTimeout(() => { ok.hidden = true; }, 2600); };
      try {
        await navigator.clipboard.writeText(text);
        showOk();
        return;
      } catch (e) { /* fall through */ }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const done = document.execCommand('copy');
        ta.remove();
        if (done) { showOk(); return; }
      } catch (e) { /* fall through */ }
      const fb = $('[data-fallback]', section);
      fb.hidden = false;
      const ta = $('textarea', fb);
      ta.value = text;
      ta.focus();
      ta.select();
    });
    // "Submit to facilitator" appears only when served by Google Apps Script
    // (the internal Roche deployment); google.script.run exists only there.
    const gs = window.google && window.google.script && window.google.script.run;
    if (gs) {
      const zone = $('[data-submit-zone]', section);
      zone.hidden = false;
      const btn = $('[data-submit]', section);
      btn.addEventListener('click', () => {
        btn.disabled = true;
        $('[data-submiterr]', section).hidden = true;
        window.google.script.run
          .withSuccessHandler(() => {
            $('[data-submitok]', section).hidden = false;
            btn.disabled = false;
          })
          .withFailureHandler(() => {
            $('[data-submiterr]', section).hidden = false;
            btn.disabled = false;
          })
          .submitPassport(exportText());
      });
    }
    paint();
  }

  /* ── boot ─────────────────────────────────────────────────────── */
  $('#version-stamp').textContent = `v${C.meta.version} · ${C.meta.updated}`;
  const initial = (location.hash || '').replace(/^#\//, '');
  show(VIEWS.includes(initial) ? initial : 'home');
})();
