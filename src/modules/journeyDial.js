import gsap from 'gsap';
import { JOURNEY_MILESTONES } from '../data/resume.js';

export function initJourneyDial({ reducedMotion }) {
  const section = document.getElementById('journey');
  const stage = document.getElementById('journey-stage');
  const ticksG = document.getElementById('dial-ticks');
  const labelsG = document.getElementById('dial-labels');
  const dialArc = document.getElementById('dial-arc');
  const dialHand = document.getElementById('dial-hand');
  const centerYearEl = document.getElementById('dial-center-year');
  const copyWrap = document.getElementById('journey-copy');
  const topbar = document.getElementById('topbar');

  if (!ticksG || !labelsG || !copyWrap) return null;

  const radius = 172;
  const circumference = 2 * Math.PI * radius;

  if (dialArc) {
    dialArc.style.strokeDasharray = String(circumference);
    dialArc.style.strokeDashoffset = reducedMotion ? String(circumference * 0.125) : String(circumference);
  }

  // Build quarter ticks around the dial (20 ticks across 0..315 deg -> every 15 deg = 24 ticks full circle)
  let ticksMarkup = '';
  for (let i = 0; i < 24; i++) {
    const deg = i * 15;
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = i % 3 === 0;
    const r1 = isMajor ? radius - 14 : radius - 8;
    const r2 = radius + 4;
    const x1 = 220 + Math.cos(rad) * r1;
    const y1 = 220 + Math.sin(rad) * r1;
    const x2 = 220 + Math.cos(rad) * r2;
    const y2 = 220 + Math.sin(rad) * r2;
    ticksMarkup += `<line class="dial-tick ${isMajor ? 'dial-tick-major' : ''}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
  }
  ticksG.innerHTML = ticksMarkup;

  // Year labels around outer rim
  const yearMarks = [
    { label: '2021', deg: 0 },
    { label: '2022', deg: 63 },
    { label: '2023', deg: 126 },
    { label: '2024', deg: 189 },
    { label: '2025', deg: 252 },
    { label: 'NEXT', deg: 315 },
  ];
  labelsG.innerHTML = yearMarks
    .map((m) => {
      const rad = ((m.deg - 90) * Math.PI) / 180;
      const x = 220 + Math.cos(rad) * (radius + 28);
      const y = 220 + Math.sin(rad) * (radius + 28);
      return `<text class="dial-year-label" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${m.label}</text>`;
    })
    .join('');

  // Render milestone copy blocks
  copyWrap.innerHTML = JOURNEY_MILESTONES.map(
    (m, i) => `
    <article class="journey-item ${i === 0 ? 'is-active' : ''}" data-j-idx="${i}">
      <span class="mono-kicker journey-period">${m.period}</span>
      <h3 class="journey-role">${m.title}</h3>
      <p class="journey-place">${m.place}</p>
      <p class="journey-summary">${m.summary}</p>
    </article>`
  ).join('');

  const items = Array.from(copyWrap.querySelectorAll('.journey-item'));
  let activeIdx = 0;

  if (reducedMotion) {
    if (dialHand) dialHand.style.transform = 'rotate(315deg)';
    if (centerYearEl) centerYearEl.textContent = '2025';
    return null;
  }

  const maxAngle = 315;
  const state = { progress: 0 };

  const applyProgress = (p) => {
    const angle = p * maxAngle;
    if (dialHand) dialHand.style.transform = `rotate(${angle}deg)`;
    if (dialArc) dialArc.style.strokeDashoffset = String(circumference * (1 - angle / 360));

    const idx = Math.min(JOURNEY_MILESTONES.length - 1, Math.floor(p * JOURNEY_MILESTONES.length));
    if (idx !== activeIdx) {
      activeIdx = idx;
      if (centerYearEl) centerYearEl.textContent = JOURNEY_MILESTONES[idx].year;
      items.forEach((el, i) => {
        if (i === idx) {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
          el.classList.add('is-active');
        } else {
          gsap.to(el, { opacity: 0, y: i < idx ? -14 : 14, duration: 0.25, ease: 'power2.in' });
          el.classList.remove('is-active');
        }
      });
    }
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      id: 'journey',
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 2.8}`,
      pin: stage,
      scrub: 0.7,
      anticipatePin: 1,
    },
  });

  tl.to(state, {
    progress: 1,
    ease: 'none',
    onUpdate: () => applyProgress(state.progress),
  });

  return tl.scrollTrigger;
}
