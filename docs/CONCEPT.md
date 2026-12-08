# CONCEPT.md — THE AUDITOR (instrument no. 22)

**Idea.** The portfolio as a printed calibration sheet that audits itself while
you read it. Sainimal builds accessibility auditors (AccessAudit) and sends
fixes upstream (22 merged PRs); so the site is built as the instrument it sells:
a boot ritual of 9 real DOM/WCAG checks, a specimen panel computing this page's
own contrast ratios live from `getComputedStyle`, a "reader" that walks real
focus like assistive tech, and color-vision lenses (Machado 2009 matrices) that
re-render the page and recompute every ratio through the lens.

**The noun.** An Ishihara test plate crossed with a measurement instrument:
624 code-drawn dots in 11 drifting rings resolve to "22" (the merged-PR count).
Through the protan/deutan lens the number dissolves — bare-eye figure/ground is
tuned to ~1.2:1, so hue alone carries the figure. Hover settles the rings and
the 22 resolves harder; no baked image can do that.

**Palette** (verified by tools/verify-palette.mjs, WCAG 2.2 math):
- `#F2F0E9` chart paper / `#E9E6DC` panel tint — ink-on-paper 15.33:1
- `#191A17` pen ink — also the night-register ground
- `#B23A16` vermillion stamp ink on paper — 5.25:1 (accent; could only be this
  project: the auditor's FAIL stamp)
- `#54574E` steel secondary — 6.46:1
- Inverted for the dark ledger: `#E2653A` vermillion-on-ink 5.12:1,
  `#A6AA9C` steel-ink 7.37:1. Green exists ONLY inside the plate.
- Reason: a calibration sheet is cream + ink + one stamp red. Every pair the
  page uses is displayed live with its measured ratio (paper half in report 01,
  ink half in the night register panel).

**Motion system.** One primary curve `cubic-bezier(0.16,1,0.3,1)` on 80%+ of
animated elements; exits `cubic-bezier(0.7,0,0.3,1)`. Entrances 0.4–0.7s with
per-element `--d` delays; ledger rows audit in one by one at 0.045s stagger.
Hovers 0.22–0.45s, transform/opacity only. Zero CSS keyframes; all loops are
JS on one shared rAF ticker, paused offscreen via IntersectionObserver.

**Perf.** Zero dependencies, one 5.3KB-gzip JS module, SVG + CSS only (no
canvas, no WebGL). Plate drift = 11 group transform writes per frame.
Reduced motion: static plate, no boot curtain, checks still run.

**Why only Sainimal.** Nobody else can ship this page: the lens is the actual
feature of his actual product (AccessAudit), the plate's 22 is his actual
merged-PR count, the ledger rows are his actual PRs, and the reader walk is
his actual discipline. The site doesn't claim the auditor's thesis — it runs it,
on itself, in front of you.
