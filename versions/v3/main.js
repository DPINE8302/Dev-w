document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const bar = document.getElementById('progress-bar');
  const header = document.querySelector('header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) root.style.scrollBehavior = 'smooth';

  const updateScroll = () => {
    const range = root.scrollHeight - root.clientHeight;
    if (bar) bar.style.width = `${range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0}%`;
    header?.classList.toggle('scrolled', window.scrollY > 50);
  };
  addEventListener('scroll', updateScroll, { passive: true });
  addEventListener('resize', updateScroll);
  updateScroll();

  if (!reduceMotion && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
        observer.unobserve(target);
      }
    });
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  }
});
