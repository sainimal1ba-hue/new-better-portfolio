# AI-ASSET-PROMPTS v2: production prompts for the "threshold at dawn" asset batch

This file replaces v1 in full. The v1 batch (A1/A1a, glowing green topographic contour lines with drifting particles) was generated, inspected, and rejected: it is the most overused "dark tech terrain" trope of the last decade, with no authored idea, meaningless dots, AI-house dust, and screensaver motion (rejection analysis and the rules that follow are in `research/06-hero-art-direction.md`). The v1 tool research (Nano Banana Pro, Gemini Omni 1.2 Flash in Google Flow) was accurate and is carried forward in the Best Practices section; every prompt below is new.

Everything in v2 obeys one law, from the hero census in research/06: **0 of 9 verified award winners run an abstract-only hero. Pick the noun first, then the medium.** Every asset in this batch depicts concrete, checkable objects from the owner's actual life and record (see the facts embedded in `DESIGN-PLAN.md`): a Chennai threshold at dawn, three judge-platform split-flap boards, an Ishihara plate on a lightbox, a monsoon night desk, a price-tag stamp, a needle sewing patches into cloth. No waves, no terrain, no contour lines, no particle fields, no neon glow, anywhere.

## The world (repeated verbatim inside every prompt)

One custom world, nine assets, two tools. These exact phrases repeat inside every prompt; never paraphrase them, paraphrase is how a palette drifts:

- "documentary still-life photography, fixed tripod, one hard practical light source"
- "wet-stone charcoal ground, the color #16191C" (dark blue-grey charcoal, never pure black, never green cast)
- "rice-flour white, the color #F1EDE3, as physical material only, never as a flat background wash"
- "vermillion red, the color #E8502F, reserved for ink, thread, and small accents" (the only loud color; stamps, kumkum, tail-light red)
- "subtle 35mm film grain across the whole frame"
- "off-center composition with quiet negative space reserved for typography"
- The negative block, verbatim: "No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements." (Assets that render short quoted labels add: "No text except the exact quoted strings specified above.")

Palettes drift hex-by-hex in generation, so pair every hex with its verbal anchor, as written above. Post-process nothing; if a take drifts off-world, fix it with a conversational edit, not a re-roll (see Consistency workflow).

## Best practices distilled

### Nano Banana Pro (image generation)

1. Identity: Nano Banana Pro is Gemini 3 Pro Image, the reasoning image model; a thinking pass follows complex instructions, it renders high-fidelity short text, supports 1K/2K/4K output, and watermarks with SynthID. Sources 4-6 at the end of this file.
2. Prompt structure per Google's template: shot type, subject, setting, light, camera angle, lens. This batch adds one rule ahead of all of them from research/06: name the concrete nouns (objects, materials, place, light) before any style words. Noun before render.
3. Aspect ratio and size are request parameters, not prompt magic: set `aspect_ratio` (16:9, 4:5, 1:1) plus `image_size` (1K, 2K, 4K). Defaults are 1:1, so always set both.
4. Reference images: up to 3 style references per run on Pro. This batch chains style references from the anchor still (see Consistency workflow).
5. Text: state the exact string in quotes, its placement, and the treatment. Short quoted strings render word-for-word. Only W1, W2, W3, U1, and C1 render text, and only the strings quoted in their prompts.
6. Exclusions are plain prose at the end of the prompt; there is no negative-prompt parameter.
7. Hands: v2 scenes contain hands (drawing, stamping, sewing). Keep them partial (entering from an edge, sleeve visible, out of shallow focus) and demand imperfection (flour smudges, ink on skin). If fingers read wrong, edit conversationally ("keep the hand, correct the fingers") before re-rolling.
8. Iterate conversationally: follow-ups refine instead of regenerating. Cost reality: roughly $0.134 per 1K/2K image, $0.24 per 4K; reserve 4K for H1a (the anchor and LCP poster) and run everything else at 2K.

### Gemini Omni 1.2 Flash (video, Google Flow)

1. Identity: `gemini-omni-1.2-flash`, GA November 5, 2026; native clips with audio, duration settable 3-15s in 1s steps, 16:9 default (9:16 optional), 720p/1080p/4K with upscale, about $0.07 per second at 720p. Sources 1-3.
2. Single shot must be explicit: write "in a single unbroken continuous shot with no cuts" or Omni builds a multi-shot narrative.
3. No negative-prompt field, no temperature, no seeds: every exclusion goes in the prompt itself.
4. Audio belongs in the prompt. These are background assets: "Sound: silence, with only a barely audible room tone; no music, no dialogue, no sound effects." (W2 is the exception: it may carry a subtle mechanical clack, see its prompt.)
5. Duration and events: research/06's loop grammar. An 8-15s clip must be event-led, not ambient-led: one perceivable event the viewer can name, arriving at roughly 25-40% through, with the settle filling the rest. If nothing happens by second 3, cut the first 3 seconds.
6. Camera restraint: locked tripod, or one sub-5% move. "No camera drift" goes in the prompt verbatim. Continuous drift with no event is the exact A1 failure.
7. Frames to Video: upload a still as the first frame and write that the image is the opening frame whose composition and palette must be preserved. Generate the first frame with Nano Banana Pro (same prompt text, anchor as style reference) when a matching still does not already exist.
8. Multi-turn editing: swap lighting or correct color on an existing clip instead of regenerating; keep clips stored (default) so later turns can edit them.
9. Cost workflow: draft at 720p, fix with a follow-up edit, upscale only the keeper.
10. Loop points: first frame = last frame by construction, or cut on a physical settle beat. H1 intentionally does not loop seamlessly: the site code replays it on viewport re-entry instead (see DESIGN-PLAN.md section 5); W1 and W2 loop by construction.

## Consistency workflow

Chaining, in generation order. Each step feeds the next; do not skip ahead:

1. **H1a, the kolam poster**: no references. This is the world's anchor; nothing may contaminate it. Check it hard (its Check list) before generating anything else.
2. **H1 scratch first frame**: text-to-image using the H1 video prompt as a still, H1a attached as style reference. Working file, not shipped.
3. **H1, the kolam draw video**: Flow, Frames to Video from the scratch first frame, 16:9, 15s, 720p draft, 1080p keeper.
4. **W2 still (split-flap boards)**: H1a as style reference. Then **W2 video** from its own scratch first frame (same prompt as still, H1a as style reference), 16:9, 10s.
5. **W1 still (Ishihara plate)**: H1a + approved W2 still as style references. Optional **W1 video** from a scratch first frame, 16:9, 12s, only after W2's video passes.
6. **W3 (night desk)**: H1a + W1 as style references.
7. **W4 (price stamp)**: H1a + W3 as style references. Vermillion is the only loud color; the reference images supply structure, the prompt supplies color.
8. **U1 (patches, sewn)**: H1a + W4 as style references; stays muted for backdrop duty.
9. **C1 (OG image)**: H1a as style reference; exact quoted strings; background must stay quiet behind the type.
10. **E1 (grain tiles)**: no references, 8-10 independent runs, order-independent; run while the videos generate.

If any take drifts off-world (green cast, neon glow, cream wash, centered composition), fix with one conversational edit naming the world phrase that was lost ("return the ground to wet-stone charcoal #16191C, remove all green"), and only re-roll if the edit fails twice.

## Prompts

### H1a: The kolam poster (anchor still, LCP image) - Nano Banana Pro

Settings: image generation, 16:9, image_size 4K, no reference images, PNG.

```
A documentary still-life photograph, 16:9 landscape, made at first light in Chennai, India, on a fixed tripod with one hard practical light source. Subject: a freshly swept house threshold of dark wet stone, the stone the color of wet-stone charcoal #16191C, still darkened with rinse water, in front of a closed wooden door edge visible at the frame's right. On the threshold lies a complete, freshly drawn kolam: the traditional South Indian threshold drawing made of rice flour, the color #F1EDE3, as physical material only, one continuous looping line woven around a loose grid of small dots, drawn by hand so the line weight varies with pressure and a few dots sit slightly off-grid. A straw broom with worn bristles leans into the frame from the left edge, resting after its work, with a little rice-flour dust trailing off its bristles onto the stone. Out of focus at the far right edge, a small brass oil lamp holds a low warm flame. Lighting: low grey-gold pre-dawn light entering from the right at a raking angle, so the remaining flour lines cast tiny hard shadows and the pools of rinse water catch the sky; the left third of the frame falls into deep soft shadow that keeps its detail, never crushing to pure black; the lamp adds one small warm highlight. Imperfections, all present: a thumb smudge marring one curve of the line, one dot smudged half away, a few stray grains of flour lying off the pattern, an uneven patch of older flour ghost near the door. Camera: fixed tripod, 50mm-equivalent lens, low three-quarter angle looking down the threshold, no perspective distortion, no tilt. Style: documentary editorial photography, honest natural color, subtle 35mm film grain across the whole frame, restrained contrast, no beautification, no studio gloss. Composition: off-center, the kolam's mass sitting right of center, the upper left kept as quiet dark stone and negative space reserved for typography. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, text-to-image, 16:9 at 4K, no references. This file is the hero poster, the no-JS fallback, the video's visual contract, and the og fallback.
Check: line weight varies; dots slightly irregular; shadow detail on the left third; upper-left quiet zone for type; zero green or neon anywhere; the broom and lamp anchor the ritual. Reject and re-roll if the kolam looks like a machine-perfect mandala.

### H1: The kolam being drawn (hero load moment) - Google Flow / Gemini Omni 1.2 Flash

Settings: Frames to Video, first frame = scratch still (generate with the prompt below as a still, H1a as style reference) - 16:9 - 15 seconds - 720p draft, 1080p keeper - MP4, compressed in code to <= 6MB H.264 + VP9, audio stripped, plays once on load then holds the final frame (DESIGN-PLAN.md section 5).

```
A 15-second documentary scene, 16:9, in a single unbroken continuous shot with no cuts, made at first light in Chennai, India. The camera is locked on a tripod and never moves: no pan, no zoom, no drift, no rotation. Subject: a freshly swept house threshold of dark wet stone, the color of wet-stone charcoal #16191C, still darkened with rinse water. The scene begins with the threshold empty and quiet. A hand enters from the lower right edge carrying loose rice flour, the color #F1EDE3, as physical material only, and places a loose grid of small dots onto the stone, slightly irregular, not machine-even. Then the hand draws the kolam: one continuous looping line of rice flour woven around the dots, the line weight varying naturally with the hand's pressure, the pace patient and even, like a practiced daily ritual performed in near-darkness. The line grows stroke by stroke until the full kolam completes and closes its loop. The hand withdraws from the right edge. The final seconds hold still on the complete kolam at rest in the low grey-gold pre-dawn light, the flour lines casting tiny hard shadows on the wet stone, deep soft shadow filling the left third of the frame without crushing to pure black. Lighting: one hard practical light source, the low raking pre-dawn light from the right; a faint warm lamp glow sits far right, out of focus. Imperfections: a thumb smudge near one curve, one dot placed slightly off-grid, a little flour dust settling low over the stone after each stroke, attached to the drawing action, never a floating particle field. Style: documentary editorial photography, honest natural color, subtle 35mm film grain, restrained contrast. Sound: silence, with only a barely audible room tone; no music, no dialogue, no sound effects. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

How to run: Flow, Omni model, Frames to Video with the scratch first frame uploaded, 16:9, 15s, draft 720p, upscale the approved take to 1080p.
Check: one unbroken shot, camera never moves; the drawing reads as one continuous line, not a morphing pattern; hand stays partial and exits cleanly; final frame matches H1a's composition closely; if the line "grows" by morphing rather than being drawn, re-prompt with "the flour falls from the moving fingers, it is never added by itself".

### W2: The split-flap boards (CP Auto-Tracker) - Nano Banana Pro still + Omni video

Still settings: image generation, 4:5, image_size 2K, style reference H1a, exported to AVIF/WebP <= 250KB.

```
A documentary still-life photograph, 4:5 portrait, made under one hard practical light source on a fixed tripod. Subject: three worn Solari-style split-flap display boards of the kind once used in Indian railway stations, mounted side by side high on a dark wall of wet-stone charcoal #16191C painted concrete. Each board carries a small engraved brass plate above it reading exactly, in worn capital letters: "LEETCODE", "CODEFORCES", "ATCODER". The left and right boards show settled four-digit numbers in their chunky flap characters: the left board reads exactly "1542", the right board reads exactly "1204". The center board is caught mid-flip: its flaps are split between two states so the number reads exactly "1537" on the top row and "1582" on the bottom row, the middle row a blur of half-rotated flaps. Wear, all present: dust settled in the flap grooves, chipped paint on the metal frames, one dead half-flap frozen mid-character on the right board, a faint scratch across the left board's glass. A few dust motes hang in the light shaft, attached to the scene, sparse, never a particle field. Lighting: one hard tungsten practical from above left, raking the flap faces so the settled characters read crisp and the mid-flip row catches bright edge light; the wall falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, straight-on low angle looking slightly up at the boards, 50mm-equivalent lens, no distortion. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Composition: off-center, the boards sitting above center, quiet dark wall filling the lower third as negative space reserved for typography. No text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1542", "1204", "1537", "1582". No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, text-to-image with H1a as style reference, 4:5 at 2K.
Check: every quoted string character-exact (the flap font is chunky, this is the highest text-risk asset; edit or re-roll until exact); the mid-flip row must be a mechanical blur, not a smear; zero green or neon.

Video settings: Frames to Video from a scratch first frame (same prompt text as a still, H1a as style reference; boards at rest, all numbers settled) - 16:9 - 10 seconds - 720p draft, 1080p keeper - MP4 <= 4MB, audio stripped.

```
A 10-second documentary scene, 16:9, in a single unbroken continuous shot with no cuts. The camera is locked on a tripod and never moves: no pan, no zoom, no drift. Subject: three worn Solari-style split-flap display boards mounted on a dark concrete wall of wet-stone charcoal #16161C, under one hard tungsten practical light from above left. Small engraved brass plates above the boards read exactly "LEETCODE", "CODEFORCES", "ATCODER". The boards rest at first, settled numbers steady. Then the left board flips its number upward in the staggered clacking rhythm of a mechanical split-flap unit, row by row, each character snapping through half-rotations; the center board follows a beat later; the right board follows last. The new numbers settle: the left board ends on exactly "1582", the center on exactly "1701", the right on exactly "1248". After the flips, the flaps settle and go still, a few dust motes drifting low through the tungsten light shaft, sparse and attached to the scene, never a particle field, and the last flap of the left board gives one final small settle twitch. Wear and dust on the frames throughout; deep soft shadow keeps detail, never pure black. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Sound: only the soft mechanical clack of the flaps, quiet and close, no music, no dialogue. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1582", "1701", "1248", no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

How to run: Flow, Omni, Frames to Video, 16:9, 10s. The loop point is the settle beat: the video ends on stillness matching its first frame's rest state; the site code may cut back to the start on the settle.
Check: flips read mechanical (row-by-row snapping, never morphing digits); quoted strings character-exact; camera locked.

### W1: Ishihara at dawn (AccessAudit) - Nano Banana Pro still, optional Omni video

Still settings: image generation, 4:5, image_size 2K, style references H1a + approved W2 still, AVIF/WebP <= 250KB.

```
A documentary still-life photograph, 4:5 portrait, made on a study desk at first light, fixed tripod, two light sources with one dominant: the white glow of a small lightbox from below, and a weak warm desk lamp from above. Subject: a printed Ishihara color-vision test plate lying on the lightbox at the desk's edge, shot in macro. The plate is a circle of densely packed colored dots in muted reds, oranges, greens, and browns on a pale ground, and the dots form one clearly readable number: "74". A rectangular color filter gel has been slid halfway across the plate, held by a hand entering from the right edge; where the gel covers the plate, the number dissolves into the dot field, the pattern a color-blind viewer sees; at the gel's hard edge the number is half present and half dissolved. The gel carries a thumbprint at its corner and a fine scratch. Paper grain and slight dot misregistration are visible on the plate. In the blurred foreground: the corner of a spiral notebook and a pencil with tooth marks; a pencil shaving lies on the desk. Desk surface is dark, the color of wet-stone charcoal #16191C, with one old coffee ring. Lighting: the lightbox makes the plate glow softly from beneath, the desk lamp rakes from above leaving deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, macro lens, straight-down three-quarter angle, 50mm-equivalent framing, shallow but honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast, clinical subject treated warmly as a student's own tool. Composition: off-center, the plate sitting right of center, the blurred desk foreground filling the lower left as quiet negative space reserved for typography. No text except the exact quoted string "74" formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, text-to-image with H1a and approved W2 as style references, 4:5 at 2K.
Check: the number 74 reads unambiguously through the unfiltered half (regenerate until it does; wrong plate numbers are the classic failure here); the gel boundary is a hard edge; dot field stays dense and paper-like, never a floating-dot pattern; hand partial only.

Optional video settings (second priority, generate only after W2's video passes): Frames to Video from a scratch first frame (plate at rest, gel fully out of frame at the right edge) - 16:9 - 12 seconds - 720p draft - MP4 <= 4MB.

```
A 12-second documentary macro scene, 16:9, in a single unbroken continuous shot with no cuts. The camera is locked on a tripod and never moves. Subject: a printed Ishihara color-vision test plate lying on a small lightbox on a dark desk, densely packed muted colored dots forming the readable number "74". A hand holds a rectangular color filter gel just outside the frame's right edge. The gel slides slowly and steadily across the plate; as it passes, the number dissolves into the dot field and re-forms as the pattern a color-blind viewer sees; the boundary stays a hard edge. The gel pauses covering the plate, holding the filtered view while the hand's shadow trembles almost imperceptibly. Then the gel slides back out to the right until it fully leaves the frame, and the number returns to full legibility; the plate rests exactly as it began. Lighting: lightbox glow from below, weak warm desk lamp from above, deep soft shadow keeping detail. Style: documentary editorial macro photography, honest muted color, subtle 35mm film grain. Sound: silence, with only a barely audible room tone; no music, no dialogue. No text except the exact quoted string "74" formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

How to run: Flow, Omni, Frames to Video, 16:9, 12s. Loops by construction: gel fully out of frame at both first and last frame.
Check: the dissolve happens at the gel's edge, never a whole-plate color fade; loop point invisible at 2x speed.

### W3: The night desk, monsoon (CecureUs internship) - Nano Banana Pro

Settings: image generation, 4:5, image_size 2K, style references H1a + W1, AVIF/WebP <= 250KB.

```
A documentary still-life photograph, 4:5 portrait, made at night during the Chennai monsoon on a fixed tripod with one hard practical light source: a warm table lamp at the left. Subject: a real student's desk seen from directly above. On the dark desk, the color of wet-stone charcoal #16161C: a steel davara-tumbler set of filter coffee, the tumbler half full, thin steam rising and caught by the lamp light; a mechanical keyboard with one visibly worn keycap; a spiral notebook lying open, its page ruled with three hand-drawn columns of small dated numbers, the column heads written in tiny capitals as exactly "LC", "CF", "AC"; a smartphone lying face-up near the top right, its screen lit with an incoming message, the glow slightly overexposed so it reads as light and its interface is not legible; a chewed pen cap; one old coffee ring on the desk; a dog-eared corner on the notebook page. At the frame's top edge, blurred, a window with rain crawling down the outside of the glass, the grey night beyond. A ceiling fan's soft shadow band crosses the desk. Lighting: the warm lamp rakes from the left, the phone adds one cool rectangle of light, the window adds faint grey fill; everything else falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, directly overhead, 35mm-equivalent framing, honest depth of field. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast, lived-in and unstyled, no studio gloss. Composition: off-center, the tumbler and notebook dominating the lower half, the lit phone sitting upper right, quiet dark desk filling the upper left as negative space reserved for typography. No text except the tiny column heads exactly "LC", "CF", "AC", and the phone screen stays an unreadable glow with no legible interface. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, text-to-image with H1a and approved W1 as style references, 4:5 at 2K.
Check: the phone reads as light, not as a rendered messaging app; steam visible but subtle; three column heads legible and nothing else on the page.

### W4: The price stamp (Decision Engine CRM) - Nano Banana Pro

Settings: image generation, 4:5, image_size 2K, style references H1a + W3, AVIF/WebP <= 250KB.

```
A documentary still-life photograph, 4:5 portrait, made on a worn wooden workbench under one hard practical light source: a single warm bulb above left, fixed tripod. Subject: a small stack of blank paper price tags with string ties, and a wooden-handled rubber stamp pressed down onto the top tag by a hand entering from the lower right, its sleeve in frame. The stamp face has just landed, and vermillion red ink, the color #E8502F, is spreading into the paper fiber of the top tag, the impression a bold simple glyph: a solid rounded diamond with a short vertical bar through it, slightly off-true from a perfect alignment. Ink has smudged onto the wooden handle's base and one fingerprint of red sits on the workbench beside the stack. The second tag beneath peeks out at a slight rotation. A spare tag lies at the frame's left with its string coiled. The workbench is dark and worn, the color of wet-stone charcoal #16161C in this light, with old knife marks. Lighting: the bulb rakes from above left, making the fresh ink glossy and the paper toothy; deep soft shadow fills the lower right, keeping detail, never pure black. Camera: fixed tripod, straight-down overhead macro framing, 50mm-equivalent, honest depth of field. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Vermillion is the only saturated color in the frame. Composition: off-center, the stamp action sitting right of center, the quiet dark bench filling the upper left as negative space reserved for typography. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus.
```

How to run: Nano Banana Pro, text-to-image with H1a and approved W3 as style references, 4:5 at 2K.
Check: the glyph is a simple geometric mark, never an attempt at letters; ink reads wet and physical; hand partial with sleeve; zero green.

### U1: Patches, sewn (the upstream ledger backdrop) - Nano Banana Pro

Settings: image generation, 16:9, image_size 2K, style references H1a + W4, AVIF/WebP <= 400KB (backdrop duty, will sit behind a dark overlay at low opacity).

```
A documentary still-life photograph, 16:9 landscape, made on a worn wooden table beside a window in low morning light, fixed tripod, one hard practical light source raking from the right. Subject: a rectangle of handloom cotton fabric in undyed off-white, the color of rice-flour #F1EDE3 as physical material only, lying on the dark table, the color of wet-stone charcoal #16161C. A tailor's needle pulls waxed vermillion thread, the color #E8502F, through the fabric in a row of slightly uneven stitches, mid-stitch, thread tension visible in one raised loop. Beside the fabric, a small stack of woven garment labels is pinned to the fabric edge; two labels lie legible, printed in simple lowercase as exactly "pandas" and "ray"; the others stay blank or turned away. A brass thimble sits near the stack; a spool of vermillion thread and small scissors rest at the frame's right edge, out of focus; a length of thread lies loose on the table, kinked from use. Imperfections, all present: one stitch skipped, a pin bent, the fabric edge slightly frayed, thread fibers caught on the table's grain. Lighting: low raking window light from the right, the stitches casting tiny hard shadows; the left half of the frame falls into deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, low three-quarter macro angle, 50mm-equivalent, honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast, quiet. Composition: off-center, the sewing action right of center, the dark quiet half of the table filling the left as negative space reserved for typography. No text except the exact quoted lowercase strings "pandas" and "ray" on the two labels. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the two quoted labels, no watermarks, no user-interface elements.
```

How to run: Nano Banana Pro, text-to-image with H1a and approved W4 as style references, 16:9 at 2K.
Check: labels character-exact, lowercase; stays quiet enough to sit behind text at 20-30% opacity over a dark overlay; vermillion stays a thread, never a wash.

### C1: OG image (the only asset with full text) - Nano Banana Pro

Settings: image generation, 16:9, image_size 2K, style reference H1a, center-cropped in code to exactly 1200x630.

```
An open-graph still image, 16:9 landscape, in a dark documentary editorial style. The background is a quiet ground of wet-stone charcoal #16161C carrying, across the lower third only, a very faint half-swept kolam: a loose grid of small pale dots with one thin looping rice-flour line, the color #F1EDE3, at low contrast, dark enough to never interfere with text above, with subtle 35mm film grain across the whole image. In the upper left, set flush left, the wordmark reads exactly: "SAINIMAL". Render it in a characterful high-contrast serif, paper white the color #F1EDE3, large and confident, tight correct kerning, every character exactly as written. Directly below it, flush left, one thin horizontal rule in vermillion red, the color #E8502F. Below the rule, three small lines in a plain monospace font, muted steel gray the color #8A939B, stacked one per line, reading exactly: "engineer. chennai." and "22 patches merged upstream." and "every claim links to its proof." No other text appears anywhere in the image: no other letters, no numbers, no logos, no watermarks, no user-interface elements, no browser chrome, no buttons. The background stays quiet behind the type; no waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition.
```

How to run: Nano Banana Pro, text-to-image with H1a as style reference, 16:9 at 2K. Check every character of all five strings against this file before shipping, then center-crop to 1200x630 in code.

### E1: Grain tiles (8-10 variants) - Nano Banana Pro

Settings: image generation, 1:1, image_size 1K, no references, 8-10 independent runs of the same prompt, downscaled in code to 512x512 PNG.

```
A seamless monochrome film-grain texture tile, 1:1 square: dense, fine, evenly distributed analog film grain, like silver-halide noise on exposed 35mm film stock, in pure grayscale with no color cast. The grain is uniform in density and scale across the entire frame, with a mid-gray average tone; individual specks are small and sharp, with no clumping, no blotches, no vignette, no shapes, no pattern, and no directional streaks. The noise pattern matches at all four edges, so the tile repeats in a 2x2 grid with no visible seam. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

How to run: unchanged from v1, which passed QA. Run 8-10 separate times; no seed control exists, each run varies naturally. Tile each candidate 2x2; if an edge seam shows, mirror horizontally in code rather than regenerating.

## QA checklist for the batch (gate every asset before the owner sees it)

1. **Noun check.** Name every object in the frame; each must map to a fact in DESIGN-PLAN.md (the three judges, the WhatsApp integration, the 22 merged PRs, the WCAG auditing, the Chennai threshold). If any object could caption any developer's portfolio, regenerate.
2. **Ten-match test.** Reject any asset stacking three or more defaults: centered composition, single unmodulated hue, uniform soft texture, no material contrast, no event (videos), no checkable fact. This is the exact failure mode of the rejected v1 batch.
3. **World check.** All stills side by side on the #16161C ground: same charcoal, same flour white as material, vermillion only where the prompt allows it, same grain weight, one lens family. Any asset that reads "from a different generator" gets a conversational edit, not a place in the batch.
4. **Text discipline.** Zoom to 300% on all four corners of every image and spot-check video frames. Allowed text only: W1's "74", W2's quoted labels and numbers, W3's "LC CF AC", U1's "pandas" and "ray", C1's five strings, each character-exact. Everything else must be glyph-free.
5. **Hands.** Every hand partial (edge-entering, sleeve, or shallow focus). If fingers read wrong, one conversational correction, then re-roll. Never ship a hand the eye snags on.
6. **Event and loop.** Videos: name the event and its timestamp; confirm it happens; confirm the loop mechanism (W1 gel fully out both ends; W2 settle beat; H1 holds final frame, code handles replay). Play at 2x and watch the loop point. A cut inside a "loop" fails the asset.
7. **Camera.** Locked. Scrub every video for hidden pans or zooms; any drift fails the asset (the A1 diagnosis was "screensaver").
8. **Dark values.** Sample shadows: grounds sit near #16161C, never pure #000; detail stays visible; test on OLED.
9. **No particles, no glow.** Dust only where the prompt allows it, sparse, attached to the scene. Zero neon, zero lens bloom, zero green.
10. **Compositional survival.** Covers read at ~500px card width with text over them; H1a stays legible behind the hero type at reduced opacity; U1 stays quieter than the ledger it sits behind; C1 crops clean to 1200x630.
11. **File budgets.** H1 <= 6MB, W2 video <= 4MB, W1 optional video <= 4MB (all H.264 + VP9, audio stripped, muted + playsinline in code), covers <= 250KB AVIF/WebP, U1 <= 400KB, E1 tiles 512x512, C1 exactly 1200x630.
12. **Fact re-verification before ship.** The judge names, the ratings, "22 patches merged upstream", and the internship claims in any caption must be re-checked against the live GitHub and LinkedIn record on the shipping date. An asset whose captions fail fact-checking fails the batch.

## Sources

Carried from v1 (opened and read, December 2026):

1. https://ai.google.dev/gemini-api/docs/omni - Omni Flash capabilities, durations, reference images, extension rules.
2. https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/ - Omni 1.2 Flash announcement (Nov 5, 2026).
3. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/ - Omni Flash in Google Flow (Jun 30, 2026).
4. https://aistudio.google.com/docs/image-generation - Nano Banana prompting guide, aspect ratios, sizes, references.
5. https://aistudio.google.com/docs/models/gemini-3-pro-image - Gemini 3 Pro Image model card: 1K/2K/4K, pricing, SynthID.
6. https://blog.google/technology/ai/nano-banana-pro/ - Nano Banana Pro announcement: text rendering, 4K.
7. https://aistudio.google.com/docs/veo - Veo prompt anatomy (Omni inherits it).
8. https://blog.google/technology/ai/veo-updates-flow/ - Flow's Frames to Video / Ingredients / Extend.
9. https://replicate.com/blog/how-to-prompt-nano-banana-pro - Practitioner guide: references, text adherence.

New in v2:

10. research/06-hero-art-direction.md - the hero census (0 of 9 winners abstract), the noun-first rule, the loop grammar, and the concept paragraphs these prompts adapt.
11. research/01-ai-slop-vs-human-craft.md - the slop taxonomy the negative blocks encode.
12. The v1 rejection: owner verdict on the generated A1/A1a plus a strict visual critique (the "dark tech terrain" diagnosis), recorded in DESIGN-PLAN.md section 1.
