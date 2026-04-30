/* ============================================
   SCROLL REVEAL — IntersectionObserver-based
   ============================================ */

export function initScrollReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const revealElements = document.querySelectorAll('.reveal');
  const chipCascades = document.querySelectorAll('.chip-cascade');

  if (!revealElements.length && !chipCascades.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
  chipCascades.forEach((el) => observer.observe(el));
}
