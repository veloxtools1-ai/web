/**
 * VELOX — Smooth & Direct Navigation & Scroll Engine
 *
 * Provides buttery-smooth section scrolling and instant, flash-free page navigation.
 */

export function cinematicScrollTo(target, offset = 85) {
  if (typeof window === 'undefined') return;
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  const headerOffset = typeof offset === 'number' && offset > 20 ? offset : 85;

  if (window.__veloxLenis && typeof window.__veloxLenis.scrollTo === 'function') {
    try {
      window.__veloxLenis.scrollTo(el, {
        offset: -headerOffset,
        duration: 0.9,
        immediate: false,
      });
      return;
    } catch {
      // Fall through to native scroll
    }
  }

  const elementPosition = el.getBoundingClientRect().top;
  const offsetPosition = Math.max(0, elementPosition + window.pageYOffset - headerOffset);

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}

export function cinematicNavigate(navigate, to, event) {
  if (event) {
    if (typeof event.preventDefault === 'function') event.preventDefault();
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
  }
  if (!to) return;

  if (to.startsWith('#')) {
    cinematicScrollTo(to);
    return;
  }

  // Instant clean route navigation with immediate scroll-to-top (ZERO FLASHES)
  navigate(to);

  if (window.__veloxLenis && typeof window.__veloxLenis.scrollTo === 'function') {
    try {
      window.__veloxLenis.scrollTo(0, { immediate: true });
    } catch {
      // ignore
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
