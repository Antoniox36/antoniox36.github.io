/** Progressive enhancement: content stays visible without JavaScript or observer support. */
export function initMotion() {
  const root = document.documentElement;
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!items.length || preference.matches || !('IntersectionObserver' in window)) return;
  if (root.classList.contains('motion-ready')) return;

  let observer: IntersectionObserver | undefined;
  const reveal = (item: HTMLElement) => {
    item.dataset.reveal = 'visible';
    observer?.unobserve(item);
  };
  const revealAll = () => {
    items.forEach(reveal);
    observer?.disconnect();
    root.classList.remove('motion-ready');
  };

  try {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        });
      },
      { threshold: 0, rootMargin: '0px 0px 48px 0px' },
    );

    items.forEach((item) => {
      // Keep content already reached by scrolling, anchors or restored history visible.
      if (item.getBoundingClientRect().top < window.innerHeight) {
        reveal(item);
      } else {
        item.dataset.reveal = 'pending';
        observer?.observe(item);
      }
    });
    root.classList.add('motion-ready');

    document.addEventListener('focusin', (event) => {
      if (!(event.target instanceof Element)) return;
      const item = event.target.closest<HTMLElement>('[data-reveal]');
      if (item) reveal(item);
    });
    preference.addEventListener('change', () => {
      if (preference.matches) revealAll();
    });
  } catch {
    // An unavailable or failing observer must never leave content hidden.
    revealAll();
  }
}
