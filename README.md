# new-better-portfolio

The production portfolio of **Sainimal G E** — *the evidence portfolio*: every
claim links to its proof. An AI product engineer in Chennai who ships products
people use and sends fixes upstream into the software they run.

> Design docs, research, and asset prompts live on the
> **[`research` branch](https://github.com/sainimal1ba-hue/new-better-portfolio/tree/research)**
> — DESIGN-PLAN, MODEL-MAP, both prompt files, and the seven-file research set.
> This branch is the site only.

## What's here

| Screen | What it is | Signature asset |
|---|---|---|
| Preloader | Real event-queue counter (fonts + poster + video), kolam line draws with actual progress, hard 2s cap | SVG kolam |
| Hero | The threshold at dawn: kolam video behind the type (poster = LCP), live IST clock, status ticker | H1 video + 4-model 3D threshold scene |
| Selected Work | Four sticky-stacking case cards: AccessAudit (1st place), CecureUs (production), Decision Engine (finalist), CP Auto-Tracker (systems) | W1–W4 plates + case 3D stages |
| The Upstream Ledger | 10 merged PRs as a pinned, scrub-driven tape (desktop) / swipeable manifest (touch), plus 6 honest "under review" rows, live ticker | U1 sewing-table 3D backdrop |
| Who | 150 words, four beats, "currently" module with live IST clock | — |
| Contact | Giant Fraunces act, magnetic mailto, GitHub / LinkedIn / resume PDF | — |
| 404 | `not found upstream` — an honest git-conflict diff block | — |

## Stack

Astro 5 (static, vanilla TS islands) · GSAP + ScrollTrigger · Lenis ·
three.js (lazy-loaded 3D island, Draco-compressed GLBs) · self-hosted subset
fonts (Fraunces / Archivo / JetBrains Mono) · zero runtime CSS frameworks.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/
```

Deploy: any static host (Netlify / Vercel / GitHub Pages) — build and serve `dist/`.

## Verified (December 2026)

- **41/41 Playwright functional checks** — preloader gate ≤2s, tape pin + scrub,
  card stack, cursor states, magnetic CTA, 3D stages, nav anchors, case video in view
- **0 axe-core violations** (contrast ≥4.5:1, heading order, landmarks, alt text,
  keyboard path, skip link)
- **0 console errors, 0 failed requests** — desktop and mobile passes
- No horizontal overflow at 375px; full reduced-motion policy (instant loader,
  poster instead of video, static marquee)
- Weights: core JS ~54KB gz, fonts 192KB, images ≤182KB each, hero video 724KB,
  3D lane lazy (20 GLBs, 22MB total, loads per-stage near viewport)

## Source map

```
src/
  components/    Hero, Work, Ledger, Who, Contact, Preloader (Astro)
  data/          ledger.ts — the evidence layer (PR records + links)
                 site.ts   — identity + links (single source of truth)
  scripts/       motion.js (the motion system), model-stage.js (3D island),
                 preloader.js (load ritual), ticker.js (IST clock)
  styles/        global.css (the identity: ink/paper/vermillion, all sections)
public/
  images/        generated plates (webp, optimized) + og image + grain tile
  models/        20 Draco-compressed GLB objects (Chennai threshold artifacts)
  videos/        h1 (kolam draw), w2 (split-flap), w1 (gel slide)
  fonts/         Fraunces, Archivo, JetBrains Mono (subset woff2)
  resume.pdf     dated mirror of the site, no photo
```

Before changing ledger content: re-verify PR states against the live GitHub
record — the plan's rule is that stale numbers are worse than no numbers.
