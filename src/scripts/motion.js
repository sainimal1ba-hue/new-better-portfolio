// motion.js - the motion-system skeleton (DESIGN-PLAN.md section 4).
// Scaffold scope: Lenis+GSAP wired the award-site way, plus three stubbed
// scrub/entrance effects, each tagged so you can see what animates where.
// Every decorative tween sits behind the reduced-motion gate.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = window.matchMedia('(min-width: 1024px)').matches;

if (!reduced && desktop) {
  const lenis = new Lenis({ duration: 0.6, smoothTouch: false, touchMultiplier: 2 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  gsap.config({ ignoreMobileResize: true });
}

const tag = (name, note) => console.info(`[ANIM] ${name} - ${note}`);

// [ANIM: hero-entrance] two-phase: 0.8s move + 1.6s settle, gated on LOAD_COMPLETE
export function heroEntrance(els) {
  tag('hero-entrance', 'wordmark + role + statement, line masks, power4.out');
  if (reduced || !els?.length) return;
  gsap.from(els, {
    y: 110, opacity: 0, duration: 0.8, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: false,
  });
  gsap.to(els, { y: 0, duration: 1.6, ease: 'expo.out', stagger: 0.1, delay: 0.15 });
}

// [ANIM: work-card-stack] sticky stack: covered card scales 0.92, dims to 0.5, scrubbed
export function cardStack(cards) {
  tag('work-card-stack', 'scrub 0.3-0.5s per card, transform/opacity only');
  if (reduced || !cards?.length) return;
  cards.forEach((card, i) => {
    if (i === cards.length - 1) return;
    ScrollTrigger.create({
      trigger: card, start: 'top 6vh', endTrigger: cards[i + 1], end: 'top 6vh',
      scrub: true,
      animation: gsap.to(card, { scale: 0.92, opacity: 0.5, ease: 'none' }),
    });
  });
}

// [ANIM: upstream-tape] the scrub-driven horizontal manifest - stubbed here
export function tapeScrub(track) {
  tag('upstream-tape', 'ScrollTrigger scrub 0: hard scroll-lock, rows move through time');
  if (reduced || !track) return;
  gsap.fromTo(track, { xPercent: 0 }, {
    xPercent: -35, ease: 'none',
    scrollTrigger: { trigger: track, start: 'top top', end: '+=120%', scrub: 0 },
  });
}
