import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Brand from '../Brand';
import './Navbar.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Rann Utsav', href: '#rann-utsav' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
          href="https://wa.me/917621813464?text=Hello%20KD%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20plan%20a%20trip."
          target="_blank"
          rel="noopener noreferrer"
        >
          BOOK YOUR RIDE <ArrowUpRight size={16} />
        </a>
        <button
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
            href="https://wa.me/917621813464?text=Hello%20KD%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20plan%20a%20trip."
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK YOUR RIDE <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
