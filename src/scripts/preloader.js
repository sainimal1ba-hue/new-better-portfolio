// preloader.js — Preloads web fonts + Three.js toon shader warmup, then opens via circular iris-wipe.
export function runPreloader() {
  const el = document.querySelector('[data-preloader]');
  const root = document.documentElement;
  if (!el) {
    root.removeAttribute('data-preloading');
    document.dispatchEvent(new CustomEvent('preloader:done'));
    return;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.remove();
    root.removeAttribute('data-preloading');
    document.dispatchEvent(new CustomEvent('preloader:done'));
    return;
  }

  const fillEl = el.querySelector('[data-pre-fill]');
  const pctEl = el.querySelector('[data-pre-pct]');
  const phaseEl = el.querySelector('[data-pre-phase]');

  let worldReady = false;
  let fontsReady = false;
  let finished = false;

  document.addEventListener('world:ready', () => (worldReady = true), { once: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => (fontsReady = true));
  } else {
    fontsReady = true;
  }

  const start = performance.now();
  const minDuration = 750;
  const maxDuration = 1550;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (fillEl) fillEl.style.transform = 'scaleX(1)';
    if (pctEl) pctEl.textContent = '100%';
    if (phaseEl) phaseEl.textContent = 'READY!';

    // Circular Looney-Tunes iris-wipe open
    el.classList.add('is-iris-open');
    root.removeAttribute('data-preloading');
    document.dispatchEvent(new CustomEvent('preloader:done'));

    window.setTimeout(() => {
      el.remove();
    }, 780);
  };

  const tick = (now) => {
    if (finished) return;
    const elapsed = now - start;
    const baseT = Math.min(1, elapsed / minDuration);
    const ready = worldReady && fontsReady;

    // Hold cleanly around 92% if assets still warming up, otherwise glide to 100%
    const pctNum = ready ? Math.min(100, Math.round(baseT * 100)) : Math.min(92, Math.round(baseT * 92));
    if (fillEl) fillEl.style.transform = `scaleX(${(pctNum / 100).toFixed(3)})`;
    if (pctEl) pctEl.textContent = `${pctNum}%`;

    if (phaseEl) {
      if (pctNum < 40) phaseEl.textContent = 'INKING PANELS...';
      else if (pctNum < 82) phaseEl.textContent = 'WARMING 3D BUDDY...';
      else phaseEl.textContent = 'READY TO ROLL!';
    }

    if ((ready && elapsed >= minDuration) || elapsed >= maxDuration) {
      finish();
    } else {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}
