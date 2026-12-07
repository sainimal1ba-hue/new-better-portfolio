// ticker.js - the IST status ticker (hero + footer). Real clock, real values.
// Format: IST 21:47 - intern @ CecureUs - 22 merged upstream
// The merged count ships from ledger.json at build time; the scaffold hardcodes
// the verified 22 with a build-time re-verify note.
export function startTicker() {
  document.querySelectorAll('[data-clock]').forEach((el) => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false,
    });
    const set = () => (el.textContent = `IST ${fmt.format(new Date())}`);
    set();
    setInterval(set, 15_000);
  });
}
