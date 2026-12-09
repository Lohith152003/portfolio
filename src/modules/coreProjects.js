import gsap from 'gsap';
import { CORE_PROJECTS } from '../data/resume.js';

function buildProjectMockup(projectId) {
  if (projectId === 'guard-hiring') {
    return `
      <div class="mock-head">
        <span class="mock-title">Guard Hiring &amp; Dispatch</span>
        <span class="mock-badge" data-mock-badge>Scanning Requests</span>
      </div>
      <div class="mock-rows">
        <div class="mock-row"><span>User Registration</span><strong>HTML &middot; JS Form</strong></div>
        <div class="mock-row is-highlight"><span>Guard Profile Management</span><strong>MySQL CRUD</strong></div>
        <div class="mock-row"><span>Job Request Handling</span><strong>Automated Queue</strong></div>
      </div>
      <div>
        <div class="mock-bar-wrap"><div class="mock-bar-fill"></div></div>
        <p class="mock-footer-note" data-mock-note style="margin-top:8px;">Indexing pending guard applications...</p>
      </div>
    `;
  }
  return `
    <div class="mock-head">
      <span class="mock-title">Vehicle Valuation Engine</span>
      <span class="mock-badge" data-mock-badge>Dataset Input</span>
    </div>
    <div class="mock-rows">
      <div class="mock-row"><span>Data Preprocessing</span><strong>Python Pipeline</strong></div>
      <div class="mock-row is-highlight"><span>Feature Engineering</span><strong>Model Evaluation</strong></div>
      <div class="mock-row"><span>Predicted Valuation</span><strong>Web UI Output</strong></div>
    </div>
    <div>
      <div class="mock-bar-wrap"><div class="mock-bar-fill"></div></div>
      <p class="mock-footer-note" data-mock-note style="margin-top:8px;">Loading automobile dataset features...</p>
    </div>
  `;
}

const BEAT_NOTES = {
  'guard-hiring': [
    ['Scanning Requests', 'Manual hiring logs awaiting structured validation...'],
    ['MySQL CRUD Active', 'Registering guards, syncing profiles & routing job requests...'],
    ['Workflow Automated', 'Streamlined hiring pipeline & verified database integrity.'],
  ],
  'auto-price': [
    ['Raw Vehicle Data', 'Collecting real-world automobile records & attributes...'],
    ['ML Model Fitting', 'Preprocessing features & evaluating Python predictions...'],
    ['Estimate Ready', 'Data-driven vehicle price prediction rendered in Web UI.'],
  ],
};

export function initCoreProjects({ reducedMotion, openLightbox, lenis }) {
  const section = document.getElementById('projects');
  const stage = document.getElementById('projects-stage');
  const arena = document.getElementById('projects-arena');
  const tabsWrap = document.getElementById('projects-tabs');
  const counterEl = document.getElementById('projects-counter');

  if (!arena || !tabsWrap) return null;

  const total = CORE_PROJECTS.length;

  arena.innerHTML = CORE_PROJECTS.map(
    (proj, pIdx) => `
    <article class="proj-slide ${pIdx === 0 ? 'is-active' : ''}" data-proj-idx="${pIdx}">
      <div class="proj-left">
        <span class="mono-kicker proj-kind">${proj.kind}</span>
        <h2 class="proj-title">${proj.title}</h2>
        <p class="proj-hook">${proj.hook}</p>

        <div class="proj-beats">
          ${proj.beats
            .map(
              (b, bIdx) => `
            <div class="proj-beat ${bIdx === 0 ? 'is-active' : ''}" data-beat-idx="${bIdx}">
              <span class="mono-caption proj-beat-cap">${b.caption}</span>
              <p class="proj-beat-text">${b.text}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="proj-dots" aria-hidden="true">
          ${proj.beats.map((_, bIdx) => `<span class="proj-dot ${bIdx === 0 ? 'is-active' : ''}"></span>`).join('')}
        </div>

        <p class="proj-stack">${proj.stack.join(' · ')}</p>

        <button type="button" class="pill-btn proj-demo-pill" data-demo-idx="${pIdx}">
          <span class="pill-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="pill-serif">Watch demo</span>
        </button>
      </div>

      <div class="proj-window-wrap">
        <div class="proj-window-glow" aria-hidden="true"></div>
        <div class="browser-win" data-beat="0">
          <div class="browser-chrome">
            <div class="traffic-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="url-pill">${proj.urlSlug}</div>
          </div>
          <div class="browser-body">
            ${buildProjectMockup(proj.id)}
          </div>
        </div>
      </div>
    </article>`
  ).join('');

  tabsWrap.innerHTML = CORE_PROJECTS.map(
    (proj, idx) => `
    <button type="button" class="proj-tab ${idx === 0 ? 'is-active' : ''}" role="tab" data-tab-idx="${idx}">
      <span class="proj-tab-num">${String(idx + 1).padStart(2, '0')}</span>
      <span>${proj.tabLabel}</span>
    </button>`
  ).join('');

  const slides = Array.from(arena.querySelectorAll('.proj-slide'));
  const tabs = Array.from(tabsWrap.querySelectorAll('.proj-tab'));

  // Open lightbox demo for project
  arena.querySelectorAll('.proj-demo-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.demoIdx);
      const proj = CORE_PROJECTS[idx];
      if (!proj) return;
      openLightbox({
        kind: proj.kind,
        title: proj.title,
        videoDesktop: proj.videoDesktop,
        videoMobile: proj.videoDesktop,
      });
    });
  });

  let activeProj = 0;
  let activeBeat = 0;

  const setProjectAndBeat = (projIdx, beatIdx) => {
    if (counterEl) {
      counterEl.textContent = `${String(projIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    tabs.forEach((t, i) => t.classList.toggle('is-active', i === projIdx));

    const slide = slides[projIdx];
    if (!slide) return;

    const beats = slide.querySelectorAll('.proj-beat');
    const dots = slide.querySelectorAll('.proj-dot');
    beats.forEach((b, i) => b.classList.toggle('is-active', i === beatIdx));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === beatIdx));

    const win = slide.querySelector('.browser-win');
    if (win) {
      win.setAttribute('data-beat', String(beatIdx));
      const notes = BEAT_NOTES[CORE_PROJECTS[projIdx].id]?.[beatIdx];
      if (notes) {
        const badge = win.querySelector('[data-mock-badge]');
        const note = win.querySelector('[data-mock-note]');
        if (badge) badge.textContent = notes[0];
        if (note) note.textContent = notes[1];
      }
    }
  };

  if (reducedMotion) {
    slides.forEach((s, i) => {
      s.classList.add('is-active');
      setProjectAndBeat(i, 2);
    });
    return null;
  }

  // Initial pose: slide 0 visible, slide 1 waiting below with subtle 3D tilt
  gsap.set(slides[0], { opacity: 1, y: 0, rotateX: 0 });
  if (slides[1]) gsap.set(slides[1], { opacity: 0, y: 60, rotateX: -10 });

  const tl = gsap.timeline({
    scrollTrigger: {
      id: 'projects',
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 3}`, // ~1.5 screens per project
      pin: stage,
      scrub: 0.75,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const nextProj = p < 0.5 ? 0 : 1;
        const localP = nextProj === 0 ? p / 0.45 : (p - 0.54) / 0.46;
        const clampedLocal = Math.max(0, Math.min(0.999, localP));
        const nextBeat = Math.min(2, Math.floor(clampedLocal * 3));

        if (nextProj !== activeProj || nextBeat !== activeBeat) {
          activeProj = nextProj;
          activeBeat = nextBeat;
          slides.forEach((s, i) => s.classList.toggle('is-active', i === activeProj));
          setProjectAndBeat(activeProj, activeBeat);
        }
      },
    },
  });

  // Hold project 1 (0 -> 0.44), swap (0.44 -> 0.56), hold project 2 (0.56 -> 1)
  tl.to({}, { duration: 0.44 }, 0);
  if (slides[1]) {
    tl.to(slides[0], { opacity: 0, y: -56, rotateX: 8, duration: 0.12, ease: 'power2.in' }, 0.44)
      .to(slides[1], { opacity: 1, y: 0, rotateX: 0, duration: 0.12, ease: 'power2.out' }, 0.46);
  }
  tl.to({}, { duration: 0.42 }, 0.58);

  // Clickable bottom tabs jump inside the pinned ScrollTrigger
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.tabIdx);
      const st = tl.scrollTrigger;
      if (!st) return;
      const targetProgress = idx === 0 ? 0.12 : 0.68;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      lenis.scrollTo(targetY, { duration: 1.0 });
    });
  });

  return tl.scrollTrigger;
}
