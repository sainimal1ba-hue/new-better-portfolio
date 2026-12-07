# new-better-portfolio

Research, design plan, generation prompts, models, and the build scaffold for the portfolio of Sainimal G E (GitHub: sainimal1ba-hue), "the evidence portfolio".

Read in this order:

1. [DESIGN-PLAN.md](DESIGN-PLAN.md) - the design plan v2: the threshold-at-dawn identity, information architecture, the Upstream Ledger, the motion system with census-extracted numbers, asset manifest, tech stack, slop audit, roadmap.
2. [MODEL-MAP.md](MODEL-MAP.md) - all 20 GLB objects, verification results, and where each one is used.
3. [AI-ASSET-PROMPTS.md](AI-ASSET-PROMPTS.md) - v2 production prompts for every asset: stills on Nano Banana Pro, videos on Gemini Omni 1.2 Flash in Google Flow. The v1 abstract-terrain prompts were generated, judged generic, and replaced.
4. [HYPER3D-PROMPTS.md](HYPER3D-PROMPTS.md) - the 20 object prompts behind the GLB models in `public/models/`.
5. [research/01-ai-slop-vs-human-craft.md](research/01-ai-slop-vs-human-craft.md) - what reads as AI slop versus human craft, with a self-audit checklist.
6. [research/02-awards-motion-study.md](research/02-awards-motion-study.md) - the award-site motion vocabulary: 19 techniques with timings.
7. [research/03-portfolio-content-visibility.md](research/03-portfolio-content-visibility.md) - what to show and what to hide, and the ledger content strategy.
8. [research/04-live-site-telemetry.md](research/04-live-site-telemetry.md) - headless-browser measurements of seven award sites: animation counts, weights, fonts, what actually fires on scroll.
9. [research/05-scroll-code-forensics.md](research/05-scroll-code-forensics.md) - a mechanical census of 13 award-site code bundles: libraries, cubic-beziers, durations, staggers, loader and transition implementations.
10. [research/06-hero-art-direction.md](research/06-hero-art-direction.md) - the hero census (0 of 9 winners run abstract heroes), anti-patterns, AI-asset authorship rules, and the concept directions behind the v2 prompts.
11. [research/07-award-winning-personal-portfolios.md](research/07-award-winning-personal-portfolios.md) - 13 verified award-winning personal portfolios and the extracted blueprint.

## Run the scaffold

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

The scaffold wires every section from DESIGN-PLAN.md with the real GLB models
rendering in 3D stages, and marks every missing image, video, and animation
with a visible dashed placeholder (`IMG`, `VID`, `ANIM` tags) so you can see
exactly where each asset lands. See [MODEL-MAP.md](MODEL-MAP.md).
