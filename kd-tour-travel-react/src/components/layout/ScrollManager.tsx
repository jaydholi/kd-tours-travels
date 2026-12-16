import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Top of page on route change; scroll to the target when the URL has a hash. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const t = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 20) { window.clearInterval(t); el?.scrollIntoView(); }
    }, 50);
    return () => window.clearInterval(t);
  }, [pathname, hash]);
  return null;
}
