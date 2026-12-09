import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS } from '../data/resume.js';

export function initSkillsPhysics({ reducedMotion }) {
  const section = document.getElementById('skills');
  const stage = document.getElementById('skills-stage');
  const arena = document.getElementById('skills-arena');
  const topbar = document.getElementById('topbar');

  if (!arena) return null;

  let bodies = [];
  let isActive = false;
  let hasDropped = false;
  let rafId = null;
  let accumulator = 0;
  let lastTime = 0;

  let pointerX = -9999;
  let pointerY = -9999;
  let prevPointerX = -9999;
  let prevPointerY = -9999;
  let pointerVx = 0;
  let pointerVy = 0;
  let draggedBody = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  // Build ball DOM elements
  arena.innerHTML = SKILLS.map(
    (s, i) => `<div class="skill-ball tone-${s.tone}" data-ball="${i}">${s.name}</div>`
  ).join('');
  const ballEls = Array.from(arena.querySelectorAll('.skill-ball'));

  const computeRadii = (W, H) => {
    const isNarrow = W < 560;
    const targetArea = W * H * (isNarrow ? 0.37 : 0.48);
    const rawWeights = SKILLS.map((s) => 0.85 + Math.min(0.45, s.name.length * 0.032));
    const sumSq = rawWeights.reduce((acc, w) => acc + w * w, 0);
    const baseR = Math.sqrt(targetArea / (Math.PI * sumSq));
    return rawWeights.map((w) => Math.max(isNarrow ? 21 : 26, Math.min(72, baseR * w)));
  };

  const layoutBodies = (dropFromTop) => {
    const W = arena.clientWidth || 800;
    const H = arena.clientHeight || 420;
    const radii = computeRadii(W, H);

    const cols = Math.max(4, Math.floor(W / 120));
    bodies = SKILLS.map((skill, i) => {
      const r = radii[i];
      const el = ballEls[i];
      el.style.width = `${r * 2}px`;
      el.style.height = `${r * 2}px`;
      el.style.fontSize = `${Math.max(11, Math.min(16, r * 0.27))}px`;

      const col = i % cols;
      const row = Math.floor(i / cols);
      const cellW = W / cols;
      const x = Math.min(W - r - 8, Math.max(r + 8, cellW * (col + 0.5) + ((row % 2) * 18 - 9)));
      const y = dropFromTop
        ? -r - 30 - row * (r * 2.15) - (i % 3) * 28
        : H - r - 12 - row * (r * 1.9);

      return {
        el,
        r,
        x,
        y,
        vx: (Math.random() - 0.5) * 40,
        vy: 0,
        mass: r * r,
      };
    });

    if (reducedMotion) {
      // Settle statically without animation
      for (let step = 0; step < 180; step++) {
        stepPhysics(1 / 60, W, H);
      }
      renderBodies();
    }
  };

  const stepPhysics = (dt, W, H) => {
    const gravity = 1150;
    const bounce = 0.54;
    const airDrag = 0.996;
    const floorFriction = 0.96;

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b === draggedBody) continue;

      b.vy += gravity * dt;
      b.vx *= airDrag;
      b.vy *= airDrag;

      // Cursor push interaction
      const dxp = b.x - pointerX;
      const dyp = b.y - pointerY;
      const distSq = dxp * dxp + dyp * dyp;
      const pushRadius = b.r + 44;
      if (distSq < pushRadius * pushRadius && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const nx = dxp / dist;
        const ny = dyp / dist;
        const strength = (1 - dist / pushRadius) * 240;
        b.vx += nx * strength + pointerVx * 0.08;
        b.vy += ny * strength + pointerVy * 0.08;
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;

      // Walls & floor
      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * bounce;
      } else if (b.x + b.r > W) {
        b.x = W - b.r;
        b.vx = -Math.abs(b.vx) * bounce;
      }

      if (b.y + b.r > H) {
        b.y = H - b.r;
        b.vy = -Math.abs(b.vy) * bounce;
        b.vx *= floorFriction;
      } else if (b.y - b.r < -480) {
        b.y = -480 + b.r;
      }
    }

    // 6-iteration circle-to-circle collision solver
    for (let iter = 0; iter < 6; iter++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.r + b.r + 2;
          const distSq = dx * dx + dy * dy;

          if (distSq < minDist * minDist && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            const totalMass = a.mass + b.mass;
            const ratioA = b === draggedBody ? 1 : a === draggedBody ? 0 : b.mass / totalMass;
            const ratioB = a === draggedBody ? 1 : b === draggedBody ? 0 : a.mass / totalMass;

            a.x -= nx * overlap * ratioA;
            a.y -= ny * overlap * ratioA;
            b.x += nx * overlap * ratioB;
            b.y += ny * overlap * ratioB;

            // Relative velocity along normal
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal < 0) {
              const e = 0.42;
              const jImpulse = (-(1 + e) * velAlongNormal) / (1 / a.mass + 1 / b.mass);
              const ix = jImpulse * nx;
              const iy = jImpulse * ny;
              if (a !== draggedBody) {
                a.vx -= ix / a.mass;
                a.vy -= iy / a.mass;
              }
              if (b !== draggedBody) {
                b.vx += ix / b.mass;
                b.vy += iy / b.mass;
              }
            }
          }
        }
      }

      // Re-clamp floor after relaxation
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b.x - b.r < 0) b.x = b.r;
        if (b.x + b.r > W) b.x = W - b.r;
        if (b.y + b.r > H) b.y = H - b.r;
      }
    }
  };

  const renderBodies = () => {
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
    }
  };

  const tick = (now) => {
    if (!isActive) {
      rafId = null;
      return;
    }
    const frameDt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    accumulator += frameDt;

    const fixedDt = 1 / 60;
    const W = arena.clientWidth || 800;
    const H = arena.clientHeight || 420;

    while (accumulator >= fixedDt) {
      stepPhysics(fixedDt, W, H);
      accumulator -= fixedDt;
    }

    pointerVx *= 0.85;
    pointerVy *= 0.85;
    renderBodies();
    rafId = requestAnimationFrame(tick);
  };

  const startPhysics = () => {
    if (reducedMotion) return;
    if (!hasDropped) {
      hasDropped = true;
      layoutBodies(true);
    }
    if (isActive) return;
    isActive = true;
    lastTime = performance.now();
    accumulator = 0;
    rafId = requestAnimationFrame(tick);
  };

  const stopPhysics = () => {
    isActive = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  // Pointer interactions: push, drag, throw
  const getArenaCoords = (e) => {
    const rect = arena.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  arena.addEventListener('pointermove', (e) => {
    const pos = getArenaCoords(e);
    prevPointerX = pointerX;
    prevPointerY = pointerY;
    pointerX = pos.x;
    pointerY = pos.y;
    if (prevPointerX > -9000) {
      pointerVx = (pointerX - prevPointerX) * 28;
      pointerVy = (pointerY - prevPointerY) * 28;
    }
    if (draggedBody) {
      const W = arena.clientWidth;
      const H = arena.clientHeight;
      draggedBody.x = Math.max(draggedBody.r, Math.min(W - draggedBody.r, pos.x + dragOffsetX));
      draggedBody.y = Math.max(draggedBody.r, Math.min(H - draggedBody.r, pos.y + dragOffsetY));
      draggedBody.vx = Math.max(-900, Math.min(900, pointerVx));
      draggedBody.vy = Math.max(-900, Math.min(900, pointerVy));
    }
  });

  arena.addEventListener('pointerdown', (e) => {
    const pos = getArenaCoords(e);
    pointerX = pos.x;
    pointerY = pos.y;
    for (let i = bodies.length - 1; i >= 0; i--) {
      const b = bodies[i];
      const dx = pos.x - b.x;
      const dy = pos.y - b.y;
      if (dx * dx + dy * dy <= b.r * b.r) {
        draggedBody = b;
        dragOffsetX = b.x - pos.x;
        dragOffsetY = b.y - pos.y;
        b.vx = 0;
        b.vy = 0;
        arena.setPointerCapture?.(e.pointerId);
        break;
      }
    }
  });

  const releaseDrag = () => {
    draggedBody = null;
  };
  arena.addEventListener('pointerup', releaseDrag);
  arena.addEventListener('pointercancel', releaseDrag);
  arena.addEventListener('pointerleave', () => {
    if (!draggedBody) {
      pointerX = -9999;
      pointerY = -9999;
    }
  });

  layoutBodies(!reducedMotion);
  renderBodies();

  window.addEventListener('resize', () => {
    layoutBodies(false);
    renderBodies();
  });

  if (reducedMotion) return null;

  const st = ScrollTrigger.create({
    id: 'skills',
    trigger: section,
    start: 'top top',
    end: () => `+=${window.innerHeight}`,
    pin: stage,
    anticipatePin: 1,
    onEnter: startPhysics,
    onEnterBack: startPhysics,
    onLeave: stopPhysics,
    onLeaveBack: stopPhysics,
  });

  return st;
}
