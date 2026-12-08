# SAINIMAL — the keyboard that ships itself

Portfolio of Sainimal G E (Chennai, India): engineer, accessibility auditor,
automation builder, upstream contributor. Static site, Astro 5, zero runtime
dependencies beyond one engine file.

## The centerpiece

The hero is a mechanical keyboard painted frame-by-frame on a 2D canvas —
canvas 2.5D, the painter's algorithm: every keycap is three shaded quads
(top face plus camera-facing side walls) sorted back-to-front through a
yaw/pitch projection. No WebGL, no images, no libraries.

- **Materials**: charcoal PBT caps with amber LED legends, brass weight bar,
  anodized graphite case, basalt desk under a tungsten key light.
- **It is alive**: idle sway, LED breathing, brass underglow pooling on the
  desk, film grain, a lamp that follows your pointer.
- **It types his real record**: a human-rhythm typing engine presses the
  actual mapped keycaps and streams real rows from the upstream ledger
  (merged and in-review pull requests). Between takes the keys cascade and
  the board tumbles to a new orientation — "keys changing direction".
- **The board is the interface**: brass keycaps (work / ledger / who / mail)
  are hit-tested on their projected quads and navigate the site; the spacebar
  re-orients the board. Every key has a real DOM fallback link.
- **Physics**: per-key underdamped springs (travel, overshoot, settle) and a
  gaussian pointer-magnetization field.

## Identity: tungsten & basalt

Basalt near-black `#131009`, warm paper ink `#EDE4D3`, brass `#D9A036` used
only as physical light (LED legends, underglow, the keycap CTA). Type:
Archivo (display/UI) + JetBrains Mono (data, legends, the tape). All text
tiers ≥ 4.5:1 contrast (ink 15.0:1, steel 8.2:1, dim 6.9:1 on the background).

## Performance

Pre-rendered keycap sprites, pre-baked light/grain layers (per frame: caps +
two light blits + one grain blit), DPR capped at 1.5, one shared rAF ticker,
paused offscreen via IntersectionObserver, zero per-frame allocation.
~16 KB JS (6.7 KB gz). 60fps in software-rendered Chromium at 1440x900.

## Structure

- `src/scripts/board.ts` — the keyboard engine (layout, projection, physics, typing)
- `src/pages/index.astro` — hero + work + ledger + who + contact
- `src/data/ledger.ts` — the upstream ledger (10 merged + 6 review rows, all linked)
- `src/data/site.ts` — identity + links (verified facts)
- `docs/CONCEPT.md`, `docs/SELF-AUDIT.md` — design rationale and honest audits

Reduced motion: a fully readable static painted board, all content in HTML.
Mobile (375px): a focused 7-unit board — nav keys, home-row letters, spacebar.

## Honesty rules

Every number is real or honestly labeled: the clock is live, the fps readout
is measured in your browser, an open PR is never badged as merged.
