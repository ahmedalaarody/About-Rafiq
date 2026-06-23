/* ===================================================
   RAFIQ — script.js
   Scroll reveals, nav, particles, interactions
   =================================================== */

(function () {
  'use strict';

  /* ── Reduced motion check ── */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── NAV: scroll state + hamburger ── */
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    navLinks.classList.toggle('open', open);
  });

  /* Close mobile nav on link click */
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  function markHidden() {
    revealEls.forEach(el => el.classList.add('hidden'));
  }
  markHidden();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('hidden');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── PARTICLES ── */
  if (!prefersReduced) {
    const container = document.getElementById('particles');
    const count = 22;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      const x = Math.random() * 100;
      const dur = (Math.random() * 10 + 7).toFixed(1);
      const delay = -(Math.random() * 12).toFixed(1);
      const colors = [
        'rgba(94,174,214,0.35)',
        'rgba(139,111,199,0.3)',
        'rgba(78,205,196,0.3)',
        'rgba(240,160,106,0.2)',
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${x}%;
        bottom:${Math.random() * 30}%;
        background:${color};
        --dur:${dur}s;
        --delay:${delay}s;
      `;
      container.appendChild(p);
    }
  }

  /* ── SMOOTH SECTION LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── FEAT CARDS: subtle mouse-track tilt ── */
  if (!prefersReduced) {
    document.querySelectorAll('.feat-card, .challenge-card, .solution-card, .tech-card, .team-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        const maxTilt = 4;
        card.style.transform = `translateY(-4px) rotateX(${-dy * maxTilt}deg) rotateY(${dx * maxTilt}deg)`;
        card.style.transition = 'transform 0.05s linear';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.35s cubic-bezier(0.23, 1, 0.32, 1)';
      });
    });
  }

  /* ── SCREENSHOT GALLERY: stagger on scroll ── */
  const galleryObs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const frames = document.querySelectorAll('.screenshot-frame');
          frames.forEach((frame, i) => {
            setTimeout(() => {
              frame.style.opacity = '1';
              frame.style.transform = 'translateY(0)';
            }, i * 100);
          });
          galleryObs.disconnect();
        }
      });
    },
    { threshold: 0.15 }
  );
  const screenshotGallery = document.querySelector('.screenshot-gallery');
  if (screenshotGallery) {
    document.querySelectorAll('.screenshot-frame').forEach(f => {
      f.style.opacity = '0';
      f.style.transform = 'translateY(16px)';
      f.style.transition = 'opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1), transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    });
    galleryObs.observe(screenshotGallery);
  }

  /* ── VISION TIMELINE: stagger dots ── */
  const visionObs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        const dots = document.querySelectorAll('.vision-dot');
        dots.forEach((dot, i) => {
          setTimeout(() => {
            dot.style.background = 'rgba(94,174,214,0.2)';
            dot.style.borderColor = 'rgba(94,174,214,0.6)';
            dot.style.boxShadow = '0 0 20px rgba(94,174,214,0.3)';
            dot.style.transition = 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
          }, i * 150);
        });
        visionObs.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  const visionTimeline = document.querySelector('.vision-timeline');
  if (visionTimeline) visionObs.observe(visionTimeline);

  /* ── BUTTON RIPPLE EFFECT ── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      if (prefersReduced) return;
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:6px; height:6px;
        background:rgba(255,255,255,0.3);
        left:${x - 3}px; top:${y - 3}px;
        transform:scale(0);
        animation:ripple 0.5s cubic-bezier(0.23,1,0.32,1) forwards;
        pointer-events:none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* Add ripple keyframe dynamically */
  if (!prefersReduced) {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        to { transform: scale(40); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── ORB PARALLAX on hero ── */
  if (!prefersReduced) {
    const orbs = document.querySelectorAll('.hero-bg .orb');
    window.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 8;
        orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
        orb.style.transition = 'transform 0.8s cubic-bezier(0.23,1,0.32,1)';
      });
    }, { passive: true });
  }

  /* ── SECTION ACTIVE HIGHLIGHT IN NAV ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            const isActive = a.getAttribute('href') === `#${id}`;
            a.style.color = isActive ? 'rgba(255,255,255,0.95)' : '';
          });
        }
      });
    },
    { threshold: 0.4, rootMargin: '-20% 0px -20% 0px' }
  );
  sections.forEach(s => sectionObs.observe(s));

  /* ── Done ── */
  console.log('Rafiq 🌿 — Loaded');
})();