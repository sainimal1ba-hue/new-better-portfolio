# research — the design and research record

This branch holds the complete research and design record behind the portfolio
of Sainimal G E. The production site lives on [`main`](https://github.com/sainimal1ba-hue/new-better-portfolio/tree/main);
this branch is the archive: read it, don't build it.

## Read in this order

1. [DESIGN-PLAN.md](DESIGN-PLAN.md) — the v2 design plan: the threshold-at-dawn
   identity, information architecture, the Upstream Ledger, the motion system with
   census-extracted numbers, asset manifest, tech stack, slop audit, roadmap.
2. [MODEL-MAP.md](MODEL-MAP.md) — all 20 GLB objects, verification results, and
   where each one is used on the site.
3. [AI-ASSET-PROMPTS.md](AI-ASSET-PROMPTS.md) — v2 production prompts for every
   generated asset (stills + videos), as run cards.
4. [HYPER3D-PROMPTS.md](HYPER3D-PROMPTS.md) — the 20 object prompts behind the
   GLB models shipped in `public/models/` on `main`.
5. `research/` — the seven-file research set:
   - [01 — AI slop vs human craft](research/01-ai-slop-vs-human-craft.md)
   - [02 — Awwards motion study](research/02-awards-motion-study.md)
   - [03 — Portfolio content visibility](research/03-portfolio-content-visibility.md)
   - [04 — Live site telemetry](research/04-live-site-telemetry.md)
   - [05 — Scroll and animation code forensics](research/05-scroll-code-forensics.md)
   - [06 — Hero and motion-asset art direction](research/06-hero-art-direction.md)
   - [07 — Award-winning personal portfolios](research/07-award-winning-personal-portfolios.md)

## How this branch relates to main

`main` was squashed to a single v1.0 commit containing only the production site
(source, optimized assets, fonts, resume). This branch keeps the full project
history (including the original raw asset generations) plus every document
listed above. Nothing was deleted — the raw 7–8MB source images and the shaded
GLB variants live in this branch's history.
