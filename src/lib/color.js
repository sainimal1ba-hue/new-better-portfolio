// color.js — the real measurement engine, shared by build-time tools and the
// live browser instrument. No approximations hand-typed: every ratio shown on
// the site is computed through this file at runtime.
//
// WCAG 2.x relative luminance + contrast, per spec:
// https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function parseColor(str) {
  // accepts #rgb, #rrggbb, rgb(r,g,b), transparent keyword is rejected upstream
  const s = String(str).trim();
  if (s.startsWith('#')) {
    let h = s.slice(1);
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (m) return [+m[1], +m[2], +m[3]];
  return null;
}

export const hex = (rgb) =>
  '#' + rgb.map((c) => Math.round(clamp01(c / 255) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

export function srgbToLinear(c) {
  // WCAG 2.x: c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4  (c in 0..1)
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
export function linearToSrgb(v) {
  const c = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  return clamp01(c) * 255;
}

export function relLuminance(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(fg, bg) {
  const l1 = relLuminance(fg);
  const l2 = relLuminance(bg);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export const wcagVerdict = (ratio) =>
  ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA·L' : 'FAIL';

// ---------------------------------------------------------------------------
// Color-vision lens matrices (Machado, Oliveira, Fernandes 2009, severity 1.0).
// Applied in sRGB space to match exactly what an SVG feColorMatrix does in the
// browser — the ratios recomputed "through the lens" therefore describe the
// pixels a visitor actually sees. Label on site: approximation, not diagnosis.
// ---------------------------------------------------------------------------
export const LENSES = {
  protan: {
    label: 'Protanopia',
    note: 'no red cone (≈1% of men)',
    m: [
      0.152286, 1.052583, -0.204868,
      0.114503, 0.786281, 0.099216,
      -0.003882, -0.048116, 1.051998,
    ],
  },
  deutan: {
    label: 'Deuteranopia',
    note: 'no green cone (≈1% of men)',
    m: [
      0.367322, 0.860646, -0.227968,
      0.280085, 0.672501, 0.047413,
      -0.011820, 0.042940, 0.968881,
    ],
  },
  tritan: {
    label: 'Tritanopia',
    note: 'no blue cone (very rare)',
    m: [
      1.255528, -0.076749, -0.178779,
      -0.078411, 0.930809, 0.147602,
      0.004733, 0.691367, 0.303900,
    ],
  },
  achroma: {
    label: 'Achromatopsia',
    note: 'no color at all',
    m: [
      0.2126, 0.7152, 0.0722,
      0.2126, 0.7152, 0.0722,
      0.2126, 0.7152, 0.0722,
    ],
  },
};

export function applyLens(rgb, m) {
  const [r, g, b] = rgb;
  return [
    m[0] * r + m[1] * g + m[2] * b,
    m[3] * r + m[4] * g + m[5] * b,
    m[6] * r + m[7] * g + m[8] * b,
  ].map((v) => clamp01(v / 255) * 255);
}

// Contrast between two colors as seen through a lens (or null = bare eye).
export function contrastThrough(fg, bg, lens) {
  const f = lens ? applyLens(fg, LENSES[lens].m) : fg;
  const b = lens ? applyLens(bg, LENSES[lens].m) : bg;
  return contrast(f, b);
}

export const fmtRatio = (r) => r.toFixed(2) + ':1';
