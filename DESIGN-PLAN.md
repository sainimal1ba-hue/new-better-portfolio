# DESIGN-PLAN — "UPSTREAM", the index of evidence

This is the design plan for the a12san portfolio (GitHub: sainimal1ba-hue), written from three research files in this repo: `research/01-ai-slop-vs-human-craft.md` (what reads as generated, what reads as authored), `research/02-awards-motion-study.md` (the award-site motion vocabulary, with numbers), and `research/03-portfolio-content-visibility.md` (what shows, what hides, and how). Every number below was checked in December 2026. Two facts drive the whole plan: this person has 22 merged upstream patches (pandas, jq, Microsoft PyRIT, wgsl-analyzer and more) plus one shipped product, and most portfolios cannot prove a single claim they make. The site is built so that every sentence is one click from its evidence.

## 1. The one idea

**The portfolio is a ledger, not a brochure.** Art direction, typography, motion, and data all come from one metaphor: a patch moving upstream. The dark ground is the terminal; the paper tone is the index page; the single loud color is the addition line of a diff; the rarely-used red is the deletion line. Nothing on the site is decorated — every color, glyph, and animation has a job that a reviewer can name.

Positioning: a systems and product engineer whose fixes ship inside software the visitor already runs. Hero statement:

> **Fixes go upstream.**

Sub-line: `a12san — 22 patches merged into pandas, jq, PyRIT and friends. One security product shipped. Every claim on this page links to its proof.`

Why this survives the slop audit (section 12): the palette is not a taste, it is a semantic; the type carries an actual voice (a serif with a literal "wonk" axis); the centerpiece is live data no template can fake; and the micro-details (a real review ticker, a versioned footer, an honest "under review" column) are the class of detail that reads as authored, per research file 01.

## 2. Identity system

### 2.1 Color

| Token | Value | Role | Reason |
|---|---|---|---|
| `--ink` | `#0D0F0D` | Page ground, hero, ledger | Near-black with a green cast: the terminal at night, not pure `#000` |
| `--paper` | `#EDEDE6` | Body text on ink, light sections, case pages | Ledger paper; keeps dark sections from reading as "dark mode SaaS" |
| `--phosphor` | `#4DFF96` | The accent: links, hover fills, counters, the "addition" highlight | The one loud color. Diff-addition green; terminal phosphor. Contrast on ink ≈ 14.7:1, passes AA/AAA |
| `--deletion` | `#FF5C5C` | Deleted-bug strikethroughs, destructive hovers, the PyRIT cover accent only | The deletion line. An accent of last resort; never decoration. ≈ 6.4:1 on ink |
| `--mute` | `#8A9088` | Secondary labels, meta rows | ≈ 5.8:1 on ink, AA for small text |

Rules: one dominant color (ink), one paper, one accent. No gradients anywhere — including no glow shadows on text. If a surface needs depth, it gets grain (2.6), not blur. Purple, indigo, cyan-on-dark, and cream-and-amber are banned by research file 01; none appear.

### 2.2 Typography

- **Display: Fraunces** (SIL OFL, variable, self-hosted). Used at display sizes only, weight 340-400, with the **`WONK` axis set to 1** and optical size high. Wonk is a deliberate-imperfection axis — the exact "deviation" signal research file 01 says separates authored work from generated work. It also photographs well at 11vw.
- **Body: Archivo** (OFL, self-hosted). A neutral grotesk that is not on any 2026 slop list. 1rem / 1.65 line height, max 68ch measure.
- **Mono: JetBrains Mono** (OFL, self-hosted). The ledger voice: all labels, all data, all numbers, the status ticker, the preloader log. 0.72rem, uppercase, tracking +0.12em for labels; regular case for data cells.

Type scale is three steps with extreme contrast (research file 02: award sites run 2-3 steps, not 6-10): display `clamp(3.5rem, 11vw, 10.5rem)`; body 1rem; micro-label 0.72rem. A mid-step `clamp(1.4rem, 3vw, 2.4rem)` exists for case-study titles only. Inter, Space Grotesk, Geist, Instrument Serif are explicitly banned (research file 01).

### 2.3 Texture, icons, favicon
- Film grain overlay sitewide: animated 8-12 steps/sec, alpha ≤ 0.06, static under reduced motion (asset E1, section 8).
- No icon system. Arrows (→) in mono and the custom cursor are the icon set. Icons appear only where they carry meaning; the Lucide five and emoji never appear.
- Favicon: a 16px mono glyph of the `+` diff token in phosphor on ink. The footer carries `v1.0 — designed and built by hand — no template` (personal-credit detail from research file 01).

## 3. Information architecture

Narrative order (research file 01: a sequence, not a conversion funnel):

| # | Screen | Purpose | Signature asset |
|---|---|---|---|
| 0 | Preloader "compiling evidence" | Real preload + opening scene | — |
| 1 | Hero | Name, claim, live status, one CTA | A1 loop |
| 2 | Manifesto | Three lines that set the thesis | — |
| 3 | Selected Work | 4 case studies, sticky-stacking | B1-B4 covers |
| 4 | The Upstream Ledger | The centerpiece: verifiable record | A2 ambience |
| 5 | About | 150 words + "currently" live module | — |
| 6 | Contact | Giant type, one mailto, marquee footer | — |
| 7 | 404 "merge conflict" | Custom scene | — |

### 0. Preloader (max 3s)
Mono log lines that reflect real preload events (`fetch hero … ok`, `sync ledger … 22 rows`), counter 0-100 with `steps(14)` easing over ~3s while the hero video actually buffers, then a GSAP Flip handoff (0.9s, `expo.inOut`) that grows the counter block into the hero background. Research file 02 numbers: total 2-4s, counter ~3s, handoff 0.8-1s. A fake counter that finishes before assets is a documented award-site failure; the counter tracks real byte progress. Under reduced motion: instant swap, no theater.

### 1. Hero
- Status line (mono, live, personal): `IST 21:47 · reviewing ray#67943 · 22 merged upstream` — local clock (IST, UTC+5:30, from the owner's timezone), the currently-open PR under review pulled live from GitHub, and the merged count. This line is the "only the author would produce this" detail research file 01 asks for.
- Statement: `Fixes go upstream.` in Fraunces wonk at display size, entering as masked-line reveal.
- Sub-line (paper, body size) with the claim and proof promise.
- One primary CTA (research file 03: mailto, copyable in one click): `a12san@[domain]`. Secondary: a `↓ the ledger` scroll cue, not a button.
- Background: asset A1 (phosphor topography loop, section 8) as a muted, `playsinline` OGL video-texture plane; DPR capped 1 on touch; pauses when scrolled past.

### 2. Manifesto
Three masked lines revealed on scroll entry (0.9s, `expo.out`, line stagger 0.04s), paper on ink, no imagery:
1. `Most people route around bugs.`
2. `I reproduce them, fix them, and send them back where they came from.`
3. `Upstream is where a fix stops being yours and starts being everyone's.`

### 3. Selected Work
Four case studies as sticky-stacking cards (research file 02 §1.19): each card pins, the next slides over, the covered card scales to 0.92 and dims to 0.5 opacity (scrubbed, 0.3-0.5s). Card face: mono index (`01 / 04`), project name in Fraunces, one-line outcome, cover art revealed by clip-path inset wipe (0.8-1.0s, `expo.inOut`) with inner media settling 1.2 → 1.0. Click opens the case page (page transition, section 5).

The four (research file 03 selection, order fixed):
1. **CECUREUS** — flagship product. Progressive inline OTP verification, brand UI, security-hardened backend, deployment pipeline; the merged CECUREUS / CECUREUS_DEV / CECUREUS_DEPLOY trail reads as full product ownership.
2. **pandas — CategoricalIndex fix (GH#72247)**. A correctness fix in the most-used Python data library: 50,770 stars, ~712M PyPI downloads/month (pypistats, Dec 2026). Framed as "a bug fix shipped inside software with this reach", never as co-authorship.
3. **wgsl-analyzer — parser fix** (`@if` attributes in for-loop headers). Language-tooling depth; pairs with the Rust story.
4. **PyRIT (Microsoft) — static-analysis soundness fixes (UA-5)**. Security-tooling work under the Microsoft org; the only place `--deletion` red leads an accent.

Case-page template (research file 03, mandatory fields): header (name, role line, links row: repo / PR / release) → problem (linked issue) → constraints (review standards, CI matrix, compatibility) → decisions (chosen vs rejected, the section hiring managers actually read) → outcome (merged date, release, reach with number + source + date) → evidence links. Code excerpts where they carry the story, styled as real diffs (addition lines tinted phosphor, deletions struck in red).

### 4. The Upstream Ledger (signature section)
The section juries screenshot. A pinned, full-viewport "index" of the public record, fed by real data:

- **"Shipped upstream"**: 10 strongest merged PRs as table rows — `project · PR title · one-line impact · reach (dated, sourced) · → link`. Grouped by ecosystem (Python data stack / language tooling / Go networking / security), not by date. Reach cells: pandas `~712M dl/month` (pypistats, Dec 2026), jq `250+ distro repos` (Repology, Dec 2026), ray `44,466 stars`, PyRIT `5,290 stars`.
- **"Under review"**: 6 strongest open PRs, outline-styled rows, labeled `in review since Nov 2026` — ray #67943 (Parquet row-group pruning), sherpa-onnx #4256 (VAD API rework), gofr #4638 (JetStream duplicate-delivery fix), plus the best of cpython / aspnetcore / electron. Honest labels only; an open PR is never badged as merged (research file 03).
- **Live ticker** (mono, top of section): the currently-most-recent open PR with live status — `now under review: k2-fsa/sherpa-onnx#4256 — changes requested, 2026-12-04` — fetched client-side, cached 6h, static fallback. Nobody can template this.
- **Row interaction**: hover fills the row with `--phosphor` at 8% and strikes the *bug* phrasing through in `--deletion` while the *fix* phrasing brightens; the cursor morphs to a mono `view pr` label. Row entrance: masked line reveal, 0.04s stagger per row, `once: true`.
- **Excluded by design**: the 10 beginner practice PRs (Mar 2026), fork activity, heatmaps, avatars, commit graphs (research file 03 hide-list; enforced in the data query allowlist, not by display filtering).
- Semantics: real `<table>` markup with `<th scope>`, so the ledger reads correctly to screen readers; each row's link is a real anchor.

### 5. About
150 words, first person, four beats (research file 03): what I build (systems-level correctness work across Go, Python, Rust, C/C++, TypeScript), how I work (reproduce → fix → test → push upstream), where (`[region — fill in]`), what I'm open to. One paragraph of personality at most; the sentence `I like fixing bugs other people route around` is the tone ceiling. A "currently" module: last merged PR, last review activity, local IST time. Photo: optional single real headshot, never a generated one (research file 01 flags generated headshots as a slop tell); if privacy is a concern, no photo at all.

### 6. Contact and footer
Giant Fraunces line `Say hello.` at display scale; one mailto CTA `a12san@[domain — fill in]` as a magnetic button; secondary links: GitHub, resume PDF (dated, mirrors the site, no photo/address/birth date). Footer: marquee strip (`open to systems engineering roles · remote-friendly ·` repeat, 30s ambient loop, speed linked to Lenis velocity), local time, `v1.0 · designed and built by hand`, real contact repeated. The last screen is an act, not a link farm (research file 02).

### 7. 404
`404 — merge conflict. CONFLICT (content): merge failed in your_url` rendered as a fake-but-honest diff block, with one phosphor `return home` link. Same motion grammar, one screen, done.

## 4. Motion system (global numbers)

One system, registered as reusable effects with shared defaults so every section inherits the same timing DNA (research file 02 §3):

- **Loop**: Lenis (`lerp: 0.1`, `respectReducedMotion: true`) driven from `gsap.ticker`; ScrollTrigger and OGL share that single loop. Never two rAF loops (the classic stutter).
- **Entrances**: 0.8-1.0s, `expo.out`, `once: true`, `start: 'top center'`. Line staggers 0.04s each; hero chars only: 0.01-0.02s ordered (no random scatter; this is a ledger, not a circus).
- **Hovers**: asymmetric — 125ms enter / 450ms exit. Link hover: underline draws left→right in phosphor 0.2s.
- **Scene transitions** (page nav, preloader handoff): 0.9s `expo.inOut`, GSAP Flip shared elements (card → case-page title).
- **Custom cursor**: dot (instant) + ring (lerp 0.2); states: default, link (ring grows 1.6x), `view pr` / `view case` (mono label swaps in, 0.25s), drag (compressed). Touch: system cursor, no listeners.
- **Magnetic**: primary CTA and social links only; follow lerp 0.25, release `elastic.out` 0.8s. Scoped to each button's proximity box.
- **Marquee**: 30s ambient loop, `timeScale` follows Lenis velocity.
- **Sound**: optional, off by default, persisted choice — tiny Web Audio synth ticks on hover/click and a low hum on the ledger. Opt-in via a mono toggle in the footer (`sound: off/on`).
- **Kill list under `prefers-reduced-motion`**: preloader theater (instant swap), all pins, parallax, scrub, marquee crawl, cursor trail, WebGL loops (static poster), grain (static). Reveals degrade to 0.01s opacity fades. This is a real variant, not a CSS reset (research file 02 §5).
- **Discipline rules**: transform/opacity only for continuous work; `will-change` set during a tween and cleared after; every animation must answer "what job does this do" — if the answer is "it looks nice", it is cut.

## 5. Page transitions and routing

Astro static output with a Vanilla JS router layer: Flip-captured shared elements (work card cover grows into case-page hero), leave 0.4-0.7s / enter 0.8-1.0s `expo.inOut`, slight overlap, scroll position managed per route, all listeners and tweens destroyed on route change (the leak-prevention pattern from research file 02 §1.15). Native View Transitions are the fallback path for reduced motion.

## 6. WebGL and media rules

- One WebGL surface at a time: hero plane (A1) or ledger ambience (A2), never both live; the offscreen one pauses via IntersectionObserver; all WebGL defers until `requestIdleCallback`.
- DPR caps: 1 on touch, 1.5 desktop; canvases pause on `visibilitychange`.
- The hero loop is ambient video (muted, `playsinline`, ≤ 6MB, H.264+VP9, poster AVIF), not scroll-scrubbed: scrubbed story video is out of scope for v1, and if ever added, ships as WebP frame sequences per the OPTIKKA findings (research file 02 §1.16).
- No WebGL: static poster + grain. The site must survive with JavaScript's animation layer disabled — content first (research file 03: the six-second scan must find name, claim, CTA without any animation).

## 7. Data layer

- **Build-time sync**: GitHub REST, allowlisted repos only, PRs by author, merged state + dates + titles; generates a static `ledger.json` that ships with the site (the fallback).
- **Client ticker**: one call per visit, 6h `localStorage` cache, silent fallback to `ledger.json` on rate limit; the ticker stamps `synced 2026-12` visibly.
- **Filters (in the query, not the UI)**: exclude the practice repo (keshsrini/PRs), exclude forks, exclude PRs with no upstream repo match.
- Every displayed number keeps its source and check date (pypistats / Repology / GitHub, Dec 2026); stale numbers are worse than no numbers (research file 03).

## 8. Asset manifest (input for `AI-ASSET-PROMPTS.md`)

All generated assets live in one visual world: **ink-dark ground, thin glowing phosphor-green linework, film grain, slow camera, no text** (text is rendered in code with real fonts; only C1 renders text). Consistency rules for every asset: palette locked to section 2.1; subject language is abstract topology/data-terrain, never literal UI screenshots, never 3D blobs, never glassmorphism.

| ID | Asset | Type | Specs | Direction | Placement |
|---|---|---|---|---|---|
| A1 | "Phosphor topography" | video loop | 16:9, ≤15s, seamless loop, ≤6MB | Slow aerial drift over a dark terrain of fine glowing green contour lines; depth haze; grain | Hero background |
| A1a | Topography poster | image | 16:9, 4K | The A1 frame as a still | Hero poster / no-WebGL fallback / og fallback |
| A2 | "Signal rain" | video loop | 16:9, 8-15s, loop, ≤4MB | Sparse phosphor glyphs and dots falling like slow data-motes through darkness | Ledger section ambience |
| B1 | CECUREUS cover | image | 4:5, 2K+ | Nested translucent vault/lattice forms, one seam glowing phosphor; security as architecture, not shields | Case card 01 |
| B2 | pandas cover | image | 4:5, 2K+ | A drifting grid of rectangular cells like a data frame; one cell pulses phosphor (the fixed cell) | Case card 02 |
| B3 | wgsl-analyzer cover | image | 4:5, 2K+ | A luminous lattice of brackets and token strokes, grammatical structure as sculpture | Case card 03 |
| B4 | PyRIT cover | image | 4:5, 2K+ | Sparse red mark-making on ink (the only red-led asset), adversarial texture | Case card 04 |
| C1 | OG image | image | 1200x630 | Renders `a12san — fixes go upstream.` + 3 mono proof lines | Social preview |
| E1 | Grain tile | image | 512x512, tileable | Monochrome film grain, static frames exported as 8-10 variants | Sitewide overlay |

Total: 9 assets (1 video loop + 1 short ambience + 6 stills + grain variants). The prompt file must produce one complete, copy-pasteable prompt per asset, plus the consistency workflow (reference images, seeds) that keeps them in one world.

## 9. Tech stack

- **Astro 5** (static output, vanilla TS islands) — same class as the Astro+GSAP award builds in research file 02; no React runtime.
- **GSAP 3.15** — ScrollTrigger, SplitText, Flip; all free since the Webflow acquisition (research file 02 §4); `gsap.matchMedia()` branches desktop/touch/reduced-motion logic.
- **Lenis 1.3** on `gsap.ticker`; **OGL 1.0.11** for the two shader planes.
- Fonts self-hosted and subset (Fraunces variable + Archivo + JetBrains Mono, all OFL).
- Budgets: ≤ 120KB gz total JS; hero video ≤ 6MB; covers ≤ 250KB each (AVIF/WebP); LCP < 2.5s; 60fps on a mid-range Android is the test device, not a MacBook.

## 10. Performance and accessibility budget

- Frame: 16.6ms all-in; animation work ≤ 10ms; compositor-only properties; one shared loop (section 4).
- Contrast: ink/paper ≈ 16.5:1; phosphor/ink ≈ 14.7:1; deletion/ink ≈ 6.4:1; mute/ink ≈ 5.8:1 — all AA or better.
- Keyboard: focus outlines never removed (the cursor is decoration, focus is function); pinned sections get a tab path to their end state; skip-to-content link.
- Screen readers: SplitText 3.13 accessibility mode; ledger as real tables; all covers carry alt text describing the abstraction, not "image".
- Reduced motion: full variant per section 4 kill list; the site remains fully readable with zero motion.

## 11. Copy (drafts, first person, linked claims)

- **Hero status line**: `IST 21:47 · reviewing ray#67943 · 22 merged upstream`
- **Hero sub**: `Systems and product engineer. 22 patches merged into pandas, jq, Microsoft PyRIT and friends. One security product shipped. Every claim on this page links to its proof.`
- **Manifesto**: section 3, screen 2.
- **Ledger headers**: `shipped upstream` / `under review` (mono, uppercase, mute).
- **About (150 words, beats: what/how/where/open-to)** — `[region — fill in]`.
- **Contact**: `Say hello.` + mailto `a12san@[domain — fill in]` + GitHub + resume PDF.
- **Footer**: local time · `v1.0 · designed and built by hand` · sound toggle.
- **Fill-ins before build**: professional email, region label, resume PDF, domain. Nothing else is placeholder; every number is real.

## 12. Slop audit (applied from research file 01)

| Fatal tell | Status here |
|---|---|
| Pill badge + centered gradient hero | Absent: asymmetric hero, no badge, no gradient |
| Inter / Space Grotesk / Instrument Serif | Absent: Fraunces wonk + Archivo + JetBrains Mono, each with a stated reason |
| Indigo / purple / cream-amber | Absent: semantic diff palette, one accent |
| Three equal icon cards | Absent: sticky-stacking case cards, unequal by design |
| Identical fade-up everywhere | Absent: choreographed grammar with per-role timing |
| Invented stats / logo walls | Absent: every number dated + sourced + linked |
| Fake terminal window | Avoided: mono is the typographic voice, not a macOS-window prop |
| Default favicon / "Built with v0" | Custom `+` favicon; hand-built credit line |
| Generic copy | Every line contains a name, date, number, or link |

Three authored-deviation signals (research file 01's "details only the author would produce"): the live review ticker, the WONK axis at display sizes, deletion-red used as diff semantics rather than decoration.

## 13. Awwards submission checklist

Reported evaluation weights (research file 01, awwwards.com/about-evaluation): Design 40 / Usability 30 / Creativity 20 / Content 10, 18+ jurors, templates rejected. Before submitting: 60fps verified on mid-range Android; reduced-motion variant screenshotted; custom 404 live; contact email real and copyable; ledger data fresh; og-image attached; site tested with JS animation disabled; submission text leads with the verifiable-record story.

## 14. Build roadmap and risks

**Phases**: (1) static structure + real content + ledger.json; (2) motion system + transitions; (3) WebGL + generated assets in; (4) data layer + ticker; (5) performance + a11y + reduced-motion pass; (6) slop audit (section 12) + Awwards submission.

**Risks and mitigations**: hero video weight → 6MB cap + poster + DPR caps; Fraunces wonk readability → wonk only at display sizes, Archivo carries body; ledger staleness → build-time sync + dated stamps; over-animation → every animation must name its job (section 4); the concept reading as "terminal cliché" → no window chrome, no scanlines, mono is a voice not a prop.
