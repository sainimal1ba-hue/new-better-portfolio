# Awwards Motion Study: The Anatomy of Award-Level Web Motion vs Normal Websites

Awwards-caliber sites are not normal sites with more animation; they are choreographed systems where a small recurring technique set (split-text reveals, scrubbed timelines, Lenis, custom cursors, restrained WebGL) runs under strict timing discipline and one art direction. This document catalogs those techniques with real numbers from 2025-2026 Codrops portfolio case studies, vendor docs, and npm, contrasts them with normal-site defaults, and sets the principles, stack, and performance budget for the new portfolio. Numbers are attributed; conventions are marked as rules of thumb.

## 1. Motion Catalog

Per technique: see / build / numbers / where / cost.

### 1.1 Preloader with counter
- See: a counter ticks 0-100 on a brand screen, then a wipe or element-growth hands off to the hero; the best loaders become the hero. Ubiquitous; Spitzer's also preloads a multi-MB hero video.
- Build: a GSAP tween on a proxy value while media loads. Spitzer: counter 3s with `ease: "steps(14)"`, then `Flip.from(state, {duration: 1, ease: "expo.inOut"})` grows the loader image into the showreel; the counter frame exits via clip-path to `inset(100% 0 0 0)`.
- Numbers: 2-4s total; counter ~3s, steps(8-16); handoff 0.8-1s.
- Cost: fake counters finishing before assets; past ~3s, users and juries punish you; collapse under reduced motion (section 5).

### 1.2 Split-text reveal (chars)
- See: headings animate letter by letter, rising from masks or blurring into focus — the most common technique on award sites (hero headlines, titles, nav).
- Build: GSAP SplitText, free and rewritten for 3.13 (masking, auto-split, screen-reader support built in). Spitzer: words+chars, mask "chars", from 1s, yPercent -120, scale 1.2, stagger 0.01, expo.out. Trionn: `blur(12px)` to `blur(0px)`, 0.5s wrapper then 0.8s chars, stagger 0.08 from "random", power2.out; the hero waits for the loader (delay 1.2).
- Numbers: 0.8-1s; 0.01-0.02s per char in order, or 0.08 scattered.
- Cost: char-splitting paragraphs makes hundreds of DOM nodes — split only what animates, revert after; blur is GPU-heavy, will-change only during the tween (Trionn).

### 1.3 Masked line reveal
- See: body copy reveals line by line from behind a hard edge; every paragraph block on scroll entry.
- Build: SplitText lines+words with mask "lines", yPercent 105 to 0. Spitzer: 0.9s, stagger 0.04, expo.out, autoSplit with the tween rebuilt in onSplit(). Rocca: fade-plus-color variant, 0.9s, stagger amount 0.2, ScrollTrigger start "top center", once.
- Numbers: 0.9s; 0.03-0.05s per line; "each" fixes rhythm, "amount" fixes the total.
- Cost: re-split on resize; masks clip descenders at tight line-height.

### 1.4 Clip-path image reveal
- See: images unveil via a geometric wipe while inner media settles from scale ~1.2 to 1; project thumbnails, case-study media, preloader exits.
- Build: GSAP tween on clip-path or CSS scroll-driven keyframes. Spitzer galleries: 0.8s, power3.out, stagger 0.1, yPercent 100 to 0 with autoAlpha.
- Numbers: wipes 0.8-1.0s expo.inOut; fade-ups 0.8s power3.out.
- Cost: clip-path animates paint, not the compositor — no full-viewport wipes on low-end phones; half-loaded images peeking at the mask edge.

### 1.5 Scroll-scrubbed timeline
- See: scroll position drives a timeline frame by frame; scrolling back reverses it. Scroll storytelling, image sequences, 3D camera paths.
- Build: ScrollTrigger scrub true (or 0.5-1 for catch-up smoothing); scrubbed tweens use ease "none" and transforms, scale over width/height (Spitzer). Trionn runs Lenis through gsap.ticker so scrub, WebGL, and DOM share one loop; Rain Saw drives a whole film from one 0-1 progress value.
- Numbers: no duration — scroll distance is the timeline; Trionn's pinned gallery uses scrub 0.6.
- Cost: per-frame constants misbehave on 120Hz displays (Rocca makes fluid dissipation frame-rate independent); separate WebGL and ScrollTrigger loops stutter.

### 1.6 Pinned and horizontal sections
- See: a section pins while the page scrolls; content translates horizontally or swaps scenes behind the frozen frame — works galleries, process narratives, manifestos.
- Build: ScrollTrigger pin plus a scrubbed xPercent track (Trionn; gallery end `"+=" + (GALLERY_VH + STRIPE_HOLD_VH) + "%"`). Spitzer's works slider: pinned vertical variant, start "top-=6.5% center", scrub, active-image scaling.
- Numbers: convention — map ~100vw of travel to 1.5-3x viewport height of scroll; scene changes 0.8-1.2s expo.inOut.
- Cost: pin math breaks without reserved media dimensions (refresh after load); horizontal tracks exhaust touch users; keyboard users need a path past the pin.

### 1.7 Marquee
- See: an infinite band of repeated text or logos crawling across a strip, speeding with scroll velocity — ribbons, skills strips, footers.
- Build: duplicate the track, xPercent -50, repeat -1, linear; a velocity-linked timeScale separates award marquees from carousel ones. 1820 runs marquees on the Smooothy physics library, data-marquee-speed 0.5 per instance.
- Numbers: 15-40s per loop ambient (rule of thumb).
- Cost: nearly free — one transform; 1px seams if the duplicate is not pixel-exact.

### 1.8 Parallax layers
- See: background, midground, foreground move at different rates — heroes, image grids, 3D fly-throughs.
- Build: per-layer ScrollTriggers at different scrub speeds (1820), or CSS View Timelines per layer (Chrome 115+).
- Numbers: rate ratios, not durations — backgrounds 0.2-0.4x scroll distance, foregrounds to 1.2x (rule of thumb).
- Cost: the documented vestibular trigger — web.dev: parallax "can cause vestibular disorders," making reduction "a medical necessity"; first disabled under reduced motion; transforms only.

### 1.9 Lerp-smoothed scrolling (Lenis)
- See: the page glides; wheel input eases out; scroll-linked animation stops stepping. Near-universal — Lenis' gallery lists Netflix Careers and Rockstar's GTA VI site.
- Build: Lenis (darkroom.engineering): default lerp 0.1 or duration mode with easing `(t) => min(1, 1.001 - 2^-10t)`; respectReducedMotion true, smoothWheel true, wheelMultiplier 1 (README); v1.3.30, a few KB, zero dependencies. It wraps native scroll, so sticky, anchors, and a11y keep working; drive it from gsap.ticker (Trionn, Rocca, Spitzer).
- Numbers: lerp 0.1 default; 0.05-0.08 heavier, 0.15+ near-native (rule of thumb).
- Cost: Lenis rAF and GSAP ticker as separate loops stutter; CSS scroll-behavior must be off.

### 1.10 Custom cursor with states
- See: system cursor hidden; a dot follows instantly, a ring trails; the shape morphs on hover — grows, snaps to the link center, becomes a "View" label. Sitewide; states (default, link, drag, media, text) are the point.
- Build: dot transform per frame; ring via lerp. Canonical Codrops tutorial (2019): lerp 0.2, 8-segment polygon radius 15, growing 1.08/frame when "stuck" to a link, shrinking 0.92 otherwise, simplex distortion (noiseScale 150, noiseRange 4). 1820 stacks three lerps: dot, circle 0.08, label 0.05; a 2021 Codrops variant distorts a crosshair via feTurbulence + feDisplacementMap (scale 30).
- Numbers: dot 0ms; ring lerp 0.15-0.25; state morphs 0.2-0.3s.
- Cost: fullscreen SVG filters cost milliseconds per frame — keep the 2019 pattern; native cursor on touch; never remove focus outlines.

### 1.11 Magnetic buttons
- See: buttons gravitate toward the pointer before contact, releasing with an elastic settle — nav, CTAs, social icons, hero 3D objects.
- Build: pointermove in a proximity zone translates button and inner label (lower factor) toward the cursor; gsap.quickTo for cheap updates. Trionn drives a 3D symbol with one shared explodeAmt value so panel bursts stagger themselves.
- Numbers: follow lerp ~0.2-0.35 per frame; release 0.6-1.0s elastic.out or back.out (convention).
- Cost: negligible; scope listeners to the button's box; skip on touch.

### 1.12 WebGL hover distortion
- See: images ripple or bulge under the pointer as if printed on fluid, often with RGB fringes — work thumbnails, sliders, heroes.
- Build: plane meshes with displacement shaders on OGL or Three.js. Rocca built a reusable fluid simulation on OGL's Post Fluid Distortion example — splat, curl, vorticity, advection, dissipation passes — frame-rate independent, with slider drags wired in.
- Numbers: amplitude follows the pointer; trail decay is the aesthetic dial.
- Cost: the heaviest common technique (multiple render targets, fullscreen passes); one hero surface max, DPR 1 on mobile, static fallback.

### 1.13 Shader backgrounds
- See: a generative fullscreen canvas — noise clouds, drifting gradients, painted scenes — responding to pointer and scroll; heroes, backdrops, footers.
- Build: Three.js (r187) or OGL (1.0.11, oframe) with custom GLSL. Rain Saw is the extreme: structure tensors from Sobel derivatives steer brush strokes, paint accumulates frame-to-frame to stop Kuwahara flicker, over a Blender city compressed with Draco + WebP textures via glTF Transform.
- Numbers: idle motion continuous (independent sin/cos phases, as in Trionn's hero arms); scroll response scrubbed.
- Cost: fragments scale with pixels — a 1080p/60fps shader can drop a 4K phone to 20fps; cap DPR, pause offscreen and on visibilitychange, defer init with requestIdleCallback (Trionn).

### 1.14 Film grain overlay
- See: subtle animated noise over page or media, making flat surfaces read as film; cinematic and photography sites, over gradients to hide banding.
- Build: SVG feTurbulence fractal noise stepped via background-position (cheap), or a WebGL noise pass (Rain Saw). Keep alpha low — grain should be felt, not seen.
- Numbers: 8-12 steps per second, classic film cadence (rule of thumb).
- Cost: a fullscreen blend forces composites but stays affordable; strong grain breaks text contrast (WCAG); static under reduced motion.

### 1.15 Page transitions
- See: navigation never hard-cuts; content wipes out, or an element travels into its new position — all internal navigation; shared-element carries are the signature.
- Build: three routes. Library — Barba.js or Taxi.js swap DOM while GSAP timelines run on leave/enter; 1820 uses Taxi with awaited lifecycle hooks and onDestroy killing listeners and tweens. GSAP Flip — Spitzer captures the menu link with Flip.getState(), fits it to the title, and Flip.from 0.9s expo.inOut grows "About" into the page title. Native View Transitions API — same-document since Chrome 111 (Mar 2023); Firefox 144 (Oct 2025) completed major-browser support.
- Numbers: leave 0.4-0.7s, enter 0.8-1.0s, slight overlap; hero gated behind the transition (Trionn, delay 1.2).
- Cost: un-killed tweens on swapped DOM; scroll not restored; replays on cached Back.

### 1.16 Scroll-driven video / frame sequences
- See: a cinematic scene scrubs with the page, advancing frame by frame, reversing on the way up — product stories, how-it-works narratives.
- Build: naive route — `video.currentTime = progress * duration` in ScrollTrigger onUpdate. Zajno's OPTIKKA study documents why they dropped it (mobile stutter, autoplay restrictions, soft compression) for frame sequences: FFmpeg fps=30 to PNG then WebP q80; 1182 frames desktop, 880 tablet/mobile; 10 preloaded, the rest streamed, 5 kept ahead of scroll direction; loop-to-scroll handoff power2.inOut. Trionn scrubs a 371-frame WebP sequence by swapping one img src.
- Numbers: frame pacing is scroll-driven; the idle loop runs on rAF.
- Cost: ~1000 images is real bandwidth; video seeking stalls in mobile Safari; cached-image drawing avoids both.

### 1.17 RGB split / slice hover
- See: on hover, an image or heading splits into red/green/blue ghosts or sheared slices that snap back — work thumbnails, media links, brutalist-leaning portfolios.
- Build: WebGL — sample the texture three times with small channel offsets, driven by hover progress; or DOM/SVG layered clipped copies, or the Codrops crosshair filter (feTurbulence + feDisplacementMap, scale 30).
- Numbers: offsets in 0.15-0.25s, settle 0.3-0.5s power2.out (rule of thumb).
- Cost: cheap in WebGL; SVG displacement slow in Safari; keep a clean text layer for screen readers.

### 1.18 Kinetic typography
- See: type is the animation — rotating hero words, characters migrating between sentences, scrolling fills; heroes, About statements, footers.
- Build: SplitText plus timelines. Trionn cycles a hero word through its blur-reveal component; Rocca's "Leftovers" transition (after the TV title sequence) keeps characters shared between old and new strings and glides them to new positions.
- Numbers: char moves 0.6-0.9s expo.inOut; word rotation every 2-4s (convention).
- Cost: measuring char positions forces layout — measure once, animate transforms only.

### 1.19 Sticky stacking cards
- See: cards stack and pin; each new card slides over the previous, which scales down and dims beneath — works indexes, service lists, process steps.
- Build: `position: sticky; top: var(--offset)` per index (pure CSS) plus scrubbed falloff (~1 to 0.9 scale, 0.5 opacity); or Flip — Spitzer toggles a grid class and runs Flip.from 1s expo.inOut, nested.
- Numbers: sticky entry instant; falloff 0.3-0.5s scrubbed; layout morphs ~1s expo.inOut.
- Cost: a transformed ancestor breaks stickiness; z-order bugs; cap stack depth on touch.

## 2. Normal Website vs Awwwards Website

- Type scale: normal: 6-10 arbitrary sizes; award: 2-3 steps with extreme contrast, one huge display face over a small neutral (1820: "very few font sizes"). One contrast reads confident; ten read templated.
- Whitespace: normal fills space with cards and widgets; award leaves large empties (Rocca: "generous white space"). Emptiness raises the value of what remains and gives motion room to be seen.
- Custom cursor: normal ships the OS arrow; award runs a lerped dot-and-ring with states, desktop-only — the only continuously animated feedback channel.
- Preloader narrative: normal: spinner or nothing; award: loading as the opening scene, counter into handoff (1.1), priming art direction before content.
- 60fps discipline: normal animates width/top/margin and janks; award animates transform/opacity only, layers promoted just for the tween (Trionn). Below 60fps the vocabulary collapses — lerped cursors expose every dropped frame.
- Art direction: normal assembles mixed components; award runs one palette, one type voice, one motion system (1820 treats motion as a core design material; Rocca registers reusable effects). Consistency makes 19 techniques read as one design.
- Choreography: normal fades everything at once; award sequences container-then-children with stagger and per-role eases. Ordered reads as cause and effect; simultaneous reads as a batch.
- Page transitions: normal hard-cuts with a browser flash; award wipes or carries elements between pages (1.15), so the site feels continuous.
- Hover states: normal changes color; award gives every target a micro-performance — asymmetric timing (125ms enter, 450ms exit; Comeau), label swaps, magnetic pull. Hover is the cheapest proof of craft.
- Sound design: normal is silent; award synthesizes interaction sound at runtime with Web Audio (Trionn). It turns a page into a place; autoplay policy forces opt-in.
- Custom 404 and empty states: normal outputs server defaults; award designs them as site-consistent scenes (craft consensus, not a statistic). A designed error page signals nothing was left to default.
- Footer treatment: normal ends in a link farm; award ends in a final act — oversized type, marquee, one contact action, grain strongest. The last screen is what juries screenshot.
- Copy voice: normal writes third-person feature lists; award writes short first-person statements with structure carrying meaning (1820: work speaks "through structure and hierarchy").

## 3. Motion Principles With Numbers

Duration bands:
- Micro-interactions (hover, cursor, labels): 100-450ms; Comeau: 250ms transforms, 400ms opacity, 125ms enter / 450ms exit, dropdown 100ms in with 300ms delay and 400ms out.
- Component reveals: 0.8-1.0s (Spitzer 0.8-0.9; Rocca 0.9; Trionn 0.8).
- Scene transitions: 0.9-1.0s expo.inOut (Spitzer; Trionn gates heroes on the transition).
- Scrubbed: no duration; scroll distance is the timeline; ease "none".
- Preloader counter: ~3s, steps easing (Spitzer).

Easing families (per GSAP / easings.net):
- expo.out: the award default for entrances (fast attack, long settle); expo.inOut for page-level moves and wipes.
- power2.out / power3.out: softer entrances and image fade-ups (Spitzer power3.out; Trionn power2.out).
- sine.out: micro color and state changes (Rocca colorize, 0.2s).
- elastic / back: release energy on magnetic, playful elements only.
- steps(): counters and mechanical cadence; linear/"none": scrub and marquee only.
- One signature curve can become brand feel: Lenis' `(t) => min(1, 1.001 - 2^-10t)`.

Stagger formulas (from the case studies):
- Title chars: 0.01-0.02s each (Spitzer), or 0.08s each from "random" (Trionn).
- Lines: 0.03-0.05s each (Spitzer 0.04).
- Blocks: amount 0.2-0.3s total, self-dividing (Rocca 0.2; Spitzer galleries 0.1 each).
- Rule: "each" for predictable rhythm; "amount" so short and long groups finish together.

Triggered vs scrubbed:
- Triggered, play once: reveals with once: true, start "top center" (Rocca) — for text and anything meant to be read.
- Scrubbed: scenes, sequences, parallax, pins (Spitzer, Trionn, OPTIKKA) — spatial content that replays backwards.
- CSS scroll-driven animations (animation-timeline: scroll(), View Timelines) run off the main thread in Chrome 115+; ~85% caniuse, Firefox behind a flag (Comeau). Use for cosmetic progress; use GSAP for pinning, Lenis sync, or WebGL uniforms in one timeline.

Choreography rules:
- Order: container before children (Trionn: wrapper 0.5s, then chars 0.8s); background to foreground; large to small.
- Anticipation: charge before release — OPTIKKA's loop-to-scroll handoff; Trionn's hold before the burst.
- Overlap: never 0 + 0; 0.01-0.1s of stagger makes a group feel directed.
- Continuity: carry an element rather than fading two (Flip; Spitzer's link-becomes-title).
- Asymmetry: enter snappy, exit relaxed (125/450).
- One system: register reusable effects with shared defaults so every section inherits the same timing DNA (Rocca; 1820's data-modules).

## 4. Tech Stack Landscape 2024-2026

- GSAP + ScrollTrigger + SplitText: the animation layer in every cited build. Licensing changed in 2025: Webflow acquired GreenSock and made GSAP 100% free, including the previously paid Club plugins, licensed for commercial use (GSAP 3.13 / Webflow announcements). Current: 3.15.1 latest, 4.0.0-beta.5 in npm dist-tags (Dec 2026). React projects wrap it in @gsap/react's useGSAP; Trionn leans on gsap.matchMedia() for separate desktop/mobile logic; Rocca wrote a Vue equivalent.
- Lenis: the smooth-scroll standard — v1.3.30, a few KB, zero dependencies, defaults in 1.9; every cited 2025-2026 study pairs it with GSAP via gsap.ticker.
- Three.js vs OGL: Three.js (r187) for full scenes, models, post pipelines (Trionn's hero symbol; Rain Saw's city). OGL (1.0.11, oframe, MIT) when you need a couple of shaders — Rocca picked it for minimal abstraction and built his fluid distortion on its example; Trionn skipped React Three Fiber for direct render-loop control.
- Page transitions: Barba.js and Taxi.js (1820) for library SPAs; the native View Transitions API now in every major browser (Chrome 111; Firefox 144, Oct 2025); GSAP Flip for shared-element choreography in any setup (Spitzer).
- CSS scroll-driven animations: production-viable for progress bars, reveals, parallax (Chrome 115+; ~85% caniuse, Firefox flagged); complements GSAP on award builds.
- Spline: browser 3D design tool feeding embeddable scenes — 3D art direction without shader authorship; runtime weight is the trade.
- Rive: interactive 2D/3D with state machines and small runtimes ("agent-native 2D and 3D engine" per its site); suits mascots and loaders.
- Motion (previously Framer Motion): layout/gesture animation for React/Vue/JS; more product-site than award-portfolio.
- Frameworks: Astro (Spitzer), Nuxt (Rocca), Next.js + React (Trionn), Webflow + GSAP/Taxi/Lenis via Federico Valla's Webflow-Dev-Setup modules (1820).
- Media pipeline: FFmpeg to WebP frame sequences (OPTIKKA; Trionn's 371-frame hero), Blender + glTF Transform with Draco/WebP textures (Rain Saw), Jitter for prototypes before code (1820).

## 5. Performance and Accessibility Budget

- Frame budget: 60fps = 16.6ms all-in per frame (Comeau); keep animation work under ~10ms and test on the cheapest device you support. Transform/opacity only for continuous work; clear will-change after tweens (Trionn); one shared loop for Lenis + ScrollTrigger + WebGL via gsap.ticker. Pause offscreen canvases (IntersectionObserver) and on visibilitychange; defer init with requestIdleCallback.
- Asset weight: Lenis a few KB; GSAP + SplitText is the baseline JS cost (SplitText halved in 3.13). OPTIKKA accepted 880-1182 WebP frames at q80 for its hero, streamed progressively — do not ship that weight twice. 3D: Draco + WebP via glTF Transform (Rain Saw); cap DPR; reserve canvas dimensions to stop resize refresh thrash.
- Video codecs: for scrubbed story video, WebP frame sequences beat `<video>` for control (OPTIKKA: mobile stutter, autoplay restrictions, soft compression); plain loops stay video, muted and playsinline; preload ~10 frames, then stream.
- Reduced motion: web.dev calls it "a medical necessity" — parallax and scroll effects trigger vestibular disorders. Lenis respects it by default. Build a real reduced variant, not a CSS near-zero reset: kill parallax, pinning, marquee crawl, cursor trails, loader theater; keep opacity-only or instant changes; branch per preference like gsap.matchMedia() branches per breakpoint (Trionn).
- Keyboard and focus: never remove focus outlines for the custom cursor; pinned and horizontal sections need a tab path to their end state; split text must stay screen-reader readable (SplitText 3.13 addresses the aria-splitting bug).
- Awwwards scoring: jury categories Design, Usability, Creativity, Content — widely reported as 40/30/20/10; awwwards.com sat behind a Cloudflare challenge in this sandbox, so treat the split as indicative. Certain regardless: sub-60fps scrubbing, long loaders, and broken accessibility lose points fastest; the circuit extends past Awwwards (Trionn lists FWA, Orpetron, CSS Design Awards, CSS Winner).

## 6. Sources

Opened and verified during this research (December 2026):
1. https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/
2. https://tympanus.net/codrops/2026/03/31/arnaud-roccas-portfolio-from-a-gsap-powered-motion-system-to-fluid-webgl/
3. https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/
4. https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/
5. https://tympanus.net/codrops/2026/02/13/1820-productions-minimal-design-maximal-motion/
6. https://tympanus.net/codrops/2026/12/02/what-the-rain-saw/
7. https://tympanus.net/codrops/2019/01/31/custom-cursor-effects/
8. https://tympanus.net/codrops/2021/05/26/how-to-code-a-crosshair-mouse-cursor-with-distortion-hover-effect/ (title verified)
9. https://tympanus.net/codrops/2025/12/29/2025-a-very-special-year-in-review/ (title verified)
10. https://www.joshwcomeau.com/animation/css-transitions/
11. https://www.joshwcomeau.com/animation/scroll-driven-animations/
12. https://github.com/darkroomengineering/lenis (README: features, settings)
13. https://registry.npmjs.org/lenis, https://registry.npmjs.org/gsap, https://registry.npmjs.org/ogl (dist-tags)
14. https://github.com/oframe/ogl (README)
15. https://threejs.org/ (r187)
16. https://developer.chrome.com/docs/css-ui/scroll-driven-animations/
17. https://web.dev/prefers-reduced-motion/
18. https://lenis.dev/ and https://lenis.darkroom.engineering/
19. https://barba.js.org/
20. https://motion.dev/
21. https://rive.app/
22. https://spline.design/
23. https://easings.net/
24. https://scroll-driven-animations.style/

Seen in search results (Hacker News search API), not opened from this sandbox:
25. https://gsap.com/blog/3-13/ and https://webflow.com/blog/gsap-becomes-free (GSAP free; gsap.com docs Cloudflare-blocked here)
26. https://developer.chrome.com/blog/spa-view-transitions-land/ (SPA view transitions, Chrome 111)
27. https://www.firefox.com/en-US/firefox/144.0/releasenotes/ (Firefox 144, View Transitions in all major browsers)
