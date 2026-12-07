# DESIGN-PLAN v2: SAINIMAL, the evidence portfolio

This is the design plan for the portfolio of Sainimal G E (GitHub: sainimal1ba-hue), replacing v1 in full. v1 was written around an abstract "phosphor topography" world and the alias a12san; its first generated assets (glowing green contour lines) were produced, inspected, and rejected as the median of a decade of "dark tech terrain" branding. v2 re-grounds everything: the identity is the real person from the resume (Chennai, B.Tech CS, CecureUs internship, AccessAudit), the visual world is documentary photography of concrete objects from his actual life, and every motion number comes from the December 2026 research set: live headless telemetry of seven award sites (research/04), a mechanical census of 13 award-site code bundles (research/05), a hero art-direction census of 12 winners (research/06), and 13 verified award-winning personal portfolios (research/07), on top of the v1 files (research/01, 02, 03).

## 1. The one idea

**Every claim links to its proof, and the proof is the design.** The site is a ledger of verifiable work: an AI product with real users in production, a first-place accessibility platform, an automation system an engineering cohort depends on, and 22 patches merged into software the visitor already runs. The visual world is the Chennai threshold at dawn: rice-flour lines drawn and swept daily, real objects under real light, vermillion reserved for the mark of a decision. Nothing on the site is decorated; every color, object, and animation has a job a reviewer can name.

Two research findings drive the concept:

- Of 9 verified award-winning personal portfolios, 0 run an abstract-only hero; every winner encodes the owner's actual substance as concrete objects or real content (research/06, research/07).
- Creativity is the highest sub-score in 8 of 11 winners while Usability is the lowest in 7; winners buy memorability with usability debt (research/07). This plan aims to win Creativity without the debt: an engineer's portfolio that is also the most accessible site in its cohort.

Positioning: a student engineer in Chennai who ships AI products people actually use, and sends fixes upstream into the software they run. Hero statement:

> **Fixes go upstream.**

Role string under the wordmark (the Loel/Ogunsola pattern, research/07): `engineer · accessibility auditor · automation builder · upstream contributor`

## 2. Identity system

### 2.1 Color

| Token | Value | Role | Reason |
|---|---|---|---|
| `--ink` | `#16191C` | Page ground, hero, ledger | Wet-stone charcoal: the swept threshold at dawn, never pure #000, never a green cast |
| `--paper` | `#F1EDE3` | Body text on ink, light surfaces, case pages | Rice-flour / kolam paper; carries the light sections so dark never reads as "dark mode SaaS" |
| `--vermillion` | `#E8502F` | The accent: stamp ink, the "addition" highlight, hover fills, counters | Kumkum / stamp-pad red: the mark of a decision. Contrast on ink ~5.0:1 (AA) |
| `--steel` | `#8A939B` | Secondary labels, meta rows, ticker | ~5.3:1 on ink, AA for small text |
| `--brass` | `#B08D57` | Colophon details, the lamp; never body UI | The oil-lamp highlight; decoration with a stated source |

Rules: one dominant (ink), one paper, one accent. No gradients, no glow shadows, no blur; depth comes from grain. Purple, indigo, cyan-on-dark, cream-and-amber washes, and all neon-on-dark are banned (research/01, research/06). The v1 phosphor-green world is retired entirely.

### 2.2 Typography

- **Display: Fraunces** (OFL, variable, self-hosted, subset), display sizes only, weight 340-400, `WONK 1`, optical size high. The wonk axis is the deliberate-imperfection signal from research/01. Honest note: Elly Loel also runs Fraunces (research/04 census); if it feels crowded at build time, the swap candidate is Zodiak, decided before the first build, never after.
- **Body: Archivo** (OFL). 1rem / 1.65 line height, 68ch max measure.
- **Mono: JetBrains Mono** (OFL). The ledger voice: labels, data, numbers, the ticker, preloader log. 0.72rem uppercase, tracking +0.12em for labels.

Type scale, three steps with extreme contrast (research/02: award sites run 2-3 steps): display `clamp(3.5rem, 11vw, 10.5rem)`; body 1rem; micro-label 0.72rem; one mid-step `clamp(1.4rem, 3vw, 2.4rem)` for case-study titles only. Banned: Inter, Space Grotesk, Geist, Instrument Serif (research/01).

### 2.3 Texture, favicon, colophon

- Film grain sitewide (asset E1): 8-12 steps/sec, alpha <= 0.06, static under reduced motion.
- No icon system; arrows in mono and the cursor are the icon set. The Lucide five and emoji never appear.
- Favicon: a 16px vermillion kolam-loop glyph on ink.
- Colophon (the Snellenberg pattern, research/07): `v1.0 · designed and built by hand · imagery: generated, directed by Sainimal · this page: 0 axe-core violations, checked [date]`. The last line is live: the site runs its own audit (section 11).

## 3. Information architecture

Five sections plus 404, matching the 3-5 section pattern of every verified winner (research/07):

| # | Screen | Purpose | Signature asset |
|---|---|---|---|
| 0 | Preloader "syncing the ledger" | Real preload, max 2s, honest counter | - |
| 1 | Hero | Wordmark, role string, IST clock, claim, one CTA; the kolam draws itself on load | H1 + H1a |
| 2 | Selected Work | Four deep case studies, sticky-stacking | W1, W2, W3, W4 |
| 3 | The Upstream Ledger | 22 merged PRs as a scrub-driven tape + live ticker | U1 backdrop |
| 4 | Who | 150-word narrative, "currently" module | - |
| 5 | Contact | Final act: giant type, one mailto | - |
| 6 | 404 | "not found upstream" diff-block scene | - |

### 0. Preloader (max 2 seconds)

Mono log lines reflecting real load events (`fonts … ok`, `sync ledger … 22 rows`), a counter driven by an event-queue loader (zentry's LoaderProvider pattern, research/05 P9): `LOAD_PROGRESS` with `{count, total}` over fonts plus hero poster, 0-100 in 200-400ms steps, gate the hero timeline on `LOAD_COMPLETE`. No fake counter, no scroll lock past 2.5s, content visible behind any gate (the lusion counter stuck at "1" and zentry's resilient overlay are the documented failure and success modes, research/04). Under reduced motion: instant swap, no theater. Total gate <= 2s (the Snellenberg open-source clone's 2s gate, research/05).

### 1. Hero

Two layers, demonstration plus artifact (research/06's pairing note):

- **The artifact:** asset H1, the kolam being drawn, plays once on load (muted, playsinline, behind the type at reduced opacity, DPR capped, paused offscreen), then holds its final frame; it replays only on viewport re-entry after absence (IntersectionObserver), a ritual, never a screensaver loop. Under reduced motion and for no-JS: H1a poster only. H1a is the LCP image with `fetchpriority="high"`.
- **The demonstration:** the type layer is a screen-reader walk: the focus ring order and visible caption lines ("heading, level one: Sainimal G E") are the hero's own content in the mono voice, set like screenplay margin notes. It is DOM animation, checkable, and unique to an accessibility auditor (research/06, Concept 4).
- Status ticker (Ogunsola's format, real values only): `IST 21:47 · intern @ CecureUs · 22 merged upstream`. A true JS clock in Asia/Kolkata; the PR count from the ledger data; never a fake metric.
- Statement `Fixes go upstream.` in Fraunces wonk at display size; sub-line: `I build AI products people use, and send fixes into the software they run. 22 patches merged upstream. Every claim on this page links to its proof.` One CTA: the mailto.

### 2. Selected Work

Four cases as sticky-stacking cards (research/02 §1.19): each card pins, the next slides over, the covered card scales to 0.92 and dims to 0.5 (scrubbed, 0.3-0.5s). Card face: mono index (`01 / 04`), name in Fraunces, one-line outcome, cover revealed by clip-path wipe (0.8-1.0s `expo.inOut`), inner media settling 1.2 to 1.0. Click opens the case page (section 6).

The four, in order (research/03 + research/07 selection):

1. **AccessAudit, 1st place, Blaze a Trail 3.0** (W1, the Ishihara plate). The flagship: WCAG 2.1/2.2 auditing with axe-core, Playwright-driven scans, disability simulation (color blindness, low vision), AI code fixes via Gemini 2.5 Flash. A verifiable external judgment attached. On this case page only: the live self-audit interaction (section 11).
2. **CecureUs, student internship, June 2026 to present** (W3, the night desk). Production evidence: React Native + TypeScript cross-platform app, 50% dev-time cut; locally hosted LLaMA support assistant, average response under 20 seconds; WhatsApp Business API notifications, +10% engagement. Real users, real latency.
3. **Decision Engine CRM, finalist, Speedathon '26 at SRM** (W4, the price stamp). Product thinking: autonomous dynamic pricing from purchase history, wishlists, search patterns; real-time personalized discounts.
4. **Decentralized CP Auto-Tracker** (W2, the split-flap boards). The systems case: Apps Script tracking LeetCode, Codeforces, AtCoder daily; a central library distributed across client accounts to bypass execution timeouts and API rate limits; manual entry eliminated for a cohort. Present as distributed constraint-solving with boring infrastructure, not "automation".

Case-page template (research/03, fields mandatory): header (name, role line, links row: repo / PR / release / demo) - problem (linked issue) - constraints - decisions (chosen vs rejected; the section hiring managers read) - outcome (dated, sourced numbers) - evidence links. Code excerpts where they carry the story, styled as real diffs: additions tinted vermillion, deletions struck in steel.

### 3. The Upstream Ledger (the signature section)

The section juries screenshot: a pinned full-viewport index of the public record, fed by real data (section 8):

- **"The upstream tape":** the 10 strongest merged PRs as a horizontal, scrub-driven manifest (ScrollTrigger scrub 0, the hard scroll-lock Snellenberg uses, research/05): repo names, PR numbers, one-line impact, dates, live github.com links, typeset like a shipping log. Scrubbing the tape moves through time; each row links out. Real data, real links, an interaction with a job.
- **"Under review":** the 6 strongest open PRs as outline-styled rows, honestly labeled (`in review since Nov 2026`): ray #67943 (Parquet row-group pruning), sherpa-onnx #4256 (VAD API rework), gofr #4638 (JetStream duplicate-delivery fix), plus the best of cpython / aspnetcore / electron. An open PR is never badged as merged.
- **Live ticker:** the most recent open PR with status, fetched client-side, 6h cache, static fallback, stamped `synced [month year]`.
- Row interaction: hover fills the row with `--vermillion` at 8% while the fix phrasing brightens; cursor label `view pr` (mono, 0.25s swap).
- Excluded by design: practice PRs, forks, heatmaps, avatars, commit graphs (research/03 hide-list; enforced in the query allowlist).
- Semantics: real `<table>` markup with `<th scope>`; every row's link a real anchor. U1 (patches, sewn) sits behind the section at low opacity under a dark overlay.

### 4. Who

150 words, first person, four beats (research/03): what I build (AI products and systems-level fixes across Python, TypeScript, Java, C), how I work (reproduce, fix, test, push upstream; ship products people use), where (Chennai, Tamil Nadu; B.Tech CS at St. Joseph's Institute of Technology, expected 2029), what I'm open to. One personality sentence max: `I like fixing bugs other people route around.` The "currently" module: intern @ CecureUs, last merged PR, IST time. Photo: omitted (privacy; research/03).

### 5. Contact

Giant Fraunces line `Say hello.` at display scale; one primary CTA, the magnetic mailto `sainimal1ba@gmail.com` (owner-approved; copyable in one click); secondary: GitHub, LinkedIn, resume PDF (dated, mirrors the site, no photo). Footer: marquee strip (`open to internships and collaborations · chennai · remote-friendly ·`, 30s ambient loop, speed linked to scroll velocity), local IST time, the colophon.

### 6. 404

`404 · not found upstream` rendered as a fake-but-honest diff block: `CONFLICT (content): merge failed in your_url`, one vermillion `return home` link. Same motion grammar, one screen.

## 4. Motion system (numbers from the code census and telemetry)

Registered as reusable effects with shared defaults so every section inherits the same timing DNA. Sources: research/05 (values extracted from award-site bundles), research/04 (live telemetry medians), research/02 (technique catalog).

- **Loop:** Lenis with zentry's props (`duration: 0.6, smoothTouch: false, touchMultiplier: 2`), desktop-only init (cuberto: phones stay native), wired cuberto-style: `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t * 1000))` + `gsap.ticker.lagSmoothing(0)` + `gsap.config({ ignoreMobileResize: true })`. One rAF for everything. Real document height always (no virtual-scroll 900px shell: it costs anchors, find-in-page, and keyboard scrolling, which an accessibility auditor cannot ship; research/04 #11).
- **Primary curve:** CSS `cubic-bezier(0.16, 1, 0.3, 1)` for 80%+ of animated elements (the cross-site #4, used by obys and unseen; research/05 §3.1). GSAP: `expo.out` / `power4.out` for titles, `power3.out` for lines, `sine.out` / `power2.inOut` for UI. One CustomEase signature: `smoothSlide M0,0 C0.5,0 0.2,1 1,1` (works.studio). Max two curves site-wide (the cohort pattern: obys 81/84 elements on one curve).
- **Durations:** UI affordances 150-400ms; full reveals 1-1.25s GSAP with stagger 0.01 per line / 0.1 per word; hero moments <= 1.75s; nothing between 800ms and 1.4s except deliberate hero beats; no 16s ambience. Two-phase hero entrances allowed: 0.8s move + 1.6s settle (obys' paired durations).
- **Staggers:** 0.01s per line (Snellenberg), 0.1s per word (zentry BigTitle), random 0.15-0.6s for loader words and card grids (works.studio; kills the metronome).
- **Text reveals:** line masks (`.span-lines` inner spans, `y: 100%`, `power3.out`, 1s, `toggleActions: 'play none none reset'`) for paragraphs; word-split 3D for section headings (rotateX 40 to 0, mobile -20, z -100 to 0, 1s `power4.out`, word opacity stagger 0.1).
- **Hovers:** 0.2-0.4s, transform/opacity only. Zero color swaps on anchors (award hovers are transforms, magnetics, or pseudo-element underlines; research/04 #3). Magnetic on primary CTA and social links: follow lerp 0.2-0.35, release `elastic.out` 0.6-1.0s. Desktop only.
- **Preloader:** event-queue counter, gate <= 2s (section 3.0).
- **Page transitions:** curtain 0.5s `power4.in` in / 0.8s `power4.inOut` out, kill all ScrollTriggers before container swap, re-init after (Snellenberg's barba discipline, adapted to the Astro router). Native View Transitions under reduced motion.
- **Custom cursor:** dot + lerped ring (0.2), states default / link (1.6x) / `view pr` / `view case` label swap 0.25s. Desktop only. Focus outlines never removed.
- **Sound:** off by default, opt-in in the footer, Howler at 0.25 volume, persisted; tiny synth ticks on hover/click. Optional.
- **Reduced motion (the signature):** a full policy, not a reset. Elly Loel's JS gate (`useAnimation()` checks `prefers-reduced-motion: reduce` before animating anything user-triggered) + darkroom's CSS policy (every decorative animation wrapped in `@media (prefers-reduced-motion: no-preference)`) + loader theater skipped + video served as poster + marquee static. Only 4-5 of 13 award sites handle this at all (research/05 §6); for a WCAG auditor it is the differentiation nobody else in the cohort can claim.
- **Discipline:** transform/opacity only in the hot path (100% of the 3400 observed scroll-phase mutations across award sites, research/04 #7); `will-change` set during a tween and cleared after; ~60 animated elements per page max (median 55, research/04); 0-8 CSS keyframes total, only for continuous loops; reveal cluster every 1.5-3 viewports; page 6-10 viewports (elly 6.1 is the honest DOM-portfolio size); image loading bound to section entry.

## 5. Signature moments

1. **The load ritual:** the kolam draws itself once (H1) while the preloader's real counter finishes; the hero type then walks its screen-reader demonstration. The site's first ten seconds are one authored sentence (research/07: winners gate heroes on the transition).
2. **The upstream tape:** the scrub-driven merged-PR manifest (section 3). Highest differentiation, zero copyability, real links.
3. **IST telemetry ticker:** persistent real values (clock, current state, merged count) in the hero and footer.
4. **The site audits itself:** on the AccessAudit case page, a live client-side axe-core-style audit of the actual page (contrast ratios of the actual palette, heading order, landmark structure, focus visibility, alt coverage), rendered as pass/fail rows with real values. The colophon carries the sitewide result. The flagship project demonstrated on the flagship artifact; it must be genuinely live, never decorative.

## 6. Transitions and routing

Astro static output with a vanilla TS router layer: curtain transitions (section 4), scroll position per route, all listeners and tweens destroyed on route change, ScrollTriggers killed before swap. Native View Transitions API as the reduced-motion fallback.

## 7. WebGL and media rules

- **No WebGL in v1.** The census says the GSAP + Lenis + masks lane is the Snellenberg/Zentry lane, and the rejected-hero decision means motion craft comes from typography, masks, the loader, and the tape (research/05 §9). The kolam video carries the visual weight.
- Video hygiene: muted, `playsinline`, poster = H1a (the LCP is an image, not a video), paused offscreen, DPR caps, replay on re-entry only; `prefers-reduced-motion` serves the poster. Videos are assets H1, W2, and optionally W1; everything else is stills.
- Images: `fetchpriority="high"` on the LCP poster, `loading="lazy"` below the fold, `content-visibility: auto` on below-fold sections (works.studio's pattern, research/05 §7).

## 8. Data layer

- Build-time sync: GitHub REST, allowlisted repos only, PRs by author, merged state + dates + titles; generates a static `ledger.json` that ships with the site (the fallback).
- Client ticker: one call per visit, 6h `localStorage` cache, silent fallback on rate limit; visible `synced [month]` stamp.
- Filters in the query, not the UI: exclude practice repos, forks, non-upstream matches (research/03).
- Every displayed number keeps its source and check date. Re-verify "22 merged" and the open-PR list against the live GitHub record at build time and on every content change; stale numbers are worse than no numbers.
- Contact: mailto `sainimal1ba@gmail.com` (owner-approved December 2026). Domain recommendation (owner delegated): `sainimal.dev`, fallback `sainimal.me`; verify availability before purchase; until then the Netlify domain redirects.

## 9. Asset manifest (input for AI-ASSET-PROMPTS.md)

One world: **the threshold at dawn** - documentary macro photography of concrete objects, fixed tripod, one hard practical light, wet-stone charcoal `#16191C` ground, rice-flour `#F1EDE3` as material, vermillion `#E8502F` as the only loud color, 35mm film grain, off-center compositions, negative space for type. Abstract waves, terrain, contours, particles, and glow are banned (the v1 failure; research/06).

| ID | Asset | Type | Specs | Concept | Placement |
|---|---|---|---|---|---|
| H1 | The kolam being drawn | video | 16:9, 15s, one event (the draw), no loop (code replays), <= 6MB | The daily ritual: one continuous line, drawn once | Hero load moment |
| H1a | The kolam poster | image | 16:9, 4K | The completed kolam at rest | LCP poster, no-JS fallback, og fallback |
| W1 | Ishihara at dawn | image (+ optional 12s video) | 4:5, 2K | The plate, the gel, the number that dissolves: AccessAudit's function physically | AccessAudit case card + page |
| W2 | The split-flap boards | image + 10s video | 4:5, 2K + 16:9 10s | LEETCODE / CODEFORCES / ATCODER boards flipping ratings: the tracker as mechanism | CP Auto-Tracker case |
| W3 | The night desk, monsoon | image | 4:5, 2K | Filter coffee, notebook columns, the phone lighting up: the internship in production | CecureUs case |
| W4 | The price stamp | image | 4:5, 2K | Vermillion ink landing on a price tag: the pricing engine's decision | Decision Engine case |
| U1 | Patches, sewn | image | 16:9, 2K, muted | Needle and thread sewing labels (pandas, ray) into cloth: fixes into others' fabric | Upstream ledger backdrop |
| C1 | OG image | image | 1200x630 | The only text asset: wordmark + proof lines | Social preview |
| E1 | Grain tiles | image | 512x512 x 8-10 | Monochrome film grain | Sitewide overlay |

Total: 6 stills + 2 videos (1 optional) + grain. Complete copy-paste prompts, chaining order, and the QA gate live in AI-ASSET-PROMPTS.md.

## 10. Tech stack

- **Astro 5**, static output, vanilla TS islands (no React runtime; the Astro-islands + GSAP pattern of cuberto and grellier, research/05/07).
- **GSAP 3.13** (ScrollTrigger, SplitText, Flip, CustomEase; free since the Webflow acquisition) - `gsap.matchMedia()` branches desktop/touch/reduced-motion.
- **Lenis 1.3** on the GSAP ticker, desktop only.
- Fonts self-hosted and subset: Fraunces variable + Archivo + JetBrains Mono.
- Budgets from the telemetry medians (research/04): JS <= 60KB gz (cohort cluster 37-66KB), total transfer <= 818KB, images <= 350KB plus the hero video, fonts 2 families <= 6 faces, `document.fonts.ready` < 800ms, LCP < 2.5s, 60fps on a mid-range Android as the test device.

## 11. Performance and accessibility budget

- Frame: 16.6ms all-in, animation work <= 10ms, compositor-only properties, one shared loop, canvases N/A (no WebGL), `will-change` only during tweens.
- Contrast: paper/ink ~13.5:1; vermillion/ink ~5.0:1; steel/ink ~5.3:1 - all AA or better; vermillion never used for body text on paper.
- Keyboard: focus outlines never removed; the tape and sticky sections get a tab path to their end state; skip-to-content.
- Screen readers: SplitText 3.13 accessibility mode; ledger as real tables; all covers carry alt text naming the actual objects ("a printed Ishihara test plate with a red filter slid halfway across it").
- Reduced motion: the full policy (section 4). The site must remain fully readable with zero motion.
- **The site passes its own audit:** axe-core clean at build time, the live self-audit on the AccessAudit case page, result line in the colophon. A portfolio whose flagship is a WCAG auditor cannot ship a single violation.

## 12. Copy (drafts, first person, linked claims)

- **Role string:** `engineer · accessibility auditor · automation builder · upstream contributor`
- **Hero status line:** `IST 21:47 · intern @ CecureUs · 22 merged upstream`
- **Hero sub:** `I build AI products people use, and send fixes into the software they run. 22 patches merged upstream. Every claim on this page links to its proof.`
- **Case one-liners:** AccessAudit: `Scans any URL for WCAG 2.1/2.2 violations, simulates color blindness and low vision, and writes the fix.` CecureUs: `A React Native app with a local LLaMA answering in under 20 seconds, and WhatsApp notifications that lifted engagement 10%.` Decision Engine: `A CRM that prices on its own, from what each customer actually does.` CP Auto-Tracker: `One Apps Script library, distributed across accounts, tracking three judge platforms daily.`
- **Ledger headers:** `shipped upstream` / `under review` (mono, uppercase, steel).
- **Who (150 words, beats: what / how / where / open-to).**
- **Contact:** `Say hello.` + mailto + GitHub + LinkedIn + resume PDF.
- **Footer:** local time · marquee · `v1.0 · designed and built by hand · imagery: generated, directed by Sainimal · this page: 0 axe-core violations, checked [date]`.
- **Fill-ins before build:** domain decision (sainimal.dev), resume PDF export, re-verified PR counts. Nothing else is placeholder.

## 13. Slop audit (research/01 checklist applied)

| Fatal tell | Status |
|---|---|
| Pill badge + centered gradient hero | Absent: asymmetric hero, no badge, no gradient |
| Inter / Space Grotesk / Instrument Serif | Absent: Fraunces wonk + Archivo + JetBrains Mono, each with a stated reason |
| Indigo / purple / cream-amber / neon-on-dark | Absent: the threshold palette, one vermillion accent, no glow |
| Abstract waves / terrain / particles / "AI dust" | Banned outright; the v1 assets were exactly this and were rejected |
| Three equal icon cards | Absent: sticky-stacking case cards, unequal by design |
| Identical fade-up everywhere | Absent: line masks, word-splits, tape scrub, each per role |
| Invented stats / logo walls | Absent: every number dated + sourced + linked |
| Fake terminal window | Avoided: mono is a voice, not a macOS-window prop |
| Screensaver ambient video | Absent: every video has one named event and a designed loop/replay |
| Default favicon / "Built with v0" | Custom kolam favicon; hand-built credit in the colophon |
| Generic copy | Every line carries a name, date, number, or link |
| Baked-in garbled text | Text lives in HTML; only the five quoted asset strings render in images |

## 14. Awwwards submission checklist and roadmap

Weights: Design 40 / Usability 30 / Creativity 20 / Content 10 (awwwards.com). Winners' pattern: Creativity is the top sub-score, Usability the lowest (research/07); this plan targets Creativity through the tape and the load ritual while keeping Usability high (the engineer's exception).

Before submitting: 60fps verified on mid-range Android; reduced-motion variant screenshotted; the live self-audit passing and screenshotted; custom 404 live; contact email real and copyable; ledger data fresh; C1 attached; site tested with JS animation disabled; submission text leads with the verifiable-record story.

**Roadmap:** (1) static structure + real content + ledger.json; (2) motion system + transitions + reduced-motion policy; (3) generated assets in (AI-ASSET-PROMPTS.md order); (4) the tape + ticker + self-audit; (5) performance + a11y pass against section 11; (6) slop audit (section 13) + submission.

**Risks and mitigations:** hero video weight -> 6MB cap + poster LCP + replay-on-re-entry; Fraunces crowding -> Zodiak swap decided pre-build; the tape reading as gimmick -> scrub must reveal structure (date, repo, size), not slide; kolam reading as brochure -> documentary camera, imperfections, no saturation boost (research/06 Concept 1 risks); the self-audit finding real violations -> fix them before shipping, then the colophon line is honest; ledger staleness -> build-time sync + dated stamps.
