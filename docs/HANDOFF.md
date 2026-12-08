# HANDOFF.md — if THE AUDITOR wins

Round 3 shipped (final elimination round):

- **Lens dock → collapsible chip.** The hero strip is the one canonical
  control. A small chip (`lens · <state> ▴`) appears bottom-right only while
  the hero strip is out of view (IntersectionObserver on `.hero-controls`),
  collapsed by default — nothing parks over content. Click expands options +
  a live readout; Esc / outside-click / returning to the hero closes it. The
  chip is first in DOM order (with `flex-direction: column-reverse` painting
  the panel above it) so tab order is chip → panel → radios. Vermillion dot
  on the chip when a lens is active.
- **Live lens readout (the elevation beat).** `[data-lens-ro]` in the hero +
  `[data-dock-readout]` in the chip panel print, per lens: what the matrix
  does (static descriptor), body-ink ratio through the lens vs bare-eye with
  AA/AAA verdict, and fig. 01's figure/ground ratio measured from two probe
  dots (`[data-fig-dot]`, `[data-ground-dot]` marked at build time in
  IshiharaPlate.astro) — all computed from `getComputedStyle` at runtime.
- **Metrics provenance.** CecureUs figures labeled `· reported`, sourced to
  resume.pdf + LinkedIn, with an explicit note that only the day counter is
  computed by the page.
- **Mobile hero rebuilt.** Spec-list status rows (label column + value
  column), plate-first stack at ≤640px, plate `min(84vw, 320px)`, boot hide
  700→380ms so the page is fully readable by ~2s.
- **Section verification strips.** `✓ live check` line under each section
  head (`data-verify`), values counted from the DOM at runtime (reports,
  proof links, merged/review rows, email-copy counter re-stamped on copy via
  the `audit:copied` event).

State at handoff: build clean, 6.4KB gzip JS, 60fps, zero console errors,
no 375px overflow, reduced-motion verified (chip functional, transitions
off), keyboard path through both lens groups verified, every displayed
contrast number recomputes under an active lens (re-verified this round).

## Still worth doing (round 4, if there is one)

1. **Hero density at 1440×900** — telemetry still starts at the fold; fold
   the lens strip into the telemetry row on desktop.
2. **Nav active-section state** — the rail tracks depth but nav links don't
   mark the current section; IntersectionObserver-driven marker.
3. **Reader walk scope** — still report 01 only; extend `[data-reader-stop]`
   to the ledger rows for a full-page walk.
4. **Touch plate settle** — rings settle on pointer hover/tap; an in-viewport
   IO settle (~0.6 threshold) would resolve the 22 for mobile scrollers.
5. **Toast ink under lens** — toast stays unfiltered (outside `.lensable` by
   design); recompute its border through the matrix for consistency.
6. **og.svg** — regenerate with the plate + live-ratio stamp.
7. **Perf headroom** — 6.4KB gzip JS; prefer CSS for anything new. Animated
   census well under budget (plate rings = 11).
