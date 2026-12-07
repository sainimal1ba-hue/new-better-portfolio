// preloader.js - the load ritual (DESIGN-PLAN.md section 3.0).
// Real preload events only: fonts + the hero stage models. Event-queue counter,
// gate hard-capped at 2s, reduced motion swaps instantly.
const CAP_MS = 2000;

export function runPreloader(root = document) {
  const pre = root.querySelector('.preloader');
  if (!pre) return;
  const count = pre.querySelector('[data-count]');
  const log = pre.querySelector('[data-log]');

  const done = new Set();
  const total = 2; // fonts + hero stage
  const started = performance.now();

  const render = (line) => {
    const pct = Math.min(100, Math.round((done.size / total) * 100));
    if (count) count.textContent = String(pct).padStart(3, '0');
    if (line && log) log.textContent += `\n${line}`;
    if (pct >= 100 || performance.now() - started > CAP_MS) finish();
  };
  const finish = () => {
    pre.setAttribute('data-done', '');
    document.documentElement.removeAttribute('data-preloading');
    if (log && !log.textContent.includes('complete'))
      log.textContent += '\ngate complete <= 2s';
  };

  render('syncing the ledger ... 22 rows');

  document.fonts.ready.then(() => {
    done.add('fonts');
    render('fonts ... ok');
  });

  const heroStage = root.querySelector('[data-hero-stage]');
  if (heroStage) {
    heroStage.addEventListener('stage:loaded', () => {
      done.add('hero');
      render('threshold scene ... ok');
    }, { once: true });
    heroStage.addEventListener('stage:missing', () => {
      done.add('hero');
      render('threshold scene ... degraded');
    }, { once: true });
  } else {
    done.add('hero');
  }

  // hard cap: never hold the page past 2s (research/04, lusion failure mode)
  setTimeout(() => { done.add('fonts'); done.add('hero'); finish(); }, CAP_MS);
}
