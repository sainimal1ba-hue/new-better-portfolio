# new-better-portfolio

Research, design plan, generation prompts, models, and the production build of
the portfolio of Sainimal G E (GitHub: sainimal1ba-hue) — **the evidence
portfolio**: every claim links to its proof.

## What shipped (v1.0, December 2026)

The complete site is built from DESIGN-PLAN.md and lives in `src/`:

| Screen | What it is | Signature asset |
|---|---|---|
| Preloader | Real event-queue counter (fonts + poster + video), kolam line draws with actual progress, hard 2s cap | SVG kolam |
| Hero | The threshold at dawn: H1 kolam video behind the type (poster = LCP), IST clock, live status, the wordmark | H1 + H1a + 4-model 3D threshold scene |
| Selected Work | Four sticky-stacking case cards: AccessAudit (1st place), CecureUs (production), Decision Engine (finalist), CP Auto-Tracker (systems) — real covers, real 3D stages, real links | W1-W4 plates + case models |
| The Upstream Ledger | The signature: 10 merged PRs as a pinned, scrub-driven tape (desktop) / swipeable manifest (touch), plus 6 honest "under review" rows, live ticker | U1 sewing-table backdrop + 5 models |
| Who | 150 words, four beats, "currently" module with live IST clock | — |
| Contact | Giant Fraunces act, magnetic mailto, GitHub / LinkedIn / resume PDF | — |
| 404 | `not found upstream` honest git-conflict diff block | — |

Verified December 2026 (Playwright + axe-core 4.10, scripts in the workspace):

- **41/41 functional checks pass** — preloader gate ≤2s, tape scrubs + pins,
  cards stack (0.92/0.5), marquee runs, 6 3D stages render, cursor states,
  magnetic CTA, nav anchor scroll, case video plays in view
- **0 axe-core violations** (the colophon line is honest) — contrast
  (vermillion `#EA5B3B` = 4.73:1 on the lightest surface), heading order,
  landmarks, alt coverage, keyboard path, skip link
- **0 console errors, 0 failed requests** on desktop + mobile passes
- No horizontal overflow at 375px; reduced-motion variant: instant loader,
  poster instead of video, static marquee — the full policy, not a reset
- Weights: core JS ~54KB gz (three.js is a lazy 171KB gz island chunk, loaded
  only when a stage nears the viewport), fonts 192KB woff2 (3 families,
  self-hosted + subset), images ≤182KB each, hero video 724KB

### Motion system (numbers from research/04 + research/05)

Lenis `duration: 0.6` on the GSAP ticker (desktop only), primary curve
`cubic-bezier(0.16, 1, 0.3, 1)`, hero two-phase entrance (0.8s move + 1.6s
settle), line reveals `y:100% → 0` stagger 0.01 (power3.out, 1s,
`play none none reset`), word-split 3D headings (rotateX 40→0, z -100→0,
stagger 0.1, power4.out), tape `scrub: 0` hard pin, magnetic follow 0.35 /
release `elastic.out(1, 0.4)`, cursor dot + lerped ring (0.2) with `view pr`
label state, 30s marquee with scroll-velocity timeScale.

## Read the research

1. [DESIGN-PLAN.md](DESIGN-PLAN.md) — the v2 identity, IA, motion system, budgets
2. [MODEL-MAP.md](MODEL-MAP.md) — all 20 GLB objects and where each is used
3. [AI-ASSET-PROMPTS.md](AI-ASSET-PROMPTS.md) — the asset generation run cards
4. [HYPER3D-PROMPTS.md](HYPER3D-PROMPTS.md) — the 20 model prompts
5. `research/01-07` — slop taxonomy, motion study, content visibility,
   live telemetry, code forensics, hero art direction, winner case studies

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/
```

## Production notes

- Models are Draco+WebP compressed (256MB → 22MB for all 20) and lazy-load per
  stage after the preloader gate; one shared GLTFLoader/DRACOLoader.
- `src/data/ledger.ts` is the evidence layer — re-verify PR states before any
  content change (the plan's rule: stale numbers are worse than no numbers).
- Fonts are subset woff2 (latin + punctuation); Fraunces carries the display
  voice with `WONK 1`, Archivo the body, JetBrains Mono the ledger voice.
