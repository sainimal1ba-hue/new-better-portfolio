# CONCEPT — "TUNGSTEN & BASALT" (lane G: canvas 2.5D)

## One line
A mechanical keyboard painted frame-by-frame on a 2D canvas with painter's-algorithm quads — it idles, breathes, reorients toward your cursor, and types Sainimal's real upstream PR record while its brass keys ARE the navigation.

## Material story
65% board on a machinist's desk at night: charcoal PBT caps with warm off-white legends, brass weight bar on the front edge, anodized graphite plate/case, amber LED legends pooling light on a basalt desk under one tungsten key light from upper-left. Film grain over everything.

## Why this identity
The old cream-paper editorial look was rejected. The new world is **basalt near-black (#131009) + warm paper ink (#EDE4D3) + brass/amber (#D9A036)** — amber is the only accent and it is only ever *physical light* (LED legends, underglow pooling on the desk, the keycap CTA), never UI glow. Reason: the owner's actual substance is mechanical — switches, audits, upstream patches — so the site is lit like a workshop, not a SaaS landing page. Type: **Archivo** (variable 100–900) for display/UI — squarish, nameplate energy, zero editorial-serif residue; **JetBrains Mono** for all data, legends, the tape, ledger. Banned fonts untouched.

## The keyboard system (all code, no WebGL)
- **Painter's algorithm**: every key = 8 corners projected through yaw/pitch rotation with weak perspective (FOCAL divide). Keys sorted back-to-front by rotated depth; walls drawn only when camera-facing (signed-area winding test); top face drawn as an affine-mapped pre-rendered sprite.
- **Pre-rendered sprites**: each keycap top (baked gradient sheen + bevel + LED legend) is rasterized once to an offscreen canvas at 4× supersample, so per-frame cost is 3 path fills + 2 affine drawImages per key (~75 keys ≈ 250 draw ops/frame). DPR capped at 1.5. Static desk / vignette layers pre-rendered once on resize.
- **Lighting**: baked key light on cap tops; wall brightness = f(pitch, yaw) per face; brass underglow = radial gradient pooling under the board, breathing with the LEDs; tungsten pool + basalt vignette + jittered 160px film-grain tile.
- **Physics**: per-key underdamped spring (k=900, exp damping) gives real switch travel, overshoot, settle — not a CSS bounce. Pointer magnetization: keys in a gaussian falloff lift, tilt and pull toward the cursor. Board reorients via lerped yaw/pitch + idle micro-motion (yaw sway, pitch bob, LED breathing).
- **It types itself**: a human-rhythm engine (42–130ms per char, 5% stutters, post-space pauses) presses the real mapped keycaps and streams real rows from `src/data/ledger.ts` (10 merged + 3 review titles), the claim lines, and availability into the tape. Between takes the **signature transition** fires: keys cascade off the plate left-to-right in a sine wave while the board tumbles to a new orientation — keys changing direction, executed as one recurring ritual (also triggerable by clicking the spacebar).
- **The board is the interface**: brass keycaps (work / ledger / who / mail / say hi) are hit-tested against their projected quads — pointer cursor, hot LED on hover, click navigates or opens the mailto. Spacebar re-orients the board. Real `<a>` fallbacks ship directly under the canvas (the keymap line) + fixed nav; nothing is canvas-only.
- **Fallbacks & perf**: `prefers-reduced-motion` gets a fully-seated static painted board with the claim pre-filled in the tape; IntersectionObserver pauses the loop offscreen; one shared rAF ticker; resize is debounced; JS bundle ≈ 16 KB (6.7 KB gz) — far under the 180 KB budget.

## Why only Sainimal's site
The centerpiece is literally the instrument of his craft: the board types his actual merged-PR titles, the brass keys route to his actual evidence, and the whole scene is lit like the desk where he patched pandas at 2am. No stock concept fits a keyboard-and-upstream story better.
