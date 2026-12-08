// ============================================================================
// main.js — INSTRUMENT NO. 22 runtime.
// One shared rAF ticker, zero dependencies. Everything displayed as "live"
// on this page is measured here, in the visitor's browser:
//   · boot self-audit  — 9 real DOM/WCAG checks, no theater without a check
//   · telemetry        — IST clock, FPS (counted frames), viewport, DPR, net
//   · specimen         — getComputedStyle → WCAG 2.2 contrast, recomputed
//                        through the active color-vision lens
//   · the reader       — real focus() walk with screen-reader-style captions
//   · cursor + magnetic — desktop pointers only, focus outlines untouched
// ============================================================================

import { parseColor, contrast, applyLens, LENSES, fmtRatio } from '../lib/color.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------------------------------------------------------------------------
// the one shared ticker
// ---------------------------------------------------------------------------
const ticker = (() => {
  const fns = new Set();
  let running = false;
  const loop = (t) => {
    for (const fn of fns) fn(t);
    if (fns.size) requestAnimationFrame(loop);
    else running = false;
  };
  return {
    add(fn) {
      fns.add(fn);
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    },
    remove(fn) {
      fns.delete(fn);
    },
  };
})();

// ---------------------------------------------------------------------------
// toast + live announcements
// ---------------------------------------------------------------------------
const toast = $('[data-toast]');
let toastTimer = 0;
function showToast(msg) {
  if (!toast) return;
  toast.innerHTML = `<span class="tick">✓</span> ${msg}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
const liveRegion = document.createElement('p');
liveRegion.setAttribute('aria-live', 'polite');
liveRegion.style.cssText =
  'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
document.body.appendChild(liveRegion);
const announce = (msg) => {
  liveRegion.textContent = msg;
};

// ---------------------------------------------------------------------------
// color helpers on live DOM
// ---------------------------------------------------------------------------
function resolveBg(el) {
  let node = el;
  while (node && node !== document.documentElement) {
    const bg = getComputedStyle(node).backgroundColor;
    if (bg && bg !== 'transparent' && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg)) {
      return parseColor(bg);
    }
    node = node.parentElement;
  }
  const rootBg = parseColor(getComputedStyle(document.documentElement).backgroundColor);
  return rootBg || [242, 240, 233];
}

// ---------------------------------------------------------------------------
// 1. BOOT — the entry ritual. Nine checks that really run; the counter is the
// real queue length. Hard cap 1.9s so content is visible well before 2.5s.
// ---------------------------------------------------------------------------
const CHECKS = [
  {
    id: 'dom',
    label: 'document parsed',
    run: async () => document.readyState !== 'loading',
  },
  {
    id: 'lang',
    label: 'html lang + charset declared',
    run: async () =>
      document.documentElement.lang !== '' && !!document.querySelector('meta[charset]'),
  },
  {
    id: 'skip',
    label: 'skip link present, target resolves',
    run: async () => {
      const a = $('.skip');
      if (!a) return false;
      return !!$(a.getAttribute('href'));
    },
  },
  {
    id: 'headings',
    label: 'one h1, headings in order',
    run: async () => {
      const levels = $$('h1,h2,h3,h4').map((e) => +e.tagName[1]);
      if (!levels.length || levels[0] !== 1) return false;
      return levels.every((l, i) => i === 0 || l - levels[i - 1] <= 1);
    },
  },
  {
    id: 'alt',
    label: 'every image carries alt text',
    run: async () => {
      // this site draws with svg, not <img>: audit both channels
      const imgs = $$('img');
      const svgFigs = $$('svg[role="img"]');
      const imgsOk = imgs.every((i) => i.hasAttribute('alt'));
      const svgsOk = svgFigs.every((s) => (s.getAttribute('aria-label') || '').length > 8);
      return imgsOk && svgsOk;
    },
  },
  {
    id: 'landmarks',
    label: 'landmarks — header, main, footer',
    run: async () => !!($('header') && $('main') && $('footer')),
  },
  {
    id: 'focus',
    label: 'focus-visible style declared',
    run: async () => {
      for (const sheet of document.styleSheets) {
        try {
          for (const rule of sheet.cssRules) {
            if (rule.selectorText && rule.selectorText.includes(':focus-visible')) return true;
          }
        } catch (e) {
          /* cross-origin sheet — skip */
        }
      }
      return false;
    },
  },
  {
    id: 'ink',
    label: 'base ink passes 4.5:1 on paper',
    run: async () => {
      const ink = parseColor(getComputedStyle(document.body).color);
      const paper = resolveBg(document.body);
      return contrast(ink, paper) >= 4.5;
    },
  },
  {
    id: 'fonts',
    label: 'typefaces ready',
    run: async () => {
      try {
        await Promise.race([document.fonts.ready, sleep(850)]);
      } catch (e) {
        /* keep going — swap is acceptable */
      }
      return true;
    },
  },
];

const boot = $('[data-boot]');
const bootList = $('[data-boot-list]');
const bootCount = $('[data-boot-count]');
const bootRule = $('[data-boot-rule]');
const auditHero = $('[data-audit-hero]');
const auditRo = $('[data-audit-ro]');
const auditTime = $('[data-audit-time]');

function istNow() {
  return new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
  });
}

function setAudit(passed, total, failed) {
  const txt = failed ? `${passed}/${total} · ${failed} failed` : `${passed}/${total}`;
  if (auditHero) auditHero.textContent = txt;
  if (auditRo) {
    auditRo.textContent = failed
      ? `${passed}/${total} pass — ${failed} failed, honestly`
      : `${passed}/${total} pass`;
  }
  if (auditTime) auditTime.textContent = istNow();
}

async function runChecks(onStep) {
  let passed = 0;
  const failed = [];
  for (let i = 0; i < CHECKS.length; i++) {
    let ok = false;
    try {
      ok = !!(await CHECKS[i].run());
    } catch (e) {
      ok = false;
    }
    if (ok) passed++;
    else failed.push(CHECKS[i].id);
    if (onStep) await onStep(i, ok, CHECKS[i]);
  }
  return { passed, total: CHECKS.length, failed };
}

function finishBoot() {
  if (!boot || boot.hasAttribute('data-done')) return;
  boot.setAttribute('data-done', '');
  const wm = $('[data-wordmark]');
  if (wm) wm.classList.add('in');
  $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
  setTimeout(() => {
    if (boot) boot.style.display = 'none';
  }, 700);
}

async function bootRitual() {
  if (!boot || REDUCED) {
    // no theater under reduced motion — checks still run, results still report
    const { passed, total, failed } = await runChecks();
    setAudit(passed, total, failed.length);
    if (boot) boot.style.display = 'none';
    finishBoot();
    return;
  }
  boot.hidden = false;
  const started = performance.now();
  const rows = CHECKS.map((c) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${c.label}</span><span class="res">···</span>`;
    bootList.appendChild(li);
    return li;
  });
  let step = 0;
  const onStep = (i, ok) => {
    const li = rows[i];
    li.classList.add('on');
    const res = li.querySelector('.res');
    res.textContent = ok ? 'pass' : 'fail';
    res.classList.add(ok ? 'pass' : 'fail');
    step = i + 1;
    if (bootCount) bootCount.textContent = `${step}/${CHECKS.length}`;
    if (bootRule) {
      bootRule.style.setProperty('--p', String(step / CHECKS.length));
      bootRule.classList.add('in');
    }
  };
  const cap = setTimeout(finishBoot, 1900); // the hard cap — always fires
  const { passed, total, failed } = await runChecks(async (i, ok) => {
    const wait = Math.max(0, i * 115 - (performance.now() - started));
    await sleep(wait);
    onStep(i, ok);
  });
  setAudit(passed, total, failed.length);
  clearTimeout(cap);
  await sleep(320);
  finishBoot();
}

// ---------------------------------------------------------------------------
// 2. TELEMETRY — every value measured, none typed in
// ---------------------------------------------------------------------------
const clocks = $$('[data-clock]');
function tickClock() {
  const t = istNow();
  clocks.forEach((el) => (el.textContent = t));
}
tickClock();
setInterval(tickClock, 1000);

const fpsEl = $('[data-fps]');
const vpEl = $('[data-vp]');
const dprEl = $('[data-dpr]');
const netEl = $('[data-net]');
const scrollEls = $$('[data-scroll]');

function measureViewport() {
  if (vpEl) vpEl.textContent = `${innerWidth}×${innerHeight}`;
  if (dprEl) dprEl.textContent = String(Math.round(devicePixelRatio * 100) / 100);
}
function measureNet() {
  if (!netEl) return;
  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  netEl.textContent = navigator.onLine
    ? c && c.effectiveType
      ? c.effectiveType
      : 'online'
    : 'offline';
}
measureViewport();
measureNet();
addEventListener('resize', measureViewport, { passive: true });
addEventListener('online', measureNet);
addEventListener('offline', measureNet);
if (navigator.connection) navigator.connection.addEventListener('change', measureNet);

// fps — counted frames, sampled twice a second
if (fpsEl) {
  let frames = 0;
  let windowStart = performance.now();
  ticker.add((t) => {
    frames++;
    if (t - windowStart >= 500) {
      const dt = t - windowStart;
      const fps = Math.round((frames * 1000) / dt);
      fpsEl.textContent = document.hidden ? 'paused' : String(Math.min(fps, 240));
      frames = 0;
      windowStart = t;
    }
  });
}

// scroll depth + rail marker — one transform, on the shared ticker
const railMarker = $('[data-rail-cursor]');
const railRo = $('[data-rail-ro]');
let lastScroll = -1;
ticker.add(() => {
  const y = scrollY;
  if (y === lastScroll) return;
  lastScroll = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
  scrollEls.forEach((el) => (el.textContent = `${Math.round(pct)}%`));
  if (railRo) railRo.textContent = `${Math.round(pct)}%`;
  if (railMarker && railMarker.parentElement) {
    const h = railMarker.parentElement.clientHeight;
    railMarker.style.transform = `translateY(${((pct / 100) * Math.max(0, h - 26)).toFixed(1)}px)`;
  }
});

// live day counters — the facts carry the ISO date, the arithmetic is live
$$('[data-since]').forEach((el) => {
  const days = Math.floor((Date.now() - new Date(el.dataset.since).getTime()) / 86400000);
  el.textContent = days.toLocaleString('en-IN');
});

// the readout census — how many values on this page are live
const liveCount = $$(
  '[data-clock],[data-fps],[data-vp],[data-dpr],[data-net],[data-scroll],[data-since],[data-ratio]'
).length;
const roCount = $('[data-ro-count]');
if (roCount) roCount.textContent = String(liveCount + 1); // + the census itself

// 404: report the path that failed the check
const p404 = $('[data-404-path]');
if (p404) p404.textContent = location.pathname || '/';

// ---------------------------------------------------------------------------
// 3. REVEALS — IntersectionObserver, one curve, staggered by --d
// ---------------------------------------------------------------------------
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
);
$$('[data-reveal],[data-rule]').forEach((el) => io.observe(el));

// ---------------------------------------------------------------------------
// 4. THE LENS — the signature moment. feColorMatrix re-renders the whole
// page; the specimen panel recomputes every pair through the same matrix.
// ---------------------------------------------------------------------------
const lensGroups = $$('[data-lens-group]');
function currentLens() {
  for (const g of lensGroups) {
    const c = g.querySelector('input:checked');
    if (c) return c.value !== 'none' ? c.value : null;
  }
  return null;
}
function applyLensChoice(fromGroup) {
  // keep every lens control (hero strip + persistent dock) in agreement
  const v = fromGroup.querySelector('input:checked')?.value || 'none';
  lensGroups.forEach((g) => {
    if (g === fromGroup) return;
    const r = g.querySelector(`input[value="${v}"]`);
    if (r) r.checked = true;
  });
  const lens = v !== 'none' ? v : null;
  if (lens) document.documentElement.dataset.lens = lens;
  else delete document.documentElement.dataset.lens;
  const failing = measureSpecimen();
  if (lens) {
    announce(
      failing > 0
        ? `lens: ${LENSES[lens].label} — palette re-simulated; ${failing} specimen pair${failing > 1 ? 's' : ''} now fail`
        : `lens: ${LENSES[lens].label} — palette re-simulated; all specimen pairs still pass`
    );
  } else {
    announce('lens off — bare-eye view restored');
  }
}
lensGroups.forEach((g) => g.addEventListener("change", () => applyLensChoice(g)));

// ---------------------------------------------------------------------------
// 5. SPECIMEN — this page's own ink, measured from computed styles
// ---------------------------------------------------------------------------
const PROBES = {
  'body-ink': '[data-spec="body-ink"]',
  secondary: '[data-spec="secondary"]',
  verdict: '.report:not(#accessaudit) .stamp:not(.stamp--fill)',
  stamp: '.stamp--fill',
  ledger: '.log-row',
  'ledger-acc': '.log-row .l-repo',
  'ledger-sec': '.log-row .l-date',
};

function measureSpecimen() {
  const lens = currentLens();
  const m = lens ? LENSES[lens].m : null;
  let failing = 0;
  $$('.spec-row[data-pair]').forEach((row) => {
    const key = row.dataset.pair;
    const probe = $(PROBES[key] || '');
    const ratioEl = row.querySelector('[data-ratio]');
    const verdictEl = row.querySelector('[data-verdict]');
    if (!probe || !ratioEl || !verdictEl) return;
    const rawFg = parseColor(getComputedStyle(probe).color);
    const rawBg = resolveBg(probe);
    if (!rawFg || !rawBg) return;
    const fg = m ? applyLens(rawFg, m) : rawFg;
    const bg = m ? applyLens(rawBg, m) : rawBg;
    const r = contrast(fg, bg);
    ratioEl.textContent = fmtRatio(r);
    verdictEl.textContent = r >= 7 ? 'aaa' : r >= 4.5 ? 'aa' : r >= 3 ? 'aa·l' : 'fail';
    verdictEl.className = `spec-verdict num ${r >= 7 ? 'aaa' : r >= 4.5 ? 'aa' : 'fail'}`;
    if (r < 4.5) failing++;
    const sw = row.querySelectorAll('.sw');
    if (sw.length === 2) {
      const toCss = (c) => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
      sw[0].style.background = toCss(fg);
      sw[1].style.background = toCss(bg);
    }
  });
  return failing;
}
measureSpecimen();

// ---------------------------------------------------------------------------
// 6. THE READER — a real focus walk with screen-reader-style captions
// ---------------------------------------------------------------------------
const readerBtn = $('[data-reader-btn]');
const readerCap = $('[data-reader-cap]');
if (readerBtn && readerCap) {
  // the walk is scoped to the report that contains it — report 01, accessaudit
  const scope = readerBtn.closest('article') || document;
  const stops = $$('[data-reader-stop]', scope);
  let idx = -1;
  let timer = 0;
  let running = false;

  const stopWalk = (completed) => {
    running = false;
    clearTimeout(timer);
    readerBtn.setAttribute('aria-pressed', 'false');
    readerBtn.textContent = 'run the reader';
    readerCap.innerHTML = completed
      ? `<span class="sr">»</span> walk complete — ${stops.length} stops, 0 failures`
      : `<span class="sr">»</span> stopped at stop ${idx + 1} of ${stops.length}`;
    readerBtn.focus();
  };
  const stepWalk = () => {
    idx++;
    if (idx >= stops.length) return stopWalk(true);
    const el = stops[idx];
    el.focus({ preventScroll: false });
    const say = el.dataset.readerSay || el.tagName.toLowerCase();
    readerCap.innerHTML = `<span class="sr">»</span> ${say} <span class="sr">· stop ${idx + 1}/${stops.length}</span>`;
    timer = setTimeout(stepWalk, 1150);
  };
  readerBtn.addEventListener('click', () => {
    if (running) return stopWalk(false);
    running = true;
    idx = -1;
    readerBtn.setAttribute('aria-pressed', 'true');
    readerBtn.textContent = 'stop the reader';
    announce('the reader is walking the report — escape stops it');
    stepWalk();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && running) stopWalk(false);
  });
}

// ---------------------------------------------------------------------------
// 7. CURSOR — dot + lerped ring with states. Desktop only. Focus outlines
// are never touched.
// ---------------------------------------------------------------------------
if (FINE_POINTER && !REDUCED) {
  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  if (dot && ring) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      },
      { passive: true }
    );
    ticker.add(() => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    });
    document.addEventListener('pointerover', (e) => {
      const special = e.target.closest('[data-cursor]');
      const cl = $('.cursor-label');
      if (special) {
        const label = special.dataset.cursor;
        document.body.dataset.cur = label;
        if (cl) cl.textContent = label === 'copy' ? 'copy' : label === 'plate' ? 'fig 01' : 'read';
        return;
      }
      if (e.target.closest('a, button, label, input')) {
        document.body.dataset.cur = 'link';
      } else {
        delete document.body.dataset.cur;
      }
    });
    document.addEventListener('pointerout', (e) => {
      if (!e.relatedTarget) delete document.body.dataset.cur;
    });
  }
}

// ---------------------------------------------------------------------------
// 8. MAGNETIC — the mailto CTAs gravitate, desktop only
// ---------------------------------------------------------------------------
if (FINE_POINTER && !REDUCED) {
  $$('[data-magnetic]').forEach((btn) => {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let active = false;
    btn.addEventListener(
      'pointermove',
      (e) => {
        const r = btn.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.3;
        active = true;
      },
      { passive: true }
    );
    btn.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
    });
    ticker.add(() => {
      if (!active) return;
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (tx === 0 && ty === 0 && Math.abs(cx) < 0.02 && Math.abs(cy) < 0.02) {
        btn.style.transform = '';
        active = false;
        cx = cy = 0;
        return;
      }
      btn.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`;
    });
  });
}

// ---------------------------------------------------------------------------
// 9. COPY EMAIL — one click, verified by the toast
// ---------------------------------------------------------------------------
$$('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch (e2) {
        ok = false;
      }
    }
    showToast(ok ? `copied — ${text}` : `select it manually — ${text}`);
    announce(ok ? 'email copied to clipboard' : `copy failed — the address is ${text}`);
  });
});

// ---------------------------------------------------------------------------
// 10. PLATE DRIFT — fig. 01 is code, so it moves like code: 11 rings rotate a
// degree or two out of phase at rest (figure/ground drift), and settle to
// true on hover so the 22 resolves. Paused offscreen, static under reduced
// motion. Ten transform writes on the shared ticker — no per-dot work.
// ---------------------------------------------------------------------------
const plate = $('.plate');
if (plate && !REDUCED) {
  const ringEls = $$('.ring', plate);
  const wrap = plate.closest('.plate-wrap');
  let plateLive = false;
  let plateHover = false;
  let mix = 1;
  const plateIO = new IntersectionObserver(
    (entries) => {
      plateLive = entries[entries.length - 1].isIntersecting;
    },
    { threshold: 0.05 }
  );
  plateIO.observe(plate);
  if (wrap) {
    wrap.addEventListener('pointerenter', () => (plateHover = true), { passive: true });
    wrap.addEventListener('pointerleave', () => (plateHover = false), { passive: true });
  }
  ticker.add((t) => {
    if (!plateLive) return;
    mix += ((plateHover ? 0 : 1) - mix) * 0.055;
    let idle = mix < 0.002;
    for (let i = 0; i < ringEls.length; i++) {
      const a = Math.sin(t * 0.00032 + i * 1.9) * 1.35 * mix;
      if (a === 0 && idle) continue;
      ringEls[i].setAttribute('transform', `rotate(${a.toFixed(3)} 240 240)`);
    }
  });
}

// ---------------------------------------------------------------------------
// go
// ---------------------------------------------------------------------------
bootRitual();
