# MODEL-MAP: every GLB, verified, and where it is used

All 20 objects live in one folder: `public/models/` (Astro serves it verbatim).
Each object ships two Meshy variants; **the site loads the PBR file**, the shaded
file is kept as reference. Every GLB was header-verified on 2026-12-07: magic +
JSON chunk parse clean, 120,000 triangles, textures embedded, no baked
animations (all motion is authored in code, never imported).

## Check results (all 40 files)

| # | Object | PBR size | Shaded size | Tris | Bounds (w x h x d) | Textures |
|---|---|---|---|---|---|---|
| 01 | split-flap-board | 14.3 MB | 7.4 MB | 120k | 1.90 x 1.26 x 0.54 | 3 |
| 02 | mechanical-keyboard | 15.9 MB | 8.4 MB | 120k | 1.90 x 0.31 x 1.50 | 3 |
| 03 | straw-broom | 18.4 MB | 10.8 MB | 120k | 0.97 x 1.90 x 0.37 | 3 |
| 04 | brass-oil-lamp | 11.4 MB | 6.8 MB | 120k | 1.21 x 1.90 x 1.24 | 3 |
| 05 | davara-tumbler-set | 10.6 MB | 6.6 MB | 120k | 1.90 x 1.20 x 1.90 | 3 |
| 06 | smartphone | 12.3 MB | 5.2 MB | 120k | 0.95 x 0.16 x 1.90 | 3 |
| 07 | spiral-notebook | 16.4 MB | 8.1 MB | 120k | 1.90 x 0.22 x 1.38 | 3 |
| 08 | ishihara-plate | 16.5 MB | 8.8 MB | 120k | 1.90 x 0.18 x 1.90 | 3 |
| 09 | color-filter-gel | 11.8 MB | 5.3 MB | 120k | 1.31 x 1.90 x 0.39 | 3 |
| 10 | small-lightbox | 12.1 MB | 5.8 MB | 120k | 0.95 x 0.26 x 1.90 | 3 (+emissive) |
| 11 | rubber-stamp | 15.9 MB | 7.5 MB | 120k | 1.20 x 0.75 x 1.91 | 3 |
| 12 | paper-price-tag | 10.9 MB | 6.8 MB | 120k | 1.18 x 0.21 x 1.91 | 3 |
| 13 | handloom-fabric | 13.6 MB | 8.5 MB | 120k | 1.90 x 0.20 x 1.87 | 3 |
| 14 | sewing-needle | 7.7 MB | 6.2 MB | 120k | 1.90 x 1.45 x 0.42 | 3 |
| 15 | thread-spool | 14.7 MB | 9.2 MB | 120k | 1.52 x 1.90 x 1.33 | 3 |
| 16 | brass-thimble | 14.0 MB | 8.2 MB | 120k | 1.28 x 1.90 x 1.85 | 3 |
| 17 | tailors-scissors | 9.6 MB | 6.1 MB | 120k | 0.17 x 1.90 x 0.95 | 3 |
| 18 | woven-garment-label | 16.6 MB | 10.1 MB | 120k | 1.90 x 0.82 x 0.28 | 3 |
| 19 | kolam-flour-bowl | 11.2 MB | 6.5 MB | 120k | 1.90 x 0.71 x 1.89 | 3 |
| 20 | threshold-stone-slab | 14.3 MB | 6.8 MB | 120k | 1.90 x 0.19 x 1.11 | 3 |

File naming: `public/models/<nn>-<object>.glb` (PBR, used by the site) and
`public/models/<nn>-<object>-shaded.glb` (reference). Meshy's loose texture PNGs
and the slab's `.obj` + texture maps are preserved under `public/models/_source/`.

## Where each model is used

| # | Model | Section | Role | Animation (authored in code) |
|---|---|---|---|---|
| 20 | threshold-stone-slab | Hero stage | the ground of the whole site: the threshold itself | static ground; kolam flour line draws across it on load (H1 video replaces the placeholder) |
| 19 | kolam-flour-bowl | Hero stage | the flour source, sits at the slab edge | flour trail leads to the drawn line; parallax on scroll |
| 04 | brass-oil-lamp | Hero stage | the one practical light of the dawn scene | flame flicker (its emissive map, 8-12 steps/s) |
| 03 | straw-broom | Hero stage, frame right | the daily sweep | one sweep wipes yesterday's kolam at preloader exit |
| 08 | ishihara-plate | Work card 01 AccessAudit | the flagship object: the test itself | turntable; the plate's number dissolves on scroll |
| 09 | color-filter-gel | Work card 01 AccessAudit | the disability simulation, physically | slides across the plate on hover |
| 10 | small-lightbox | Work card 01 AccessAudit | the backlight under the plate | glow breathing, contained |
| 11 | rubber-stamp | Work card 03 Decision Engine (shared: card 01 verdict beat) | the mark of a decision | vermillion stamp lands 0.4s power4.in |
| 12 | paper-price-tag | Work card 03 Decision Engine | the object that gets priced | tag swings once when stamped |
| 13 | handloom-fabric | Work card 03 Decision Engine | the desk cloth under the tag | cloth ripple on card pin |
| 06 | smartphone | Work card 02 CecureUs | the app in production | screen lights up (emissive plane swap) |
| 07 | spiral-notebook | Work card 02 CecureUs | the LC / CF / AC columns | page flip on scroll, once |
| 05 | davara-tumbler-set | Work card 02 CecureUs | the night-coffee of the internship | one steam drift, no loop |
| 01 | split-flap-board | Work card 04 CP Auto-Tracker | the tracker as a mechanism | flaps flip 1582 -> ratings, mid-flip band |
| 02 | mechanical-keyboard | Work card 04 CP Auto-Tracker | the input device beneath the board | worn key press pulse on hover |
| 14 | sewing-needle | Ledger backdrop | pulls the vermillion thread | thread draws across the tape as you scrub |
| 15 | thread-spool | Ledger backdrop | the thread source | spool rotation speed linked to scrub velocity |
| 16 | brass-thimble | Ledger backdrop | the maker's hand protection | static, catches the key light |
| 17 | tailors-scissors | Ledger backdrop | trims the thread | one snip at section end (scroll-lock beat) |
| 18 | woven-garment-label | Ledger backdrop | the patch sewn in ("pandas") | label settles into cloth on row hover |

Scene compositions are already wired in the scaffold:
- Hero: `src/components/Hero.astro` (slab + bowl + lamp + broom, spin off)
- Cards: `src/components/Work.astro` (one stage per card)
- Ledger: `src/components/Ledger.astro` (sewing table backdrop, spin off)

## Runtime rules (DESIGN-PLAN.md sections 4/7/11)

- One loader for all stages: `src/scripts/model-stage.js` (custom element).
- DPR capped at 1.5; IntersectionObserver pauses every stage offscreen; one rAF per visible stage.
- Reduced motion: no turntable, single static frame.
- These are the raw Meshy files (120k tris each, ~10 MB each). Before production:
  `gltf-transform` DRACO + KTX2 + pruning to <= 1.5 MB per object, load on
  section entry. The scaffold ships the raw files so nothing is hidden.
- If a model file is missing at runtime, the stage prints
  `[MODEL MISSING: /models/...]` in vermillion instead of failing silently.
