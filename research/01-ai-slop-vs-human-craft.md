# AI Slop vs Human Craft: A Field Brief for an Award-Level Portfolio

AI slop is what ships when nobody makes decisions: a model fills every unspecified choice with the median of its training data, and that data is saturated with Tailwind demos and SaaS templates, so the median has a recognizable face — Inter, an indigo gradient, a pill badge above a centered hero, three icon-topped feature cards. The tells are not ugly but unchosen, so the fix is not "better AI output" but specificity: type and color picked for a reason, content that could only describe this person, motion with a job, details only the author would produce. Between 2024 and 2026 designers, search engines, and award juries converged on the same boundary — "one match is noise, ten matches is a signature" — and published criteria that make the difference checkable.

## 1. The Fast Comparison

| Pattern | AI-slop tell | Human-craft alternative |
|---|---|---|
| Hero | Centered ~64px headline, pill badge above it, gradient primary + ghost secondary CTA, gradient orb behind | Asymmetric composition, a headline that names what the site is, one clear action |
| Typeface | Inter everywhere; Space Grotesk, Geist, or Instrument Serif italic as reflex | A typeface chosen for a reason (period, mood, contrast), real scale, weights doing hierarchy work |
| Color | Indigo-violet gradient from Tailwind's `indigo-500`; or cream-and-amber "tasteful" palette; no dominant hue | One committed dominant color plus a sharp accent; a palette that could only belong to this project |
| Feature layout | Exactly three equal icon-topped cards; bento grid; numbered 01/02/03 steps | Unequal weights, varied rhythm, deviation where content wants it |
| Icons | Lucide five (Sparkles, Zap, Shield, Check, BarChart3); emoji as icons; icon tiles above headings | A consistent or custom system; icons only where they carry meaning |
| Surfaces | `rounded-2xl` on everything; glass with no layering problem; colored left/top borders; hairline plus diffuse shadow | One edge treatment, committed; depth only where real layering exists |
| Imagery | Gradient blobs, fake terminal hero, generated headshots, glossy 3D | Real photos of real work, credited images, art-directed custom 3D or illustration |
| Motion | Identical fade-up (`opacity: 0, y: 20`) everywhere, uniform stagger, springy overshoot, snapping buttons beside flying cards | A motion grammar: choreography per section, motion explaining state and hierarchy, reduced-motion respected |
| Copy | "Build faster. Ship smarter."; three-beat slogans; praise from first-name strangers | Sentences with specifics: named clients, dated projects, real numbers, stated positions |
| Trust | Counting stat rows ("500K users"), logo walls, "Trusted by 5,000+ teams" on a month-old domain | Verifiable claims, real names, honest scarcity |
| Personal details | "Team of passionate developers"; default favicon; "Built with v0" left in | Local time, location, version number, personal credit, real contact info |
| Code | Untouched shadcn tokens, `gap-4`/`p-6` multiples, missing alt text, skipped headings | Semantic HTML, adjusted tokens, keyboard and contrast as baseline |

## 2. The AI-Slop Catalog

### Layout
- **The full hero formula.** Centered stack: eyebrow badge, oversized sentence, one-line subhead, two CTAs, gradient orb behind — the modal SaaS hero in training data. Origin: Tailwind and v0 landing tutorials.
- **The three-card feature row.** Three equal cards, icon on top, two lines of text — the most consistently named tell in every catalog; suspicion spikes when content is forced into threes. Origin: three-column grids in every CSS tutorial. Bento grids and 01/02/03 step markers are the "safe alternatives" that became their own tells.
- **Cookie-cutter order, monotonous spacing.** Hero, logo wall, features, testimonials, stats, pricing, FAQ; one padding value for six screens of scroll — no one decided what matters.
- **Cards in cards, ghost cards, accent borders.** Containment instead of hierarchy: hairline plus wide soft shadow on one card, or a 3-4px colored strip on another. A designer quoted by Adrian Krebs: "colored left borders are almost as reliable a sign of AI-generated design as em-dashes for text."

### Typography
- **Inter everywhere.** Not a bad typeface — an unchosen one: "Inter, unchosen, next to twenty other unchosen defaults" (Signs of AI Design). Geist (v0's default), Space Grotesk, and Instrument Serif (italic, enormous) are the same tell one layer deeper.
- **Oversized italic serif accent word; flat hierarchy.** One serif-italic word inside a sans hero — the "tasteful AI startup" hero of 2025-2026, regardless of register. One family, one weight, steps too close to differentiate, all-caps labels above every heading: scale and pairing require judgment the generator skips.

### Color
- **VibeCode purple.** Blue-to-violet gradients from Tailwind's `indigo-500` (#6366F1) demo accent. A 2026 crawl cited by the field guide put blue-purple gradients near 78% of indexed marketing sites, up from ~10% in 2020. Origin: Tailwind shipped indigo as its 2019 demo color; tutorials replicated it; models learned "modern = indigo"; generated sites re-enter training data and compound the bias. Per prg.sh, Tailwind creator Adam Wathan posted an August 2025 apology for seeding Tailwind UI with `bg-indigo-500` buttons.
- **Neon-on-dark with glow; second-wave palettes.** Cyan/violet on near-black with colored shadows — the "Linear style" built by hand from ~2019, now v0 and Cursor output, and a big false-positive zone. After purple became a joke, models moved to cream-and-amber "tasteful" palettes, and to emerald (#10B981) when purple is banned — optimizing against the last joke, not making a decision. Timid palettes and meaningless `bg-clip-text` gradient text complete the set.

### Imagery and 3D
- **The Lucide five and emoji icons.** Sparkles for AI, Zap for fast, Shield for secure, Check for benefits, BarChart3 for analytics; emoji as feature icons — rare in hand-built work. NN/g (Kate Kaplan, Sept 2024): the sparkles icon "suffers from ambiguity and lacks a standardized meaning."
- **The fake terminal hero.** Code-window mockup with macOS traffic-light dots on non-developer products.
- **Generated headshots, plastic 3D.** Testimonial faces with "perfect pores and nothing behind the eyes"; over-smooth blob illustrations; crude hand-coded SVG mascots. Waxy skin, mismatched earrings, and garbled secondary text remain strong image tells.

### Motion
- **One fade-up on everything.** Identical `opacity: 0, y: 20` entrance, scroll-triggered, uniform stagger, covering all entrances. Origin: Framer Motion dominates React animation training data. Add springy overshoot and incoherence (springing dialogs beside snapping buttons and dead hover states) and nothing on the page moves for a reason.

### Copy and UX
- **The weightless headline.** "Build faster. Ship smarter." — grammatically perfect, could describe any product; strict three-beat lines; "Transform your X with Y."
- **Fabricated trust.** Invented user counts, badges for audits that never happened, testimonials from unfindable people ("Sarah Chen", "Marcus Williams"), logo walls of never-clients — strong tells because they are checkable and false.
- **Footer fingerprints.** Four link columns, "passionate developers", a default favicon, and near-conclusive: "Built with v0" / "Built on Lovable" left in. Riding along: missing alt text, skipped headings, no validation, no keyboard support — models train on static code and never experience the page.

Why it converges, per the field guide: statistical averaging (unspecified decisions get the median), toolchain defaults (Tailwind, shadcn, Lucide, Framer Motion), preference tuning (rewards centered, saturated, symmetric, flattering), and the feedback loop (generated output becomes the next training data). Adrian Krebs scored 1,590 recent Show HN submissions against a 16-pattern list: 22% hit 4+ patterns, 32% hit 2-3, 46% hit 0-1.

## 3. What Human Craft Looks Like

**Specificity.** Dennis Snellenberg's portfolio opens with a rotating multilingual greeting (Hello, Bonjour, Ciao, Olá, Hallå...), his local time, a "VERSION 2022 © Edition" label, "Code by Dennis Snellenberg", and "Located in the Netherlands". Elly Loel introduces herself as "Design Engineer / Disenshittifier / Luddite / Web Designer / Accessibility specialist / Crip technoscientist", offers a settings panel (sounds, lowercase text, theme hue), and closes with the last song she actually listened to. None exist in any template; they cost the human nothing because they are true.

**Art direction.** Lusion — a Site of the Year-winning studio on Awwwards' current list — directs each project as a piece: "Porsche: Dream Machine", "Meta: Spatial Fusion", "Synthetic Human" each carry their own 3D language, and the studio states, "We do not chase trends or produce work that looks like everyone else." Obys Agency's front page reads like an editorial program — Makhno, "Modernism of Kharkiv", Peter Lindbergh, Porsche Taycan. Subjects chosen, visual system matched — not an empty grid decorated.

**Typographic voice.** Committed display type, sentence-case editorial lines, a real scale; the field guide's test is whether "the serif is doing work or decoration."

**Motion with intent.** Entrances choreographed per section, hover states that show what is interactive, `prefers-reduced-motion` honored. Awwwards scores this directly — Design 40%, Usability 30%, Creativity 20%, Content 10%, judged by 18+ jury members with outlier scores discarded.

**Narrative structure.** Personal sites that win (Claudio Guglieri, Louis Paquet, Zhenya Rynzhuk, and Bruno Simon all sit on Awwwards' Sites of the Year list; Simon's is the Three.js driving-game portfolio you steer through his work history) are sequenced like a story, not a conversion funnel.

**Custom assets and deliberate imperfection.** Real project photos, drawn iconography, visible structure, honesty over polish (Brutalist Web Design's guidelines). The field guide frames the distinction: the slop fingerprint is "the co-occurrence of many defaults with no deviation anywhere" — deviation is the human signal.

**Cultural references, opinionated choices.** Elly Loel locates herself in Naarm and writes "web development is political"; Obys reaches for Kharkiv modernism; Hallmark's material themes ("Atelier Maison Orla, a fragrance atelier"; "Hedgerow Five Mile Gin, a distillery") show a specific reference library is what stops output looking generated. A portfolio with a position ("no nonsense, always on the cutting edge" — Snellenberg's copy) cannot be the median.

## 4. How Communities and Juries Say It

- "The tells are not ugly, they are generic, and generic is worse than ugly because it makes your product forgettable." — 925 Studios (925studios.co/blog/ai-slop-design-tells)
- "One match is noise. Ten matches is a signature." / "AI output is the statistical median of its training data... The tell is Inter, unchosen, next to twenty other unchosen defaults." — Signs of AI Design (github.com/febbhav/signs-of-ai-design)
- "Slop is when we put less effort into producing something than we ask the consumer to spend understanding it." / "AI cannot replace human judgement, it can only amplify our judgement (or lack thereof)." — No AI Slop Manifesto, AIE Code Summit 2026 (slopmanifesto.com)
- "AI slop is deceptive or low-value AI-generated content, created to manipulate ranking or attention rather than help the reader." — Kagi SlopStop (blog.kagi.com/slopstop); CEO: "an existential threat to an internet that should belong to humans."
- "Is this bad? Not really, just uninspired... There is a difference between trying to craft your own design and just shipping with whatever defaults the LLMs output." — Adrian Krebs (adriankrebs.ch/blog/design-slop)
- "Like a young child coming home from kindergarten with their latest crayon scrawls, the internet is currently awash with people sharing their AI-generated work." — Robin Moffatt (rmoff.net); his standard: "built with AI, not by AI."
- Awwwards, on what it rewards and rejects: four weighted criteria (Design 40/Usability 30/Creativity 20/Content 10) and, in its FAQ, "We do not accept websites built using pre-made templates" (awwwards.com).

## 5. Self-Audit Checklist

**Your site reads as slop if...**
1. A pill badge sits above your centered hero, and the CTA says "Get Started" on a gradient.
2. Inter, Geist, Space Grotesk, or Instrument Serif italic is on the page and you cannot say why.
3. Indigo-violet or cream-and-amber palettes appear with no dominant hue.
4. Features are exactly three equal icon-topped cards, forced whether or not the work comes in threes.
5. Every section enters with the same fade-up and uniform stagger.
6. All-caps micro-labels repeat above every section heading.
7. Cards carry accent borders, glass blur, or hairline-plus-shadow with no layering reason.
8. Icons are the Lucide five or emoji; the hero is a fake terminal on a non-developer product.
9. Any statistic, logo, or testimonial person on the page cannot be verified.
10. Copy could describe any product: "Build faster. Ship smarter."
11. The footer says "passionate team", the favicon is default, or a "Built with v0/Lovable" badge remains.
12. `rounded-2xl`, `gap-4`, `p-6` everywhere; one rhythm; no alt text; skipped headings.

**Your site reads as human if...**
1. Every typeface, color, and layout decision has a stated reason, and one decision visibly deviates from any template.
2. The palette commits: one dominant color, a sharp accent, colors that appear nowhere else in the genre.
3. Layout follows content: unequal columns, a section that breaks the grid because that work demands it.
4. Copy contains names, dates, places, numbers, and an opinion you would defend.
5. Projects have real names and clients, and scarcity is honest.
6. Motion has a grammar: choreography per section, transitions tied to state, reduced-motion honored.
7. Personal details only you would produce: local time, location, version, a currently-playing song, hand-drawn marks.
8. Imagery is real (own photos, credited licensed work) or art-directed custom 3D/illustration.
9. The page sequence tells a story rather than following hero-stats-pricing-FAQ.
10. Accessibility is baseline: semantic HTML, alt text, focus states, passing contrast.
11. The footer has real contact information and personal credit; the favicon is yours.
12. Something made a reviewer stop, because they had never seen that exact choice.

## 6. Keep vs Kill

**Safe to keep (nobody reads these as generated):** underlined links and buttons that look like buttons; a working back button; scrolling; sticky navigation; one primary action per screen; a hamburger on mobile; skip-to-content; footer with real contact info; a helpful 404; inline validation; performance as a feature (per Brutalist Web Design). Omitting these reads as broken, not creative.

**Fatal (instant slop signal in 2026):** the untouched shadcn card; the badge-above-hero formula; gradient buttons and gradient text; the Lucide five plus emoji; colored left-border cards; glass solving nothing; invented stat counters; logo walls and unfindable testimonial people; a kicker on every section; "Built with v0" or "Built on Lovable" anywhere; the default favicon; weightless hero copy. One is noise; five stacked read as generated before the second screen.

## 7. Sources

1. https://www.adriankrebs.ch/blog/design-slop/ — scored 1,590 Show HN pages (Apr 2026)
2. https://github.com/febbhav/signs-of-ai-design — field guide of tells (Jul 2026)
3. https://www.925studios.co/blog/ai-slop-design-tells — slop fonts and gradients (Jun 2026)
4. https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website — Tailwind indigo origin (Oct 2025)
5. https://blog.kagi.com/slopstop — community slop detection (Nov 2025)
6. https://en.wikipedia.org/wiki/AI_slop — term history, 2025 Word of the Year
7. https://www.awwwards.com/about-evaluation/ — criteria weights, jury mechanics
8. https://www.awwwards.com/faqs/ — template rejection rule
9. https://www.awwwards.com/websites/sites_of_the_year/ — SOTY winners list
10. https://www.nngroup.com/articles/ai-sparkles-icon-problem/ — sparkles icon research (Sep 2024)
11. https://www.slopmanifesto.com/ — No AI Slop Manifesto (2026)
12. https://brutalist-web.design/ — visitor-first design guidelines
13. https://paulmakeswebsites.com/writing/shadcn-radio-button/ — default components vs native HTML (Jan 2026)
14. https://impeccable.style/slop/ — 68 machine-checked tells
15. https://github.com/Nutlope/hallmark — anti-slop design rules (2026)
16. https://rmoff.net/2026/05/06/ai-slop-is-killing-online-communities/ — slop vs community (May 2026)
17. https://jayacunzo.com/blog/your-move-chief — the Sistine Chapel argument
18. Opened first-hand: https://ellyloel.com/ https://dennissnellenberg.com/ https://lusion.co/ https://obys.agency/
