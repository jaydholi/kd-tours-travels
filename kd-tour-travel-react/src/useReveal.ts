import { useEffect } from 'react';

const targets = 'main .ticks li, main .stats-grid li, main .oneway-card, main .car-card, main .oneway-copy, main .yatra, main .head, main .place-copy, main .feature-grid > div:first-child, main .place, main .cta-band-inner, main .step, main .more-link, main .detail-copy, main .detail-side, main .service, main .package, main .vehicle, main .reason, main .tile, main .shots figure, main .cta-copy, main .quick, main .places-strip-track > li, footer.kd-footer';

/** Reveals blocks once as they scroll into view. Photos unmask, everything else rises. Nothing is hidden if motion is reduced. */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add('in');
          el.addEventListener('animationend', (e) => {
            if (e.target === el) el.classList.remove('reveal', 'reveal-img', 'reveal-side', 'in');
          });
        }),
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll<HTMLElement>(targets).forEach((el) => {
      const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.animationDelay = `${(index % 4) * 90}ms`;
      el.classList.add(el.tagName === 'FIGURE' || el.matches('.places-strip-track > li') ? 'reveal-img' : el.classList.contains('place-copy') || el.matches('.feature-grid > div') ? 'reveal-side' : 'reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [routeKey]);
}
