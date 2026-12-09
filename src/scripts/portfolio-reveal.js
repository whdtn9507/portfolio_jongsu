const sections = document.querySelectorAll('[data-reveal]');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (sections.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motion.matches && !entry.target.matches(':focus-within')) {
        entry.target.classList.add('portfolio-revealed');
      }
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const section of sections) observer.observe(section);
}
