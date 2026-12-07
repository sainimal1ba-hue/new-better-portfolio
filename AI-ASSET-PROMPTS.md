# AI-ASSET-PROMPTS v2.1: run cards for the "threshold at dawn" batch

v2.1 keeps every v2 prompt and concept, and changes how the file is run:

- Every asset is a run card now. Images say "Image generation", the ratio, the size, the references, then the whole prompt. Videos say "Video generation (Google Flow, Omni Flash 1.2)", the mode (Frames or Ingredients), exactly what to upload as first frame / end frame / ingredients, the duration, then the whole prompt.
- The four stills that exist only as video inputs are first-class prompts with their own IDs (S-H1, S-W2a, S-W2b, S-W1) instead of prose instructions.
- The Flow playbook below was re-learned from the mode documentation (sources 13-17): Frames vs Ingredients, the end-frame rule, the alike-frames rule, the same-image loop.
- The ground hex is unified to #16191C everywhere (five v2 prompts had drifted to #16161C; the site CSS ships #16191C).
- W2's mid-flip numbers now match the video's flip (center board 1537 -> 1701), so the shipped still is the exact freeze-frame of the video's event.

The v1 batch (A1/A1a, glowing green contour lines) stays rejected: the most overused "dark tech terrain" trope of the decade, screensaver motion, no authored idea (rejection analysis in `research/06-hero-art-direction.md`).

Everything still obeys one law, from the hero census in research/06: **0 of 9 verified award winners run an abstract-only hero. Pick the noun first, then the medium.** Every asset here depicts concrete, checkable objects from the owner's actual life and record (facts in `DESIGN-PLAN.md`): a Chennai threshold at dawn, three judge-platform split-flap boards, an Ishihara plate on a lightbox, a monsoon night desk, a price-tag stamp, a needle sewing patches into cloth. No waves, no terrain, no contour lines, no particle fields, no neon glow, anywhere.

No asset in this batch uses Ingredients to Video. All three videos need exact start and end images, so all three use Frames to Video. The Ingredients recipe stays in the playbook for future shots.

## Asset map

| ID | Asset | Type | Ratio / size | Mode | Inputs |
|---|---|---|---|---|---|
| H1a | kolam poster (anchor, LCP) | Image (Nano Banana Pro) | 16:9, 4K | - | no references |
| S-H1 | empty threshold (working still) | Image (Nano Banana Pro) | 16:9, 2K | - | style ref H1a |
| H1 | kolam being drawn | Video (Flow, Omni 1.2) | 16:9, 15s | Frames to Video | first S-H1, end H1a, both required |
| W2 | split-flap boards (card cover) | Image (Nano Banana Pro) | 4:5, 2K | - | style ref H1a |
| S-W2a | boards at rest, old numbers (working still) | Image (Nano Banana Pro) | 16:9, 2K | - | style refs H1a + W2 |
| S-W2b | boards at rest, new numbers (working still) | Image (Nano Banana Pro) | 16:9, 2K | - | style refs H1a + W2 |
| W2 video | the boards flip | Video (Flow, Omni 1.2) | 16:9, 10s | Frames to Video | first S-W2a, end S-W2b, both required |
| W1 | Ishihara plate (card cover) | Image (Nano Banana Pro) | 4:5, 2K | - | refs H1a + W2 |
| S-W1 | plate at rest, gel out (working still) | Image (Nano Banana Pro) | 16:9, 2K | - | refs H1a + W1 |
| W1 video | the gel slide (optional) | Video (Flow, Omni 1.2) | 16:9, 12s | Frames to Video | first = end = S-W1 |
| W3 | monsoon night desk | Image (Nano Banana Pro) | 4:5, 2K | - | refs H1a + W1 |
| W4 | price stamp | Image (Nano Banana Pro) | 4:5, 2K | - | refs H1a + W3 |
| U1 | patches, sewn | Image (Nano Banana Pro) | 16:9, 2K | - | refs H1a + W4 |
| C1 | OG image | Image (Nano Banana Pro) | 16:9, 2K | - | ref H1a |
| E1 | grain tiles, 8-10 runs | Image (Nano Banana Pro) | 1:1, 1K | - | no references |

## Google Flow playbook (video, learned December 2026)

Sources 13-17 at the bottom of this file; sources 1-3 carry the model facts.

**The tool.** Google Flow, model set to Omni Flash 1.2 (the Flow default since November 5, 2026). Frames to Video is web only, not mobile. Clips run 3-10s standard, up to 15s on a paid plan; the API (`gemini-omni-1.2-flash`) takes 3-15s in 1s steps.

**The three input modes.**
1. Text to Video: prompt only. Not used in this batch.
2. Frames to Video: upload a first frame (required) and an end frame (optional). Locks the composition: the clip starts on your image and, if you give the end frame, lands on it. All three videos in this batch use Frames, because every clip must start and end on an exact, checkable image.
3. Ingredients to Video: upload up to 3 reference images (a character, an object, a style). Locks the subject, not the shot: Flow builds a new frame around them and keeps the references recognizable. Not used in this batch; the recipe is below for future shots (for example the same brass lamp or the same hand appearing in a brand-new scene).

**The decision rule.** If you can already picture the exact frame, use Frames. If you can picture the subject but not the shot, use Ingredients. To lock both, generate a still from your ingredients first, then feed that still to Frames as the first frame.

**Frames to Video rules.**
- The end frame is optional in Flow, but in this batch both frames are always given: H1 must land on the poster H1a, W2 must land on the new numbers, W1 loops.
- The two frames must look alike: same camera position, same lighting, same props, only the event state differing. If they differ too much, Flow holds the first look for most of the clip and jumps to the second in the last half-second (a documented failure mode). Every S-* still in this file is written to satisfy this rule.
- Say in the prompt that the uploaded image is the opening frame whose composition and palette must be preserved.
- Seamless loops: upload the same image as first and end frame and write that the first and last frame match exactly. That is W1's loop.
- Joining clips: the last frame of one clip can be the first frame of the next. Not needed here; the site cuts on settle beats instead.

**Ingredients to Video rules (for future shots).**
- Up to 3 reference images. Character and object references on a plain or segmented background; no stray subjects in a style or location reference.
- Give every ingredient a name, call it by that name in the prompt (Flow supports @-mentioning project assets), and state its role: who, what, where.
- The prompt must not contradict the references: describe action, camera, and environment; let the references carry identity.
- Across shots, lock the identity description word for word and change only action, camera, or environment. If identity drifts, cut the reference count and clean the references before re-rolling.

**Prompt anatomy, one card per clip.** Order: shot and camera first, then subject and action, then scene and light, then style, then audio, then exclusions. Write "in a single unbroken continuous shot with no cuts" or Omni builds a multi-shot edit. Locked tripod or one sub-5% move; "no camera drift" verbatim. Audio belongs in the prompt (Omni generates native audio): these are background assets, so the default line is "Sound: silence, with only a barely audible room tone; no music, no dialogue, no sound effects." W2 is the one exception: the flap clack. There is no negative-prompt field and no seed control: every exclusion is prose at the end of the prompt.

**Event grammar (research/06).** An 8-15s clip must be event-led, not ambient-led: one perceivable event the viewer can name, arriving at roughly 25-40% through, with the settle filling the rest. If nothing happens by second 3, cut the first 3 seconds. Continuous drift with no event is the exact A1 failure.

**Workflow and cost.** Draft at 720p. Fix a take with a conversational edit (swap the light, correct color, fix fingers) instead of re-rolling; re-roll only if two edits fail. Upscale only the keeper to 1080p. Keep clips stored in the project so later turns can edit them. Roughly $0.07 per second at 720p.

## Nano Banana Pro playbook (images)

1. Identity: Nano Banana Pro is Gemini 3 Pro Image: a thinking pass follows complex instructions, it renders short quoted text word-for-word, it outputs 1K/2K/4K, and it watermarks with SynthID (sources 4-6).
2. Noun before render: name the concrete objects, materials, place, and light before any style words (the research/06 rule).
3. Structure per Google's template: shot type, subject, setting, light, camera angle, lens.
4. Ratio and size are request parameters, not prompt words: always set both (aspect_ratio plus image_size). Defaults are 1:1, so every card below sets both.
5. Up to 3 reference images per run. This batch chains style references from H1a (see Generation order).
6. Text: quote the exact string, its placement, and its treatment. Only W1, W2, W3, U1, and C1 render text, and only the strings quoted in their prompts.
7. Exclusions are plain prose at the end of the prompt; there is no negative-prompt parameter.
8. Hands stay partial (entering from an edge, sleeve visible, out of shallow focus) and imperfect. Fix fingers with one conversational edit before re-rolling.
9. Iterate conversationally; follow-ups refine instead of regenerating. Cost: about $0.134 per 1K/2K image, $0.24 per 4K. 4K is reserved for H1a; everything else runs at 2K or 1K.

## The world (repeated verbatim inside every prompt)

One custom world, two tools. These exact phrases repeat inside every prompt; never paraphrase them, paraphrase is how a palette drifts:

- "documentary still-life photography, fixed tripod, one hard practical light source"
- "wet-stone charcoal ground, the color #16191C" (dark blue-grey charcoal, never pure black, never green cast)
- "rice-flour white, the color #F1EDE3, as physical material only, never as a flat background wash"
- "vermillion red, the color #E8502F, reserved for ink, thread, and small accents" (the only loud color; stamps, kumkum, tail-light red)
- "subtle 35mm film grain across the whole frame"
- "off-center composition with quiet negative space reserved for typography"
- The negative block, verbatim: "No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements." (Assets that render short quoted labels add: "No text except the exact quoted strings specified above.")

Palettes drift hex-by-hex in generation, so pair every hex with its verbal anchor, as written above. Post-process nothing; if a take drifts off-world, fix it with a conversational edit, not a re-roll.

## Generation order (chaining)

Each step feeds the next; do not skip ahead:

1. **H1a**, the kolam poster: no references. This is the world's anchor; nothing may contaminate it. Check it hard (its Check list) before generating anything else.
2. **S-H1**, the empty-threshold working still: H1a as style reference.
3. **H1 video**: Flow, Frames to Video, first frame S-H1, end frame H1a, 16:9, 15s, 720p draft, 1080p keeper.
4. **W2 still** (split-flap boards): H1a as style reference.
5. **S-W2a and S-W2b**, the boards-at-rest working stills: H1a plus the approved W2 still as style references.
6. **W2 video**: Flow, Frames to Video, first frame S-W2a, end frame S-W2b, 16:9, 10s.
7. **W1 still** (Ishihara plate): H1a plus the approved W2 still as style references.
8. **S-W1**, the plate-at-rest working still: H1a plus the approved W1 still as style references.
9. **W1 video**, optional, only after W2's video passes: Flow, Frames to Video, S-W1 as both first and end frame, 16:9, 12s.
10. **W3** (night desk): H1a plus W1 as style references.
11. **W4** (price stamp): H1a plus W3 as style references. Vermillion is the only loud color; the references supply structure, the prompt supplies color.
12. **U1** (patches, sewn): H1a plus W4 as style references; stays muted for backdrop duty.
13. **C1** (OG image): H1a as style reference; exact quoted strings; background must stay quiet behind the type.
14. **E1** (grain tiles): no references, 8-10 independent runs, order-free; run anytime, for example while the videos generate.

If any take drifts off-world (green cast, neon glow, cream wash, centered composition), fix it with one conversational edit naming the world phrase that was lost ("return the ground to wet-stone charcoal #16191C, remove all green"), and only re-roll if the edit fails twice.

## Prompts

Cards are listed in generation order. Cards marked "working still" never ship; they exist only to be video frames.

### H1a - the kolam poster (anchor still, LCP image)

**Image generation. Ratio 16:9, size 4K. No reference images.**

```
A documentary still-life photograph, 16:9 landscape, made at first light in Chennai, India, on a fixed tripod with one hard practical light source. Subject: a freshly swept house threshold of dark wet stone, the stone the color of wet-stone charcoal #16191C, still darkened with rinse water, in front of a closed wooden door edge visible at the frame's right. On the threshold lies a complete, freshly drawn kolam: the traditional South Indian threshold drawing made of rice flour, the color #F1EDE3, as physical material only, one continuous looping line woven around a loose grid of small dots, drawn by hand so the line weight varies with pressure and a few dots sit slightly off-grid. A straw broom with worn bristles leans into the frame from the left edge, resting after its work, with a little rice-flour dust trailing off its bristles onto the stone. Out of focus at the far right edge, a small brass oil lamp holds a low warm flame. Lighting: low grey-gold pre-dawn light entering from the right at a raking angle, so the remaining flour lines cast tiny hard shadows and the pools of rinse water catch the sky; the left third of the frame falls into deep soft shadow that keeps its detail, never crushing to pure black; the lamp adds one small warm highlight. Imperfections, all present: a thumb smudge marring one curve of the line, one dot smudged half away, a few stray grains of flour lying off the pattern, an uneven patch of older flour ghost near the door. Camera: fixed tripod, 50mm-equivalent lens, low three-quarter angle looking down the threshold, no perspective distortion, no tilt. Style: documentary editorial photography, honest natural color, subtle 35mm film grain across the whole frame, restrained contrast, no beautification, no studio gloss. Composition: off-center, the kolam's mass sitting right of center, the upper left kept as quiet dark stone and negative space reserved for typography. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

Ship as: PNG. This file is the hero poster, the no-JS fallback, the video's visual contract, the og fallback, and the H1 video's end frame.
Check: line weight varies; dots slightly irregular; shadow detail on the left third; upper-left quiet zone for type; zero green or neon anywhere; the broom and lamp anchor the ritual. Reject and re-roll if the kolam looks like a machine-perfect mandala.

### S-H1 - the empty threshold (working still, H1's first frame)

**Image generation. Ratio 16:9, size 2K. Style reference: H1a.**

```
A documentary still-life photograph, 16:9 landscape, made at first light in Chennai, India, on a fixed tripod with one hard practical light source. Subject: a freshly swept house threshold of dark wet stone, the stone the color of wet-stone charcoal #16191C, still darkened with rinse water, in front of a closed wooden door edge visible at the frame's right. The threshold is completely empty in this frame: no kolam, no dots, no rice flour anywhere on the stone, only a faint uneven patch of older flour ghost near the door. This is the same scene as the attached style reference, one step earlier in time: the same straw broom with worn bristles leans into the frame from the left edge, resting after its work, a little rice-flour dust trailing off its bristles onto the stone; the same small brass oil lamp holds a low warm flame out of focus at the far right edge. Match the attached reference's exact camera position, framing, palette, and light. Lighting: low grey-gold pre-dawn light entering from the right at a raking angle, the pools of rinse water catching the sky; the left third of the frame falls into deep soft shadow that keeps its detail, never crushing to pure black; the lamp adds one small warm highlight. Camera: fixed tripod, 50mm-equivalent lens, low three-quarter angle looking down the threshold, no perspective distortion, no tilt. Style: documentary editorial photography, honest natural color, subtle 35mm film grain across the whole frame, restrained contrast, no beautification, no studio gloss. Composition: off-center, the empty threshold sitting right of center, the upper left kept as quiet dark stone and negative space reserved for typography. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

Working file, never ships. Exists only to be H1's first frame, so it must match H1a in camera, light, and props, with the kolam absent.
Check: no kolam, no dots, no flour on the stone (the single hardest thing: if any white pattern appears, re-roll or edit it out); broom and lamp in the same positions as H1a; left-third shadow detail holds.

### H1 - the kolam being drawn (hero load moment)

**Video generation. Google Flow, model Omni Flash 1.2. Mode: Frames to Video.**

- First frame: S-H1, the empty threshold (prompt above). Required.
- End frame: H1a, the finished kolam poster. Required.
- Both frames must be given: yes. The clip has to land exactly on the poster, because the site holds the final frame on load (DESIGN-PLAN.md section 5).
- Duration: 15s, 16:9 (15s needs a paid Flow plan; the API takes 3-15s in 1s steps). Draft at 720p, upscale the keeper to 1080p.
- Run it on the Flow website: Frames to Video is web only.

```
A 15-second documentary scene, 16:9, in a single unbroken continuous shot with no cuts, made at first light in Chennai, India. The uploaded opening frame is the exact first frame of this clip; preserve its composition, framing, and palette throughout. The clip must end on the uploaded end frame: the complete kolam exactly as drawn there, at rest. The camera is locked on a tripod and never moves: no pan, no zoom, no drift, no rotation. Subject: a freshly swept house threshold of dark wet stone, the color of wet-stone charcoal #16191C, still darkened with rinse water. The scene begins with the threshold empty and quiet. A hand enters from the lower right edge carrying loose rice flour, the color #F1EDE3, as physical material only, and places a loose grid of small dots onto the stone, slightly irregular, not machine-even. Then the hand draws the kolam: one continuous looping line of rice flour woven around the dots, the line weight varying naturally with the hand's pressure, the pace patient and even, like a practiced daily ritual performed in near-darkness. The line grows stroke by stroke until the full kolam completes and closes its loop. The hand withdraws from the right edge. The final seconds hold still on the complete kolam at rest in the low grey-gold pre-dawn light, the flour lines casting tiny hard shadows on the wet stone, deep soft shadow filling the left third of the frame without crushing to pure black. Lighting: one hard practical light source, the low raking pre-dawn light from the right; a faint warm lamp glow sits far right, out of focus. Imperfections: a thumb smudge near one curve, one dot placed slightly off-grid, a little flour dust settling low over the stone after each stroke, attached to the drawing action, never a floating particle field. Style: documentary editorial photography, honest natural color, subtle 35mm film grain, restrained contrast. Sound: silence, with only a barely audible room tone; no music, no dialogue, no sound effects. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

Ship as: MP4 <= 6MB, H.264 + VP9, audio stripped, muted + playsinline; plays once on load then holds the final frame (the code handles replay on viewport re-entry; the clip does not loop seamlessly by design).
Check: one unbroken shot, camera never moves; the drawing reads as one continuous line, not a morphing pattern; hand stays partial and exits cleanly; the final frame matches H1a's composition closely. If the line "grows" by morphing rather than being drawn, re-prompt with "the flour falls from the moving fingers, it is never added by itself".

### W2 - the split-flap boards (card cover, CP Auto-Tracker)

**Image generation. Ratio 4:5, size 2K. Style reference: H1a.**

```
A documentary still-life photograph, 4:5 portrait, made under one hard practical light source on a fixed tripod. Subject: three worn Solari-style split-flap display boards of the kind once used in Indian railway stations, mounted side by side high on a dark wall of wet-stone charcoal #16191C painted concrete. Each board carries a small engraved brass plate above it reading exactly, in worn capital letters: "LEETCODE", "CODEFORCES", "ATCODER". The left and right boards show settled four-digit numbers in their chunky flap characters: the left board reads exactly "1542", the right board reads exactly "1204". The center board is caught mid-flip: its flaps are split between two states so the number reads exactly "1537" on the top row and "1701" on the bottom row, the middle row a blur of half-rotated flaps. Wear, all present: dust settled in the flap grooves, chipped paint on the metal frames, one dead half-flap frozen mid-character on the right board, a faint scratch across the left board's glass. A few dust motes hang in the light shaft, attached to the scene, sparse, never a particle field. Lighting: one hard tungsten practical from above left, raking the flap faces so the settled characters read crisp and the mid-flip row catches bright edge light; the wall falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, straight-on low angle looking slightly up at the boards, 50mm-equivalent lens, no distortion. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Composition: off-center, the boards sitting above center, quiet dark wall filling the lower third as negative space reserved for typography. No text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1542", "1204", "1537", "1701". No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

Ship as: AVIF/WebP <= 250KB. The mid-flip numbers are the freeze-frame of the W2 video's event (center board flipping 1537 -> 1701).
Check: every quoted string character-exact (the flap font is chunky, this is the highest text-risk asset; edit or re-roll until exact); the mid-flip row must be a mechanical blur, not a smear; zero green or neon.

### S-W2a - the boards at rest, old numbers (working still, W2 video's first frame)

**Image generation. Ratio 16:9, size 2K. Style references: H1a + approved W2 still.**

```
A documentary still-life photograph, 16:9 landscape, made under one hard practical light source on a fixed tripod. Subject: three worn Solari-style split-flap display boards of the kind once used in Indian railway stations, mounted side by side high on a dark wall of wet-stone charcoal #16191C painted concrete. Small engraved brass plates above the boards read exactly, in worn capital letters: "LEETCODE", "CODEFORCES", "ATCODER". All three boards are at rest, every flap settled, no blur, no mid-flip anywhere: the left board reads exactly "1542", the center board reads exactly "1537", the right board reads exactly "1204". The boards match the attached reference exactly: same design, same wear, dust settled in the flap grooves, chipped paint on the metal frames, one dead half-flap frozen mid-character on the right board, a faint scratch across the left board's glass. Lighting: one hard tungsten practical from above left, raking the flap faces so the settled characters read crisp; the wall falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, straight-on low angle looking slightly up at the boards, 50mm-equivalent lens, no distortion. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Composition: off-center, the boards sitting above center, quiet dark wall filling the lower third as negative space reserved for typography. No text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1542", "1537", "1204". No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

Working file, never ships. Exists only to be the W2 video's first frame.
Check: no mid-flip blur anywhere; the three numbers character-exact; boards, wear, light, and camera identical to S-W2b (generate the two stills back to back and compare side by side).

### S-W2b - the boards at rest, new numbers (working still, W2 video's end frame)

**Image generation. Ratio 16:9, size 2K. Style references: H1a + approved W2 still.**

```
A documentary still-life photograph, 16:9 landscape, made under one hard practical light source on a fixed tripod. Subject: three worn Solari-style split-flap display boards of the kind once used in Indian railway stations, mounted side by side high on a dark wall of wet-stone charcoal #16191C painted concrete. Small engraved brass plates above the boards read exactly, in worn capital letters: "LEETCODE", "CODEFORCES", "ATCODER". All three boards are at rest, every flap settled, no blur, no mid-flip anywhere: the left board reads exactly "1582", the center board reads exactly "1701", the right board reads exactly "1248". Apart from the numbers, this frame is identical to its companion opening frame: same boards, same wear (dust settled in the flap grooves, chipped paint on the metal frames, one dead half-flap frozen mid-character on the right board, a faint scratch across the left board's glass), same light, same camera. Lighting: one hard tungsten practical from above left, raking the flap faces so the settled characters read crisp; the wall falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, straight-on low angle looking slightly up at the boards, 50mm-equivalent lens, no distortion. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Composition: off-center, the boards sitting above center, quiet dark wall filling the lower third as negative space reserved for typography. No text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1582", "1701", "1248". No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

Working file, never ships. Exists only to be the W2 video's end frame.
Check: no mid-flip blur; the three new numbers character-exact; camera, light, and wear identical to S-W2a. If the two stills disagree anywhere except the numbers, regenerate the weaker one.

### W2 video - the boards flip (CP Auto-Tracker)

**Video generation. Google Flow, model Omni Flash 1.2. Mode: Frames to Video.**

- First frame: S-W2a, boards at rest, old numbers 1542 / 1537 / 1204. Required.
- End frame: S-W2b, the same boards at rest, new numbers 1582 / 1701 / 1248. Required.
- Both frames must be given: yes. The two stills share camera, light, and wear; only the numbers differ, which satisfies Flow's alike-frames rule.
- Duration: 10s, 16:9. Draft at 720p, upscale the keeper to 1080p.

```
A 10-second documentary scene, 16:9, in a single unbroken continuous shot with no cuts. The uploaded opening frame is the exact first frame of this clip; preserve its composition, framing, and palette throughout, and end the clip on the uploaded end frame: the same three boards at rest with the new numbers exactly as shown. The camera is locked on a tripod and never moves: no pan, no zoom, no drift. Subject: three worn Solari-style split-flap display boards mounted on a dark concrete wall of wet-stone charcoal #16191C, under one hard tungsten practical light from above left. Small engraved brass plates above the boards read exactly "LEETCODE", "CODEFORCES", "ATCODER". The boards rest at first, settled numbers steady: the left board reads exactly "1542", the center "1537", the right "1204". Then the left board flips its number upward in the staggered clacking rhythm of a mechanical split-flap unit, row by row, each character snapping through half-rotations; the center board follows a beat later; the right board follows last. The new numbers settle: the left board ends on exactly "1582", the center on exactly "1701", the right on exactly "1248". After the flips, the flaps settle and go still, a few dust motes drifting low through the tungsten light shaft, sparse and attached to the scene, never a particle field, and the last flap of the left board gives one final small settle twitch. Wear and dust on the frames throughout; deep soft shadow keeps detail, never pure black. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Sound: only the soft mechanical clack of the flaps, quiet and close, no music, no dialogue. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no text except the exact quoted strings "LEETCODE", "CODEFORCES", "ATCODER", "1542", "1537", "1204", "1582", "1701", "1248", no logos other than the quoted engraved plates, no watermarks, no user-interface elements.
```

Ship as: MP4 <= 4MB, H.264 + VP9, audio stripped. The loop point is the settle beat: the clip ends on stillness matching its end frame's rest state; the site may cut back to the start on the settle.
Check: flips read mechanical (row-by-row snapping, never morphing digits); every quoted string character-exact; camera locked; the clip starts on S-W2a's exact state and lands on S-W2b's exact state.

### W1 - Ishihara at dawn (card cover, AccessAudit)

**Image generation. Ratio 4:5, size 2K. Style references: H1a + approved W2 still.**

```
A documentary still-life photograph, 4:5 portrait, made on a study desk at first light, fixed tripod, two light sources with one dominant: the white glow of a small lightbox from below, and a weak warm desk lamp from above. Subject: a printed Ishihara color-vision test plate lying on the lightbox at the desk's edge, shot in macro. The plate is a circle of densely packed colored dots in muted reds, oranges, greens, and browns on a pale ground, and the dots form one clearly readable number: "74". A rectangular color filter gel has been slid halfway across the plate, held by a hand entering from the right edge; where the gel covers the plate, the number dissolves into the dot field, the pattern a color-blind viewer sees; at the gel's hard edge the number is half present and half dissolved. The gel carries a thumbprint at its corner and a fine scratch. Paper grain and slight dot misregistration are visible on the plate. In the blurred foreground: the corner of a spiral notebook and a pencil with tooth marks; a pencil shaving lies on the desk. Desk surface is dark, the color of wet-stone charcoal #16191C, with one old coffee ring. Lighting: the lightbox makes the plate glow softly from beneath, the desk lamp rakes from above leaving deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, macro lens, straight-down three-quarter angle, 50mm-equivalent framing, shallow but honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast, clinical subject treated warmly as a student's own tool. Composition: off-center, the plate sitting right of center, the blurred desk foreground filling the lower left as quiet negative space reserved for typography. No text except the exact quoted string "74" formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

Ship as: AVIF/WebP <= 250KB.
Check: the number 74 reads unambiguously through the unfiltered half (regenerate until it does; wrong plate numbers are the classic failure here); the gel boundary is a hard edge; dot field stays dense and paper-like, never a floating-dot pattern; hand partial only.

### S-W1 - the plate at rest, gel out (working still, W1 video's first and end frame)

**Image generation. Ratio 16:9, size 2K. Style references: H1a + approved W1 still.**

```
A documentary still-life photograph, 16:9 landscape, made on a study desk at first light, fixed tripod, two light sources with one dominant: the white glow of a small lightbox from below, and a weak warm desk lamp from above. Subject: a printed Ishihara color-vision test plate lying on the lightbox at the desk's edge, shot in macro. The plate is a circle of densely packed colored dots in muted reds, oranges, greens, and browns on a pale ground, and the dots form one clearly readable number: "74". No filter gel and no hand appear anywhere in this frame: the plate sits unfiltered and fully legible, and the right edge of the frame shows only the dark desk surface, the color of wet-stone charcoal #16191C. In the blurred foreground: the corner of a spiral notebook and a pencil with tooth marks; a pencil shaving lies on the desk; one old coffee ring on the desk. Lighting: the lightbox makes the plate glow softly from beneath, the desk lamp rakes from above leaving deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, macro lens, straight-down three-quarter angle, 50mm-equivalent framing, shallow but honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast, clinical subject treated warmly as a student's own tool. Composition: off-center, the plate sitting right of center, the blurred desk foreground filling the lower left as quiet negative space reserved for typography. No text except the exact quoted string "74" formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

Working file, never ships. Exists only to be the W1 video's first and end frame (the same image uploaded twice: that is the loop).
Check: the 74 reads unambiguously; no gel, no hand, nothing entering from the right edge; the frame is calm and settled, identical at both ends of the video by construction.

### W1 video - the gel slide (optional, second priority)

**Video generation. Google Flow, model Omni Flash 1.2. Mode: Frames to Video.**

- First frame: S-W1, the plate unfiltered, gel and hand fully out of frame. Required.
- End frame: the same image, S-W1, uploaded again. Required.
- Both frames must be given: yes, and they are the same image. First frame = last frame by construction; that is the seamless loop.
- Duration: 12s, 16:9 (12s needs a paid Flow plan, or run 10s plus one Scene Extension). Draft at 720p.
- Generate only after W2's video passes.

```
A 12-second documentary macro scene, 16:9, in a single unbroken continuous shot with no cuts. This is a seamless loop: the first and last frame match exactly; the gel and the hand are fully outside the frame at the start and fully outside again by the end. The camera is locked on a tripod and never moves. Subject: a printed Ishihara color-vision test plate lying on a small lightbox on a dark desk, densely packed muted colored dots forming the readable number "74". A hand holds a rectangular color filter gel just outside the frame's right edge. The gel slides slowly and steadily across the plate; as it passes, the number dissolves into the dot field and re-forms as the pattern a color-blind viewer sees; the boundary stays a hard edge. The gel pauses covering the plate, holding the filtered view while the hand's shadow trembles almost imperceptibly. Then the gel slides back out to the right until it fully leaves the frame, and the number returns to full legibility; the plate rests exactly as it began. Lighting: lightbox glow from below, weak warm desk lamp from above, deep soft shadow keeping detail. Style: documentary editorial macro photography, honest muted color, subtle 35mm film grain. Sound: silence, with only a barely audible room tone; no music, no dialogue. No text except the exact quoted string "74" formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

Ship as: MP4 <= 4MB, H.264 + VP9, audio stripped.
Check: the dissolve happens at the gel's edge, never a whole-plate color fade; loop point invisible at 2x speed.

### W3 - the night desk, monsoon (card cover, CecureUs internship)

**Image generation. Ratio 4:5, size 2K. Style references: H1a + approved W1 still.**

```
A documentary still-life photograph, 4:5 portrait, made at night during the Chennai monsoon on a fixed tripod with one hard practical light source: a warm table lamp at the left. Subject: a real student's desk seen from directly above. On the dark desk, the color of wet-stone charcoal #16191C: a steel davara-tumbler set of filter coffee, the tumbler half full, thin steam rising and caught by the lamp light; a mechanical keyboard with one visibly worn keycap; a spiral notebook lying open, its page ruled with three hand-drawn columns of small dated numbers, the column heads written in tiny capitals as exactly "LC", "CF", "AC"; a smartphone lying face-up near the top right, its screen lit with an incoming message, the glow slightly overexposed so it reads as light and its interface is not legible; a chewed pen cap; one old coffee ring on the desk; a dog-eared corner on the notebook page. At the frame's top edge, blurred, a window with rain crawling down the outside of the glass, the grey night beyond. A ceiling fan's soft shadow band crosses the desk. Lighting: the warm lamp rakes from the left, the phone adds one cool rectangle of light, the window adds faint grey fill; everything else falls to deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, directly overhead, 35mm-equivalent framing, honest depth of field. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast, lived-in and unstyled, no studio gloss. Composition: off-center, the tumbler and notebook dominating the lower half, the lit phone sitting upper right, quiet dark desk filling the upper left as negative space reserved for typography. No text except the tiny column heads exactly "LC", "CF", "AC", and the phone screen stays an unreadable glow with no legible interface. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements.
```

Ship as: AVIF/WebP <= 250KB.
Check: the phone reads as light, not as a rendered messaging app; steam visible but subtle; three column heads legible and nothing else on the page.

### W4 - the price stamp (card cover, Decision Engine CRM)

**Image generation. Ratio 4:5, size 2K. Style references: H1a + approved W3 still.**

```
A documentary still-life photograph, 4:5 portrait, made on a worn wooden workbench under one hard practical light source: a single warm bulb above left, fixed tripod. Subject: a small stack of blank paper price tags with string ties, and a wooden-handled rubber stamp pressed down onto the top tag by a hand entering from the lower right, its sleeve in frame. The stamp face has just landed, and vermillion red ink, the color #E8502F, is spreading into the paper fiber of the top tag, the impression a bold simple glyph: a solid rounded diamond with a short vertical bar through it, slightly off-true from a perfect alignment. Ink has smudged onto the wooden handle's base and one fingerprint of red sits on the workbench beside the stack. The second tag beneath peeks out at a slight rotation. A spare tag lies at the frame's left with its string coiled. The workbench is dark and worn, the color of wet-stone charcoal #16191C in this light, with old knife marks. Lighting: the bulb rakes from above left, making the fresh ink glossy and the paper toothy; deep soft shadow fills the lower right, keeping detail, never pure black. Camera: fixed tripod, straight-down overhead macro framing, 50mm-equivalent, honest depth of field. Style: documentary editorial photography, honest color, subtle 35mm film grain, restrained contrast. Vermillion is the only saturated color in the frame. Composition: off-center, the stamp action sitting right of center, the quiet dark bench filling the upper left as negative space reserved for typography. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus.
```

Ship as: AVIF/WebP <= 250KB.
Check: the glyph is a simple geometric mark, never an attempt at letters; ink reads wet and physical; hand partial with sleeve; zero green.

### U1 - patches, sewn (the upstream ledger backdrop)

**Image generation. Ratio 16:9, size 2K. Style references: H1a + approved W4 still.**

```
A documentary still-life photograph, 16:9 landscape, made on a worn wooden table beside a window in low morning light, fixed tripod, one hard practical light source raking from the right. Subject: a rectangle of handloom cotton fabric in undyed off-white, the color of rice-flour #F1EDE3 as physical material only, lying on the dark table, the color of wet-stone charcoal #16191C. A tailor's needle pulls waxed vermillion thread, the color #E8502F, through the fabric in a row of slightly uneven stitches, mid-stitch, thread tension visible in one raised loop. Beside the fabric, a small stack of woven garment labels is pinned to the fabric edge; two labels lie legible, printed in simple lowercase as exactly "pandas" and "ray"; the others stay blank or turned away. A brass thimble sits near the stack; a spool of vermillion thread and small scissors rest at the frame's right edge, out of focus; a length of thread lies loose on the table, kinked from use. Imperfections, all present: one stitch skipped, a pin bent, the fabric edge slightly frayed, thread fibers caught on the table's grain. Lighting: low raking window light from the right, the stitches casting tiny hard shadows; the left half of the frame falls into deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, low three-quarter macro angle, 50mm-equivalent, honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast, quiet. Composition: off-center, the sewing action right of center, the dark quiet half of the table filling the left as negative space reserved for typography. No text except the exact quoted lowercase strings "pandas" and "ray" on the two labels. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos other than the two quoted labels, no watermarks, no user-interface elements.
```

Ship as: AVIF/WebP <= 400KB (backdrop duty: it sits behind a dark overlay at 20-30% opacity).
Check: labels character-exact, lowercase; stays quiet enough to sit behind text; vermillion stays a thread, never a wash.

### C1 - the OG image (the only asset with full text)

**Image generation. Ratio 16:9, size 2K. Style reference: H1a.**

```
An open-graph still image, 16:9 landscape, in a dark documentary editorial style. The background is a quiet ground of wet-stone charcoal #16191C carrying, across the lower third only, a very faint half-swept kolam: a loose grid of small pale dots with one thin looping rice-flour line, the color #F1EDE3, at low contrast, dark enough to never interfere with text above, with subtle 35mm film grain across the whole image. In the upper left, set flush left, the wordmark reads exactly: "SAINIMAL". Render it in a characterful high-contrast serif, paper white the color #F1EDE3, large and confident, tight correct kerning, every character exactly as written. Directly below it, flush left, one thin horizontal rule in vermillion red, the color #E8502F. Below the rule, three small lines in a plain monospace font, muted steel gray the color #8A939B, stacked one per line, reading exactly: "engineer. chennai." and "22 patches merged upstream." and "every claim links to its proof." No other text appears anywhere in the image: no other letters, no numbers, no logos, no watermarks, no user-interface elements, no browser chrome, no buttons. The background stays quiet behind the type; no waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition.
```

Ship as: PNG, center-cropped in code to exactly 1200x630.
Check: every character of all five strings against this file before shipping, then center-crop to 1200x630 in code.

### E1 - grain tiles (8-10 variants)

**Image generation. Ratio 1:1, size 1K. No reference images. Run 8-10 independent times.**

```
A seamless monochrome film-grain texture tile, 1:1 square: dense, fine, evenly distributed analog film grain, like silver-halide noise on exposed 35mm film stock, in pure grayscale with no color cast. The grain is uniform in density and scale across the entire frame, with a mid-gray average tone; individual specks are small and sharp, with no clumping, no blotches, no vignette, no shapes, no pattern, and no directional streaks. The noise pattern matches at all four edges, so the tile repeats in a 2x2 grid with no visible seam. No text, no letters, no numbers, no logos, no watermarks, no user-interface elements.
```

Ship as: PNG, downscaled in code to 512x512.
Check (unchanged from v1, which passed QA): no seed control exists, each run varies naturally. Tile each candidate 2x2; if an edge seam shows, mirror horizontally in code rather than regenerating.

## QA checklist for the batch (gate every asset before the owner sees it)

1. **Noun check.** Name every object in the frame; each must map to a fact in DESIGN-PLAN.md (the three judges, the WhatsApp integration, the 22 merged PRs, the WCAG auditing, the Chennai threshold). If any object could caption any developer's portfolio, regenerate.
2. **Ten-match test.** Reject any asset stacking three or more defaults: centered composition, single unmodulated hue, uniform soft texture, no material contrast, no event (videos), no checkable fact. This is the exact failure mode of the rejected v1 batch.
3. **World check.** All stills side by side on the #16191C ground: same charcoal, same flour white as material, vermillion only where the prompt allows it, same grain weight, one lens family. Any asset that reads "from a different generator" gets a conversational edit, not a place in the batch.
4. **Text discipline.** Zoom to 300% on all four corners of every image and spot-check video frames. Allowed text only: W1's "74", W2's quoted labels and numbers, W3's "LC CF AC", U1's "pandas" and "ray", C1's five strings, each character-exact. Everything else must be glyph-free.
5. **Hands.** Every hand partial (edge-entering, sleeve, or shallow focus). If fingers read wrong, one conversational correction, then re-roll. Never ship a hand the eye snags on.
6. **Event and loop.** Videos: name the event and its timestamp; confirm it happens; confirm the loop mechanism (W1 first frame = last frame by construction; W2 settle beat; H1 holds final frame, code handles replay). Confirm every frame pair (S-H1 -> H1a, S-W2a -> S-W2b, S-W1 -> S-W1) shares camera, light, and props, with only the event state differing. Play at 2x and watch the loop point. A cut inside a "loop" fails the asset.
7. **Camera.** Locked. Scrub every video for hidden pans or zooms; any drift fails the asset (the A1 diagnosis was "screensaver").
8. **Dark values.** Sample shadows: grounds sit near #16191C, never pure #000; detail stays visible; test on OLED.
9. **No particles, no glow.** Dust only where the prompt allows it, sparse, attached to the scene. Zero neon, zero lens bloom, zero green.
10. **Compositional survival.** Covers read at ~500px card width with text over them; H1a stays legible behind the hero type at reduced opacity; U1 stays quieter than the ledger it sits behind; C1 crops clean to 1200x630.
11. **File budgets.** H1 <= 6MB, W2 video <= 4MB, W1 optional video <= 4MB (all H.264 + VP9, audio stripped, muted + playsinline in code), covers <= 250KB AVIF/WebP, U1 <= 400KB, E1 tiles 512x512, C1 exactly 1200x630.
12. **Fact re-verification before ship.** The judge names, the ratings, "22 patches merged upstream", and the internship claims in any caption must be re-checked against the live GitHub and LinkedIn record on the shipping date. An asset whose captions fail fact-checking fails the batch.

## QA round 1 results and fix prompts (December 7 2026)

The first generated batch was QA'd against each card's Check list. Results:

| Asset | Verdict | What failed |
|---|---|---|
| h1a, s-w2b, w4, u1 | GOOD | - |
| w1 video | GOOD, one caveat | the plate number reads as a faint "7", not a crisp "74" |
| s-h1 | FAIL | flour smudge across the stone (not empty); stray sparkle mark lower right |
| w2 still | FAIL | right board 1294 not 1204; mid-flip row reads blank; green tint in shadows |
| s-w2a | FAIL | center board shows 1537 AND 1701 in two rows; stray sparkle mark |
| w1 still | FAIL | dots never form a readable 74; stray dark diamond lower right |
| s-w1 | FAIL | dots never form a readable 74 |
| w3 | FAIL | legible messaging app on the phone; readable handwritten dates on the page |
| c1 | FAIL | kolam bright and dominant center-frame, not faint lower-third (all five text strings character-exact) |
| e1 | FAIL | one curved scratch lower right (prompt unchanged; take a clean one) |
| h1 video | FAIL | starts with flour residue (inherited from s-h1); sparkle artifact near the lamp; abrupt growth jump at 6-7s |
| w2 video | FAIL | cross-dissolve instead of mechanical flips at ~4s; green tint (inherited from the w2 still) |

The failures cascade: both failed videos inherited their first frames' flaws. Fix order: s-h1 and w2/s-w2a stills first, then re-run the videos from the fixed frames. Every fix below is a conversational edit (attach the failed take, paste the prompt); re-roll only if two edits fail. Verified December 7: the ship budgets are reachable (test transcodes, audio stripped: h1 2.0MB raw -> 1.3MB, w2 7.1MB -> 0.6MB, w1 11.5MB -> 0.5MB, all H.264 CRF 24-27 720p). The delivered h1 video runs 10s, not the card's 15s (the free Flow tier caps at 10s); accepted, the event grammar holds, and 10s is lighter for the hero.

### Fix: s-h1 (edit the failed take)

```
Edit this photograph. Remove the large white flour smudge and all flour markings from the stone threshold so the swept stone is completely clean and empty, keeping only a very faint worn ghost patch near the door at the right edge. Remove the small white four-pointed sparkle or star graphic near the lower right corner completely. Keep everything else exactly the same: the straw broom leaning from the left, the brass oil lamp and its low flame at the far right, the camera position and framing, the wet-stone charcoal #16191C palette in the pre-dawn light, the subtle 35mm film grain. No text, no letters, no logos, no watermarks, no graphic marks of any kind.
```

### Fix: w2 still (edit the failed take)

```
Edit this photograph. Correct the right split-flap board so it reads exactly "1204" in its settled flap characters. Make the center board's middle row a mechanical blur of half-rotated split flaps caught mid-flip, chunky and physical, not empty cells and not a smear. Remove the green tint from the wall and shadows so the concrete reads as blue-grey wet-stone charcoal #16191C with honest neutral color. Keep everything else exactly unchanged: the brass plates reading exactly "LEETCODE", "CODEFORCES", "ATCODER", the left board's "1542", the center board's top row "1537" and bottom row "1701", the wear, dust, chipped paint, the tungsten light, the composition. No text except the exact quoted strings.
```

### Fix: s-w2a (edit the failed take; regenerate if two edits fail)

```
Edit this photograph. The center split-flap board must show exactly one number, "1537", on a single row of settled flap characters. Remove the second row reading "1701" completely; there is no extra row and no other number anywhere on the center board. Remove any sparkle or star-shaped mark near the lower right corner. Keep everything else exactly the same: the left board reading exactly "1542", the right board reading exactly "1204", the brass plates reading exactly "LEETCODE", "CODEFORCES", "ATCODER", the wear and dust, the tungsten light, the framing, the wet-stone charcoal #16191C wall. No text except the exact quoted strings.
```

### Fix: w1 still (edit the failed take; re-roll if the number stays weak)

```
Edit this photograph. Make the Ishihara plate's dots form one unmistakable, clearly readable number: "74" - a seven and then a four, both digits unambiguous at a glance through the unfiltered portion of the plate, in the classic Ishihara style. Remove the stray dark diamond-shaped graphic from the desk at the lower right completely. Keep everything else exactly the same: the color filter gel slid halfway across with its hard edge, the partial hand entering from the right, the lightbox glow, the notebook corner and pencil in the foreground, the wet-stone charcoal #16191C desk, the film grain. No text except the number formed by the plate's dots, no logos, no watermarks, no graphic marks.
```

### Fix: s-w1 (edit the failed take; re-roll if the number stays weak)

```
Edit this photograph. Make the Ishihara plate's dots form one unmistakable, clearly readable number: "74" - a seven and then a four, both digits unambiguous at a glance, in the classic Ishihara style, clearly legible with no filter gel over the plate. Keep everything else exactly the same: the plate on the lightbox, the dark desk with its right edge clean and empty, the notebook corner and pencil with tooth marks in the foreground, the coffee ring, the lightbox glow from below, the wet-stone charcoal #16191C desk, the film grain. No filter gel, no hand, no text except the number formed by the plate's dots, no logos, no watermarks.
```

### Fix: w3 (edit the failed take)

```
Edit this photograph. Make the smartphone screen a pure overexposed glow: a blank slightly-too-bright rectangle of light with no readable interface, no chat bubbles, no text, no app - it must read as light only. Make the notebook page's handwritten entries illegible: reduce all the dated numbers to faint unreadable scribble strokes so that only the three column heads, exactly "LC", "CF", "AC", remain readable. Keep everything else exactly the same: the davara-tumbler coffee set with its steam, the mechanical keyboard with the worn keycap, the chewed pen cap, the coffee ring, the dog-eared page, the rainy window at the top edge, the warm lamp raking from the left, the wet-stone charcoal #16191C desk, the film grain. No text except the tiny column heads exactly "LC", "CF", "AC".
```

### Fix: c1 (edit the failed take)

```
Edit this image. Dim the kolam in the lower third until it is very faint: low contrast, barely lighter than the dark ground, clearly a ghost of a half-swept pattern, never bright, never dominant, and confined strictly to the lower third so it never competes with the typography above. Keep all text exactly unchanged, character for character: the wordmark "SAINIMAL", the thin vermillion rule beneath it, and the three lines "engineer. chennai.", "22 patches merged upstream.", "every claim links to its proof." Keep the wet-stone charcoal #16191C background, the quiet mood, and the subtle film grain. No other text, letters, numbers, logos, or watermarks anywhere.
```

### Fix: e1 (no prompt change; take a clean run)

The December 7 tile has one curved scratch in the lower right; any shape breaks tiling. Run the same E1 prompt again 8-10 times and keep only tiles with zero scratches, streaks, clumping, or vignette. The prompt itself passed QA in v1 and is unchanged.

### Fix: h1 video (edit the clip in Flow; regenerate from fixed frames if two edits fail)

Attach the failed h1 clip in Flow and edit with:

```
Edit this video. Remove the small glowing sparkle or star artifact near the oil lamp at the lower right of the frame, in every frame where it appears. Make the kolam grow continuously and evenly: no sudden jump, no time-lapse acceleration - the line must progress smoothly stroke by stroke from the hand's movement across the whole clip, the flour falling from the moving fingers. Begin with the threshold clean and empty apart from a faint ghost patch near the door. Keep everything else exactly the same: the locked tripod camera with no movement, the hand entering from the right, the dots and the looping line, the hand's clean withdrawal, the final hold on the complete kolam at rest, the pre-dawn light, the charcoal stone, the film grain.
```

If two edits fail: regenerate with Frames to Video, first frame the FIXED s-h1, end frame H1a, using the H1 card's prompt unchanged.

### Fix: w2 video (edit the clip in Flow; regenerate from fixed frames if two edits fail)

Attach the failed w2 clip in Flow and edit with:

```
Edit this video. Make every number change a physical mechanical split-flap flip: each character snaps through half-rotations row by row in the staggered clacking rhythm of a Solari board - no cross-dissolve, no ghosting, no double-exposure, no morphing digits, in any transition. Remove the green or teal tint from the wall and shadows so the concrete reads as blue-grey wet-stone charcoal #16191C with honest neutral color. Keep everything else exactly the same: the locked camera, the brass plates reading exactly "LEETCODE", "CODEFORCES", "ATCODER", the start numbers 1542, 1537, 1204, the end numbers 1582, 1701, 1248, the left-then-center-then-right stagger, the settle into stillness at the end.
```

If two edits fail: regenerate with Frames to Video, first frame the FIXED s-w2a, end frame s-w2b, using the W2 video card's prompt unchanged.

### Fix: w1 video (optional polish on the passing take)

The take passes on motion, loop, and camera. One optional edit to strengthen the number:

```
Edit this video. Strengthen the number formed by the Ishihara plate's dots so it reads unambiguously as "74" - a seven and then a four - at a glance, in every frame where the plate is unfiltered. Keep everything else exactly the same: the locked camera, the gel sliding in from the right with its hard edge, the dissolve at the gel's edge, the pause, the gel sliding fully back out, the seamless loop with the first and last frame matching.
```

## QA round 2 results and fix prompts (December 7 2026)

The owner regenerated the 7 failed stills (e1 was not regenerated). Each was QA'd against its card's Check list; every failure claim was then re-verified with a second neutral pass on tight crops. Results:

| Asset | Verdict | What failed |
|---|---|---|
| w3 | FAIL, one artifact only | every functional check passed (phone is a pure glow, scribbles unreadable, LC CF AC exact, steam, worn keycap, rainy window); one dark four-pointed sparkle on the desk at ~73% left / 80% top |
| s-h1 | FAIL | comma-shaped white smudge at ~45%/67% plus a fleck and a thin streak nearby; the broom now enters from the top edge, handle cut off above the frame, breaking the H1a match; left third heavily crushed. The round-1 sparkle is gone. |
| w2 still | FAIL | 1204 and the green tint are fixed; the center board still has no mid-flip row: 1701 sits directly under 1537 and the third row is blank dark cells; stray black sparkle on the wall at ~72%/78% |
| s-w2a | FAIL | the double 1537/1701 rows are fixed; the right board's 0 in 1204 hangs jammed mid-flip with a loose flap card dangling below the cell and another loose flap in the row beneath; sparkle/diamond on the wall at ~84%/72% |
| w1 still | FAIL | the dots still form no readable number; under the gel the digits stay faintly visible (dissolve unconvincing); dark diamond on the desk at ~70%/78%; fingerprint whorl on the gel. Two rounds without a readable 74: re-roll, do not edit again. |
| s-w1 | FAIL | the 74 is now ambiguous (reads 74 or 24, soft, low contrast); the plate and lightbox run to the right edge instead of a clean dark desk edge |
| c1 | FAIL | all five text strings still character-exact, but the background became a full photographic scene (door, sunlit pavement, broom, lamp) instead of the quiet dark ground; the kolam spans the middle of the frame (30-75% left, 35-70% top); sparkle at ~90%/84%. Revert to the round-1 take, then dim its kolam. |

Systematic artifact: five of the seven takes carry a four-pointed sparkle or diamond outline in the lower-right region (w2, s-w2a, w1, w3, c1). Round 1 carried the same artifact on four takes. After every edit or roll, zoom the lower-right corner and strip any sparkle before submitting the take.

### Fix: s-h1 (round 3, edit the round-2 take)

```
Edit this photograph. Three changes, everything else stays exactly the same. 1) Remove the small comma-shaped white smear on the stone at about 45% from the left, two-thirds down, along with the small pale fleck just left of it and the thin pale streak nearby: the swept stone must be completely clean and empty there. Only the faint worn ghost patch near the door on the right stays. 2) Move the straw broom so it leans into the frame from the left edge, matching the H1a reference: handle crossing the left edge on a diagonal, bristles resting on the stone; it must not hang from the top edge. 3) Lift the left third out of near-black: keep it as deep soft shadow with visible stone texture and film grain, never crushed. Keep the closed wooden door edge at the right, the brass oil lamp and its low flame at the far right, the wet-stone charcoal #16191C palette, the pre-dawn grey-gold light, the fixed camera and framing, the subtle 35mm film grain. No kolam, no dots, no flour anywhere. No text, no letters, no logos, no watermarks, no sparkles, no glints, no graphic marks anywhere.
```

### Fix: w2 still (round 3, edit the round-2 take)

```
Edit this photograph. Two changes, everything else stays exactly the same. 1) Rebuild the center split-flap board so all three rows are present and filled: the top row reading exactly 1537, the bottom row reading exactly 1701, and between them a middle row that is a chunky mechanical blur of half-rotated split flaps catching bright edge light - physical flap cards caught mid-rotation, never empty dark cells, never blank, never a smear. Currently the board shows 1537, then 1701 directly beneath it, then a row of empty dark cells: replace that layout. 2) Remove the small black four-pointed sparkle or star graphic mark from the wall at the lower right, about 72% from the left and 78% from the top. Keep everything else unchanged: the brass plates reading exactly LEETCODE, CODEFORCES, ATCODER, the left board's 1542, the right board's 1204, the dust, chipped paint, the dead half-flap, the tungsten light, the blue-grey wet-stone charcoal wall with no green tint, the composition. No text except the exact quoted strings. No sparkles, glints or graphic marks anywhere.
```

### Fix: s-w2a (round 3, edit the round-2 take)

```
Edit this photograph. Two changes, everything else stays exactly the same. 1) Settle the right split-flap board fully: its third digit, the 0 in 1204, currently hangs jammed mid-flip with a loose flap card dangling below the cell, and another loose flap card hangs in the row beneath. Every flap on every board must sit flush and settled; the right board reads exactly 1204 with all four digits crisp; no loose, dangling or hanging flap cards anywhere. 2) Remove the small four-pointed sparkle or diamond graphic mark from the wall at the lower right, about 84% from the left and 72% from the top. Keep everything else unchanged: the left board reading exactly 1542, the center board showing exactly one settled row reading 1537 with no other number anywhere on it, the brass plates reading exactly LEETCODE, CODEFORCES, ATCODER, the dust and chipped paint, the tungsten light, the blue-grey charcoal wall, the framing. No text except the exact quoted strings. No sparkles, glints or graphic marks anywhere.
```

### Fix: w1 still (round 3, re-roll; two edits failed to produce a readable 74)

```
A documentary still-life photograph, 4:5 portrait, made on a study desk at first light, fixed tripod, two light sources with one dominant: the white glow of a small lightbox from below, and a weak warm desk lamp from above. Subject: a printed Ishihara color-vision test plate lying on the lightbox at the desk's edge, shot in macro. The plate is a circle of densely packed colored dots on a pale ground, and the dots form one unmistakable number: 74. Build it the way a real Ishihara plate works: the dots that form the two digits 7 and 4 sit in a distinctly different color family, dull orange-red, from the surrounding dots, which are muted greens, browns and yellows; the contrast in color, not in brightness, makes the 74 pop instantly to normal vision, unmistakable at a glance, never ambiguous, never readable as 24 or 47. A rectangular color filter gel has been slid halfway across the plate, held by a hand entering from the right edge; where the gel covers the plate the digits dissolve into the dot field, the pattern a color-blind viewer sees; at the gel's hard edge the number is half present and half dissolved. The gel carries a thumbprint at its corner and a fine scratch; no fingerprint whorl patterns. Paper grain and slight dot misregistration visible on the plate. In the blurred foreground: the corner of a spiral notebook and a pencil with tooth marks; a pencil shaving lies on the desk. Desk surface dark, the color of wet-stone charcoal #16191C, with one old coffee ring. Lighting: the lightbox makes the plate glow softly from beneath, the desk lamp rakes from above leaving deep soft shadow that keeps detail, never pure black. Camera: fixed tripod, macro lens, straight-down three-quarter angle, 50mm-equivalent framing, shallow but honest depth of field. Style: documentary editorial photography, honest muted color, subtle 35mm film grain, restrained contrast. Composition: off-center, the plate sitting right of center, the blurred desk foreground filling the lower left as quiet negative space reserved for typography. No text except the exact quoted string 74 formed by the plate's dots. No waves, no terrain, no topographic contour lines, no particle fields, no floating dots, no glowing lines, no neon, no lens bloom, no glassmorphism, no gradient backgrounds, no centered composition, no uniform soft focus, no logos, no watermarks, no user-interface elements, no sparkles, no glints, no graphic marks of any kind.
```

### Fix: s-w1 (round 3, edit the round-2 take)

```
Edit this photograph. Two changes, everything else stays exactly the same. 1) Strengthen the number formed by the plate's dots so it reads unambiguously as 74 - a seven then a four - instantly at a glance: make the digit dots a distinctly different color family, dull orange-red, from the surrounding dots in muted greens, browns and yellows, so the contrast in color makes the 74 pop and could never be misread as 24 or 47. 2) Pull the plate and lightbox back from the right edge so the frame's right edge shows only the quiet dark desk surface, the color of wet-stone charcoal #16191C; the plate sits right of center but clear of the edge. Keep everything else the same: no filter gel, no hand, the notebook corner and pencil with tooth marks in the foreground, the coffee ring, the lightbox glow from below, the fixed camera, the film grain. No text except the number formed by the plate's dots. No sparkles, glints or graphic marks anywhere.
```

### Fix: w3 (round 3, edit the round-2 take; one artifact only)

```
Edit this photograph. One change only: remove the small dark four-pointed sparkle or diamond graphic mark drawn on the desk surface at the lower right, about 73% from the left and 80% from the top. Everything else stays exactly the same: the davara-tumbler with its steam, the keyboard with the worn keycap, the notebook with its LC, CF, AC column heads and faint unreadable scribbles, the phone as a pure overexposed unreadable glow, the rainy window at the top edge, the chewed pen cap, the coffee ring, the dog-eared page, the warm lamp raking from the left, the wet-stone charcoal #16191C desk, the film grain. No text except the tiny column heads exactly LC, CF, AC. No sparkles, glints or graphic marks anywhere.
```

### Fix: c1 (round 3; revert to the round-1 take, then edit)

The round-2 take went the wrong way: it became a full photographic scene (door, sunlit pavement, broom, lamp) with the type laid over it. An OG image needs the quiet flat ground. Recover the round-1 take with `git show ed53f21:public/images/c1.png > c1-round1.png`, then edit it with:

```
Edit this image. Dim the half-swept kolam until it is very faint: low contrast, barely lighter than the dark ground, a ghost of a half-swept pattern confined strictly to the lower third of the frame, never bright, never dominant, never climbing past a third of the way up. Keep the background the quiet flat dark ground of wet-stone charcoal #16191C throughout - no door, no floor scene, no broom, no lamp, no photographic objects, no bright doorway. Keep all text exactly unchanged, character for character: the wordmark SAINIMAL in its serif, the thin vermillion rule beneath it, and the three monospace lines engineer. chennai., 22 patches merged upstream., every claim links to its proof. Keep the subtle film grain. No other text, letters, numbers, logos, watermarks, sparkles, glints or graphic marks anywhere.
```

### Videos: unchanged this round

The repo still carries the round-1 clips (h1 FAIL, w2 FAIL, w1 GOOD with the faint-74 caveat). The h1 and w2 video fixes stay blocked until s-h1 and s-w2a pass as stills: fix the stills first, then re-run or edit the videos from the fixed frames per the round-1 video fix cards above.

## QA round 3 results (December 7 2026) - the re-run videos

The owner re-ran the h1 and w2 videos before the stills passed, so both clips inherit the round-2 frame flaws. Each clip was QA'd on 8-9 sampled frames plus endpoint comparisons against the approved reference stills, audio loudness, and a numeric border-diff camera check:

| Asset | Verdict | What failed |
|---|---|---|
| h1 video, take 2 | FAIL | starts with flour residue on the stone (inherited from the round-2 s-h1); the kolam jumps from one loop motif to half the grid between t=4.0 and t=5.5 (the round-1 jump, moved earlier); the left third is crushed near-black (inherited); the broom hangs from the top edge through the whole clip instead of leaning from the left (inherited, breaks the H1a handoff). Camera locked, no sparkle, ends complete at rest and close to H1a, audio is room tone. |
| w2 video, take 2 | FAIL | the first frame inherits the round-2 s-w2a flaws verbatim: the center board shows 1537 AND 1701 on two rows, and the right board's 0 hangs jammed mid-flip with a loose flap dangling below; a green/teal cast sits over the whole clip; one whole-frame ghost/dissolve beat at t=4.5; the right board still reads 1204 at t=8.0 and only lands 1248 in the final second, so the settle beat is squeezed. Real progress over round 1: the flips are genuinely mechanical at t=1.6-3.2 (half-rotated flaps, row-by-row snapping), camera locked, plates exact, end numbers correct, no sparkle. |

The rule stands and is now proven twice: the videos inherit their frames. s-h1 and s-w2a must pass as stills first (round-3 fix prompts above), then the videos get re-run from those fixed frames. Take 2 did prove the mechanical-flip grammar works in Flow when the frames cooperate.

### Ship transcodes (this round)

The raw deliveries in public/videos/ are replaced by ship encodes of the same takes, per the section-11 budgets: audio stripped, 720p, H.264 CRF 26 with faststart plus a VP9 webm of each clip. h1: 1.3MB mp4 / 1.7MB webm. w2: 0.74MB / 0.68MB. w1 (the passing take, same transcode): 0.94MB / 0.65MB. All inside budget (h1 <= 6MB, w2/w1 <= 4MB); total video weight drops from 21.6MB to 5.8MB. The raw takes stay with the owner; the site serves these files directly, and the hero <video> picks the webm first with the mp4 as fallback.

## Sources

Carried from v1 and v2 (opened and read, December 2026):

1. https://ai.google.dev/gemini-api/docs/omni - Omni Flash capabilities, durations, reference images, extension rules.
2. https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/ - Omni 1.2 Flash announcement (Nov 5, 2026).
3. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/ - Omni Flash in Google Flow (Jun 30, 2026).
4. https://aistudio.google.com/docs/image-generation - Nano Banana prompting guide, aspect ratios, sizes, references.
5. https://aistudio.google.com/docs/models/gemini-3-pro-image - Gemini 3 Pro Image model card: 1K/2K/4K, pricing, SynthID.
6. https://blog.google/technology/ai/nano-banana-pro/ - Nano Banana Pro announcement: text rendering, 4K.
7. https://aistudio.google.com/docs/veo - Veo prompt anatomy (Omni inherits it).
8. https://blog.google/technology/ai/veo-updates-flow/ - Flow's Frames to Video / Ingredients / Extend.
9. https://replicate.com/blog/how-to-prompt-nano-banana-pro - Practitioner guide: references, text adherence.
10. research/06-hero-art-direction.md - the hero census (0 of 9 winners abstract), the noun-first rule, the loop grammar, and the concept paragraphs these prompts adapt.
11. research/01-ai-slop-vs-human-craft.md - the slop taxonomy the negative blocks encode.
12. The v1 rejection: owner verdict on the generated A1/A1a plus a strict visual critique (the "dark tech terrain" diagnosis), recorded in DESIGN-PLAN.md section 1.

New in v2.1 (opened and read, December 2026):

13. https://aiflowmatrix.com/google-flow-frames-vs-ingredients - Frames vs Ingredients modes, the optional end frame, the alike-frames rule, Omni Flash 1.2 as Flow default, durations, web-only Frames.
14. https://veobulk.com/en/blog/google-flow-ingredients-to-video-guide - ingredient preparation, naming, roles, drift fixes.
15. https://deepmind.google/models/veo/prompt-guide - the official Veo prompt guide (Omni inherits the anatomy).
16. https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1 - the ingredients-first workflow and first/last-frame control.
17. https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-first-and-last-frames - generating video from first and last frames with Gemini Omni or Veo.
