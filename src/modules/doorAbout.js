import gsap from 'gsap';
import { ABOUT, WHY_DOOR } from '../data/resume.js';

export function initDoorAbout({ reducedMotion }) {
  const section = document.getElementById('why-door');
  const stage = document.getElementById('door-stage');
  const countersWrap = document.getElementById('door-counters');
  const aboutBody = document.getElementById('about-body');
  const aboutFacts = document.getElementById('about-facts');
  const archPortal = document.getElementById('arch-portal');
  const doorInnerCopy = document.getElementById('door-inner-copy');
  const leafLeft = document.getElementById('door-leaf-left');
  const leafRight = document.getElementById('door-leaf-right');
  const aboutInside = document.getElementById('about-inside');
  const doorHint = document.getElementById('door-hint');
  const doorDarkFade = document.getElementById('door-dark-fade');
  const topbar = document.getElementById('topbar');

  // Populate About copy & 6-fact grid
  if (aboutBody) aboutBody.textContent = ABOUT.paragraph;
  if (aboutFacts) {
    aboutFacts.innerHTML = ABOUT.facts
      .map(
        (f) => `
      <div>
        <dt>${f.label}</dt>
        <dd>${f.value}</dd>
      </div>`
      )
      .join('');
  }

  // Populate 4 counters around the arch
  const counterVals = WHY_DOOR.counters.map((c) => ({ val: 0, ...c }));
  if (countersWrap) {
    countersWrap.innerHTML = WHY_DOOR.counters
      .map(
        (c, i) => `
      <div class="door-counter pos-${c.position}" data-idx="${i}">
        <div class="dc-num" id="dc-num-${i}">${reducedMotion ? c.target.toFixed(c.decimals) + c.suffix : '0' + c.suffix}</div>
        <span class="mono-caption dc-label">${c.label}</span>
      </div>`
      )
      .join('');
  }

  if (reducedMotion) {
    gsap.set('.door-counter', { opacity: 1 });
    gsap.set('.conn-line', { strokeDashoffset: 0 });
    return null;
  }

  // Initial state: blazer-blue panel fills screen before shrinking into the arch
  gsap.set(archPortal, { scale: 2.9, borderRadius: '0px' });
  gsap.set('.why-ghost, .why-grid', { opacity: 0.2 });

  const tl = gsap.timeline({
    scrollTrigger: {
      id: 'why-door',
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 5}`,
      pin: stage,
      scrub: 1,
      anticipatePin: 1,
    },
  });

  // Phase 1 (0 -> 0.22): Panel shrinks into the rounded arch, lines draw, 4 counters count up from 0
  tl.to(archPortal, { scale: 1, borderRadius: '999px 999px 14px 14px', duration: 0.18, ease: 'power2.inOut' }, 0)
    .to('.why-ghost, .why-grid', { opacity: 1, duration: 0.14 }, 0.04)
    .to('.conn-line', { strokeDashoffset: 0, duration: 0.14, stagger: 0.02 }, 0.08)
    .to('.door-counter', { opacity: 1, duration: 0.1, stagger: 0.02 }, 0.08);

  counterVals.forEach((obj, i) => {
    const el = document.getElementById(`dc-num-${i}`);
    tl.to(
      obj,
      {
        val: obj.target,
        duration: 0.16,
        ease: 'power1.out',
        onUpdate: () => {
          if (el) el.textContent = obj.val.toFixed(obj.decimals) + obj.suffix;
        },
      },
      0.08
    );
  });

  // Phase 2 (0.28 -> 0.48): Door leaves swing open in 3D, darken as they turn, camera walks into About
  tl.to(doorHint, { opacity: 0, y: 12, duration: 0.06 }, 0.26)
    .to(doorInnerCopy, { opacity: 0, scale: 0.94, duration: 0.08 }, 0.28)
    .to('.door-counter, .conn-line, .why-ghost', { opacity: 0, duration: 0.1 }, 0.30)
    .to(leafLeft, { rotateY: -108, filter: 'brightness(0.42)', duration: 0.18, ease: 'power2.inOut' }, 0.30)
    .to(leafRight, { rotateY: 108, filter: 'brightness(0.42)', duration: 0.18, ease: 'power2.inOut' }, 0.30)
    .to(
      archPortal,
      {
        width: '100vw',
        height: '100vh',
        borderRadius: '0px',
        duration: 0.18,
        ease: 'power2.inOut',
      },
      0.34
    )
    .to(aboutInside, { opacity: 1, duration: 0.12 }, 0.38);

  // Phase 3 (0.50 -> 0.72): Hold on About inside the opened doorway
  tl.to({}, { duration: 0.20 }, 0.50);

  // Phase 4 (0.72 -> 1.0): Exit — doorway narrows back into arch, leaves close, closed door fades into dark
  tl.to(aboutInside, { opacity: 0, duration: 0.10 }, 0.72)
    .to(
      archPortal,
      {
        width: 'min(360px, 78vw)',
        height: 'min(520px, 68vh)',
        borderRadius: '999px 999px 14px 14px',
        duration: 0.14,
        ease: 'power2.inOut',
      },
      0.74
    )
    .to(leafLeft, { rotateY: 0, filter: 'brightness(1)', duration: 0.14, ease: 'power2.inOut' }, 0.78)
    .to(leafRight, { rotateY: 0, filter: 'brightness(1)', duration: 0.14, ease: 'power2.inOut' }, 0.78)
    .to(doorDarkFade, { opacity: 1, duration: 0.12, ease: 'power1.in' }, 0.88);

  return tl.scrollTrigger;
}
