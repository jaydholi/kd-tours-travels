import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from '../Brand';
import { navLinks as links, wa, newTab } from '../../data/site';
import './Navbar.css';

const trip = wa('Hello KD Tours & Travels, I would like to plan a trip.');

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1121px)');
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', closeMenu);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', closeMenu);
    };
  }, [menuOpen]);

  return (
    <header className="kd-navbar">
      <div className="container kd-navbar-inner">
        <Brand />
        <nav className="kd-navbar-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <a
          className="kd-navbar-cta"
          href={trip}
          {...newTab}
        >
          WhatsApp Us
        </a>
        <button
          ref={toggle}
          className="kd-navbar-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="kd-mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="kd-mobile-navigation" className="kd-mobile-panel" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a
            className="kd-mobile-cta"
            href={trip}
            {...newTab}
          >
            WhatsApp Us
          </a>
        </nav>
      )}
    </header>
  );
}
