import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  if (typeof window === 'undefined') return null;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  window.__veloxLenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);

  const ticker = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  // Trigger reveals on mount & refresh
  setTimeout(() => {
    initScrollReveals();
  }, 150);

  return () => {
    gsap.ticker.remove(ticker);
    lenis.destroy();
    window.__veloxLenis = null;
  };
}

export function initScrollReveals() {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Stagger reveal product cards
  const cards = document.querySelectorAll('.velox-card');
  cards.forEach((card) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 45 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Category tiles reveal
  const tiles = document.querySelectorAll('.velox-category-tile');
  tiles.forEach((tile) => {
    gsap.fromTo(
      tile,
      { opacity: 0, y: 40, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: tile,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Section titles reveal
  const headers = document.querySelectorAll('.velox-section-header');
  headers.forEach((header) => {
    gsap.fromTo(
      header,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}
