// preloader.js - the load ritual (DESIGN-PLAN.md sections 0 and 5.1).
// Real preload events only: fonts, the H1a poster image, the H1 video. The
// event-queue counter drives the kolam line, the vermillion rule and the
// number; the counter never runs past real progress. The gate is hard-capped
// at 2s (research/04, lusion failure mode); reduced motion swaps instantly.
const CAP_MS = 2000;

export function runPreloader(root = document) {
  const pre = root.querySelector('.preloader');
  if (!pre) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = pre.querySelector('[data-count]');
  const logEl = pre.querySelector('[data-log]');
  const line = pre.querySelector('.pre-line');
  const rule = pre.querySelector('.pre-rule');

  const TOTAL = 3; // fonts + kolam poster + kolam video
  let done = 0;
  let shown = 0; // the number on screen; never runs past real progress
  let finished = false;
  let raf = 0;
  const t0 = performance.now();

  const log = (s) => { if (logEl) logEl.textContent += `\n${s}`; };
  const paint = (p) => {
    if (count) count.textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (line) line.style.strokeDashoffset = String(1 - p);
    if (rule) rule.style.transform = `scaleX(${p})`;
  };

  const finish = (reason = 'gate complete') => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    paint(1);
    log(reason);
    pre.setAttribute('data-done', '');
    document.documentElement.removeAttribute('data-preloading');
    // the curtain lifts while the hero ritual starts: one authored sentence
    document.dispatchEvent(new CustomEvent('preloader:done'));
  };

  const settle = () => {
    cancelAnimationFrame(raf);
    const step = () => {
      if (finished) return;
      const actual = done / TOTAL;
      if (shown < actual) {
        shown = Math.min(actual, shown + (reduced ? actual : 0.035));
        paint(shown);
      }
      if (done >= TOTAL && shown >= actual) {
        // the kolam closes, then the curtain
        setTimeout(() => finish(), reduced ? 0 : 250);
        return; // loop ends; finish is idempotent
      }
      raf = requestAnimationFrame(step); // always keep polling for the next hit
    };
    raf = requestAnimationFrame(step);
  };

  const hit = (label) => {
    if (finished) return;
    done += 1;
    log(label);
    settle();
  };

  paint(0);

  document.fonts.ready.then(() => hit('fonts ... ok'));

  const poster = root.querySelector('[data-hero-poster]');
  const decoded = poster && poster.decode ? poster.decode() : Promise.resolve();
  decoded.then(() => hit('kolam poster ... ok')).catch(() => hit('kolam poster ... degraded'));

  const video = root.querySelector('[data-hero-video]');
  if (video && video.readyState >= 3) {
    hit('kolam draw ... ok');
  } else if (video) {
    video.addEventListener('canplaythrough', () => hit('kolam draw ... ok'), { once: true });
    video.addEventListener('error', () => hit('kolam draw ... missing'), { once: true });
  } else {
    hit('kolam draw ... absent');
  }

  // hard cap: never hold the page past 2s
  setTimeout(() => finish('gate cap 2s'), CAP_MS);
}
