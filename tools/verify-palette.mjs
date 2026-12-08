// tools/verify-palette.mjs — tune and verify the instrument palette numerically
// before it goes into CSS. Run: node tools/verify-palette.mjs
import { contrast, applyLens, LENSES, hex, fmtRatio, parseColor } from '../src/lib/color.js';

const paper = [242, 240, 233]; // #F2F0E9 chart paper (candidate)
const ink = [25, 26, 23];      // #191A17 pen ink

const P = parseColor;

const tests = [];
const t = (name, fg, bg, min = 4.5) =>
  tests.push({ name, fg: P(fg), bg: P(bg), min });

// --- text pairings on paper ------------------------------------------------
t('ink on paper', '#191A17', '#F2F0E9');
t('vermillion text on paper (accent)', '#B23A16', '#F2F0E9');
t('steel secondary on paper', '#54574E', '#F2F0E9');
t('paper text on ink (ledger)', '#F2F0E9', '#191A17');
t('vermillion-on-ink (ledger accent)', '#E2653A', '#191A17');
t('steel-on-ink (ledger secondary)', '#A6AA9C', '#191A17');
t('stamp fill: paper on vermillion', '#F6F4EE', '#B23A16');
t('boot ink on paper-2 panel', '#191A17', '#E9E6DC');

console.log('== site palette (must all be >= 4.5) ==');
let fail = 0;
for (const x of tests) {
  const r = contrast(x.fg, x.bg);
  const ok = r >= x.min;
  if (!ok) fail++;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2)}:1  ${x.name}  ${hex(x.fg)} on ${hex(x.bg)}`
  );
}

// --- Ishihara plate color sets (final, frozen) ------------------------------
// Figure = coral-red family (the number 22), ground = olive-green family.
// Numerically tuned (see tools/ notes): worst figure/ground pair through the
// protan/deutan/tritan/achroma lenses <= 1.33:1, so the number dissolves under
// every simulated lens; bare-eye worst pair 1.20:1, so the figure is carried
// by hue alone — the actual Ishihara mechanism.
const FIGURE = ['#D07B5A', '#CB805A', '#DD8F58', '#C97B62', '#D88A5E', '#E08A52'];
const GROUND = ['#879B50', '#829D37', '#849B4D', '#86A04B', '#859E44', '#8A9A55'];

const setRGB = (arr) => arr.map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
const F = setRGB(FIGURE), G = setRGB(GROUND);

const avg = (rgb) => rgb[0].map((_, i) => rgb.reduce((s, c) => s + c[i], 0) / rgb.length);

console.log('\n== plate: figure-vs-ground mean contrast ==');
const meanF = avg(F), meanG = avg(G);
console.log('bare eye :', fmtRatio(contrast(meanF, meanG)), '(want < 2.2 — hue-only figure)');
for (const k of Object.keys(LENSES)) {
  const lf = applyLens(meanF, LENSES[k].m);
  const lg = applyLens(meanG, LENSES[k].m);
  console.log(`${k.padEnd(7)}:`, fmtRatio(contrast(lf, lg)), '->', hex(lf), hex(lg), '(want ~1 for invisible)');
}

// worst-case pair across sets under each lens (max separation = hardest hide)
console.log('\n== plate: worst-case figure/ground pair under each lens ==');
for (const k of Object.keys(LENSES)) {
  let worst = 0, pair = null;
  for (const f of F) for (const g of G) {
    const r = contrast(applyLens(f, LENSES[k].m), applyLens(g, LENSES[k].m));
    if (r > worst) { worst = r; pair = [hex(f), hex(g)]; }
  }
  console.log(`${k.padEnd(7)}: max ${fmtRatio(worst)} ${pair[0]}/${pair[1]}`);
}

// The plate must still read for trichromats: figure vs ground on the paper.
console.log('\nfigure mean on paper bg:', fmtRatio(contrast(meanF, paper)), hex(meanF));
console.log('ground mean on paper bg:', fmtRatio(contrast(meanG, paper)), hex(meanG));

process.exit(fail ? 1 : 0);
