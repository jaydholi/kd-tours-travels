import { useEffect } from 'react';

/** Fades blocks in as they scroll into view. Content stays visible without JS support or with reduced motion. */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = document.querySelectorAll<HTMLElement>('main .head, main .service, main .package, main figure:not(.slide-photo)');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('in');
          io.unobserve(el);
          el.addEventListener('animationend', () => el.classList.remove('reveal', 'in'), { once: true });
        }),
      { threshold: 0.08 },
    );
    items.forEach((el) => {
      const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.animationDelay = `${(index % 4) * 90}ms`;
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}
