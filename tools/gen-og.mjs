// tools/gen-og.mjs — renders public/og.svg from code (no image editor, no
// screenshots). Run: node tools/gen-og.mjs
import { writeFileSync } from 'node:fs';

const FIGURE = ['#D07B5A', '#CB805A', '#DD8F58', '#C97B62', '#D88A5E', '#E08A52'];
const GROUND = ['#879B50', '#829D37', '#849B4D', '#86A04B', '#859E44', '#8A9A55'];

let seed = 22;
const rand = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// mini plate: dots in a ring field with two coral arcs hinting at "22"
const CX = 940, CY = 300, R = 168;
const dots = [];
const STEP = 17;
for (let gy = CY - R; gy <= CY + R; gy += STEP) {
  for (let gx = CX - R; gx <= CX + R; gx += STEP) {
    const x = gx + (rand() - 0.5) * 7;
    const y = gy + (rand() - 0.5) * 7;
    const d = Math.hypot(x - CX, y - CY);
    const r = 4.4 + rand() * 3.2;
    if (d > R - r) continue;
    // two fat arcs stand in for the digits
    const a = Math.atan2(y - CY, x - CX);
    const inFig =
      (Math.abs(((a - 0.5 + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.55 && d < R * 0.78) ||
      (Math.abs(((a - 2.2 + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.55 && d < R * 0.78);
    const pool = inFig ? FIGURE : GROUND;
    dots.push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${pool[Math.floor(rand() * pool.length)]}"/>`
    );
  }
}

const tick = (x) =>
  `<line x1="${x}" y1="96" x2="${x}" y2="${x % 100 === 0 ? 108 : 102}" stroke="#191A17" stroke-opacity="0.4" stroke-width="1"/>`;
const ticks = Array.from({ length: 53 }, (_, i) => tick(60 + i * 20.4)).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F2F0E9"/>
  ${ticks}
  <text x="60" y="150" font-family="monospace" font-size="15" letter-spacing="4" fill="#474B43">INSTRUMENT NO. 22 — A SELF-AUDITING PORTFOLIO</text>
  <text x="54" y="330" font-family="Georgia, serif" font-size="150" fill="#191A17">SAINIMAL<tspan fill="#9E3413">.</tspan></text>
  <text x="60" y="392" font-family="Georgia, serif" font-size="29" fill="#191A17">I build software that audits software.</text>
  <text x="60" y="430" font-family="Georgia, serif" font-size="29" fill="#474B43">This page is running its own audit, live.</text>
  <text x="60" y="487" font-family="monospace" font-size="17" fill="#191A17">22 patches merged upstream · every claim linked to its proof</text>
  <text x="60" y="517" font-family="monospace" font-size="17" fill="#474B43">chennai · ist live · fps live · contrast measured, not claimed</text>
  <text x="60" y="580" font-family="monospace" font-size="15" letter-spacing="3" fill="#9E3413">SELF-AUDIT 9/9 PASS — MEASURED IN YOUR BROWSER</text>
  ${dots.join('')}
</svg>`;

writeFileSync(new URL('../public/og.svg', import.meta.url), svg, 'utf8');
console.log('public/og.svg written,', dots.length, 'dots');
