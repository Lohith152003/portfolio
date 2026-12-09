import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_FILMS } from '../data/resume.js';

export function initHero({ reducedMotion, jumpTo }) {
  const heroEl = document.getElementById('hero');
  const canvas = document.getElementById('hero-ring-canvas');
  const ctaBtn = document.getElementById('hero-cta');

  ctaBtn?.addEventListener('click', () => jumpTo('work'));

  // Load-in sequence
  if (reducedMotion) {
    gsap.set('.hero-greet, .hero-cta, .hero-right', { opacity: 1 });
    gsap.set('.line-inner', { y: 0 });
  } else {
    const loadTl = gsap.timeline({ delay: 0.15 });
    loadTl
      .to('.hero-greet', { opacity: 1, duration: 0.6, ease: 'power2.out' })
      .to('.line-inner', { y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.35')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.45')
      .to('.hero-right', { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.55');
  }

  if (!canvas) return;

  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const ringFilms = isMobile ? WORK_FILMS.slice(0, 4) : WORK_FILMS;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(heroEl.clientWidth, heroEl.clientHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    isMobile ? 64 : 56,
    heroEl.clientWidth / Math.max(1, heroEl.clientHeight),
    0.1,
    100
  );
  camera.position.set(0, 0.15, 0);

  const ringGroup = new THREE.Group();
  scene.add(ringGroup);

  const count = ringFilms.length;
  const radius = isMobile ? 7.2 : 9.4;
  const screenHeight = isMobile ? 2.5 : 3.2;
  const arcAngle = isMobile ? (Math.PI * 2) / 6.2 : (Math.PI * 2) / 10.6;

  const videos = [];
  const textures = [];
  const geometries = [];
  const materials = [];

  ringFilms.forEach((film, index) => {
    const video = document.createElement('video');
    video.src = isMobile ? film.videoMobile : film.videoDesktop;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.playbackRate = 1.35;
    video.crossOrigin = 'anonymous';
    videos.push(video);

    if (!reducedMotion) {
      video.play().catch(() => {});
    }

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    textures.push(texture);

    // Curved plane segment facing inward toward the camera inside the cylinder
    const geom = new THREE.CylinderGeometry(
      radius,
      radius,
      screenHeight,
      20,
      1,
      true,
      -arcAngle / 2,
      arcAngle
    );
    // Flip horizontal UV so video reads correctly from inside the cylinder
    const uvAttr = geom.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setX(i, 1 - uvAttr.getX(i));
    }
    geometries.push(geom);

    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.72,
      color: new THREE.Color(0xc2d5ef),
    });
    materials.push(mat);

    const mesh = new THREE.Mesh(geom, mat);
    const theta = (index / count) * Math.PI * 2;
    mesh.rotation.y = theta;
    // Slight vertical wave so far screens drift cleanly behind the portrait
    mesh.position.y = Math.sin(theta * 2) * 0.25;
    ringGroup.add(mesh);
  });

  let isHeroActive = true;
  let rafId = null;
  let lastTime = performance.now();

  const renderFrame = (now) => {
    if (!isHeroActive) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!reducedMotion) {
      ringGroup.rotation.y += dt * 0.14;
    }
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  };

  const pauseRing = () => {
    isHeroActive = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    videos.forEach((v) => v.pause());
  };

  const resumeRing = () => {
    if (isHeroActive && rafId !== null) return;
    isHeroActive = true;
    lastTime = performance.now();
    if (!reducedMotion) {
      videos.forEach((v) => {
        v.playbackRate = 1.35;
        v.play().catch(() => {});
      });
    }
    if (rafId === null) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  // Start rendering
  rafId = requestAnimationFrame(renderFrame);

  // Pause ring & videos strictly when Hero scrolls off-screen
  ScrollTrigger.create({
    trigger: heroEl,
    start: 'top top',
    end: 'bottom top',
    onLeave: pauseRing,
    onEnterBack: resumeRing,
  });

  const handleResize = () => {
    const w = heroEl.clientWidth;
    const h = Math.max(1, heroEl.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  window.addEventListener('resize', handleResize);

  return () => {
    pauseRing();
    window.removeEventListener('resize', handleResize);
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    renderer.dispose();
  };
}
