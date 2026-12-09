import { PROFILE } from '../data/resume.js';

export function initContact({ lenis }) {
  const copyBtn = document.getElementById('email-copy-btn');
  const toast = document.getElementById('toast');
  const timeEl = document.getElementById('local-time');
  const yearEl = document.getElementById('footer-year');
  const backTop = document.getElementById('back-top');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Live IST local time (Shivamogga, Karnataka, India)
  const updateClock = () => {
    if (!timeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      timeEl.textContent = `${formatted} IST`;
    } catch {
      timeEl.textContent = new Date().toLocaleTimeString();
    }
  };
  updateClock();
  const clockTimer = window.setInterval(updateClock, 1000);

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  };

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied to clipboard');
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = PROFILE.email;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      showToast('Email copied to clipboard');
    }
  });

  backTop?.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  return () => window.clearInterval(clockTimer);
}
