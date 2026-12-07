// motion.js — the site's motion system.
// Every number here is sourced from the award-site census:
//   research/05 (bundle forensics: curves, staggers, wiring)
//   research/04 (live telemetry: durations, hover rules)
//   research/02 (technique catalog)
// One rAF loop for everything (Lenis on the GSAP ticker), transform/opacity
// only in the hot path, and the full reduced-motion policy (Elly's JS gate
// + darkroom's CSS wrap) — the signature differentiator (research/05 §6).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- loop: Lenis wired cuberto-style, desktop only ---------- */
export let lenis = null;
if (!reduced && desktop) {
  lenis = new Lenis({ duration: 0.6, smoothTouch: false, touchMultiplier: 2 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  gsap.config({ ignoreMobileResize: true });
}

/* Elly Loel's useAnimation() gate, verbatim in spirit (research/05 P8) */
export function useAnimation() {
  return 'matchMedia' in window && !reduced;
}

/* ---------- hero entrance: two-phase (0.8s move + 1.6s settle, obys) ---------- */
export function heroEntrance(els) {
  if (!els?.length) return;
  if (reduced) {
    gsap.set(els, { opacity: 1 });
    return;
  }
  gsap.set(els, { opacity: 0 });
  gsap.timeline({ delay: 0.05 })
    .fromTo(els,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.09 })
    // the settle: a slow second pass the obys pairing (0.8 + 1.6)
    .to(els, { duration: 1.6, ease: 'expo.out' }, '-=0.5');
}

/* ---------- hero ritual: the kolam draws once, replays on re-entry ---------- */
export function heroRitual() {
  const v = document.querySelector('[data-hero-video]');
  if (!v || reduced) return;
  v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
  v.play().catch(() => {});
  const hero = document.querySelector('.hero');
  if (!hero) return;
  let absent = false;
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) {
        absent = true;
        if (!v.paused) v.pause();
      } else if (absent) {
        absent = false;
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    }
  }, { threshold: 0.2 }).observe(hero);
}

/* ---------- work cards: sticky stack, covered card scales 0.92 + dims ---------- */
export function cardStack(cards) {
  if (!cards?.length) return;
  // case videos: play only while their card is on screen
  cards.forEach((card) => {
    const v = card.querySelector('[data-case-video]');
    if (!v) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 }).observe(card);
  });
  if (reduced || cards.length < 2) return;
  cards.forEach((card, i) => {
    if (i === cards.length - 1) return;
    ScrollTrigger.create({
      trigger: card,
      start: 'top 6vh',
      endTrigger: cards[i + 1],
      end: 'top 6vh',
      scrub: true,
      animation: gsap.to(card, { scale: 0.92, opacity: 0.5, ease: 'none' }),
    });
  });
}

/* ---------- the upstream tape: scrub-driven horizontal manifest ---------- */
export function tapeScrub(track) {
  if (!track) return;
  if (reduced) return; // rows stay stacked and readable
  // touch devices: no pin, no scrub — the track becomes a native
  // horizontal swipe (overflow-x: auto via the .is-touch class)
  if (!desktop) {
    track.closest('.tape-pin')?.classList.add('is-touch');
    return;
  }
  const pin = track.closest('[data-tape-pin]');
  const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: pin,
      start: 'top top',
      end: () => `+=${distance() + window.innerHeight * 0.4}`,
      scrub: 0,                    // the hard scroll-lock (Snellenberg)
      pin: true,
      pinSpacing: true,
      invalidateOnRefresh: true,
    },
  });
}

/* ---------- line reveals: y 100% masks, stagger 0.01/line (Snellenberg P5) ---------- */
export function lineReveals() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (reduced) { gsap.set(els, { opacity: 1 }); return; }
  els.forEach((el) => {
    gsap.fromTo(el,
      { y: 36, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reset' },
      });
  });
  // headings get the word-split 3D treatment (zentry BigTitle P2)
  document.querySelectorAll('.ledger-sec h2, .contact h2').forEach((h) => {
    if (h.querySelector('.accent')) return; // keep the accent-span markup
    const words = h.textContent.trim().split(/\s+/);
    h.innerHTML = words.map((w) => `<span class="w" style="display:inline-block">${w}</span>`).join(' ');
    gsap.fromTo(h.querySelectorAll('.w'),
      { opacity: 0, rotateX: 40, z: -80 },
      {
        opacity: 1, rotateX: 0, z: 0, duration: 1, ease: 'power4.out', stagger: 0.1,
        scrollTrigger: { trigger: h, start: 'top 85%' },
      });
  });
}

/* ---------- magnetic: follow lerp 0.25, release elastic (research/02 1.11) ---------- */
export function magnetic(els) {
  if (reduced || !desktop || !els?.length) return;
  els.forEach((el) => {
    const strength = 0.35;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      gsap.to(el, { x, y, duration: 0.4, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ---------- cursor: dot instant, ring lerp 0.2, label swap 0.25s ---------- */
export function cursor() {
  if (reduced || !desktop) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const label = ring?.querySelector('.label');
  if (!dot || !ring) return;
  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  }, { passive: true });
  gsap.ticker.add(() => {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
  });
  // states: default / link / view-label
  const setView = (text) => {
    if (text) {
      label.textContent = text;
      ring.classList.add('is-view');
      ring.classList.remove('is-link');
    } else {
      label.textContent = '';
      ring.classList.remove('is-view');
    }
  };
  document.addEventListener('pointerover', (e) => {
    const view = e.target.closest('[data-cursor]');
    const link = e.target.closest('a, button');
    if (view) setView(view.dataset.cursor);
    else if (link) { setView(null); ring.classList.add('is-link'); }
    else { setView(null); ring.classList.remove('is-link'); }
  }, { passive: true });
}

/* ---------- marquee: 30s ambient, speed linked to scroll velocity ---------- */
export function marquee(track) {
  if (!track) return;
  if (reduced) return; // static under reduced motion
  const half = () => track.scrollWidth / 2;
  const tween = gsap.to(track, {
    x: () => -half(),
    ease: 'none',
    duration: 30,
    repeat: -1,
    modifiers: {
      x: (x) => `${parseFloat(x) % half()}px`,
    },
  });
  // velocity link: ScrollTrigger onUpdate pushes timeScale
  let ts = 1;
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.abs(self.getVelocity()) / 1200;
      ts = gsap.utils.clamp(1, 6, 1 + v);
    },
  });
  gsap.ticker.add(() => {
    tween.timeScale(gsap.utils.interpolate(tween.timeScale(), ts, 0.08));
    ts = gsap.utils.interpolate(ts, 1, 0.04);
  });
}

/* ---------- nav: solid on scroll ---------- */
export function navScrolled() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 40) nav.setAttribute('data-scrolled', '');
    else nav.removeAttribute('data-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
