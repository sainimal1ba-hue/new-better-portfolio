// ticker.js — live IST clock across HUD, Bento telemetry, and footer.
export function startTicker() {
  const nodes = document.querySelectorAll('[data-clock]');
  if (!nodes.length) return;

  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const render = () => {
    const t = `IST ${fmt.format(new Date())}`;
    nodes.forEach((el) => {
      el.textContent = t;
    });
  };

  render();
  window.setInterval(render, 1000);
}
