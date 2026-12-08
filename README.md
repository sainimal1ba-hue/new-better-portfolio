# Instrument No. 22 — the self-auditing portfolio of Sainimal G E

A portfolio that runs its own audit, live, in the visitor's browser. Every
number the page displays — contrast ratios, frame rate, clock, scroll depth,
section counts — is measured at runtime on the page itself, never typed in.
The concept won a four-way design war (independent jury score 86/100).

## The signature features

- **Live self-audit.** On load, the page runs nine real DOM/WCAG checks
  (headings order, alt text, landmarks, focus styles, base ink contrast…)
  and prints the results; every section head carries its own `✓ live check`
  strip whose values are counted from the DOM at runtime.
- **The color-vision lens.** A radio strip re-renders the whole page through
  Machado et al. 2009 color-vision-deficiency matrices (SVG `feColorMatrix`),
  the same simulation AccessAudit ships. While a lens is active, a live
  readout reports what the matrix does **to this page** — body-ink ratio
  through the lens, AA/AAA verdict, and the Ishihara plate's figure/ground
  ratio — computed from `getComputedStyle`, so simulation and measurement
  happen in one gesture. A collapsed chip bottom-right mirrors the control
  when the hero strip scrolls away (never parked over content; Esc /
  click-out / scrim closes it).
- **Fig. 01 — the Ishihara plate.** An Ishihara-type plate drawn entirely in
  code at build time (seeded, deterministic): coral dots form **22**, the
  count of patches merged upstream. Eleven rings drift out of phase at rest
  and settle on hover (fine pointers) or tap (coarse pointers); under the
  protan/deutan lenses the number dissolves, because it rides on hue alone.
- **The evidence ledger.** A night-register list of the upstream record —
  merged and in-review rows in pandas, jq, Microsoft PyRIT and more — every
  row linked to its pull request, with the pairings it renders in measured
  live from computed styles.
- **The reader.** A real `focus()` walk through report 01 with
  screen-reader-style captions (roles and accessible names are real; the
  announcement is simulated and says so).

## Honesty rules

Reported outcomes (the CecureUs internship metrics) are labeled `· reported`
and sourced to `resume.pdf` and LinkedIn; only values the page computes
itself are presented as measured. Reported vs. measured is stated in place.

## Stack

- [Astro](https://astro.build) (static output, zero client framework)
- One hand-written runtime (`src/scripts/main.js`) — one shared rAF ticker,
  no dependencies; ~6.5 KB gzipped
- Type: Fraunces (display), Archivo (body), JetBrains Mono (readouts)
- No images, no canvas — everything drawn in SVG/CSS
- Color engine (`src/lib/color.js`): WCAG 2.2 relative-luminance math +
  lens matrices, shared by the browser runtime and the build-time verifier

## Run it

```sh
npm install
npm run dev       # develop
npm run build     # static build → dist/
npm run preview   # serve dist/ locally
```

Palette and plate verification:

```sh
node tools/verify-palette.mjs   # every text pairing ≥ 6:1, plate hue-only
node tools/gen-og.mjs           # regenerate public/og.svg
python3 tools/shoot.py http://localhost:4333/   # screenshot + console-error sweep
```

## Verification summary (re-run before every hand-off)

- `npm run build` clean; 0 console errors, 0 failed requests
- No horizontal overflow at 375×812; boot curtain gone by ~2s
- Every displayed contrast ratio recomputes under each active lens
  (specimen panel + lens readout), and the instrument reports no failing
  pair of its own page — bare-eye minimum 6.23:1
- Keyboard: skip link, tab path through every section and both lens groups,
  Esc closes the chip panel; focus outlines never removed
- Reduced motion: static variant — boot, cursor and drift disabled; all
  controls remain functional
- Design docs: [`docs/CONCEPT.md`](docs/CONCEPT.md),
  [`docs/SELF-AUDIT.md`](docs/SELF-AUDIT.md), [`docs/HANDOFF.md`](docs/HANDOFF.md)
