# SELF-AUDIT — lane G (canvas 2.5D)

## Anti-slop checklist
- [x] No pill badge above centered hero — asymmetric split: wordmark left, claim+keycap CTA right, board below.
- [x] No three equal icon cards / bento — work is a numbered service-manual list, ledger is a mono tape.
- [x] No 01/02/03 steps, no identical fade-ups (only live canvas motion + instant HTML).
- [x] No all-caps micro-label above every heading; no emoji, no icon packs, no Lucide.
- [x] No fake terminal — the typed stream is REAL ledger rows, every number from `src/data/ledger.ts`.
- [x] No colored left-border cards, no glass blur, no rounded-2xl-everything.
- [x] Glow only as physical light: LED legends (additive blend), desk underglow, nothing on UI text.
- [x] Contrast: ink #EDE4D3 (~13:1), steel #B3A489 (~5.6:1), brass #D9A036 (~6.6:1) on #131009 — all ≥ 4.5:1.
- [x] Fonts: Archivo + JetBrains Mono (both already self-hosted, preloaded, no banned faces).
- [x] All 16 ledger rows present and linked (10 merged honestly badged "merged", 6 "in review" never badged merged).
- [x] Live IST clock (real, ticking), measured fps readout (real, from the engine), version in colophon.
- [x] Reduced motion: static painted board, full claim in tape, all HTML content reachable.
- [x] 375px: no horizontal overflow (verified scrollWidth 375), board rescaled with wider margin.
- [x] Keyboard/a11y: skip link, real nav, keymap links mirror every brass key; canvas has role="img" + label.

## Honest self-scores
- **Design 31/40** — the scene renders genuinely dimensional; but the desk's lower half can read as a large quiet slab, and the hero copy / board seam is not yet one composition.
- **Usability 24/30** — board-as-interface works and has full DOM fallbacks, but discoverability of the brass keys leans on one hint line; fine print is dim by design (a risk).
- **Creativity 18/20** — painter's-algorithm board typing its own PR record with a wave-tumble ritual is a strong authored idea; docked for the wave recurring rather than a single perfected moment.
- **Content 10/10** — every verified fact is present: claim, 4 cases, 16-row ledger, who (~150 words), contact, colophon with live clock, 404.

## Three weakest things (the critic will find these)
1. **The seam**: hero copy block and canvas board are two compositions stapled together — no shared axis or overlap; an awwwards-level hero would fuse them (e.g. type sitting ON the board's plane).
2. **Motion is invisible to stills**: the living board (breathing LEDs, typing, magnetization) can't be judged from a screenshot; at first static glance it can read as a rendered image until the cursor moves. First-second "aliveness" needs a stronger initial event than the seat-in scatter.
3. **Monochrome murk**: one-hue amber-on-basalt is disciplined but low-rhythm across the long scroll — sections below the hero are competent but visually quiet; the material story doesn't extend downward (no desk texture / parallax in the HTML sections).

## Build status
`npm run build` clean (2 pages, JS 16.12 KB / 6.65 KB gz). Served on 4337, screenshots at 1440×900 (2s/6s) and 375×812 — 0 console errors, 0 failed requests, no 375px overflow. Vision jury pass done (two rounds, fixes applied: wordmark lockup, keycap CTA, contrast bump, mobile board margin).

## Round 2 delta
Fixed: anchor scroll-padding (header overlap site-wide); full contrast audit (--steel 8.6:1, --dim 5.6:1 on bg); section material moves (work = engraved service-manual plates w/ hand-drawn schematics, ledger = board underglow spill + brass-tagged majors leading, contact = lamp pulled close, who = spec sheet); ledger now truly "ordered by reach" (pandas/PyRIT/ray-class repos lead in brass, smaller real PRs follow quieter); faster opening (tilted board swing-in, quicker seat sweep, typer fires ~0.9s); elevation chosen: cursor-following desk lamp (per-frame warm pool lerped to the pointer) + ledger-enter cascade trigger. Claim experiments: engraved desk plate baked into the static layer (sheared, foreshortened) — shown only where desk space is clear; the tape + wordmark + availability carry it otherwise. fps 56-59 rest. 0 errors, no 375 overflow.

## Round 3 delta (final)
Perf recovered and exceeded: lamp + underglow are pre-baked radial sprites (per-frame = 2 small blits), film grain pre-tiled into one full-screen layer drawn as a single blit with 10fps stepped jitter, key sort uses a reused buffer (zero per-frame allocation), engraved claim removed (inconsistent across viewports — the tape carries the claim). Measured 60fps rest / 60fps scrolled-away at 1440x900 software rendering (was 52.4). Header collision root-caused and fixed at the interaction level: the fixed header now auto-hides on scroll-down and returns on scroll-up (reduced-motion exempt); measured anchor clearances: work +243px, ledger +250px, who +305px, contact +375px (all >> 24px, nav-bottom -6px hidden / ~70px visible). Wordmark canonicalized to SAINIMAL alone, bigger, sitting on the board's plane (perspective rotateX 7deg / rotateZ -1.6deg, disabled under reduced motion). Who = operator dossier plate (filing head, dashed rules, dl spec sheet). Ledger rows = brass tags: merged = filled brass, in-review = outline brass, date in steel; marquee repos lead. Fixed a .tag class collision that broke the 375px layout (scrollWidth 2809 -> 375).
