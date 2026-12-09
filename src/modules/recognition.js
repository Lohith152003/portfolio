import gsap from 'gsap';
import { CREDENTIAL_ROWS, RECOGNITION_METRICS } from '../data/resume.js';

export function initRecognition({ reducedMotion }) {
  const section = document.getElementById('recognition');
  const stage = document.getElementById('recognition-stage');
  const numEl = document.getElementById('rec-big-num');
  const capEl = document.getElementById('rec-caption');
  const subEl = document.getElementById('rec-sub');
  const barEl = document.getElementById('rec-bar-fill');
  const counterEl = document.getElementById('rec-counter');
  const regList = document.getElementById('register-list');
  const regCountEl = document.getElementById('register-count');

  if (!regList) return null;

  const total = RECOGNITION_METRICS.length;

  regList.innerHTML = CREDENTIAL_ROWS.map(
    (r, i) => `
    <li class="register-row ${i === 0 ? 'is-revealed is-newest' : ''}" data-reg-idx="${i}">
      <div class="register-row-top">
        <span class="reg-num">${r.num}</span>
        <span class="reg-name">${r.name}</span>
      </div>
      <p class="mono-caption reg-issuer">${r.issuer}</p>
      <span class="reg-hairline" aria-hidden="true"></span>
    </li>`
  ).join('');

  const rows = Array.from(regList.querySelectorAll('.register-row'));

  const showMetric = (idx, animateNum = true) => {
    const m = RECOGNITION_METRICS[idx];
    if (!m) return;

    if (capEl) capEl.textContent = m.caption;
    if (subEl) subEl.textContent = m.sub;
    if (barEl) barEl.style.width = `${((idx + 1) / total) * 100}%`;
    if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} • Verified Milestones`;
    if (regCountEl) regCountEl.textContent = `${idx + 1} / ${CREDENTIAL_ROWS.length}`;

    rows.forEach((row, rIdx) => {
      row.classList.toggle('is-revealed', rIdx <= idx);
      row.classList.toggle('is-newest', rIdx === idx);
    });

    if (!numEl) return;
    if (!animateNum || reducedMotion) {
      numEl.textContent = `${m.prefix}${m.value.toFixed(m.decimals)}${m.suffix}`;
      return;
    }

    // Roll up into place and count up from 0
    gsap.fromTo(numEl, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' });
    const counter = { val: 0 };
    gsap.to(counter, {
      val: m.value,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => {
        numEl.textContent = `${m.prefix}${counter.val.toFixed(m.decimals)}${m.suffix}`;
      },
    });
  };

  if (reducedMotion) {
    showMetric(0, false);
    rows.forEach((r) => r.classList.add('is-revealed'));
    if (regCountEl) regCountEl.textContent = `${CREDENTIAL_ROWS.length} / ${CREDENTIAL_ROWS.length}`;
    return null;
  }

  let currentIdx = -1;
  showMetric(0, false);
  currentIdx = 0;

  const tl = gsap.timeline({
    scrollTrigger: {
      id: 'recognition',
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 2.8}`,
      pin: stage,
      scrub: 0.65,
      anticipatePin: 1,
      onUpdate: (self) => {
        const idx = Math.min(total - 1, Math.floor(self.progress * total));
        if (idx !== currentIdx) {
          currentIdx = idx;
          showMetric(idx, true);
        }
      },
    },
  });

  tl.to({}, { duration: 1 });
  return tl.scrollTrigger;
}
