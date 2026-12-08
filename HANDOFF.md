# HANDOFF.md — if THE AUDITOR wins

Round 2 shipped: ledger grid repaired (single-line dates, arrow integrated
into the status cell), night register with live self-measured contrast,
persistent lens dock (bidirectional sync with hero strip), drifting Ishihara
plate (11 rings, hover resolves), labeled audit-depth rail, visible mailto
destination. Build clean, 5.3KB gzip JS, zero console errors, no 375px
overflow, reduced-motion verified.

## Still needs doing (round 3)

1. **Hero density at 1440×900** — status strip + wordmark + claim/plate + lens
   strip + telemetry is one line too tall; telemetry starts below the fold.
   Consider folding the lens strip into the telemetry row (one instrument
   strip) on desktop, keeping the dock as the persistent control.
2. **Lens dock on short viewports** — at heights < ~760px the dock can cover
   the colophon's last lines; clamp with `bottom: max(1.1rem, env(safe-area…))`
   or collapse to a single "lens" button that expands.
3. **Nav active-section state** — the rail tracks depth but the nav links don't
   mark the current section; add an IntersectionObserver-driven marker.
4. **Reader walk is scoped to report 01** — extend `[data-reader-stop]` walks
   to the ledger (rows announce repo + title + status) for a full-page walk.
5. **Plate hover affordance on touch** — the rings only settle on pointer
   hover; on touch, settle while the plate is centered in the viewport (IO
   threshold ~0.6) so mobile visitors see the resolve.
6. **Lens + toast interplay** — the toast is outside `.lensable` (correct), but
   its border stays vermillion under every lens; consider recomputing the toast
   ink through the active matrix for consistency.
7. **og.svg** — currently a static route; regenerate to include the plate and
   the live-ratio stamp for better link cards.
8. **Perf headroom** — 5.3KB gzip JS is far under budget; if round 3 adds
   anything, prefer CSS. Animated-element census is currently well under the
   40–60 budget (plate rings count as 11).
