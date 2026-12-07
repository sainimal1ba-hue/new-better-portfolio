# 04 - Live site telemetry: what award-winning portfolios actually run in the browser

Research date: December 7, 2026. Method: scripted headless-Chromium telemetry of ten
sites chosen as award-level references (plus one re-run), collected with
`/home/z/my-project/scripts/agent04/measure.py`; raw JSON per site in
`/home/z/my-project/scripts/agent04/results/`. Consolidation script:
`/home/z/my-project/scripts/agent04/analyze.py` (workspace scripts, not the repo).

Target URLs: https://www.zentry.com, https://igloo.inc, https://lusion.co,
https://unseen.studio, https://obys.agency, https://activetheory.net,
https://www.bruno-simon.com, https://dennissnellenberg.com, https://ellyloel.com,
https://example.com (the "smoke" slot; see section 1.4), plus a re-run of
https://unseen.co.

Headline (n = 7 sites that produced real data): median 0 CSS keyframes, 55
transition-animated elements, 738 DOM elements, 66 KB of JS, 818 KB total
transfer, 94 requests, fonts ready at 1044 ms, page load at 1371 ms. Award motion
is JavaScript timelines plus transform/opacity inline styles, not CSS keyframes.

## 1. Method

### 1.1 What ran

- Browser: Playwright-managed Chromium, launched headless with
  `--disable-blink-features=AutomationControlled --no-sandbox`. No GPU; WebGL is
  software-rendered (SwiftShader; `webgl2` context reports "WebGL 2.0 (OpenGL ES
  3.0 Chromium)").
- User agent: `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36
  (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36` (a desktop Mac UA; the real
  engine is Linux headless Chromium, so capability-detecting sites can and did
  diverge). Viewport 1440x900, device scale 1, locale en-US, timezone
  Asia/Calcutta.
- Navigation: `page.goto(url, wait_until="domcontentloaded", timeout=90000)`;
  on timeout the run continued anyway.
- Load phase: 20 preloader polls at 500 ms (fixed/absolute overlay >= 50% of
  viewport, z-index >= 40, opacity >= 0.25, plus a 0-8 character numeric counter
  probe and a body/html scroll-lock probe). Settle to at least 10 s after DCL.
- Census (one `page.evaluate` after settle): CSS `@keyframes` rule count from
  `document.styleSheets` (sheets whose `cssRules` throws are counted as blocked);
  animated-element census over the first 4000 elements (an element counts if
  computed `transition-duration` > 0 and `transition-property` != none, or
  `animation-name` != none), with duration/easing/animation-name histograms;
  `document.fonts` face and loaded counts; canvas/WebGL/THREE/GSAP/ScrollTrigger/
  Lenis/Locomotive detection (globals, classes, `data-lenis-*` attributes);
  split-text heuristics (h1-h3 with > 5 direct span children; `.line/.word/.char/
  [class*="split"]` count); cursor (`cursor: none` on html/body or
  `[class*="cursor"]` elements); video attributes; `performance.getEntriesByType
  ('resource')` count and transferSize sums by type; navigation timing; page
  heights.
- Scroll phase: up to 10 jumps of 1.5 viewports, 1200 ms apart, while a
  MutationObserver logs class/attribute and inline-style (transform/opacity)
  changes with timestamps, and a `requestAnimationFrame` loop samples frame
  deltas (avg fps, 1% low fps, % frames over 33 ms).
- Hover phase: up to 10 visible link/button/nav elements; computed-style snapshot
  before, `page.hover(force=true)`, 600 ms wait, snapshot after; diff of color,
  background, transform, letter-spacing, text-decoration, opacity, border color.
- Per-site soft deadline: 290 s wall clock. Console errors, page errors, and
  failed requests were recorded throughout.

### 1.2 Honest caveats

- FPS is indicative only. Rendering is software (SwiftShader) in a hidden
  headless tab, at a fake 60 Hz cadence. DOM-light sites sampled 57.5-60 fps;
  anything with real WebGL or video collapsed (zentry 7.9 fps avg, igloo 0.6, and
  lusion/unseen sampled 0 frames because their render loops starved the rAF
  sampler). Do not read these as the sites' real-world fps; read them as "what
  degrades first when the compositor budget disappears".
- Cross-origin stylesheets without CORS throw on `cssRules` and are counted
  "blocked" (unseen.studio: 1 blocked sheet; all others 0 blocked), so keyframe
  counts are lower bounds. Practically irrelevant here: these sites inline or
  same-host their CSS.
- `transferSize` is 0 for cross-origin resources without
  Timing-Allow-Origin, so per-type sums (js/css/font/img) are approximate.
  unseen.co reports 0 KB JS for this reason; its true JS weight is unmeasured.
  Video bytes fall outside the js/css/font/img buckets (zentry: 753 KB JS + 40 KB
  CSS + 1 KB img = 794 KB of its 2861 KB transfer; the rest is mostly video).
- The animated-elements census only sees elements that have a non-zero
  transition or a running animation name at rest, after ~10 s. JS-toggled states
  (GSAP timelines that have not fired, hover-only effects, lazy-mounted
  components) are invisible to it. It is a floor, not a ceiling.
- The census samples the first 4000 elements; all seven valid sites were under
  4000 elements, so sampling was exhaustive.
- Virtual-scroll sites report `document.documentElement.scrollHeight` equal to
  one viewport (900 px). Five of seven valid sites are in this state, so
  "scroll" telemetry for them reflects autonomous entry animations, not
  scroll-linked behavior (see section 4).
- Busy pages stretched the load phase past its 10 s target because each poll
  evaluate took seconds on a saturated main thread: settle was 42.3 s for
  zentry, 51.9 s for unseen.co, 24.5 s for lusion (vs. ~10 s for the rest).
  The census still completed on all three (24/24 fields, full DOM and resource
  data); nothing needed re-measurement. One re-run was done for a different
  reason: the original unseen.studio URL is a parked domain, so unseen.co was
  measured fresh (174.7 s wall, all fields complete).
- One UA/data point per site, one page (the homepage), no user media state, no
  reduced-motion flag, no cookies accepted.

### 1.3 Sites that partially or fully failed (from the errors/console/requestFailed fields)

| Site | Status | Evidence in the JSON |
|---|---|---|
| brunosimon (bruno-simon.com) | total failure | `goto-timeout-90s-continuing`; `https://www.bruno-simon.com/ :: net::ERR_CONNECTION_TIMED_OUT`; finalUrl `about:blank`; 3 DOM elements, 0 resources. Unreachable from this sandbox (curl on Dec 7, 2026 also timed out; agent 07's fetches in `research/07-award-winning-personal-portfolios.md` hit the same wall). Not re-run. |
| smoke | wrong URL slot | The run's `url` field is literally `https://example.com`; it measured the Example Domain page (22 elements, "Example Domain", 1 resource, 2 KB). Candidate domains probed Dec 7, 2026: smoke.tv 301-redirects to `https://television.domains/cannabis/smoke-tv/` (a domain-market page); smoke.to serves a Namecheap parking lander; smoke.studio serves an HTML page that immediately JS-redirects to a `/lander` URL; smokelabs.co did not respond. No award-winning "smoke" site resolves; the slot was lost to a placeholder URL, not to the method. |
| activetheory (activetheory.net) | capability-gated | Navigation ok, but the site served its own "Not Supported" fallback: title "Not Supported", 12 elements, 6 CSS rules, 1 keyframe (`fadeInOpacity`, 2 s, ease-in), 188 KB `unsupported-bg.jpg`, plus 6 aborted requests to its analytics/CMS. Active Theory's runtime rejected headless Chromium; no telemetry of the real experience is possible here. |
| unseen.studio | parked domain (superseded) | finalUrl `https://unseen.studio/` serves a GoDaddy parking lander (`img1.wsimg.com/parking-lander/...`, `web-api.aws.parking.godaddy.com/v1/parkingEvents`). The studio's live site is unseen.co, which I re-measured (row "unseen.co" below; run wall time 174.7 s, goto ok). |

Valid dataset for all statistics below: 7 sites - zentry, igloo, lusion, obys,
denniss, ellyloel, unseen.co.

## 2. Per-site telemetry

Two tables, one row per site. Durations/easings are the top computed
`transition-duration` / `transition-timing-function` values with counts from the
census histogram. "Anim els" = elements with active transitions + elements with
CSS animations, at rest. "Preloader" = fixed overlay behavior during the 10 s+
load phase. FPS from the scroll phase (software rendering; indicative only).

### 2.1 Motion and stack census

| Site | @keyframes | Anim els (trans+css) | Top transition durations | Top easings | Fonts faces/loaded (families) | Lenis | Custom cursor | WebGL / canvas | Videos | Split text |
|---|---|---|---|---|---|---|---|---|---|---|
| zentry.com | 0 | 39 + 0 | 0.5s x14; 0.6s+0.1s x8; 0.1s x4; 0.05s x3 | ease x19; cb(0.19,1,0.22,1) x8; cb(0.215,0.61,0.355,1) x3 | 19 / 4 (Roboto Mono, ZentryScreamer) | yes (html class + data-lenis) | no | WebGL; 3 canvases | 15 (14 muted, 13 loop, 0 autoplay) | 101 split-class els |
| igloo.inc | 0 | 0 + 0 | none | none | 2 / 0 (IBMPlexMono) | no | no | WebGL2 ok; 0 canvases mounted at census | 0 | none |
| lusion.co | 2 | 69 + 6 | 0.4s x17; 0.3s x12; 0.4s,0.4s x10 | ease,cb(0.4,0,0.1,1) x19; cb(0.35,0,0,1) x14 | 6 / 6 (Aeonik, IBMPlexMono, LusionMono) | no | no | WebGL; 3 canvases | 0 | 182 split-class els; 3s keyframes (arrow-animation x4, text-animation x2) |
| obys.agency | 0 | 84 + 0 | 0.8s x39 + 1.6s x39 (paired); 1s x3 | cb(0.16,1,0.3,1) x81 | 2 / 2 (Obys, ObysSans4) | no | no | WebGL; 1 canvas (#gl, fixed, z 9999) | 0 | 0 split classes, but char-level inline transforms observed (sec. 4) |
| dennissnellenberg.com | 8 | 55 + 5 | 0.3s x16; 0.5s x9; 0.25s x6; 0.8s x6 | cb(0.7,0,0.3,1) x28; cb(0.7,0,0.2,1) x8; ease-in-out x7 | 6 / 1 (Dennis Sans) | no | no | none | 0 | none; keyframes: circle1 2.7s x3, digitalball 6s, globe 5.4s |
| ellyloel.com | 0 | 201 + 0 | 0.2s x166; 0.5s+0.145s x12; 0.5s x12 | cb(0.25,0,0.4,1) x166 | 7 / 3 (Fraunces + fallback faces, JetBrains Mono) | no | no | none | 0 | none |
| unseen.co | 1 | 33 + 2 | 1s x20; 0.5s x5; 0.4s x5 | cb(0.16,1,0.3,1) x18; ease-out x9 | 3 / 3 (Neue Montreal, Saol Display) | no (uses ASScroll; html starts with `asscroll-disabled`) | yes (17 cursor-classed elements) | WebGL; 1 canvas | 0 | 0 classes, but line-level inline transforms observed (sec. 4); keyframe: loader 4s x2, cb(0.34,1.56,0.64,1) |
| brunosimon.com | - | - | - | - | - | - | - | - | - | total failure (sec. 1.3) |
| activetheory.net | 1 | 0 + 1 | none | ease-in | 1 / 1 (nbarchitekt) | no | no | no | 0 | "Not Supported" fallback page only |
| smoke slot | 0 | 22 + 0 | 0s | ease | 0 / 0 | no | no | no | 0 | measured example.com by mistake (sec. 1.3) |
| unseen.studio | 0 | 0 + 0 | none | none | 0 / 0 | no | no | no | 0 | GoDaddy parking lander (superseded by unseen.co) |

### 2.2 Load, weight, preloader, scroll, hover

| Site | Preloader (found at, state at end) | Resources | Transfer | JS | CSS | Page height | FPS avg / 1%-low (software) | Scroll-phase DOM mutations | Hover result |
|---|---|---|---|---|---|---|---|---|---|
| zentry.com | `.sting` overlay (fixed, z 100) found 1432 ms; never dismissed; no scroll lock; intro videos blocked `net::ERR_BLOCKED_BY_ORB` | 180 | 2861 KB | 753 KB | 40 KB | 14174 px = 15.7 viewports | 7.9 / 0.5 | 26 class + 434 style (bursts at scroll depths, sec. 4) | 0 picks captured (nav below threshold at rest) |
| igloo.inc | none found (experience gated behind its own loading screen) | 94 | 15039 KB (10645 KB images, 1492 KB music-highq.ogg) | 419 KB | 0 KB counted | 900 px (one viewport; 3D world) | 0.6 / 0.6 | 0 | 0 picks |
| lusion.co | `#preloader` (z 200) + `#transition-overlay` canvas found 442 ms; counter stuck "0" then "1"; body overflow hidden (scroll lock held) | 104 | 500 KB | 298 KB | 14 KB | 900 px (virtual scroll) | 0 frames sampled (rAF starved) | 35 style (section entries spaced 3-6 s, sec. 4) | 3/10 changed: buttons translate via JS ("Let's talk" translateY 44.4 px -> 21.2 px; transitions 0.4s) |
| obys.agency | fixed canvas #gl (z 9999) found 4987 ms; never removed - it is the site's WebGL layer, not a loader; no scroll lock | 25 | 59 KB | 37 KB | 3 KB | 900 px (virtual scroll) | 59.4 / 60; 0 frames over 33 ms | 2385 style in ~1.1 s (char cascade, sec. 4) | 0/10 anchors change (project links Makhno, Source Unknown, Autex, Odin's Crow; effects live on children/pseudo-elements) |
| dennissnellenberg.com | `.loading-container` (z 800, text "Hello / Bonjour") found 2577 ms; still up at 10 s; body overflow hidden (lock held) | 23 | 454 KB | 66 KB | 21 KB | 900 px (virtual scroll) | 59.2 / 30 | 378 style over 3.6 s (horizontal works track auto-pan, sec. 4) | 0/10 anchors change (nav uses JS magnetic links `.btn-click.magnetic` with `.btn-text-inner` flip spans, 0.8 s transitions) |
| ellyloel.com | none (no overlay detected at all) | 36 | 818 KB | 40 KB | 24 KB | 5455 px = 6.1 viewports (native scroll) | 57.5 / 59.5; 0.7% frames over 33 ms | 0 (nothing mutates on scroll) | 0/10 change on the element (0.2 s transitions; underline effects on pseudo-elements) |
| unseen.co | `.loader--animate` (z 12000, vertical "U N S E N N E" brand letters) found 2990 ms; Enter / "Enter without audio" gate; body overflow hidden | 125 | 7137 KB (4337 KB images, 948 KB audio.webm) | 0 KB counted (cross-origin transferSize 0) | 8 KB | 900 px (virtual scroll, ASScroll) | 0 frames sampled (rAF starved) | 164 style over ~18 s (line reveals, sec. 4) | Enter buttons change opacity on hover |
| brunosimon.com | - | 0 | 0 | 0 | 0 | - | - | - | - |
| activetheory.net | none | 5 | 207 KB | 0 KB | 0 KB | 900 px | 59.2 / 30.1 | 0 | 0/0 |
| smoke slot | none | 1 | 2 KB | 2 KB | 0 | 900 px | 60 / 59.5 | 0 | 0/1 |
| unseen.studio | none | 10 | 226 KB | 208 KB | 5 KB | 1340 px | 60 / 59.5 | 0 | 0/6 (parking lander links) |

Load timings (navigation API + document.fonts.ready, ms): zentry TTFB 164 / DCL
1366 / load 1371 / fonts 1431 / FCP 812; igloo 145/206/208/217/220; lusion
157/407/408/417/280; obys 1007/1064/1438/1044/1073; denniss 1016/2492/2494/2206/
2464; ellyloel 197/720/946/823/540; unseen.co 901/2218/5769/1758/1780.

## 3. Cross-site aggregates (n = 7 valid sites)

Medians (raw values in parentheses):

- CSS `@keyframes` rules: **0** (0, 0, 2, 0, 8, 0, 1). Maximum on any site: 8
  (denniss). Award sites do not ship CSS keyframe animation systems.
- Elements with active transitions: **55** (0, 33, 39, 55, 69, 84, 201).
- Elements with CSS animations at rest: **0** (0, 0, 0, 0, 2, 5, 6).
- Total DOM elements: **738** (27, 489, 671, 738, 1261, 1481, 1554).
- Animated share of DOM (transitions + animations / total): **5.1%**
  (0%, 3.1%, 4.7%, 5.1%, 5.4%, 12.3%, 30.0%). One animated element per ~20 DOM
  nodes at rest; ellyloel's 30% is the outlier and comes from one 0.2 s
  transition applied to 166 elements.
- Font faces declared / loaded: **6 / 3** (faces: 2-19; loaded: 0-6).
- Resource requests: **94** (23-180).
- Total transfer: **818 KB** (59, 454, 500, 818, 2861, 7137, 15039 KB).
- JS transfer: **66 KB** (0-counted, 37, 40, 66, 298, 419, 753 KB; the 0 is a
  measurement gap, see 1.2). The three DOM-driven sites cluster at 37-66 KB.
- CSS transfer: **14 KB** (0-40 KB).
- Document height: **900 px, i.e. one viewport** - 5 of 7 sites are
  single-viewport virtual-scroll/fullscreen apps. Real page heights: zentry
  14174 px (15.7 viewports), ellyloel 5455 px (6.1 viewports).
- Fonts ready (document.fonts.ready): **1044 ms** (217-2206 ms).
- Navigation load event: **1371 ms** (208-5769 ms).
- Preloader completion: **observed 0 of 5 sites** that have loaders (zentry,
  lusion, denniss, unseen.co, plus obys' WebGL-layer false positive). Overlays
  were found at a median of **2577 ms** (442, 1432, 2577, 2990, 4987 ms) and all
  were still present when measurement ended (10-52 s later). In every case the
  cause is environmental: blocked CDN video (zentry), software-WebGL asset
  pipeline stalling a 0-100 counter (lusion), waiting for full asset load
  (denniss), or an explicit user-gesture Enter gate (unseen.co). Loader
  durations therefore could not be measured; only loader appearance times could.

Percentages (n = 7):

- Lenis: **1/7 (14%)** - zentry only. unseen.co uses ASScroll; lusion, obys, and
  denniss run their own or no smooth-scroll layer; ellyloel is native.
- Custom cursor: **1/7 (14%)** - unseen.co (17 cursor-classed elements). Caveat:
  a custom cursor that mounts on first mousemove would be missed here; but the
  static-DOM evidence is 1/7, not "everyone".
- WebGL/canvas in the DOM at rest: **4/7 (57%)** (zentry 3, lusion 3, obys 1,
  unseen 1); counting igloo's gated WebGL world, 5/7 (71%) use WebGL somewhere.
- GSAP globals: **2/7 (29%)** - denniss (gsap 3.9.1 + ScrollTrigger), zentry
  (ScrollTrigger 3.13.0 global; gsap core bundled inside Nuxt chunks). The other
  five ship bespoke animation code.
- Split text: **2/7 (29%)** by class evidence (zentry 101, lusion 182 elements);
  4/7 (57%) if counting observed char/line-level inline-transform cascades
  (obys, unseen.co included).
- Video elements: **1/7 (14%)** - zentry with 15.
- Marquee/ticker elements: **0/7**. Sound toggle: **0/7** detected by text scan
  (unseen.co's audio is behind its Enter gate, not a visible toggle).

Easing and duration discipline (the strongest pattern in the data): every site
concentrates on one or two curves - obys 81/84 animated elements on
`cubic-bezier(0.16,1,0.3,1)`, ellyloel 166/201 on `cubic-bezier(0.25,0,0.4,1)`,
denniss 28/55 on `cubic-bezier(0.7,0,0.3,1)`, unseen 18/35 on
`cubic-bezier(0.16,1,0.3,1)`, lusion 36/75 on the
`cubic-bezier(0.4,0,0.1,1)`-family. Per-site modal transition durations: 0.2 s
(elly), 0.3 s (denniss), 0.4 s (lusion), 0.5 s (zentry), 0.8+1.6 s (obys), 1 s
(unseen) - median of the modes ~0.45 s. 100% of the 3400+ scroll-phase inline
mutations observed across sites touched only `transform` and `opacity` (plus
`visibility: visible` accompanying opacity flips in zentry).

## 4. Motion census narratives (the 3 most complete sites)

Reconstructed from the phase timelines in the JSONs (MutationObserver entries
with timestamps, scroll position log, preloader polls, census).

### 4.1 zentry.com - the scroll-choreography reference

A Nuxt app (entry chunk 980 KB, 753 KB JS total, 44 stylesheets, 920 CSS rules,
0 keyframes; ScrollTrigger 3.13.0 and Lenis on `<html>`). Page: 14,174 px, 15.7
viewports, the only site in the set with a long real document scroll.

Load sequence: TTFB 164 ms, FCP 812 ms, DCL 1366 ms, fonts ready 1431 ms (19
faces declared, 4 loaded - Roboto Mono and the display face ZentryScreamer).
The `.sting` fixed overlay (z 100) appears at 1432 ms; in this run it never
dismissed because its intro videos on cdn.zentry.com were blocked
(`net::ERR_BLOCKED_BY_ORB`, 17 failed requests total, including analytics and a
GrowthBook API call that failed DNS). The body was never scroll-locked, and the
full DOM (1261 elements) built behind the overlay anyway, so the scroll
choreography was still measurable.

Scroll choreography (scroll positions in viewports; mutation bursts from the
0.5 s buckets): first jump to y = 1350 px (1.5 viewports) fires a 30-mutation
style burst - `opacity: 1; translate: none; ...` sets, the GSAP autoAlpha
reveal pattern. A `scrollyVideo` container flips to `video-hidden` around y ~ 5900
px (6.5 viewports). Then bursts at y ~ 2700, ~4050 (32 mutations), ~5400 (22),
~6750 (23). At y = 8100-9450 px (9-10.5 viewports) the biggest early cluster:
117 style mutations across two 0.5 s buckets (24 + 93) plus class flips at
y = 8100 - a `scrollyVideo` container goes
`video-hidden` -> `video-visible`, `nexusItem` becomes `active`, and the
`whoWeAreInteractive__cardImg` images get `loaded` classes. After a 100-second
main-thread stall (software rendering of the heavy middle sections; frame times
up to 1833 ms, avg 7.9 fps), the last three jumps (y = 10800-13274, 12-14.7
viewports) fire 209 more mutations: `whoWeAreInteractive` gains `interactive`,
and 13 partner-logo `IMG`s flip to `image loaded partners__logoIcon` at once -
lazy loading is bound to section entry, not to network idle. Media: 15 `<video>`
elements, 14 muted, 13 looping, 0 with autoplay attribute - playback is
scroll-triggered via JS. Hover phase captured nothing: after the scroll return
to top, no link/button met the visibility/opacity thresholds, so zentry's hover
behavior went unmeasured (honest gap).

Pattern: reveal cluster roughly every 1.5-3 viewports; media and image loading
tied to depth; a single 0.5 s/0.6 s duration pair and `ease` +
`cubic-bezier(0.19,1,0.22,1)` (expo-out) carrying most transitions.

### 4.2 obys.agency - the entry cascade

The lightest full experience in the set: 59 KB total transfer, 37 KB JS, 3 KB
CSS, 2 self-hosted font faces (Obys, ObysSans4, both loaded by 1044 ms), 84
elements with transitions, 0 keyframes, one fixed WebGL canvas (#gl, z 9999)
running the grain/distortion layer.

What the MutationObserver saw after the (virtual) scroll phase started: an
entry cascade of 2385 inline style mutations (1500 logged; the observer's cap)
completing in about 1.1 s
(0.5 s buckets: 47 at 11.5 s, 1406 at 12.0 s, 47 at 12.5 s). The logged entries
show SPANs receiving `transform: translate3d(0%, X%, 0px)` where X advances
0.8-1.1% per span in sequence - a per-character stagger where each character
moves a small percentage distance - and DIVs receiving
`translate3d(-4.916%, 24.15%, 0px)` style two-axis transforms. This matches the
census: 39 elements carrying paired `0.8s` + `1.6s` transition durations and 81
elements on the single easing `cubic-bezier(0.16,1,0.3,1)`. The whole homepage
text lands in about one second, every animated property is
transform/opacity, and the rAF sampler read 59.4 fps average with zero frames
over 33 ms even in software rendering - a DOM-light page that stays smooth when
the GPU disappears.

The document height is 900 px: the page does not natively scroll; the script's
`window.scrollTo` had nowhere to go (max scroll 0), so what was captured is the
autonomous load choreography, not scroll-linked behavior. Hover probes on the
client-list links (Makhno, Source Unknown, Autex, Odin's Crow) changed nothing
on the anchors themselves - their hover presentation lives on child elements or
pseudo-elements, which the computed-style diff cannot see.

### 4.3 dennissnellenberg.com - preloader gate + horizontal pan + the only CSS keyframes

GSAP 3.9.1 + ScrollTrigger exposed as globals (the only site with gsap core
detected). 489 DOM elements, 23 resources, 454 KB transfer, 66 KB JS, 721 CSS
rules, 8 keyframes - the only meaningful keyframe count in the dataset:
`circle1` (2.7 s, on 3 elements), `digitalball` (6 s), `globe` (5.4 s) - the
rotating 3D-ish objects on his homepage are the one thing these sites trust to
CSS keyframes: continuous loops.

Load sequence: TTFB 1016 ms, FCP 2464 ms, fonts ready 2206 ms (6 faces declared,
only 1 loaded - Dennis Sans; the other weights never load on the homepage).
The preloader is a `.loading-container` (z 800) whose text content is
"Hello / Bonjour" - a language choice screen - found at 2577 ms. It held the
body at `overflow: hidden` (scroll lock) for the entire 10 s observation window,
waiting for full asset load (largest asset: DSC07033.jpg, 137 KB).

Post-load motion without any scroll input: an absolutely positioned horizontal
works track (panels at `left: 2082px`) pans continuously for 3.6 s, transform
going from `translate(-58.8%, 0%)` to `translate(-79.0%, 0%)` - about 5.6% of
track width per second - 378 style mutations at ~60 update ticks per second
(two elements per tick: a panel and its wrapper). The
page auto-pans its horizontal gallery as an entrance gesture. Census durations:
0.3 s x16, 0.5 s x9, 0.25 s x6, 0.8 s x6, dominated by the strong custom
in-out `cubic-bezier(0.7,0,0.3,1)` x28. Nav hover is a JS magnet: anchors carry
`.btn-click.magnetic` with nested `.btn-text` / `.btn-text-inner` flip spans and
0.8 s transitions; hovering the anchor's center in headless produced no
computed-style change because magnetism responds to pointer offset, which is
zero at center - the effect is invisible to a static diff but real in the DOM.

### 4.4 Contrast case: ellyloel.com

An accessibility-first design-engineer portfolio (no Awwwards listing exists
for it; award status checked December 2026, see
`research/07-award-winning-personal-portfolios.md`) with 0 preloader, 0 keyframes, 0 canvas, 0 videos, 0
smooth-scroll library, and 0 DOM mutations of any kind during a full native
scroll through its 5455 px (6.1 viewports) page. All motion rests on 201
elements carrying CSS transitions - 166 of them a single 0.2 s duration with a
single `cubic-bezier(0.25,0,0.4,1)` easing - plus pseudo-element underline
hovers (invisible to the element-level computed-style diff: 0/10 changed) and
Astro view transitions. 818 KB total, 40 KB JS, 946 ms load. It is the proof
that "award level" does not require a WebGL stack, a loader, or scroll
observers - it requires one consistent micro-motion system applied everywhere.

## 5. What this means for the Sainimal portfolio

Hard numeric targets, each traced to the medians above (n = 7 valid sites).

1. Animation count per page: 40-60 transition-animated elements (median 55;
  range 33-201 excluding the WebGL worlds). Cap the portfolio at ~60 animated
  elements per page. CSS @keyframes: 0-8 total, and only for continuous loops
  (a loader pulse, a rotating object); the median is 0 because entrances run on
  JS timelines. GSAP+ScrollTrigger (2/7 sites) or ~200 lines of bespoke rAF code
  (obys, 37 KB JS) are both legitimate; the portfolio should pick one, not both.
2. Entrance durations: 0.4-0.8 s per element (per-site modal durations 0.2-1.0 s,
  median of modes ~0.45 s). Two-phase entrances for hero moments: 0.8 s move +
  1.6 s settle (obys' paired durations, 39 elements). The whole first-screen
  cascade must finish in about 1.1 s (obys completed 2385 mutations in ~1.1 s;
  lusion's section entries were spaced 3-6 s apart and felt like the slow end).
3. Hover: 0.2-0.4 s transitions (elly 0.2 s, lusion 0.4 s, zentry 0.5/0.1 s
  pairs). Zero of seven sites changed the anchor's own color/background on
  hover - award hovers are JS transforms (lusion buttons physically move
  15-25 px), magnetic offsets (denniss), or pseudo-element underlines (elly).
  Build hover as transform/opacity on the element or its pseudo-element, never
  as a color swap.
4. Easing: exactly one primary cubic-bezier for the whole site, used by 80%+ of
  animated elements (obys 81/84, elly 166/201). Take `cubic-bezier(0.16, 1, 0.3,
  1)` (expo-out family, used by obys and unseen) for entrances and
  `cubic-bezier(0.7, 0, 0.3, 1)` (denniss' strong in-out) if a heavier feel is
  wanted. More than two curves site-wide is off-pattern for this cohort.
5. Preloader: skip the counter. Loader overlays appeared at a median of 2577 ms
  and none completed in degraded conditions (0/5); the sites that degrade
  gracefully are the ones that never scroll-lock (zentry) or gate explicitly
  behind a user choice (unseen.co's "Enter / Enter without audio"). Target for
  the portfolio: content visible behind any gate by 2.5 s, no scroll lock
  longer than 2.5 s, no fake 0-100 counter (lusion's counter stuck at 1% is
  what a stalled counter looks like to a real low-end user).
6. Scroll distance and reveal rhythm: total page 6-10 viewports (elly 6.1 is the
  honest DOM-portfolio size; zentry's 15.7 is the maximal case). Fire a reveal
  cluster every 1.5-3 viewports (zentry's bursts at 1.5, 3, 4.5, 6, 7.5, 9, 10.5,
  12, 14.7 viewports). Bind image loading to section entry, not network idle
  (zentry flipped 13 partner-logo images to loaded within ~50 ms at 12
  viewports depth). If a scroll-linked video is used, flip it hidden->visible at
  ~9 viewports depth like zentry's `scrollyVideo` (y = 8100 px).
7. Compositor discipline: 100% of the ~3400 observed scroll-phase mutations
  across all sites were transform/opacity (+ visibility). No layout properties
  anywhere in the hot path. This is also why obys/denniss/elly sampled 57-60
  fps even in software rendering. The portfolio's animation code must be
  auditable on this rule alone.
8. JS budget: median 66 KB; the DOM-driven award sites cluster at 37-66 KB
  (obys 37, elly 40, denniss 66). Hard ceiling 150 KB (lusion's 298 KB is the
  generous case; zentry's 753 KB is a full Nuxt app with 15 videos and is the
  wrong model for a personal portfolio). Target: <= 60 KB compressed JS for the
  whole site including the animation system.
9. Weight: <= 818 KB total transfer (the median, and elly's exact number as the
  DOM-portfolio ceiling); images <= 350 KB (elly: 349 KB); no megabyte audio
  (unseen 948 KB, igloo 1492 KB - only acceptable behind an explicit user gate).
  No 15-video homepage (zentry is the 1/7 exception).
10. Fonts: 2 families, <= 6 faces total (median faces declared 6), self-hosted,
  with metric-compatible fallback faces like elly's "Fraunces Fallback: Times
  New Roman". Target `document.fonts.ready` < 800 ms (cohort median 1044 ms;
  lusion 417 ms and igloo 217 ms show it is achievable while still custom).
11. Smooth scrolling: do not assume Lenis (1/7). ASScroll (unseen) or native
  scroll + transform choreography (zentry, elly) are equally award-credible.
  Prefer keeping a real document height like zentry/elly: 5/7 virtual-scroll
  sites report a 900 px document, which costs anchors, find-in-page, and
  keyboard scrolling - accessibility points the owner (an accessibility
  auditor) cannot afford to lose.
12. Resilience over gating: activetheory's hard capability gate meant a
  headless/low-capability browser got 12 elements and a "Not Supported" page;
  zentry kept a fully built 1261-element DOM with 17 failed requests and still
  choreographed. For a portfolio whose owner audits WCAG for a living, the
  zentry pattern (progressive content that degrades, not a gate) is the only
  defensible one.

Sources: all numbers above are from the telemetry JSONs listed in the header
(retrieved December 7, 2026) produced by
`/home/z/my-project/scripts/agent04/measure.py`; site URLs as listed in section
1. External context for the two things this run could not measure (real-world
FPS, real preloader durations): `research/02-awards-motion-study.md` (loader
counter conventions 2-4 s) - marked as unverified by this telemetry.
