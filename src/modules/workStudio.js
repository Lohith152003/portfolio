import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_FILMS } from '../data/resume.js';

export function initWorkStudio({ reducedMotion, openLightbox }) {
  const section = document.getElementById('work');
  const stage = document.getElementById('work-stage');
  const track = document.getElementById('work-reel-track');
  const counterEl = document.getElementById('work-counter');
  const kindEl = document.getElementById('work-kind');
  const titleEl = document.getElementById('work-title');
  const descEl = document.getElementById('work-desc');
  const watchBtn = document.getElementById('work-watch-btn');

  if (!track) return null;

  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const total = WORK_FILMS.length;
  let activeIndex = 0;

  // Render reel cards with floor reflections
  track.innerHTML = WORK_FILMS.map(
    (film, idx) => `
    <article class="reel-item" data-index="${idx}">
      <div class="reel-screen">
        <video
          data-src="${isMobile ? film.videoMobile : film.videoDesktop}"
          poster="${film.poster}"
          muted
          loop
          playsinline
          preload="none"
        ></video>
      </div>
      <div class="reel-reflection" aria-hidden="true">
        <img src="${film.poster}" alt="" loading="lazy" decoding="async" />
      </div>
    </article>`
  ).join('');

  const items = Array.from(track.querySelectorAll('.reel-item'));
  const videos = items.map((el) => el.querySelector('video'));
  let videosHydrated = false;

  const hydrateVideos = () => {
    if (videosHydrated) return;
    videosHydrated = true;
    videos.forEach((v) => {
      if (v && !v.src) {
        v.src = v.dataset.src;
        v.load();
      }
    });
  };

  const updateMeta = (idx) => {
    const film = WORK_FILMS[idx];
    if (!film) return;
    activeIndex = idx;
    if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (kindEl) kindEl.textContent = film.kind;
    if (titleEl) titleEl.textContent = film.title;
    if (descEl) descEl.textContent = film.description;
  };

  const layoutReel = (scrollProg) => {
    const floatIdx = scrollProg * (total - 1);
    const nearest = Math.round(floatIdx);
    if (nearest !== activeIndex) updateMeta(nearest);

    const spacing = isMobile ? window.innerWidth * 0.88 : Math.min(640, window.innerWidth * 0.48);

    items.forEach((item, i) => {
      const offset = i - floatIdx; // negative = left, 0 = center, positive = right
      const absOff = Math.abs(offset);
      const clamped = Math.max(-2.6, Math.min(2.6, offset));

      // Curved arc: enters from right bent away, flattens at center, bends away to left
      const x = clamped * spacing;
      const z = -Math.pow(absOff, 1.45) * (isMobile ? 110 : 185);
      const rotY = -clamped * (isMobile ? 24 : 30);
      const scale = Math.max(0.68, 1 - absOff * 0.14);
      const opacity = absOff > 2.2 ? 0 : Math.max(0.25, 1 - absOff * 0.34);

      item.style.transform = `translate3d(calc(-50% + ${x}px), -50%, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      item.style.opacity = String(opacity);
      item.style.zIndex = String(Math.round(50 - absOff * 10));

      const vid = videos[i];
      if (vid && videosHydrated && !reducedMotion) {
        if (absOff < 1.25) {
          if (vid.paused) vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }
      }
    });
  };

  watchBtn?.addEventListener('click', () => {
    const film = WORK_FILMS[activeIndex];
    if (film) openLightbox(film);
  });

  items.forEach((item, idx) => {
    item.addEventListener('click', () => {
      if (idx === activeIndex) {
        openLightbox(WORK_FILMS[idx]);
      }
    });
  });

  // Initial state: film 01 centered & ready as the door fades
  updateMeta(0);
  layoutReel(0);

  // Lazy load videos right before Work enters viewport
  ScrollTrigger.create({
    trigger: section,
    start: 'top 160%',
    once: true,
    onEnter: hydrateVideos,
  });

  if (reducedMotion) {
    track.style.display = 'grid';
    track.style.gridTemplateColumns = 'repeat(auto-fit, minmax(260px, 1fr))';
    track.style.gap = '20px';
    items.forEach((item) => {
      item.style.position = 'relative';
      item.style.top = 'auto';
      item.style.left = 'auto';
      item.style.width = '100%';
      item.style.transform = 'none';
      item.style.opacity = '1';
    });
    return null;
  }

  const state = { progress: 0 };
  const tl = gsap.timeline({
    scrollTrigger: {
      id: 'work',
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 4.2}`,
      pin: stage,
      scrub: 0.85,
      anticipatePin: 1,
      onEnter: hydrateVideos,
      onLeave: () => videos.forEach((v) => v?.pause()),
      onEnterBack: () => {
        hydrateVideos();
        layoutReel(state.progress);
      },
      onLeaveBack: () => videos.forEach((v) => v?.pause()),
    },
  });

  tl.to(state, {
    progress: 1,
    ease: 'none',
    onUpdate: () => layoutReel(state.progress),
  });

  window.addEventListener('resize', () => layoutReel(state.progress));

  return tl.scrollTrigger;
}
