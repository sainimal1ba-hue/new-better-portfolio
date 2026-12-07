# 05 — Scroll and Animation Code Forensics

A mechanical census of the real JavaScript/CSS/HTML source of 13 award-winning portfolio and studio sites (bundles captured from live production CDNs), plus source-level breakdowns of two open-source portfolios. Every timing value in this file was extracted from the downloaded bundles with the scanner described in section 1; nothing here is guessed from watching videos of the sites. Owner context: Sainimal G E, portfolio rebuild (see /home/z/my-project/portfolio-facts.md).

---

## 1. Method and file inventory

**Scanner.** `/home/z/my-project/scripts/agent05/census.py` (written by the previous agent, read and re-run by this one) fingerprints each file for: library markers (gsap, ScrollTrigger, ScrollSmoother, Lenis, locomotive-scroll, split-type, Splitting, framer-motion, barba, taxi, swup, three, ogl, curtains, rive, lottie, howler, svelte/vue/nuxt/astro), timing values (cubic-bezier strings, `duration:` values, `stagger`, `scrub`, `toggleActions`, GSAP ease names), scroll architecture evidence (`data-scroll-container`, `scrollerProxy`, `gsap-ticker-lenis`, `lagSmoothing`, wheel/touch multipliers), reveal class systems, preloader markers, `prefers-reduced-motion` usage, performance hints (will-change, content-visibility, fetchpriority, font-display), and WebGL markers (GLTFLoader, DRACOLoader, KTX2Loader, EffectComposer, shader tokens). This agent added one glue script, `/home/z/my-project/scripts/agent05/aggregate.py`, which re-runs `census.scan()` over all 52 files and additionally aggregates normalized cubic-bezier strings (whitespace/precision normalized, merged across files), CSS `transition/animation` durations in milliseconds (the census only catches JS `duration:`), and CSS named timing functions. Raw outputs preserved at `scripts/agent05/census-all.txt` and `scripts/agent05/aggregate-out.txt`.

**Inventory (52 files, ~11 MB, all captured with a browser UA).** Site URL is the citation for every bundle in its row.

| Site | URL | Files scanned |
|---|---|---|
| Zentry | https://zentry.com | zentry.html, zentry-entry.js, zentry-entry.css, zentry-lenis.css, z-Hero._TtEvqOw.js, z-Intro.C1pKIlUR.js, z-Bento.BLe2ICY1.js, z-Nexus.CYSF_xZi.js, z-LoaderProvider.BLvij7zg.js, z-PageTransiton.Daia2BJ2.js, z-ScrollyVideo.VPCYfRWn.js, z-SmoothScrollLenis.DSe6Lsn_.js |
| Igloo Inc | https://www.igloo.inc | igloo.html, igloo-index.js, igloo-app3d.js |
| Lusion | https://lusion.co | lusion.html, lusion-hoisted.js, lusion.css |
| Obys Agency | https://obys.agency | obys.html, obys-d.js, obys-d.css, obys-style.css, obys-inline-0/1/2.js, obys-cfg.json |
| Active Theory | https://activetheory.net | activetheory.html, at-app.js |
| Dennis Snellenberg | https://dennissnellenberg.com | dennissnellenberg.html, ds-index.js, ds-components.css, ds-style-new.css |
| Elly Loel | https://ellyloel.com | ellyloel.html, elly-main.js, elly-style.css |
| darkroom.engineering | https://darkroom.engineering | darkroom.html, darkroom-index.js |
| basement studio | https://basement.studio | basement.html |
| Cuberto | https://cuberto.com | cuberto.html, cuberto-main.js, cuberto-gsap.js, cuberto-st.js, cuberto-dist.js, cuberto-c1.js, cuberto-page.js |
| WØRKS | https://works.studio | works.html, works-app.js, works-index.js, works-main.js, works-270.js, works-inline.js |
| Lenis (library site) | https://lenis.dev | lenisdemo.html |
| Unseen | (parked domain) | unseen.html — 709 bytes of a GoDaddy-style parking lander; NOT usable evidence for the studio's code. Excluded from conclusions. |

Notes on the inventory: `awwwards.html` named in the task brief does not exist on disk (verified); it was never downloaded, so nothing is claimed about awwwards.com. `works-*.js` was identified from its own markup: title "WØRKS", canonical https://works.studio/ (og:url and canonical both present in works.html). `lenisdemo.html` is the Lenis library's own site (title "Lenis – Smooth Scroll", canonical https://lenis.dev) and is by the darkroom.engineering team, the same team as darkroom.html.

**Scanner caveats (important for interpreting section 2).** The census regex for `spline` matches the internals of GSAP's CustomEase (which uses spline math), so `spline: N` counts are false positives in any bundle that also contains GSAP (zentry-entry, z-Hero's is real, igloo, lusion). In `at-app.js`, which contains no GSAP, the 58 `spline` matches are camera/path math in Active Theory's own engine, not the Spline design tool (unverified either way; no @splinetool runtime signature found). Zentry's Spline usage IS real: z-Hero imports a `SplineComponent` and loads a scene from `https://cdn.zentry.com/raw/upload/v1756113028/zentry/spline/A1_update_p8uuko.spline`.

**Open-source repos studied (section 4 and 8):**
- brunosimon/folio-2019 — https://github.com/brunosimon/folio-2019 (local partial copy + raw file fetches, see section 8).
- AliBagheri2079/dennis-snellenberg-portfolio — https://github.com/AliBagheri2079/dennis-snellenberg-portfolio (194 stars as of 2026-12; a Next.js reimplementation of one of the sites scanned above; full tarball downloaded to scripts/agent05/oss-snellenberg/, only source files read).

---

## 2. Per-site stack table

Built from census-all.txt plus targeted extraction of the wiring code. "Version" column only where the bundle itself exposes a string.

| Site | Animation libs (version evidence) | Scroll architecture | Reveal system | WebGL stack | Page transitions | Audio |
|---|---|---|---|---|---|---|
| Zentry (https://zentry.com) | GSAP 3.13.0 (`Ne.version=...="3.13.0"` in zentry-entry.js), ScrollTrigger, ScrollSmoother + Flip + SplitText bundled, SplitText-like `useSplitText` (type:"words") | Lenis via `SmoothScrollLenis` Vue component: duration 0.6, touchMultiplier 2, smoothTouch false, `scrollerProxy` + `gsap.ticker` + `lagSmoothing(0)`; gsap.config({ignoreMobileResize:true}) | Word-split opacity stagger 0.1 + 3D rotate title reveals; IntersectionObserver + MutationObserver | three (GLTFLoader/KTX2Loader/DRACOLoader in z-LoaderProvider), real Spline scene for hero | `PageTransiton` overlay (0.8s in / 0.6s out) driven by page-state events; event-queue loader (LOAD_PROGRESS/LOAD_COMPLETE) | Howler-like sfx: whoosh sprite `/audio/sfx/whoosh.mp3` with 3 random variants |
| Igloo Inc (https://www.igloo.inc) | GSAP 3.12.5 (ScrollTrigger 3.12.5 + `gsap.registerPlugin(CustomEase, ScrollTrigger)`, `gsap.config({force3D:!0})`), 5 CustomEase paths | Native scroll (no lenis/locomotive markers); body overflow hidden during load | Svelte class toggles; loader outro transitions | three r165 (`three_revision` 165), GLTFLoader 27, KTX2Loader 18, DRACOLoader 9, EffectComposer | Svelte outro transitions (250ms/750ms, easeOutCubic) | none found in scanned files (unverified) |
| Lusion (https://lusion.co) | No GSAP string at all — own tween engine (7 fromTo, 8 timeline tokens); bundled split-type (defaults line/word/char, types ["lines","words","chars"]) | Custom smooth scroll: transform wrapper via `translate3d(0,-$...)` (40 matches), 56 `lerp`, 39 `velocity` tokens — their own Lenis-class engine | `is-inview`/`is-visible` classes + 68 classList ops | three r158, 198 gl_FragColor, simplex/snoise 11, fbm 12 | `is-loaded/ready` state classes (loader system, 127 loader tokens) | not found in scanned files (unverified) |
| Obys (https://obys.agency) | Web Animations API (element.animate) with custom named eases "o2", "i3", "o6"; framer-motion markers (3) | Custom lerp scroll (45 lerp, 14 virtual translate3d wrapper) | `.reveal` classes (15), IntersectionObserver | minor (uniform float 4, void main 2 — one small shader) | loader + counter + namespace markers | none found |
| Active Theory (https://activetheory.net) | No GSAP; own engine (207 lerp, 80 Pass) | Custom virtual scroll with scroll-snap (5) | classList ops 16 | three + GLTFLoader 6, DRACOLoader 2, 13 gl_FragColor; Vue markers (1) | loader + namespace (23) system | none found in scanned files |
| Dennis Snellenberg (https://dennissnellenberg.com) | GSAP + ScrollTrigger (loaded in dennissnellenberg.html head), jQuery selectors throughout ds-index.js | Locomotive Scroll v4 (`data-scroll-container`, `smooth:true`) + `ScrollTrigger.scrollerProxy` + `scroll.on("scroll", () => ScrollTrigger.update())`; `scrollTo(value,0,0)` proxy | `.span-lines.animate`, `.fade-in.animate`, toggleActions 'play none none reset' | none | barba v2 (`sync:true, timeout:7000`, leave/enter hooks, kill ScrollTriggers on beforeEnter) | none found |
| Elly Loel (https://ellyloel.com) | Web Animations API for accordions; framer-motion marker (1) | Native scroll + `scroll-behavior` CSS | IntersectionObserver 2, MutationObserver 1 | none | none (multi-page) | Howler (17): `Howler.volume(.25)`, `localStorage.getItem("sound-enabled")` |
| darkroom.engineering (https://darkroom.engineering) | Custom JS (no GSAP markers) | They author Lenis; site itself uses matchMedia-gated custom scroll (`(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`) | sessionStorage state + class toggles | none | route banner CSS animation with `--route-banner-duration` | none found |
| basement.studio (https://basement.studio) | CSS-first: 39x `animation/transition duration 16s` + `fade-up` classes | Native (Next.js app) | `.fade-up` (39) | none | none found in HTML | none |
| Cuberto (https://cuberto.com) | GSAP (>= 3.11: "Requires GSAP 3.11.0 or later" in cuberto-st.js), ScrollTrigger, ScrollSmoother 3.15.0 also bundled | Lenis on non-touch only (`n.isTouch||(this.lenis=new v...)`): `lenis.on("scroll", n.update)`, `gsap.ticker.add(e=>this.lenis.raf(e*1e3))`, `gsap.ticker.lagSmoothing(0)`, `flushLenis()` stop/start; Lenis defaults visible: lerp 0.1, syncTouchLerp 0.075, touchInertiaExponent 1.7 | Astro islands (72 astro markers in HTML) + class toggles | none | none found in scanned files | none |
| WØRKS (https://works.studio) | GSAP 3.12.5 (ScrollTrigger version 3.12.5), Flip (filter flipState), 4 CustomEase paths (smoothSlide family) | Native (Next.js) | IntersectionObserver-based `useIntersection`, 5 observers | none | Next `routeChangeComplete` event -> `.page-transition` element; homepage loader timeline | none found |
| Lenis site (https://lenis.dev) | Lenis 117 markers | Lenis (it is the product) | — | none | none | none |
| folio-2019 (open source) | GSAP ^3.12.5 (package.json) | No scroll: physics car world; camera follows car (easing 0.15) | tick-based uniform updates | three ^0.164.1, cannon ^0.6.2, EffectComposer + 2 custom blur passes + glows pass | Zone in/out camera angle + blur transitions | Howler ^2.2.4 (engine, brick, horn, reveal sounds) |

Dominant libraries across the 13 bundles, by number of sites with confirmed usage: GSAP (zentry, igloo, cuberto, snellenberg, works, folio-2019 = 6; plus GSAP-like CustomEase paths in works) > Lenis (zentry, cuberto, lenis.dev, darkroom family = 4) > three.js (zentry, igloo, lusion, activetheory, folio-2019 = 5, but for different jobs) > Locomotive Scroll v4 (snellenberg = 1) > barba (snellenberg = 1) > split-type (lusion = 1) > Howler (elly, folio-2019, zentry-sfx = 3). Three sites (lusion, obys, activetheory, darkroom) ship NO GSAP and run their own engines — the "award look" does not require GSAP, but every GSAP user in the set reaches for the same wiring (section 4, P5).

---

## 3. Aggregate value census (the money table)

All numbers from `aggregate-out.txt` (52 files). Cubic-bezier strings are normalized (whitespace and trailing zeros removed) and counted with multiplicity across files.

### 3.1 Cubic-bezier strings, ranked by frequency

| Rank | Bezier | Count | Sites | Approx. character |
|---|---|---|---|---|
| 1 | cubic-bezier(0.4, 0, 0.6, 1) | 39 | basement.studio | exactly `ease-in-out` (quad) — their ambient 16s fade-ups |
| 2 | cubic-bezier(0.4, 0, 0.1, 1) | 32 | lusion.co | fast-out, very-slow-in (long tail) |
| 3 | cubic-bezier(0.35, 0, 0, 1) | 32 | lusion.co | slightly punchier variant of #2 |
| 4 | cubic-bezier(0.16, 1, 0.3, 1) | 18 | dennissnellenberg, lusion, obys, cuberto | the "easeOutExpo-ish" signature — the single most cross-site curve |
| 5 | cubic-bezier(0.34, 1, 0.64, 1) | 9 | dennissnellenberg | Material "standard decelerate" (easeOutCubic-quad) |
| 6 | cubic-bezier(0.23, 1, 0.32, 1) | 8 | activetheory.net, darkroom.engineering | near-identical to rank 4 (easeOutQuint family) |
| 7 | cubic-bezier(0.7, 0, 0.2, 1) | 6 | dennissnellenberg | heavy easeInOut (Material "standard accelerator"-mirrored) |
| 8 | cubic-bezier(0.36, 0, 0.66, 0) | 5 | dennissnellenberg | easeIn |
| 9 | cubic-bezier(0.19, 1, 0.22, 1) | 4 | activetheory.net, obys.agency | easeOutExpo variant |
| 10 | cubic-bezier(0.22, 1, 0.36, 1) | 3 | darkroom, obys | rank-4 variant |
| 11 | cubic-bezier(0.1, 0, 0.1, 1) | 3 | lusion.co | extreme easeOut (nearly easeOutExpo) |
| 12 | cubic-bezier(0.45, 0, 0.55, 1) | 1 | obys (WAAPI) | literal ease-in-out |
| 13 | cubic-bezier(0.25, 0, 0.4, 1) / (0.25,0,0.3,1) / (0.25,0,0.2,1) / (0.25,0,0.5,1) | 1 each | ellyloel.com | Open-Props-style ease family (see 6) |
| 14 | cubic-bezier(0.3333, 1, 0.6667, 1) | 1 | darkroom | 1/3-2/3 easeOutQuint |
| 15 | cubic-bezier(0.77, 0, 0.175, 1) | 1 | darkroom | heavy inOut (easeInOutQuint-like) |
| — | 14 singleton curves | 1 each | activetheory.net | the full animate.css zoo (back/anticipate curves like (0.175,0.885,0.32,1.275)) — legacy presets, not a system |

Cluster analysis: every high-frequency curve except basement's ambient one is a **deceleration curve with y1 >= 0.19 and y2 <= 0.36** — i.e., "fast leave, long glide in". Sites converge on 0.16–0.23 / 1 / 0.3–0.36 / 1. Snellenberg alone also carries the complementary acceleration/heavy inOut curves (ranks 7, 8) for exits.

### 3.2 Duration values

**JS `duration:` (GSAP seconds, 126 observations, excluding literal 0 which is used 38 times for instant sets):** median **1.25 s**, mean 2.44 s. Ranked: 1s (18), 2s (12), 3s (9), 7.5s (8, all igloo intro camera), 2.5s (5), 1.25s (5), 4s (4), 14s (3, igloo slow camera drifts), 1.45s (3), 5s (3), 0.25s (1), 1.125s (1), 1.2s (1), 1.4s (1), 1.6s (1), 1.75s (1, Snellenberg fade-in).

**CSS durations (188 observations across .css/.html):** median **400 ms**, mean 542 ms. Ranked: 400ms (45), 300ms (35), 500ms (29), 150ms (24), 800ms (9), 600ms (6), 1000ms (5), 145ms (5), 250ms (4), 1400ms (4), 2000ms (3), 100ms (3), 1200ms (3), 1600ms (3), 3000ms (3). Outlier: basement's 16s fade-ups (39 instances, `duration:16s` + cubic-bezier(0.4,0,0.6,1)) — an ambient, not interactive, duration class.

Interpretation: the field's interaction durations are 150–800 ms in CSS, and 1–1.75 s in GSAP for full reveals (which typically include stagger). Camera/scene moves (igloo) run 3–14 s. Nothing interactive between 800 ms–1.4 s except deliberate hero moments.

### 3.3 GSAP ease names (JS, frequency)

`ease:"none"` dominates (439 — these are scrubbed/linear tweens; scrubbed timelines use ease none by design), then: **sine.out 46**, linear 34, **power2.out 33**, **power2.inOut 32**, **expo.out 19**, power1.inOut 15, **power4.out 14**, power1.out 12, power3.out 10, power1.in 10, power2.in 9, quad.out 7, sine.inOut 6, power3.inOut 4, power3.in 4, quad.inOut 3, sine.in 2. Named custom eases found: works.studio `smoothSlide`, `smoothSlideContent`, `smoothSlideContentFade`, `filterFade`; igloo `igloo_ease_1`, `inOut1..4`, `entry_ease`, `entry_ease_3`; obys WAAPI "o2", "i3", "o6".

### 3.4 Stagger values

Literal `stagger: 0` appears 14 times (defaults/disabled). The real staggers extracted from code: **0.01 s per line** (Snellenberg span-line reveal), **0.05–0.07 s** (Snellenberg `.once-in` content drops), **0.1 s per word** (Zentry title words), **0.15 s per word** (Snellenberg loader word cycle), **random 0.15–0.6 s per element** (works.studio loader, `stagger: () => gsap.utils.random(.15,.6)`), **80 ms per element** (Obys WAAPI, `delay: index * 80`). CSS-side: no named staggers; Obys does stagger in WAAPI delay arithmetic.

### 3.5 Scrub, snap, toggleActions, repeat

`scrub: 0` x9 (all Dennis Snellenberg: scrub with zero smoothing = hard scroll-lock). `toggleActions: 'play none none reset'` x2 (Snellenberg — replay on re-enter, reset on leave both ways). `repeat: -1` x2 (infinite loops, Snellenberg marquee). One `pin:` in darkroom.html; pinSpacing 2 in zentry/cuberto ScrollSmoother internals. Snap markers in cuberto/works/igloo appear to be GSAP util internals rather than configured snap (unverified).

### 3.6 The three numbers that matter most

1. **Primary ease family:** cubic-bezier(0.16, 1, 0.3, 1) and siblings (ranks 4, 6, 9, 10) — used by 6 of 13 sites; in GSAP terms that is `expo.out`/`power4.out` territory, which is exactly ranks 1–2 of the JS ease census (sine.out/power2.out are the utilitarian second tier).
2. **Reveal duration:** 1–1.75 s total with 0.01–0.1 s staggers (JS); 300–500 ms for UI affordances (CSS).
3. **Scroll wiring:** `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))` + `gsap.ticker.lagSmoothing(0)` — byte-for-byte identical in zentry (z-SmoothScrollLenis) and cuberto (cuberto-main.js `initLenis`), and equivalent in function to Snellenberg's Locomotive version (`scroll.on("scroll", () => ScrollTrigger.update())`).

---

## 4. Named pattern library

Eight patterns, each with the values actually found in the bundles and a short adapted sketch. Attribution is the site whose bundle was scanned.

### P1 — "Lenis + GSAP single-ticker wiring" (zentry.com z-SmoothScrollLenis.DSe6Lsn_.js; cuberto.com cuberto-main.js)

What the code does: a component wraps page content; on mount it constructs Lenis with defaults `duration: 0.6` (zentry) or bare `new Lenis()` with library defaults `lerp: 0.1, syncTouchLerp: 0.075, touchInertiaExponent: 1.7, smoothWheel: true` (cuberto's bundled Lenis source). Every Lenis scroll event calls `ScrollTrigger.update()`; the GSAP ticker (not a separate rAF) drives `lenis.raf(time * 1000)`; `gsap.ticker.lagSmoothing(0)` prevents GSAP from skipping after tab switches. Cuberto initializes Lenis **only when not touch** (`n.isTouch || (this.lenis = new v, ...)`) — phones get native scroll — and provides `flushLenis()` (stop/start) for locking. Zentry additionally installs `ScrollTrigger.scrollerProxy(wrapper, { scrollTop(value){...lenis...}, getBoundingClientRect(){...viewport...} })` so ScrollTrigger positions compute against Lenis, and refreshes ScrollTrigger on component update; teardown removes the ticker, the proxy, and destroys Lenis.

```js
// Adapted from zentry.com z-SmoothScrollLenis + cuberto.com initLenis
const lenis = new Lenis({ duration: 0.6, smoothTouch: false, touchMultiplier: 2 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
ScrollTrigger.scrollerProxy(document.documentElement, {
  scrollTop(value) { if (arguments.length) lenis.scrollTo(value); return lenis.scroll; },
  getBoundingClientRect() { return { top: 0, left: 0, width: innerWidth, height: innerHeight }; }
});
// on teardown: gsap.ticker.remove(fn); ScrollTrigger.killAll(); lenis.destroy();
if (matchMedia('(pointer: coarse)').matches) { /* skip Lenis, use native scroll */ }
```

### P2 — "Word-split 3D title reveal" (zentry.com z-Hero._TtEvqOw.js, BigTitle component)

What the code does: `useSplitText` splits the h1 into words (`type: "words"`), sets every word's `opacity: 0` up front (no FOUC of animated content). `animateIn(delay)` kills the previous timeline, then at `delay` (0 on first paint, 0.65 s if preloaded): `.set(words, {opacity: 1, stagger: 0.1}, 0)` and `.fromTo(title, {rotateX: isMobile ? -20 : 40, rotateY: -20, rotateZ: -10, z: -100}, {rotateX: 0, rotateY: 0, rotateZ: 0, z: 0, duration: 1, ease: "power4.out"}, 0)`. The hero content block separately reveals with `{opacity: 0, y: 50} -> {opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1}` at label "stepTitle" = 0.45 s. `animateOut` sends the title to `rotateX: -20, rotateY: 60, z: 100` (1 s, power4.out) and re-hides words at 0.1. A `gsap.delayedCall(1.2)` gates slide title switching. Note the numbers: **stagger 0.1, duration 1, power4.out, 3 axes + z, mobile gets a softer entry**.

```js
// Adapted from zentry.com BigTitle
const split = new SplitType(el, { types: 'words' });
split.words.forEach(w => (w.style.opacity = 0));
function animateIn(delay = 0) {
  tl?.kill();
  tl = gsap.timeline({ delay })
    .set(split.words, { opacity: 1, stagger: 0.1 }, 0)
    .fromTo(el, { rotateX: isMobile ? -20 : 40, rotateY: -20, rotateZ: -10, z: -100 },
      { rotateX: 0, rotateY: 0, rotateZ: 0, z: 0, duration: 1, ease: 'power4.out' }, 0);
}
```

### P3 — "Scroll-scrubbed video" (zentry.com z-ScrollyVideo.VPCYfRWn.js; library API matches the open-source `scrolly-video` package, https://github.com/dimden228/scrolly-video — attribution inferred from identical option names, unverified in the bundle)

What the code does: a full-bleed sticky video whose playback position is bound to scroll progress. Component props found: `src` (default "/videos/placeholder/scrolly-test.mp4"), `fit: "cover"`, `progress: 0`, `useWebCodecs: false`, `transitionSpeed: 20`. Constructor options: `scrollyVideoContainer`, `cover: true, sticky: true, full: true, trackScroll: true, transitionSpeed, useWebCodecs`. If `useWebCodecs` (Chromium), it decodes EVERY frame up front (`frameRate = frames.length / video.duration`) and paints canvas frames; otherwise it seeks `video.currentTime` (with an `isSafari` fast-path). `updateScrollPercentage` reads the container's bounding rect and maps to `currentTime = percentage * duration`; sticky positioning is applied with an `ios-device` class branch for iPhone/iPad. `transitionSpeed` (default 20) is the lerp speed of the frame chase.

```js
// Adapted from zentry's ScrollyVideo props (or: npm i scrolly-video)
// <ScrollyVideo src="/videos/reel.mp4" fit="cover" transitionSpeed={20} />
useEffect(() => {
  const onScroll = () => {
    const r = container.getBoundingClientRect();
    const p = clamp01((innerHeight - r.top) / (innerHeight + r.height));
    video.currentTime = p * video.duration; // native seek fallback
  };
  addEventListener('scroll', onScroll, { passive: true });
  return () => removeEventListener('scroll', onScroll);
}, []);
// useWebCodecs path: decode all frames once, then drawImage(frameIdx) per scroll tick.
```

### P4 — "barba + Locomotive + scrollerProxy transitions with a word-cycler preloader" (dennissnellenberg.com ds-index.js, dennissnellenberg.html)

What the code does: `barba.init({ sync: true, debug: false, timeout: 7000, transitions: [{ name: 'default', once(data) { initSmoothScroll(data.next.container); initScript(); initCookieViews(); initLoader(); }, async leave(data) { pageTransitionIn(data.current); await delay(495); data.current.container.remove(); }, async enter(data) { pageTransitionOut(data.next); initNextWord(data); }, async beforeEnter(data) { ScrollTrigger.getAll().forEach(t => t.kill()); ... } }] })`. `initSmoothScroll` creates `new LocomotiveScroll({ el: container.querySelector('[data-scroll-container]'), smooth: true })`, wires `scroll.on("scroll", () => ScrollTrigger.update())` and proxies `[data-scroll-container]` (`scrollTop(value)` maps to `scroll.scrollTo(value, 0, 0)`). Loader timeline (home variant): `.loading-words` in at 0.8 s Power4.easeOut (delay 0.5), home-words cycle with `stagger: 0.15` toggling opacity for 0.01 s each (a word flipper), screen lifts at 0.8 s Power4.easeInOut (delay 0.2), bottom rounded div collapses 10vh to 0vh over 1 s Power4.easeInOut, `.once-in` content drops from `y: 50vh` (10vh mobile) to 0 over **1.5 s Expo.easeOut with stagger 0.07** (interior pages: 1 s, stagger 0.05), `html` cursor flips wait/auto, `scroll.stop()/start()` brackets the sequence. Page transition in: screen rises from `top: 100%` to `0%` in 0.5 s Power4.easeIn; leave waits `delay(495)` ms before container swap; default `delay(n)` fallback is 2000 ms.

```js
// Adapted from dennissnellenberg.com ds-index.js
barba.init({
  sync: true, timeout: 7000,
  transitions: [{
    once: ({ next }) => { initScroll(next.container); runLoader(); },
    async leave: ({ current }) => { curtainIn(); await wait(495); current.container.remove(); },
    async beforeEnter: () => { ScrollTrigger.getAll().forEach(t => t.kill()); },
    async enter: ({ next }) => { initScroll(next.container); curtainOut(); },
  }],
});
// loader tail: gsap.to('.once-in', { y: '0vh', stagger: 0.07, duration: 1.5, ease: 'Expo.easeOut' });
```

### P5 — "Line-by-line text reveal, replay-on-scroll" (dennissnellenberg.com ds-index.js)

What the code does: markup uses `.span-lines` with an inner `.span-line-inner` per line. Each instance gets `gsap.timeline({ scrollTrigger: { trigger, toggleActions: 'play none none reset', start: "0% 100%", end: "100% 0%" } })` and `tl.from(targetElement, { y: "100%", stagger: 0.01, ease: "power3.out", duration: 1, delay: 0 })` — lines rise out of an overflow-hidden mask, 10 ms apart. The sibling `.fade-in.animate` uses the same trigger config with `start: "0% 110%"` and `tl.from(el, { y: "2em", opacity: 0, ease: "expo.out", duration: 1.75 })`. The footer hamburger grows a box-shadow via `scrub: 0` with `start: "50% 100%", end: "100% 120%"` and `ease: "none"`.

```js
// Adapted from dennissnellenberg.com
document.querySelectorAll('.span-lines').forEach(el => {
  gsap.timeline({
    scrollTrigger: { trigger: el, toggleActions: 'play none none reset', start: '0% 100%', end: '100% 0%' }
  }).from(el.querySelectorAll('.span-line-inner'),
    { y: '100%', stagger: 0.01, ease: 'power3.out', duration: 1 });
});
```

### P6 — "CustomEase SVG-path curves + 7.5 s cinematic intro" (igloo.inc igloo-app3d.js)

What the code does: registers hand-drawn eases via GSAP CustomEase (paths found verbatim): `inOut1 = "M0,0 C0.5,0 0.1,1 1,1"`, `inOut2 = "M0,0 C0.56,0 0,1 1,1"`, `inOut3 = "M0,0 C0.6,0 0,1 1,1"`, `inOut4 = "M0,0 C0.4,0 -0.06,1 1,1"` (note the negative control point = slight anticipation), `igloo_ease_1 = "M0,0 C0.662,0.073 0.047,1 1,1"`, plus `entry_ease`/`entry_ease_3`. The intro timeline animates a batch of progress uniforms `fromTo(u, {value: 0}, {value: 1, duration: 7.5, ease: "inOut1"}, 0.7)` (several in parallel with inOut3), toggles mesh visibility at 0/1.1, runs an igloo rotation `2.25 s igloo_ease_1` at 1.1, camera target `y: -10` over 3 s `power1.inOut` at 0.2, deeper moves `3.7 s entry_ease` at 3.5, and slow drifts of **14 s power2.out**. It also calls `gsap.config({ force3D: true })` and caps devicePixelRatio at **1.15** (`window.devicePixelRatio <= 2 ? Math.min(devicePixelRatio, 1.15) : ...`).

```js
// Adapted from igloo.inc igloo-app3d.js
CustomEase.create('inOut1', 'M0,0 C0.5,0 0.1,1 1,1', { precision: 2 });
CustomEase.create('inOut4', 'M0,0 C0.4,0 -0.06,1 1,1', { precision: 2 }); // has anticipation
gsap.config({ force3D: true });
intro.fromTo(uniforms.uReveal, { value: 0 }, { value: 1, duration: 7.5, ease: 'inOut1' }, 0.7)
     .fromTo(cam.position, { y: -9.83 }, { y: -10, duration: 3, ease: 'power1.inOut' }, 0.2);
```

### P7 — "Randomized stagger + named house eases for the loader" (works.studio works-app.js)

What the code does: registers four CustomEases: `smoothSlide = "M0,0 C0.500,0 0.200,1 1,1"`, `smoothSlideContent = "M0,0 C0.35,0 0.2,1 1,1"`, `smoothSlideContentFade = "M0,0 C0.3,0 0.200,1 1,1"`, `filterFade = "M0,0 C0.300,0 0.7,1 1,1"`. The homepage loader timeline (paused, then played): `.set(words, {autoAlpha: 0})`, `.to(words, {autoAlpha: 1, stagger: () => gsap.utils.random(0.15, 0.6), ease: houseEase, duration: () => gsap.utils.random(0.6, 1), delay: 0.1})` — **both stagger and duration are random functions per element**, which kills the mechanical metronome feel. Then the loader panel slides with `ease: "smoothSlide", duration: 1`, its yellow background `rgba(245, 227, 26, 0)` fades over 0.33 s, and `#main` enters `from({ y: 100, duration: 1.125, ease: "smoothSlideContent" })`. Menus use `expo.out` 0.8 s in / 0.5 s out. Route transitions ride Next.js `routeChangeComplete` events onto a `.page-transition` element, and the filter panel uses GSAP Flip (`getState('#flip-filter-container')` in works-270.js).

```js
// Adapted from works.studio works-app.js
CustomEase.create('smoothSlide', 'M0,0 C0.500,0 0.200,1 1,1');
tl.set(loaderWords, { autoAlpha: 0 })
  .to(loaderWords, { autoAlpha: 1,
      stagger: () => gsap.utils.random(0.15, 0.6),   // non-metronomic
      duration: () => gsap.utils.random(0.6, 1),
      ease: 'power2.out', delay: 0.1 })
  .to(loader, { backgroundColor: 'rgba(245,227,26,0)', duration: 0.33 })
  .from('#main', { y: 100, duration: 1.125, ease: 'smoothSlide' }, '-=1');
```

### P8 — "WAAPI with prefers-reduced-motion gate + persisted audio toggle" (ellyloel.com elly-main.js)

What the code does: custom-elements accordions animate height via the Web Animations API — `this.content.animate(keyframes, { duration: t, easing: "ease-out" })` with `duration.open` / `duration.close` from attributes, `.details-animating` class bracket, and `animation.finished.catch(() => {})` (cancellation-safe). The gate: `useAnimation() { return "matchMedia" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches }` — with reduced motion the click just toggles `open` with zero animation. Audio: `let m = localStorage.getItem("sound-enabled") ?? true; Howler.volume(0.25); const p = new Howl({ src: ["/assets/sounds/..."] })` — master volume 0.25, preference persisted.

```js
// Adapted from ellyloel.com elly-main.js
useAnimation() { return 'matchMedia' in window
  && !matchMedia('(prefers-reduced-motion: reduce)').matches; }
onclick(e) {
  if (this.useAnimation()) { this.open ? this.close() : this.open(); }
  else { this.detail.open = !this.detail.open; }       // instant, still functional
}
// audio: Howler.volume(0.25); localStorage 'sound-enabled'
```

### P9 — "Event-queue asset loader gating the transition" (zentry.com z-LoaderProvider.BLvij7zg.js)

What the code does: a loader class hierarchy with named events `LOAD_COMPLETE`, `LOAD_PROGRESS`, `LOAD_ERROR`, `LOAD_CANCELLED`; `emitProgress()` fires `{ loader, progress: this.progress() }` where `progress()` reduces `{count, total}` across child loaders (each tracking its own count/total); `setAccuratePercentage` for weighted loaders; a `Promise.all` barrier that resolves only when every child reports count === total. The bundle embeds three.js GLTFLoader (27 markers), KTX2Loader (27), DRACOLoader (2) — i.e. models + compressed textures are first-class preload targets. The provider component consumes the events and drives the PageTransition visibility (z-PageTransiton reacts to page-state events `LeaveStart / LeaveComplete / Preload / EnterStart`).

```js
// Adapted from zentry.com LoaderProvider
class Loader extends EventEmitter {
  emitProgress() { this.emit('load-progress', { loader: this, progress: this.progress() }); }
  progress() { return this.loaders.reduce((a, l) => {
    const p = l.progress(); a.count += p.count; a.total += p.total; return a; }, { count: 0, total: 0 }); }
}
loader.on('load-progress', ({ progress }) => counter.textContent = Math.round(100 * progress.count / progress.total));
loader.on('load-complete', () => timeline.play());  // gates the reveal
```

---

## 5. Preloader and page-transition implementations found

1. **Zentry (https://zentry.com)** — LoaderProvider event queue (P9) feeding a PageTransiton overlay: enter timeline `inPr 0 -> 1` at 0.8 s `power1.out` (frame scales with it), logo halves fly in `fromTo(scale: 5, y: ±r, rotation: ±25deg)` to identity over 0.8 s `expo.out` starting 0.1 s in (r = width * 0.15 desktop / 0.2 mobile); exit collapses in 0.6 s `power2.in` with the logo scaling back up and rotating. Visibility is event-driven, not time-driven. Also `useSplineLoader` + a `PreloadRiveReady` page-state case (Rive asset is preloaded before hero start — census found no rive runtime in the captured files, so the wiring exists but the runtime is likely in an uncaptured chunk; unverified).
2. **Dennis Snellenberg (https://dennissnellenberg.com)** — the most fully spelled-out system in the set (P4): word-cycler (`.loading-words` opacity flips, stagger 0.15, each word effectively 150 ms + 150 ms tail), rounded-div curtain (`Power4.easeInOut`), `.once-in` content drop (1.5 s Expo.easeOut, stagger 0.07), scroll lock/unlock (`scroll.stop()/start()`), `cursor: wait/auto`, barba `sync: true` with a 495 ms leave window and 7000 ms timeout, all ScrollTriggers killed on `beforeEnter` and re-inited in `enter`.
3. **works.studio (https://works.studio)** — homepage loader with randomized per-element timing (P7), house eases, loader background fade 0.33 s, `#main` enters with `y: 100` over 1.125 s; route transitions via Next.js `routeChangeComplete` + a `.page-transition` element; GSAP Flip used for the project-filter container.
4. **Lusion (https://lusion.co)** — CSS-state machine: `is-loaded` / `is-ready` classes (lusion.css + hoisted JS, 127 loader tokens), `body { overflow: hidden }` until ready, will-change on 39 selectors, translateZ(0) on 23 (GPU compositing the loader/curtain).
5. **Igloo Inc (https://www.igloo.inc)** — Svelte transition-based loader: an ASCII-art progress text animated via injected `@keyframes` (content swapping `===+++===-` style frames), outro fade of the text 250 ms and of the loader 750 ms with an easeOutCubic function (`t => 1 - Math.pow(2*t-2, 3) + 1` computed inline), `outroend` event unmounts it. Then the 7.5 s WebGL intro (P6) IS the reveal.
6. **darkroom.engineering (https://darkroom.engineering)** — a `route-banner` CSS animation whose duration is a custom property (`--route-banner-duration`), gated behind `@media (prefers-reduced-motion: no-preference)`, with `sessionStorage` marking first-visit so the banner only plays once per session; exit animations switch `animation-timing-function` under `prefers-reduced-motion: reduce`.
7. **basement.studio (https://basement.studio)** — no JS preloader found in the HTML; relies on 39 slow (16 s) `fade-up` CSS animations with cubic-bezier(0.4,0,0.6,1) and 79 lazy-loaded images — the "ambient reveal" school.

The open-source clone (AliBagheri2079/dennis-snellenberg-portfolio, https://github.com/AliBagheri2079/dennis-snellenberg-portfolio) reimplements the Snellenberg loader in framer-motion: preloader words advance at 500 ms then 250 ms each, total gate 2000 ms, exit `slideUp` = `top: 0 -> -100vh, duration 0.8, ease [0.76, 0, 0.24, 1], delay 0.2`, and an SVG bottom-curve morph (`M0 0 L w 0 L w h Q w/2 h+300 0 h L0 0` -> same with h) at 0.7 s, same ease, delay 0.3 — the "curtain with curved bottom edge" done in 20 lines of JSX (app/_layout/transition/preloader/index.jsx).

---

## 6. Reduced-motion handling found

This is the weakest area of the whole set, and it is measurable:

- **ellyloel.com**: the only site with a hard JS gate on user-triggered animation (P8: `useAnimation()` checks `matchMedia('(prefers-reduced-motion: reduce)')` before animating accordions). Its elly-style.css also contains 6 `prefers-reduced-motion` blocks (wrapping focus outlines and transitions in `no-preference`) — the file's structure matches the Open Props CSS library (the `:not(#\#)` selector pattern and `.25,0,.2,1` ease family; attribution by inspection, unverified).
- **darkroom.engineering**: 9 references in darkroom.html + 6 in darkroom-index.js — the most systematic CSS policy: every decorative animation (route banner, activity glyphs, project frames) is wrapped in `@media (prefers-reduced-motion: no-preference)`, with a `reduce` override that swaps `animation-timing-function`/durations, and a JS check that combines it with hover/pointer capability: `matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")`.
- **zentry.com**: body color transition wrapped in `@media (prefers-reduced-motion: no-preference)` (zentry-entry.css); no JS gate found in the captured chunks.
- **cuberto.com**: the bundled Lenis class constructs `reducedMotionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')` (recent Lenis versions expose a reducedMotion option) — present in the library, no site-level policy found in captured files (unverified whether used).
- **works.studio**: a module `r = window.matchMedia("(prefers-reduced-motion: reduce)").matches` exists in works-app.js, but no consumer was found in the captured chunks (unverified what it gates).
- **NOT FOUND**: igloo.inc, lusion.co, obys.agency, activetheory.net, dennissnellenberg.com, basement.studio, lenis.dev — zero `prefers-reduced-motion` tokens in any of their captured JS/CSS/HTML. folio-2019: zero (main.css has none).

Score: 4–5 of 13 production sites show any reduced-motion handling, and only Elly Loel and darkroom.engineering implement it as policy. For a portfolio whose flagship project is a WCAG auditing platform (AccessAudit), this is a differentiator the owner can actually own: implement the Elly/darkroom pattern as a baseline, not an afterthought.

---

## 7. Performance patterns found

- **Single ticker + lag control:** `gsap.ticker.add(t => lenis.raf(t*1000))` + `gsap.ticker.lagSmoothing(0)` (zentry, cuberto) — one rAF loop for scroll and animation; lagSmoothing(0) means long frames play back instantly rather than time-jumping.
- **gsap.config tuning:** zentry `gsap.config({ ignoreMobileResize: true, limitCallbacks: false })` (mobile URL-bar resizes don't re-trigger everything); igloo `gsap.config({ force3D: true })`.
- **DPR capping:** igloo caps effective devicePixelRatio at 1.15 on screens with DPR <= 2 (the single most aggressive perf decision in the set); folio-2019 hard-codes `setPixelRatio(2)` with a commented-out `Math.min(Math.max(devicePixelRatio, 1.5), 2)` clamp and disables its blur passes on touch (`strength = 0`), turning post-processing off for phones.
- **GPU compositing hygiene:** lusion.css: 39 will-change + 23 translateZ(0); ds-style-new.css: 28 will-change; obys-d.css: 9; elly-style.css has 1 content-visibility. Cuberto/obys/zentry keep will-change counts near zero and lean on GSAP's transform-only tweens instead.
- **Loading priorities:** works.studio ships 8 `fetchpriority` uses + 10 `content-visibility` uses + lazy loading — the only site in the set using content-visibility; basement.studio lazy-loads 79 images; obys 38; folio-2019 uses `font-display: block` for its display font (Comic Neue, loaded with `display=block` in index.html) plus base64-inlined PNG labels inside the JS (no image requests for the starting screen).
- **Decode-once video:** zentry's ScrollyVideo decodes all frames via WebCodecs up front when available, falling back to seeks (Safari branch) — trading memory for jank-free scrubbing.
- **Static matrices:** folio-2019 sets `matrixAutoUpdate = false` + `updateMatrix()` on every static Object3D (dozens of instances across IntroSection/Project sections) and caps Time delta at 60 ms (`if(this.delta > 60) this.delta = 60`) so physics never explodes after tab switches; `DRACOLoader.releaseDecoderModule()` frees the WASM decoder after the last .drc loads.
- **Event-driven vs polling:** folio-2019's Areas/Zones do raycast/AABB checks per tick but only on change (reveal progress guarded by `!== previous` checks before touching uniforms — 2 comparisons per frame instead of 200 uniform writes).
- **Touch degradation ladder (observed across the set):** cuberto skips Lenis on touch entirely; zentry sets smoothTouch: false (native touch scroll); igloo kills post-processing and caps DPR; folio-2019 swaps arrow-key 3D props for a joystick and swaps instruction textures (`this.config.touch ? mobileControlsTexture : arrowsTexture`).

---

## 8. brunosimon/folio-2019 breakdown

Repo: https://github.com/brunosimon/folio-2019 (MIT-style license.md in repo; 500+ files in tree, JSON tree saved at scripts/agent05/folio-tree.json). Stack from package.json: three ^0.164.1, gsap ^3.12.5, howler ^2.2.4, cannon ^0.6.2 (physics), dat.gui (debug), Vite 5 + vite-plugin-glsl. Local files under scripts/agent05/folio2019/ and folio2019-extra/ are raw master-branch sources.

**Architecture (how it is wired):**

- **Entry:** src/index.js instantiates `Application` with the canvas. Application.js (src/javascript/Application.js) builds: Time (rAF clock), Sizes (resize events), Resources (loader), config (debug = `#debug`, cyberTruck = `#cybertruck`, touch flag flipped on first touchstart), dat.GUI, renderer, camera, passes, World, title, ThreejsJourney overlay.
- **Loader (there is no DOM preloader):** src/javascript/Resources.js — a registry mapping file extensions to loaders: jpg/png/webp via `new Image()` load/error events; .drc via DRACOLoader (`setDecoderPath('draco/')`, `{type: 'js'}` decoder config, `releaseDecoderModule()` after use); .glb/.gltf via GLTFLoader with the DRACOLoader attached; .fbx via FBXLoader. Each completion triggers `fileEnd`; when `loaded === toLoad` it emits `end` (and `progress` events along the way). The loading UI is IN the 3D world: World/index.js `setStartingScreen()` renders a "Loading" plane (base64 PNG texture, NearestFilter mag / LinearFilter min) and a progress ring via the Area floorBorder shader uniform `uLoadProgress` fed by `resources.on('progress')`. When `resources.on('ready')` fires (inside a `requestAnimationFrame`), the start label fades in (`gsap.to(...opacity: 1, duration: 0.3, delay: 0.3)`) and the area activates; interacting with the start area triggers `start()` and, 600 ms later, `reveal.go()`.
- **Scroll: there is none.** Navigation is a drivable physics car (World/Physics.js with cannon.js) over an orthogonal top-down world; the camera follows the car (`Camera.js`: `this.easing = 0.15` frame-rate-independent lerp of `targetEased` toward the car position each tick; zoom has its own `easing: 0.1`, `minDistance: 14`, `amplitude: 15`). Sections are world coordinates: intro at (0,0), crossroads (0,-30), projects (30,-30), information (1.2,-55), playground (-38,-34).
- **Reveal/transition system:** World/index.js `setReveal()` tweens two global uniforms with GSAP: `matcapsProgress 0 -> 1` over **3 s** (all matcap shader materials dissolve in) and `floorShadowsProgress 0 -> 1` over 3 s delay 0.5, shadows alpha to 0.5 (3 s, delay 0.5), instruction labels fade 0.3 s at 0.5/0.75 s, the car body is teleported to `position.set(0, 0, 12)` and put to sleep, waking after 300 ms so it drops into frame; engine volume ramps `0 -> 0.7` over 0.5 s `power2.in` (delay 0.3), a 'reveal' sound plays at 400 ms, `camera.pan.enable()` happens 2000 ms after start.
- **Zone transitions (the "page transition" equivalent):** Zones are AABBs; ProjectsSection.js `setZone()` adds a zone covering the projects street with `data: { cameraAngle: 'projects' }`; `zone.on('in')` calls `camera.angle.set('projects')` — which is `gsap.to(this.angle.value, {...angle, duration: 2, ease: 'power1.inOut'})` between preset angles `default (1.135, -1.45, 1.15)` and `projects (0.38, -1.4, 1.63)` — and tweens the horizontal+vertical blur passes from 1 to 0 over 2 s; `zone.on('out')` reverses both (Camera.js src/javascript/Camera.js).
- **Content reveals inside the world:** Project.js fades each project board's texture in with `gsap.to(board.planeMesh.material.uniforms.uTextureAlpha, { value: 1, duration: 1, ease: 'power4.inOut' })` the moment the plain Image() finishes loading (per-board, not batched). Boards are spaced `xStart: -5, xInter: 5, y: 5` around each project's anchor.
- **Input:** World/Controls.js — keyboard (WASD/arrows, Space=brake, Shift=boost, R=reset); on touch, a DOM joystick is injected with inline styles (170px circle, 60px cursor, log-compressed radius `radius = 20 + Math.log(distance - 20) * 5` capped at 43), plus boost/forward/brake/backward buttons that fade in staggered (`transition: opacity 0.3s` with 0.1 s incremental delays) via `touch.reveal()`; `visibilitychange` resets all actions (no stuck keys).
- **Post-processing:** Application.js — EffectComposer with RenderPass + horizontal Blur + vertical Blur + Glows (`color #ffcfe0, position (0, 0.25), radius 0.7, alpha 0.55`); blur strength 1 on desktop, 0 on touch; passes auto-disable when strength hits 0.
- **Sound:** World/Sounds.js — Howler-based; engine sound speed-mapped (`speedMultiplier 2.5`); object collisions trigger brick/woodHit/horn sounds registered per object (`soundName` on every objects.add call).
- **Debug:** `#debug` hash enables dat.GUI folders with sliders for camera easing, reveal progress, blur strengths, glow params — every tuned number above is GUI-tunable at runtime. That is the actual workflow behind the "award feel": config-driven, tuned live, checked into constants.

Key files (all links to master): src/index.js, src/javascript/Application.js, src/javascript/Resources.js, src/javascript/Camera.js, src/javascript/World/index.js, src/javascript/World/Controls.js, src/javascript/World/Physics.js, src/javascript/World/Sections/IntroSection.js, src/javascript/World/Sections/ProjectsSection.js, src/javascript/World/Sections/Project.js, src/javascript/World/Sounds.js, src/javascript/Utils/Time.js, src/style/main.css, package.json. (Utils/Loader.js in the repo tree is a duplicate of Resources.js content.)

**Second open-source portfolio studied:** AliBagheri2079/dennis-snellenberg-portfolio (https://github.com/AliBagheri2079/dennis-snellenberg-portfolio) — Next.js + `@studio-freight/lenis ^1.0.29` + `gsap ^3.12.4` + `framer-motion ^10.16.16`. Its Lenis integration is the minimal correct version (app/_hooks/use-lenis.js): `new Lenis()` + `requestAnimationFrame(raf)` loop calling `lenis.raf(time)` — no GSAP ticker, no ScrollTrigger at all (the whole site animates in framer-motion). The preloader/transition (app/_layout/transition/index.jsx + preloader/index.jsx + variants.js): 2 s fixed gate, word cycle 500 ms first then 250 ms, slide-up curtain `duration 0.8, ease [0.76, 0, 0.24, 1], delay 0.2`, curved SVG bottom morph 0.7 s same ease. Useful as the "how little do you need" reference: the exact Snellenberg feel, minus 300 KB of jQuery-era wiring.

---

## 9. What this means for the Sainimal portfolio

**The census says the winning formula is boring and shared.** Six of thirteen sites converge on the same skeleton: GSAP + ScrollTrigger for reveals, Lenis for scroll (or Locomotive v4 in the older Snellenberg build), a counter/word preloader gating a curtain transition, and one signature per site (Zentry: Spline + scrolly video; Igloo: 7.5 s CustomEase camera; works: random staggers + house eases; Snellenberg: line masks + barba; Elly: WAAPI + reduced-motion policy; folio-2019: physics world). The differentiation is never the library — it is the numbers and the one custom ease.

**Recommended stack (all values from the census):**

1. **Core:** Vite + vanilla TS (or Astro if content-heavy), GSAP 3.13 core + ScrollTrigger + Flip + CustomEase (free as of GSAP 3.13; no ScrollSmoother — nobody in the Lenis camp uses it as the primary). Skip three.js for v1; the rejected AI-hero decision means motion craft must come from typography and masks, which is exactly the Snellenberg/Zentry lane.
2. **Scroll:** Lenis with zentry's props as defaults — `duration: 0.6, smoothWheel: true, wheelMultiplier: 1, smoothTouch: false, touchMultiplier: 2` — wired cuberto-style (desktop-only init, so phones stay native), with the identical three lines: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`, plus `gsap.config({ ignoreMobileResize: true })`.
3. **Ease system (pick once, reuse everywhere):** primary CSS curve `cubic-bezier(0.16, 1, 0.3, 1)` (the cross-site #4); GSAP `expo.out` / `power4.out` for titles, `power3.out` for lines, `sine.out`/`power2.inOut` for UI; one CustomEase signature for the site — works.studio's `smoothSlide = M0,0 C0.5,0 0.2,1 1,1` is the best-documented starting point, and igloo's `inOut4 = M0,0 C0.4,0 -0.06,1 1,1` shows how to get anticipation legally.
4. **Durations:** UI 150–400 ms (CSS median 400 ms), full reveals 1–1.25 s GSAP with stagger 0.01 s per line / 0.1 s per word, hero moments 1.75 s max, nothing between 800 ms and 1.4 s except deliberate hero beats. No 16 s ambience (basement's outlier is not reproducible without basement's art direction).
5. **Text reveals:** Snellenberg's line mask (P5) for paragraphs: inner spans, `y: 100%`, `stagger: 0.01`, `power3.out`, `duration: 1`, `toggleActions: 'play none none reset'`; Zentry's BigTitle (P2) for section headings: word split, `opacity` stagger 0.1 + 3D rotation (`rotateX: 40, rotateY: -20, rotateZ: -10, z: -100`) into place at `power4.out` 1 s.
6. **Preloader:** a real counter driven by an event-queue loader (P9 pattern: `LOAD_PROGRESS` with `{count, total}` reduction over fonts + hero images), 0–100 in 200–400 ms steps, never fake-fake — Snellenberg's word cycler at 150 ms/word on top if the load is long. Gate the first hero timeline on `LOAD_COMPLETE`, with the hero reveal at `delay: 0.65` like zentry (0 when the page is already cached).
7. **Page transitions (if multi-page):** curtain 0.5 s in `Power4.easeIn` / 0.8 s out `Power4.easeInOut` (Snellenberg), or the framer `[0.76, 0, 0.24, 1]` 0.8 s slide with curved SVG bottom (the open-source clone) if React is chosen. Kill all ScrollTriggers before swapping containers (Snellenberg's `beforeEnter`), re-proxy the scroller after.
8. **Reduced motion (brand-critical):** the owner's 1st-place hackathon project audits WCAG violations; the portfolio must not ship any. Adopt Elly's `useAnimation()` gate verbatim for user-triggered animation, wrap ALL decorative CSS animations in `@media (prefers-reduced-motion: no-preference)` (darkroom policy), and make the loader skip to instant content under `reduce`. This is a section the other 8 sites fail — free differentiation.
9. **Performance:** `fetchpriority="high"` on the LCP image and `content-visibility: auto` on below-fold sections (works.studio, the only site doing both); will-change only on layers actively animating (lusion's 39-selector approach is the counter-example that works only because they wrote their own engine); if any canvas is added later, cap DPR at igloo's 1.15 before shipping 2.0.
10. **Audio:** if sfx are added (whoosh on slide change, zentry-style): Howler at `volume 0.25`, toggle persisted in localStorage (Elly), sprite variants (zentry ships 3 random whooshes so repeats don't sound like a loop).

**Pattern-to-section mapping for the portfolio:**

| Portfolio section | Pattern (section 4) | Exact values to use |
|---|---|---|
| Hero name/wordmark | P2 BigTitle | word split, opacity stagger 0.1, rotateX 40 -> 0 (mobile -20), z -100 -> 0, 1 s power4.out, first paint delay 0 (0.65 s if preloader played) |
| Intro/status line under name | P7 works loader | random stagger 0.15–0.6, random duration 0.6–1, house ease |
| Project list (AccessAudit, CP Auto-Tracker, Decision Engine) | P5 line masks + works random | y 100%, stagger 0.01, power3.out, 1 s, `play none none reset`; card grid uses random stagger so it never looks templated |
| Hackathon detail (if a screen-recording asset exists) | P3 ScrollyVideo | sticky cover video, transitionSpeed 20, WebCodecs when available |
| Upstream-PR ledger (22 merged PRs) | P4 scrubbed counter | ScrollTrigger scrub: 0, start "50% 100%", end "100% 120%", ease none, counting tween |
| Section curtains between pages | P1 exit + Snellenberg curtain | 0.6 s power2.in out, 0.5 s Power4.easeIn in, 495 ms swap window |
| Preloader | P9 + word cycler | LOAD_PROGRESS -> counter, words at 150 ms (or 500/250 ms framer-style), total gate <= 2 s |
| Accessibility statement row | P8 | the `useAnimation()` gate itself, cited as technique from ellyloel.com |
| Footer contact | P7 smoothSlide | CustomEase M0,0 C0.5,0 0.2,1 1,1 for the contact link reveal |

Everything above is extracted from production code of sites that won with these exact numbers; nothing requires a WebGL budget. The one thing the census says NOT to copy: 14 s camera drifts and 16 s ambient fades — those belong to sites whose entire content is the motion. This portfolio's content is the owner's actual engineering record, so motion should spend its budget on typography masks, the loader, and one CustomEase — and keep the reduced-motion gate as the signature.
