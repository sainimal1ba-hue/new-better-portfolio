// motion.js — Round 2 Awwwards Cartoon Motion Engine.
// Looney-Tunes iris wipe, rubber-hose letter boing, procedural Web Audio foley,
// varied comic-panel transitions, velocity-skewed PR cards, hover-card 3D buddy lookAt,
// animated stat meters, draggable spring-snap stickers, and Copy-Email 360° celebration!
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { toggleFoley, playBoing, playPop, playStamp, playCelebrate } from './foley.js';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initMotion() {
  const reduced = prefersReduced();
  let lenis = null;
  let scrollVelocity = 0;

  // 0. Looney-Tunes Circular Iris-Wipe Entrance (0.65s)
  const iris = document.querySelector('[data-iris]');
  if (iris) {
    if (reduced) {
      iris.remove();
    } else {
      gsap.to(iris, {
        clipPath: 'circle(0% at 72% 44%)',
        duration: 0.72,
        ease: 'power3.inOut',
        onComplete: () => iris.remove(),
      });
    }
  }

  // 0b. Procedural Cartoon SFX Toggle
  const sfxBtn = document.querySelector('[data-sfx-toggle]');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      const on = toggleFoley();
      sfxBtn.textContent = on ? 'SFX: ON ♪' : 'SFX: OFF';
      sfxBtn.setAttribute('aria-pressed', String(on));
      sfxBtn.classList.toggle('is-on', on);
    });
  }

  // 1. Silky Lenis Smooth Scroll
  if (!reduced) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      scrollVelocity = e.velocity || 0;
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // 2. Reading Progress Bar + Velocity Skew on PR Trading Cards
  const bar = document.querySelector('[data-scroll-bar]');
  const skewCards = document.querySelectorAll('[data-skew-card]');
  const quickSkew =
    skewCards.length && !reduced
      ? gsap.quickTo(skewCards, 'skewX', { duration: 0.32, ease: 'power3.out' })
      : null;

  const updateScroll = () => {
    if (bar) {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    }
    if (quickSkew) {
      const clamped = Math.max(-7, Math.min(7, scrollVelocity * 0.22));
      quickSkew(clamped);
    }
    scrollVelocity *= 0.9;
  };
  if (!reduced) {
    gsap.ticker.add(updateScroll);
  } else {
    window.addEventListener('scroll', updateScroll, { passive: true });
  }

  // 3. Hero Rubber-Hose Letter-by-Letter Entrance + Hover Boing
  const heroChars = document.querySelectorAll('[data-hero-char]');
  const heroPops = document.querySelectorAll('[data-hero-pop]');
  if (!reduced) {
    const tl = gsap.timeline({ delay: 0.22 });
    if (heroChars.length) {
      tl.fromTo(
        heroChars,
        { yPercent: 120, rotateZ: -10, scaleY: 1.25, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          scaleY: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.04,
          ease: 'back.out(2.0)',
        }
      );
    }
    if (heroPops.length) {
      tl.fromTo(
        heroPops,
        { y: 18, scale: 0.95, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.5)' },
        '-=0.42'
      );
    }

    heroChars.forEach((ch) => {
      ch.addEventListener('pointerenter', () => {
        playBoing();
        gsap.fromTo(
          ch,
          { scaleX: 1.28, scaleY: 0.72, y: 4 },
          { scaleX: 1, scaleY: 1, y: 0, duration: 0.55, ease: 'elastic.out(1.2, 0.35)' }
        );
      });
    });
  }

  // 4. Varied Comic-Page Entrances (Directional Slides + Pop-Ins + Stat Meters)
  if (!reduced) {
    // 3-panel sequential comic strip slides
    document.querySelectorAll('[data-panel-slide]').forEach((panel, i) => {
      const dir = panel.getAttribute('data-panel-slide');
      const fromX = dir === 'left' ? -45 : dir === 'right' ? 45 : 0;
      const fromY = dir === 'up' ? 40 : 12;
      gsap.fromTo(
        panel,
        { x: fromX, y: fromY, rotateZ: dir === 'left' ? -2 : dir === 'right' ? 2 : 0, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.65,
          delay: i * 0.08,
          ease: 'back.out(1.45)',
          scrollTrigger: { trigger: '.manifesto-strip', start: 'top 84%', once: true },
        }
      );
    });

    gsap.utils.toArray('[data-pop]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.62,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }
      );
    });

    // Animated Character Dossier stat meters
    document.querySelectorAll('[data-meter]').forEach((fill) => {
      const pct = Number(fill.getAttribute('data-meter') || 80);
      gsap.fromTo(
        fill,
        { scaleX: 0 },
        {
          scaleX: pct / 100,
          duration: 1.0,
          ease: 'back.out(1.25)',
          scrollTrigger: { trigger: fill, start: 'top 90%', once: true },
        }
      );
    });

    // Upstream MERGED! stamp slam + micro-shake
    const stamps = document.querySelectorAll('.merged-stamp');
    const tapePinEl = document.querySelector('[data-tape-pin]');
    if (stamps.length && tapePinEl) {
      gsap.fromTo(
        stamps,
        { scale: 1.75, rotateZ: -18, opacity: 0 },
        {
          scale: 1,
          rotateZ: -4,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'back.out(2.2)',
          scrollTrigger: {
            trigger: tapePinEl,
            start: 'top 82%',
            once: true,
            onEnter: () => playStamp(),
          },
        }
      );
    }
  } else {
    document.querySelectorAll('[data-meter]').forEach((fill) => {
      const pct = Number(fill.getAttribute('data-meter') || 80);
      fill.style.transform = `scaleX(${pct / 100})`;
    });
  }

  // 5. Project Card Hover -> 3D Buddy LookAt
  document.querySelectorAll('.work-card').forEach((card) => {
    card.addEventListener('pointerenter', () => {
      const r = card.getBoundingClientRect();
      const nx = ((r.left + r.width * 0.5) / window.innerWidth) * 2 - 1;
      const ny = -(((r.top + r.height * 0.5) / window.innerHeight) * 2 - 1);
      window.dispatchEvent(new CustomEvent('buddy:look', { detail: { nx, ny } }));
    });
    card.addEventListener('pointerleave', () => {
      window.dispatchEvent(new CustomEvent('buddy:look', { detail: null }));
    });
  });

  // 6. Horizontal Comic-Issue PR Gallery (Desktop only via matchMedia)
  const tapePin = document.querySelector('[data-tape-pin]');
  const tapeTrack = document.querySelector('[data-tape]');
  const tapeCounter = document.querySelector('[data-tape-counter]');
  const tapeProgress = document.querySelector('[data-tape-progress]');
  if (tapePin && tapeTrack && !reduced && window.innerWidth >= 960) {
    const cardsCount = tapeTrack.querySelectorAll('.pr-card').length;
    const getDistance = () => Math.max(0, tapeTrack.scrollWidth - tapePin.clientWidth + 48);

    gsap.to(tapeTrack, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: tapePin,
        pin: true,
        scrub: 0.72,
        start: 'top 15%',
        end: () => `+=${getDistance() * 1.05}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (tapeProgress) tapeProgress.style.transform = `scaleX(${p.toFixed(4)})`;
          if (tapeCounter && cardsCount > 0) {
            const idx = Math.min(cardsCount, Math.max(1, Math.round(p * (cardsCount - 1)) + 1));
            tapeCounter.textContent = String(idx).padStart(2, '0');
          }
        },
      },
    });
  }

  // 7. Interactive Physics-Draggable Inventory Stickers (Snap-back Spring!)
  if (!reduced) {
    document.querySelectorAll('[data-drag-sticker]').forEach((sticker) => {
      let dragging = false;
      let startX = 0;
      let startY = 0;

      sticker.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        sticker.setPointerCapture(e.pointerId);
        sticker.classList.add('is-dragging');
        playPop();
      });

      sticker.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        gsap.set(sticker, { x: dx, y: dy, rotateZ: dx * 0.08, scale: 1.08 });
      });

      const release = () => {
        if (!dragging) return;
        dragging = false;
        sticker.classList.remove('is-dragging');
        playBoing();
        gsap.to(sticker, {
          x: 0,
          y: 0,
          rotateZ: 0,
          scale: 1,
          duration: 0.75,
          ease: 'elastic.out(1.1, 0.35)',
        });
      };

      sticker.addEventListener('pointerup', release);
      sticker.addEventListener('pointercancel', release);
      sticker.setAttribute('tabindex', '0');
      sticker.setAttribute('role', 'button');
      sticker.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playPop();
          gsap.fromTo(
            sticker,
            { scale: 1.18, rotateZ: -6 },
            { scale: 1, rotateZ: 0, duration: 0.55, ease: 'elastic.out(1.2, 0.35)' }
          );
        }
      });
    });
  }

  // 8. Click Comic Sound-Effect Pop ("BOING!", "POW!", "HI! 👋", "ZAP!")
  if (!reduced) {
    const words = ['BOING!', 'POW!', 'HI! 👋', 'ZAP!', 'SHIP IT!', '★'];
    const bgColors = ['#FFD43B', '#FF5C35', '#2EE59D', '#2B6BFF'];
    let wIdx = 0;

    window.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest('a, button, [data-drag-sticker]')) return;
      playBoing();
      spawnBurst(e.clientX, e.clientY, words[wIdx % words.length], bgColors[wIdx % bgColors.length]);
      wIdx++;
    });
  }

  // Button press foley
  document.querySelectorAll('.comic-btn, .nav-cta').forEach((btn) => {
    btn.addEventListener('pointerdown', () => playPop());
  });

  // 9. One-Click Email Copy + Celebratory 360° 3D Buddy Flip & Star Burst!
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      const text = btn.getAttribute('data-copy');
      const badge = btn.querySelector('[data-copy-badge]');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        playCelebrate();
        window.dispatchEvent(new CustomEvent('buddy:celebrate'));
        const r = btn.getBoundingClientRect();
        if (!reduced) {
          ['★', 'COPIED!', '★', 'LET’S GO!'].forEach((lbl, idx) => {
            spawnBurst(
              r.left + r.width * (0.2 + idx * 0.2),
              r.top + r.height * 0.4,
              lbl,
              ['#FFD43B', '#2EE59D', '#FF5C35', '#2B6BFF'][idx]
            );
          });
        }
        if (badge) {
          badge.textContent = 'COPIED ✓';
          btn.classList.add('is-copied');
          window.setTimeout(() => {
            badge.textContent = 'COPY EMAIL';
            btn.classList.remove('is-copied');
          }, 2200);
        }
      } catch {
        window.location.href = `mailto:${text}`;
      }
    });
  });

  // 10. Navigation & Mobile Drawer
  initNav(lenis);

  ScrollTrigger.refresh();
}

function spawnBurst(x, y, text, color) {
  const el = document.createElement('span');
  el.className = 'comic-burst mono';
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.background = color;
  el.style.color = color === '#FF5C35' || color === '#2B6BFF' ? '#FFFDF7' : '#141414';
  document.body.appendChild(el);

  gsap.fromTo(
    el,
    { scale: 0.3, y: 0, rotateZ: -12 + Math.random() * 24, opacity: 1 },
    {
      scale: 1.12,
      y: -52,
      opacity: 0,
      duration: 0.68,
      ease: 'power2.out',
      onComplete: () => el.remove(),
    }
  );
}

function initNav(lenis) {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const sections = ['work', 'ledger', 'who', 'contact'];
  const linkMap = new Map();
  sections.forEach((id) => {
    const a = document.querySelector(`[data-nav-link="${id}"]`);
    if (a) linkMap.set(id, a);
  });

  const pageCounter = document.querySelector('[data-page-counter]');
  const pageSections = [
    { sel: '#top', label: 'P. 01/05' },
    { sel: '.manifesto', label: 'P. 02/05' },
    { sel: '#work', label: 'P. 03/05' },
    { sel: '#ledger', label: 'P. 04/05' },
    { sel: '#who', label: 'P. 05/05' },
    { sel: '#contact', label: 'P. 05/05' },
  ];

  const secIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const a = linkMap.get(entry.target.id);
        if (a) {
          linkMap.forEach((lnk) => lnk.classList.remove('is-current'));
          a.classList.add('is-current');
        }
        if (pageCounter) {
          const match = pageSections.find((p) => entry.target.matches(p.sel));
          if (match) pageCounter.textContent = match.label;
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  pageSections.forEach(({ sel }) => {
    const sec = document.querySelector(sel);
    if (sec) secIO.observe(sec);
  });

  const setDrawer = (open) => {
    if (!toggle || !drawer) return;
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      setDrawer(open);
    });
  }

  document.querySelectorAll('[data-drawer-link]').forEach((lnk) => {
    lnk.addEventListener('click', () => setDrawer(false));
  });

  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href') || '';
      const id = href.replace(/^\/?#/, '');
      const target = id ? document.getElementById(id) : null;
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -24 });
      }
    });
  });
}
