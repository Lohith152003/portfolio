import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/mrs-saint-delafield';

import './styles/tokens.css';
import './styles/sections.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { initHero } from './modules/hero.js';
import { initDoorAbout } from './modules/doorAbout.js';
import { initWorkStudio } from './modules/workStudio.js';
import { initCoreProjects } from './modules/coreProjects.js';
import { initSkillsPhysics } from './modules/skillsPhysics.js';
import { initJourneyDial } from './modules/journeyDial.js';
import { initRecognition } from './modules/recognition.js';
import { initContact } from './modules/contact.js';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scrolling via Lenis synced to GSAP ScrollTrigger
const lenis = new Lenis({
  duration: reducedMotion ? 0 : 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !reducedMotion,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Lightbox modal controller
const lightbox = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightbox-backdrop');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxVideo = document.getElementById('lightbox-video');
const lightboxKind = document.getElementById('lightbox-kind');
const lightboxTitle = document.getElementById('lightbox-title');

function openLightbox(item) {
  if (!lightbox || !lightboxVideo) return;
  if (lightboxKind) lightboxKind.textContent = item.kind || '';
  if (lightboxTitle) lightboxTitle.textContent = item.title || '';
  lightboxVideo.src = item.videoDesktop;
  lightbox.hidden = false;
  lenis.stop();
  lightboxVideo.play().catch(() => {});
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightboxVideo || lightbox.hidden) return;
  lightboxVideo.pause();
  lightboxVideo.removeAttribute('src');
  lightboxVideo.load();
  lightbox.hidden = true;
  lenis.start();
}

lightboxClose?.addEventListener('click', closeLightbox);
lightboxBackdrop?.addEventListener('click', closeLightbox);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Jump cleanly to exact progress inside pinned sections
function jumpTo(targetKey) {
  const pinnedOffsets = {
    about: { id: 'why-door', progress: 0.58 },
    work: { id: 'work', progress: 0.02 },
    projects: { id: 'projects', progress: 0.05 },
    skills: { id: 'skills', progress: 0.25 },
    journey: { id: 'journey', progress: 0.05 },
  };

  if (targetKey === 'hero') {
    lenis.scrollTo(0, { duration: 1.1 });
    return;
  }

  if (reducedMotion) {
    const idMap = {
      about: 'why-door',
      work: 'work',
      projects: 'projects',
      skills: 'skills',
      journey: 'journey',
      contact: 'contact',
    };
    const el = document.getElementById(idMap[targetKey]);
    el?.scrollIntoView({ behavior: 'auto' });
    return;
  }

  const cfg = pinnedOffsets[targetKey];
  if (cfg) {
    const st = ScrollTrigger.getById(cfg.id);
    if (st) {
      const y = st.start + (st.end - st.start) * cfg.progress;
      lenis.scrollTo(y, { duration: 1.25 });
      return;
    }
  }

  const fallbackEl = document.getElementById(targetKey);
  if (fallbackEl) {
    lenis.scrollTo(fallbackEl, { duration: 1.2 });
  }
}

// Brief pin on Hero (must be created BEFORE lower ScrollTriggers so pinSpacing offsets align)
if (!reducedMotion) {
  ScrollTrigger.create({
    id: 'hero-pin',
    trigger: '#hero',
    start: 'top top',
    end: () => `+=${Math.round(window.innerHeight * 0.28)}`,
    pin: true,
    pinSpacing: true,
  });
}

// Initialize all 8 sections in order
initHero({ reducedMotion, jumpTo });
initDoorAbout({ reducedMotion });
initWorkStudio({ reducedMotion, openLightbox });
initCoreProjects({ reducedMotion, openLightbox, lenis });
initSkillsPhysics({ reducedMotion });
initJourneyDial({ reducedMotion });
initRecognition({ reducedMotion });
initContact({ lenis });

// Wire topbar navigation jumps
document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    jumpTo(btn.dataset.jump);
  });
});

// Curved SVG arc rise + sink (.94 scale & darken) on previous section
if (!reducedMotion) {
  const transitions = [
    { incoming: '#why-door', prevTarget: '#hero', prevShade: '#hero .sink-shade' },
    { incoming: '#work', prevTarget: '#door-stage', prevShade: '#why-door .sink-shade' },
    { incoming: '#projects', prevTarget: '#work-stage', prevShade: '#work .sink-shade' },
    { incoming: '#skills', prevTarget: '#projects-stage', prevShade: '#projects .sink-shade' },
    { incoming: '#journey', prevTarget: '#skills-stage', prevShade: '#skills .sink-shade' },
    { incoming: '#recognition', prevTarget: '#journey-stage', prevShade: '#journey .sink-shade' },
    { incoming: '#contact', prevTarget: '#recognition-stage', prevShade: '#recognition .sink-shade' },
  ];

  transitions.forEach(({ incoming, prevTarget, prevShade }) => {
    const inEl = document.querySelector(incoming);
    const prevEl = document.querySelector(prevTarget);
    const shadeEl = document.querySelector(prevShade);
    if (!inEl || !prevEl) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: inEl,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
      },
    });

    tl.to(prevEl, { scale: 0.94, ease: 'none' }, 0);
    if (shadeEl) {
      tl.to(shadeEl, { opacity: 0.5, ease: 'none' }, 0);
    }
  });
}

// Deterministic topbar theme + active nav sync based on viewport probe at y=40px
const topbar = document.getElementById('topbar');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const aboutInsideEl = document.getElementById('about-inside');
const sectionOrder = [
  { el: document.getElementById('contact'), key: 'contact', theme: 'dark' },
  { el: document.getElementById('recognition'), key: 'recognition', theme: 'dark' },
  { el: document.getElementById('journey'), key: 'journey', theme: 'blue' },
  { el: document.getElementById('skills'), key: 'skills', theme: 'light' },
  { el: document.getElementById('projects'), key: 'projects', theme: 'dark' },
  { el: document.getElementById('work'), key: 'work', theme: 'dark' },
  { el: document.getElementById('why-door'), key: 'about', theme: 'blue' },
  { el: document.getElementById('hero'), key: 'hero', theme: 'dark' },
];

function syncTopbarAndNav() {
  let active = sectionOrder[sectionOrder.length - 1];
  for (const entry of sectionOrder) {
    if (!entry.el) continue;
    const rect = entry.el.getBoundingClientRect();
    if (rect.top <= 48 && rect.bottom > 48) {
      active = entry;
      break;
    }
  }

  navLinks.forEach((n) => n.classList.toggle('is-active', n.dataset.jump === active.key));

  let theme = active.theme;
  if (active.key === 'about' && aboutInsideEl) {
    const op = parseFloat(getComputedStyle(aboutInsideEl).opacity || '0');
    if (op > 0.5) theme = 'light';
  }
  topbar?.classList.toggle('is-light', theme === 'light');
  topbar?.classList.toggle('is-blue', theme === 'blue');
}

ScrollTrigger.addEventListener('scrollEnd', syncTopbarAndNav);
lenis.on('scroll', syncTopbarAndNav);
window.addEventListener('scroll', syncTopbarAndNav, { passive: true });
ScrollTrigger.refresh();
syncTopbarAndNav();
