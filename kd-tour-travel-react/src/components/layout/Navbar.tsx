import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Brand from '../Brand';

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
    <header className={`site-navbar ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container navbar-inner">
        <Brand />
        <nav className="navbar-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </nav>
        <a className="navbar-cta" href="https://wa.me/917621813464?text=Hello%20KD%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20book%20a%20ride." target="_blank" rel="noopener noreferrer">
          <span>BOOK YOUR RIDE</span><ArrowUpRight size={15} />
        </a>
        <button className="navbar-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="navbar-mobile-panel" aria-label="Mobile navigation">
          {links.map((link) => <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}</a>)}
          <a className="navbar-mobile-cta" href="https://wa.me/917621813464" target="_blank" rel="noopener noreferrer">BOOK YOUR RIDE <ArrowUpRight size={15} /></a>
        </nav>
      )}
    </header>
  );
}
