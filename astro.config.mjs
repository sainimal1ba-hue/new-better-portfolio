import { defineConfig } from 'astro/config';

// Static output, vanilla TS islands (DESIGN-PLAN.md section 10).
// No integrations yet: the motion layer is GSAP + Lenis wired by hand in src/scripts/motion.js.
export default defineConfig({
  site: 'https://sainimal.dev', // domain decision pending verification; redirects until purchase
});
