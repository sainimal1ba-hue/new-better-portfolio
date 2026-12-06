# AI-ASSET-PROMPTS — production prompts for the UPSTREAM asset batch

This file contains every prompt needed to generate the nine assets in section 8 of DESIGN-PLAN.md, written for the two tools the batch actually runs on: Nano Banana Pro (Google's Gemini 3 Pro Image model, `gemini-3-pro-image`) for stills, and Gemini Omni 1.2 Flash (`gemini-omni-1.2-flash`) in Google Flow for video — the owner's "Gemini Omni Flash 1.2" is a real, confirmed model, generally available since November 5, 2026 [1][2][3]. Each prompt below is complete and self-contained: copy one fenced block, paste it into the tool, run it; no block depends on text written anywhere else. Every prompt carries the world descriptors (ink #0D0F0D ground, phosphor-green #4DFF96 linework, paper #EDEDE6, 35mm film grain, no text) inline, so a cold run still lands in the right visual universe.

## Best practices distilled

### Nano Banana Pro (image generation)

1. Identity: Nano Banana Pro = Gemini 3 Pro Image, the premium reasoning image model; it uses a "thinking" pass (interim thought images) to follow complex instructions, renders high-fidelity text, supports 1K/2K/4K output, and watermarks everything with SynthID [4][5][6].
2. Prompt structure: write one rich natural-language scene description. Google's documented template order is shot type → subject → setting → light → camera angle → lens; "the more specific you are, the more control you have over the results" [4].
3. Aspect ratio and size are request parameters, not prompt magic: `aspect_ratio` plus `image_size` (1K ≈ 1024px, 2K up to 2048px, 4K up to 4096px); by default output is 1:1 or matches the input image, so always set it [4][5].
4. Reference images: up to 14 total; on Pro specifically up to 6 object images, 5 character images, and 3 style references. Style references are the consistency mechanism for this batch [4].
5. Text rendering: state the exact string in quotes, its placement, and the type treatment; short quoted strings render word-for-word, and adherence holds even under heavy styling [4][6][11].
6. Exclusions: no separate negative-prompt parameter is documented for these image models — write exclusions as plain prose at the end of the prompt ("no text, no watermarks") [4][11].
7. Hex colors are approximations: the model treats a hex code as a description alongside words, so pair every hex with a verbal anchor ("phosphor green #4DFF96, a bright mint green"). Practitioner guidance; not documented by Google (unverified) [11].
8. Iterate conversationally: follow-up turns ("same image, dim the glow by half") refine instead of regenerating; that is cheaper than re-rolling a good frame [4][11].
9. Pricing reality: output costs roughly $0.134 per 1K/2K image and $0.24 per 4K image, so reserve 4K for the two hero-class assets (A1a, C1 background work) and run the rest at 2K [5].

### Gemini Omni Flash 1.2 (Flow video)

1. Identity: `gemini-omni-1.2-flash`, GA November 5, 2026; native 15-second clips with audio, duration settable in one-second increments from 3 to 15 seconds, 16:9 default (9:16 optional), 360p/720p/1080p/4K output with 1080p and 4K upscaled, about $0.07 per second at 720p [1][2].
2. Single shot must be prompted explicitly: by default Omni tries to build a multi-shot narrative; to get one continuous scene you must write "in a single unbroken scene", "in a single continuous shot", "no scene cuts" [1].
3. No negative-prompt field, no temperature, no top_p, no system instructions: put every exclusion in the prompt itself ("No dialogue. No embellishments.") [1].
4. Audio direction belongs in the prompt: describe dialogue in quotes, sound effects explicitly, and the ambient soundscape; for a silent background asset, say so [1][7].
5. Duration: set 3–15s per generation; extension adds 3–10s per turn up to 30s total, uses the last 10s as context, and edits the final frames so the continuation stays continuous — "Extend this video" or "The scene continues" is enough [1][2].
6. Reference images: up to 6 per generation for character/object/style consistency; image-to-video takes a supplied image and "the model will decide how to use the image" based on your prompt wording, so say "use this as the first frame, keep its composition and palette" [1].
7. First-frame + last-frame interpolation exists but only for 3–10s videos [1].
8. Multi-turn conversational editing: swap background, lighting, or aspect ratio on an existing 15s clip instead of regenerating; keep `store=true` (default) if you want the clip editable in later turns [1][2].
9. Cost workflow: draft at 360p/720p, fix details with a follow-up edit, then upscale only the keeper to 1080p or 4K [2].
10. Prompt anatomy inherited from the Veo guide (Veo's API preview was shut down October 22, 2026 and Omni is its successor; the documented element list still applies): subject, context, action, style, camera motion, composition, ambiance, plus audio cues [7][9].
11. Flow's feature modes — Frames to Video (animate a still), Ingredients to Video (multiple reference images), and Extend — were introduced with Veo 3.1 in October 2025 and carry audio across all features; Omni Flash has been available in Google Flow since June 2026 [3][8]. Exact current Flow UI labels for Omni 1.2 are not documented in the sources opened here (unverified); the capability set above is what the model supports.
12. Seamless looping is not a documented parameter. The reliable recipe, assembled from the official single-shot rules plus practitioner habit: one continuous shot, slow constant motion, a scene that ends in the state it began, and — if a faint seam survives — a 0.4–0.6s crossfade applied in post during compression (practitioner technique, not a Google feature; unverified) [1][11].
13. Grain and dark scenes: no dedicated controls; both are prompt-described ("subtle 35mm film grain", "shadows keep detail rather than crushing to pure black") and verified by eye in QA. Practitioner guidance [11].

## Consistency workflow

One visual world, nine assets, two tools. The mechanism is reference-image chaining plus verbatim descriptor language — not seeds, because the Gemini API exposes no seed parameter for either model and no temperature/top_p on Omni [1][4].

**The world block.** These exact phrases repeat verbatim inside every prompt; never paraphrase them, because paraphrase is how a palette drifts: "near-black ink ground, the color #0D0F0D" · "phosphor green, the color #4DFF96" · "paper-white, the color #EDEDE6" · "deletion red, the color #FF5C5C" (B4 only) · "subtle 35mm film grain" · "hairline linework, high contrast, restrained glow, no lens bloom" · "no text, no letters, no numbers, no logos, no watermarks" (inverted on C1, which is the only asset allowed to render text).

**Chaining in Nano Banana Pro.** Generate the anchor still A1a first with no references. Every later still (B1–B4, C1, and any scratch first-frames) attaches A1a as a style reference — Pro accepts up to 3 style references per run [4]. For the B-series, attach the previous approved cover as a second style reference (A1a + B1 for B2, A1a + B2 for B3, A1a + B3 for B4) so the series shares both world and cover-composition DNA. B4's prompt explicitly overrides the accent color to red; the reference images supply structure, the prompt supplies color.

**Chaining in Flow.** Generate the still first, then animate it: upload the still as the first frame (Frames to Video mode), and write in the prompt that the image is the opening frame whose composition and palette must be preserved [1][7][8]. For A2, generate a scratch first frame with Nano Banana Pro (same prompt text as the video prompt, A1a attached as style reference), then animate that scratch frame; the scratch frame is a working file, not one of the nine shipped assets. If a video drifts off-world, do not regenerate from zero — send a follow-up conversational edit ("same scene, same palette, return the green to #4DFF96 brightness, slow the drift by half"), which Omni applies to the existing clip [1][2].

**Generation order** (each step feeds the next):

1. **A1a** — anchor still, no references. This frame defines the world.
2. **A1** — hero loop, Frames to Video from A1a. Approve motion before any cover work.
3. **A2** — ledger ambience, from a scratch first frame chained to A1a.
4. **B1** — CECUREUS cover, A1a as style reference.
5. **B2** — pandas cover, A1a + B1 as style references.
6. **B3** — wgsl-analyzer cover, A1a + B2 as style references.
7. **B4** — PyRIT cover, A1a + B3 as style references; red-led, prompt overrides color.
8. **C1** — OG image, A1a as style reference; exact text strings quoted in the prompt.
9. **E1** — grain tiles, no references, 8–10 independent runs of one prompt. Order-independent; run it while the videos generate.

## Prompts

### A1 — "Phosphor topography" hero loop — Google Flow / Gemini Omni 1.2 Flash

Settings: Frames to Video, first frame = asset A1a · 16:9 · duration 15s (3–15s in 1s steps) · draft 720p, upscale keeper to 1080p · output MP4, compressed in code to ≤6MB H.264+VP9 with audio stripped.

```
An abstract cinematic data-terrain loop, 15 seconds long, in a single unbroken continuous shot with no cuts. A slow aerial view drifts forward at a constant walking pace over a dark landscape built entirely from thousands of fine topographic contour lines that glow in phosphor green, the color #4DFF96, on a near-black ink ground, the color #0D0F0D. The contour lines stack into low ridges and shallow valleys; distance dissolves into darkness through a thin layer of depth haze, so the far lines fade to dim green ghostwork. Occasional brighter pulses of light travel slowly along a few contour lines. Small pale specks, paper-white #EDEDE6, drift far below like dust in the light of the lines. Lighting: the glowing lines are the only light source; green light pools faintly in the valleys, everything else falls to soft black, and the frame keeps shadow detail instead of crushing to pure black. Camera: constant slow forward drift with gentle parallax between line layers, fixed height, no zoom, no sideways pan, no rotation, no cuts, and the drift speed never changes. Style: minimalist abstract topography, hairline luminous strokes, high contrast with restrained glow and no lens bloom, subtle 35mm film grain across the whole frame. Motion is hypnotic and evenly paced, and the scene ends in the same visual state it began with, so the clip loops without a visible seam. Sound: silence, with only a barely audible low hum; no music, no dialogue, no sound effects. No text, no letters, no numbers, no logos, no watermarks, and no user-interface elements anywhere in the frame.
```

How to run: Flow, Omni model, Frames to Video with A1a uploaded as the first frame; set 16:9, 15s, draft at 720p, then upscale the approved take. Check: constant drift with no cuts, no camera wobble, first and last frames near-identical; if a faint seam survives, add a 0.4s crossfade during the H.264/VP9 compression pass.

### A1a — Topography poster (anchor still) — Nano Banana Pro

Settings: image generation · 16:9 · image_size 4K · no reference images · PNG.

```
An abstract still image, 16:9 landscape: a single frozen moment of a slow aerial view over a dark data-terrain built from thousands of fine topographic contour lines glowing in phosphor green, the color #4DFF96, across a near-black ink ground, the color #0D0F0D. The contour lines stack into low ridges and shallow valleys that flow diagonally from the lower left toward the upper right of the frame; the horizon sits in the top third, and distance dissolves into darkness through a thin layer of depth haze, so far lines fade to dim green ghostwork. A few brighter pulses of light sit along one contour line. Small pale specks, paper-white #EDEDE6, drift far below like dust. Lighting: the glowing lines are the only light source; green light pools faintly in the valleys, and shadows stay soft and retain detail rather than crushing to pure black. Style: minimalist abstract topography, hairline luminous strokes, high contrast with restrained glow and no lens bloom, subtle 35mm film grain over the whole frame. Composition: calm and open, with large areas of dark quiet in the left and center so foreground typography can sit over the image later. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, plain text-to-image, 16:9 at 4K, no references — this is the world's anchor, so nothing may contaminate it. Check: shadow detail in the valleys, hairline contour weight, headline-shaped emptiness left of center; this same file is the hero poster, the no-WebGL fallback, and the og fallback.

### A2 — "Signal rain" ledger ambience — Google Flow / Gemini Omni 1.2 Flash

Settings: Frames to Video from a scratch first frame (generated with the same prompt text as a still, A1a as style reference) · 16:9 · duration 10s · 720p draft, 1080p final · MP4 compressed in code to ≤4MB, audio stripped.

```
An abstract ambient loop, 10 seconds long, in a single unbroken continuous shot with no cuts, on a near-black ink ground, the color #0D0F0D. Sparse small marks fall slowly and steadily downward through darkness like data-motes caught in faint light: tiny phosphor-green dots, short glowing strokes, and small abstract glyph-like shapes made of simple square and bracket geometry that are unreadable and never form letters, words, numbers, or code. The marks are scattered wide and thin across the darkness at different depths; nearer marks are slightly larger and brighter, in phosphor green the color #4DFF96, and farther marks fade to dim green ghostwork in a thin depth haze. A rare mark brightens briefly as it falls, like a signal passing through. Lighting: the marks themselves are the only light, each with a faint restrained green glow and no lens bloom, and everything else is deep soft black that keeps detail rather than crushing. Camera: locked and static, no movement, no zoom, no cuts; all motion belongs to the falling marks, slow and even, about the pace of dust settling in still air, and the pattern ends in the same visual state it began with, so the clip loops without a visible seam. Style: minimalist, quiet, high contrast, hairline detail, subtle 35mm film grain across the frame. Sound: silence; no music, no dialogue, no sound effects. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements anywhere in the frame.
```

How to run: Flow, Omni, Frames to Video; first generate a scratch first frame with Nano Banana Pro (paste this same prompt there as a still, attach A1a as style reference), then upload it with this prompt at 16:9, 10s. Check: at 2x playback speed no mark pops or jumps, the glyph shapes never resolve into readable characters, and the loop point is invisible.

### B1 — CECUREUS cover — Nano Banana Pro

Settings: image generation · 4:5 · image_size 2K · style reference: A1a · exported in code to AVIF/WebP ≤250KB.

```
An abstract architectural still image, 4:5 portrait: a nested series of vault-like geometric forms, like the cross-section of a security architecture, centered on a near-black ink ground, the color #0D0F0D. Four or five nested rectangular layers step inward, each layer a barely-lighter dark surface edged with a hairline stroke of muted paper-gray, paper-white #EDEDE6 at low brightness; the layers read as solid, matte, and architectural, not as glass, with no frosted blur and no glossy reflections. Exactly one seam between two layers glows: a single thin line of phosphor green, the color #4DFF96, with a restrained halo, the way an addition line lights up in a diff. A faint lattice of fine orthogonal lines fills the outermost layer, like a vault door's internal structure. Lighting: only the glowing seam and the faint edge strokes emit light; shadows are soft and keep detail rather than crushing to pure black. Style: minimalist security-as-architecture, hairline linework, high contrast with restrained glow and no lens bloom, subtle 35mm film grain over the whole frame. Composition: centered and symmetrical, calm, generous darkness on all sides so the form still reads at a small card size. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements, no shields, no padlocks, no glassmorphism.
```

How to run: Nano Banana Pro, text-to-image with A1a attached as a style reference, 4:5 at 2K. Check: exactly one glowing seam, matte non-glass surfaces, and the nested form still legible at 500px card width.

### B2 — pandas cover — Nano Banana Pro

Settings: image generation · 4:5 · image_size 2K · style references: A1a + B1 · exported in code to AVIF/WebP ≤250KB.

```
An abstract still image, 4:5 portrait: a loose drifting grid of empty rectangular cells, like a data frame seen as architecture, on a near-black ink ground, the color #0D0F0D. A few dozen thin-stroked rectangles of different sizes tile the frame loosely, slightly rotated and offset from a strict grid as if captured mid-drift, each cell an empty outline in muted paper-gray, paper-white #EDEDE6 at low brightness; none of the cells contain anything. Exactly one cell, near the golden-ratio point of the composition, is filled with a soft phosphor-green glow, the color #4DFF96, and its outline is a clean bright hairline: the fixed cell, one corrected value in a drifting table. A faint depth haze dims the cells toward the frame edges. Lighting: the fixed cell is the brightest light in the frame, a restrained glow with no lens bloom; everything else falls to soft black that keeps detail. Style: minimalist data abstraction, hairline linework, high contrast, subtle 35mm film grain over the whole frame. Composition: off-center balance with generous darkness, readable at a small card size. No text, no letters, no numbers, no digits, no logos, no watermarks, no user-interface elements, no charts with axes.
```

How to run: Nano Banana Pro, text-to-image with A1a and the approved B1 as style references, 4:5 at 2K. Check: no digits anywhere (empty cells only), exactly one lit cell, grid reads as drift not as spreadsheet.

### B3 — wgsl-analyzer cover — Nano Banana Pro

Settings: image generation · 4:5 · image_size 2K · style references: A1a + B2 · exported in code to AVIF/WebP ≤250KB.

```
An abstract still image, 4:5 portrait: a rising lattice of sculptural brackets and token strokes, grammar turned into architecture, on a near-black ink ground, the color #0D0F0D. Large thin-stroked angle brackets, square braces, and short horizontal token strokes, built from hairline phosphor-green lines the color #4DFF96, climb the frame in a loose syntax-like rhythm: some brackets nest inside others, and a few strokes connect them like a parse tree drawn as scaffolding. The shapes are big, abstract, and architectural, purely geometric sculpture; they never combine into readable words, code, formulas, or sentences. A depth haze fades the upper reaches of the lattice into dim green ghostwork, and one bracket near the center glows brighter than the rest, like the token a parser finally accepts. Lighting: the glowing strokes are the only light source, restrained, with no lens bloom; shadows stay soft and keep detail rather than crushing to pure black. Style: minimalist language-tooling abstraction, hairline linework, high contrast, subtle 35mm film grain over the whole frame. Composition: slightly off-center with ascending energy, generous darkness at the margins, readable at a small card size. No readable text, no words, no numbers, no logos, no watermarks, no user-interface elements, no syntax-highlighting colors.
```

How to run: Nano Banana Pro, text-to-image with A1a and the approved B2 as style references, 4:5 at 2K. Check: no bracket cluster accidentally spells a word or a code fragment; shapes read as sculpture, not as a code screenshot.

### B4 — PyRIT cover (red-led) — Nano Banana Pro

Settings: image generation · 4:5 · image_size 2K · style references: A1a + B3 · exported in code to AVIF/WebP ≤250KB.

```
An abstract still image, 4:5 portrait: sparse adversarial mark-making in red on a near-black ink ground, the color #0D0F0D. A handful of rough, confident marks in deletion red, the color #FF5C5C, cross the darkness: one long horizontal strike with a slightly smeared tail, a tight cluster of short cross-hatched strokes like a failed static-analysis scan, and a few small sharp ticks scattered wide. The marks sit over a faint paper-gray under-drawing, paper-white #EDEDE6 at very low brightness, like the ghost of a diagram someone attacked. Red is the only color in the frame; there is no green, no purple, no blue anywhere. Texture: dry, gritty strokes, like marker dragged on matte black paper, with subtle 35mm film grain across the whole frame. Lighting: flat and low; the red carries its own faint restrained glow with no lens bloom, and the blacks stay soft and keep detail. Style: minimalist adversarial texture, security-testing rendered as mark-making, high contrast. Composition: the marks live in the upper left and mid right, with large quiet darkness elsewhere, readable at a small card size. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements, no shields.
```

How to run: Nano Banana Pro, text-to-image with A1a and the approved B3 attached as style references for structure only, 4:5 at 2K — the prompt's color sentences must win over the green references. Check: zero green and zero purple pixels; if any green survives, send the follow-up edit "remove all green from this image, red only."

### C1 — OG image (only asset that renders text) — Nano Banana Pro

Settings: image generation · 16:9 · image_size 2K · style reference: A1a · center-cropped in code to exactly 1200x630.

```
An open-graph still image, 16:9 landscape, in a dark minimal editorial style: the background is a near-black ink ground, the color #0D0F0D, carrying a very faint field of thin topographic contour lines glowing dimly in phosphor green, the color #4DFF96, drifting across the lower third of the frame, with subtle 35mm film grain over the whole image. In the upper-left third, set flush left, the headline reads exactly: "a12san — fixes go upstream." Render this headline in a characterful high-contrast serif, paper-white the color #EDEDE6, large and confident, with tight correct kerning and every character, em-dash, and period exactly as written, no misspelling. Below the headline, flush left, one thin horizontal rule in phosphor green, the color #4DFF96, separates the headline from three small proof lines in a plain monospace font, muted gray the color #8A9088, stacked one per line, reading exactly: "22 patches merged upstream · pandas · jq · PyRIT" and "one security product shipped" and "every claim links to its proof". No other text appears anywhere in the image: no letters, no numbers, no logos, no watermarks, no user-interface elements, no browser chrome, no buttons.
```

How to run: Nano Banana Pro, text-to-image with A1a as a style reference, 16:9 at 2K (background must stay quiet behind the type). Check every character of all four strings against the source before shipping, then center-crop the square-pixel export to 1200x630 in code.

### E1 — Grain tiles (8–10 variants) — Nano Banana Pro

Settings: image generation · 1:1 · image_size 1K · no references · 8–10 independent runs of the same prompt · downscaled in code to 512x512 PNG.

```
A seamless monochrome film-grain texture tile, 1:1 square: dense, fine, evenly distributed analog film grain, like silver-halide noise on exposed 35mm film stock, in pure grayscale with no color cast. The grain is uniform in density and scale across the entire frame, with a mid-gray average tone; individual specks are small and sharp, with no clumping, no blotches, no vignette, no shapes, no pattern, and no directional streaks. The noise pattern matches at all four edges, so the tile repeats in a 2x2 grid with no visible seam. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, plain text-to-image, 1:1 at 1K; run the same prompt 8–10 separate times — no seed control exists, so each run varies naturally, which is exactly what the 8–10 static grain variants need. Check each candidate by tiling it 2x2; if an edge seam shows, mirror the tile horizontally in code rather than regenerating.

## QA checklist for the batch

1. **One world.** Lay all stills side by side on the #0D0F0D ground: same ink value, same green (mint-bright #4DFF96 family, never teal, never yellow-green), same grain weight. Any asset that reads as "from a different generator" gets a follow-up edit pass, not a place in the batch.
2. **No text artifacts except C1.** Zoom to 300% on all four corners of every image and spot-check video frames; hallucinated glyphs most often appear in A2's falling marks and B2's cells. C1's four strings are checked character by character against the prompt.
3. **Loop-ability.** Play A1 and A2 at 200% speed and watch the loop point; frame-compare first and last frames; scrub for hidden cuts. A cut inside a "loop" fails the asset. Residual seams get the 0.4s post crossfade during compression.
4. **Grain is alive.** In videos, grain must move per-frame (baked-in static grain reads as a bug); in E1, the 8–10 variants must differ from each other, and each must tile without a seam.
5. **Dark values not crushed.** Sample shadows with a color picker: grounds sit near #0D0F0D, never pure #000; valley and ground detail stays visible; test on an OLED screen before sign-off.
6. **Green not neon-slop.** The glow stays restrained: hairline brightness, no lens bloom, no haze wash; the accent reads as phosphor terminal light, not as a cyberpunk gradient.
7. **No glassmorphism, no purple.** No frosted-blur surfaces (B1's vault is matte), no glossy UI panels, and zero purple/indigo/violet pixels anywhere in the batch; B4 is the only red-led asset and contains no green.
8. **Compositional survival.** Covers read at ~500px card width with text over them; A1 remains legible behind the hero at reduced opacity; A2 stays quieter than the ledger table it sits behind.
9. **File budgets.** A1 ≤6MB, A2 ≤4MB (H.264+VP9, audio stripped, muted+playsinline in code), covers ≤250KB each in AVIF/WebP, E1 tiles 512x512, C1 exactly 1200x630.

## Sources

Opened and read during this research, December 2026:

1. https://ai.google.dev/gemini-api/docs/omni — Generate and edit videos with Gemini Omni Flash: capabilities, limitations, prompt guide, extension rules, reference-image limits.
2. https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/ — Gemini Omni 1.2 Flash announcement (Nov 5, 2026): 15s clips, 1s increments, pricing, conversational editing, upscaling workflow.
3. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/ — Omni Flash available in Google Flow (Jun 30, 2026); Nano Banana family overview.
4. https://aistudio.google.com/docs/image-generation — Nano Banana image generation docs: model lineup, 14 reference images, aspect ratios and image sizes, prompting guide and templates.
5. https://aistudio.google.com/docs/models/gemini-3-pro-image — Gemini 3 Pro Image model card: thinking, token limits, 1K/2K/4K output sizes and pricing.
6. https://blog.google/technology/ai/nano-banana-pro/ — Nano Banana Pro announcement: text rendering, 4K, world knowledge, SynthID.
7. https://aistudio.google.com/docs/veo — Veo docs prompt guide: prompt anatomy, audio cues, reference images, first/last frames, extension.
8. https://blog.google/technology/ai/veo-updates-flow/ — Veo 3.1 and Flow updates (Oct 15, 2025): Frames to Video, Ingredients to Video, Extend, audio across features.
9. https://ai.google.dev/gemini-api/docs/video — Video generation overview: Veo 3.1 preview shutdown (Oct 22, 2026), Omni Flash as the API path, Genie 4.
10. https://aistudio.google.com/docs/prompting-strategies — Prompt design strategies hub and links to image/video prompt guides.
11. https://replicate.com/blog/how-to-prompt-nano-banana-pro — Practitioner guide: 14-reference-image consistency, verbatim text adherence, long-prompt precision.
12. https://aistudio.google.com/llms.txt — Documentation index confirming page set and markdown availability.
13. https://hn.algolia.com/api/v1/search?query=gemini+omni+flash — Hacker News search API, used to verify the "Gemini Omni Flash" model name and find the announcement posts.
