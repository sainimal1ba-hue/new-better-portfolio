# HANDOFF — TUNGSTEN & BASALT (the shipped site)

This replaces the previous winner's handoff (the self-auditing portfolio,
whose lens/boot/rail systems are no longer in the build).

## What ships

- Hero: canvas 2.5D mechanical keyboard (`src/scripts/board.ts`) — painter's
  algorithm keycaps, spring physics, human-rhythm typing of real ledger rows,
  pointer lamp, cascade-and-tumble ritual, brass nav keys with DOM fallbacks.
- Identity: basalt #131009 / ink #EDE4D3 / brass #D9A036 (physical light only).
  Archivo + JetBrains Mono, both self-hosted in `public/fonts`.
- Sections: work (engraved service plates with schematic drawings), the
  upstream ledger (evidence wall: engraved marquee plates + quiet tape rows,
  brass tags encoding type by shape and status by finish), who (operator
  dossier), contact, colophon with live IST clock + measured fps.
- 404: designed, in the same identity.

## Maintenance rules

- `src/data/ledger.ts` and `src/data/site.ts` are the verified content spine.
  Re-verify numbers against the GitHub record before changing them.
- Contrast tiers are audited: ink 15.0:1, steel 8.2:1, dim 6.9:1 on the
  background (dim 6.4:1 on plates). Keep any new text tier >= 4.5:1.
- Perf contract: pre-baked light/grain layers, no per-frame gradient fills,
  DPR cap 1.5, one rAF ticker, IntersectionObserver pause. If you add a
  per-frame fill, re-measure first (target 57+ fps software-rendered).
- Reduced motion must always yield a fully readable static board; the tape
  then carries the claim line.
- Mobile renders a focused 7-unit layout (nav keys, home row, spacebar);
  keep legends >= 10.5px at DPR-capped canvas scale.

## Deploy

Static Astro build (`npm run build` -> `dist/`). Vercel auto-deploys from
`main` on push.
