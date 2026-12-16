import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import Brand from '../Brand';
import ThemeToggle from '../../theme';
import { enquire, navLinks, newTab, services, wa } from '../../data/site';
import './Navbar.css';

const menus: Record<string, string[]> = {
  Services: services.slice(0, 6).map((s) => s.title),
  'Tour Package': ['Gujarat Tour Package', ...services.slice(6).map((s) => s.title)],
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={scrolled ? 'nav is-scrolled' : 'nav'}>
      <div className="container nav-inner">
        <Brand />
        <nav id="nav-menu" className={open ? 'nav-menu is-open' : 'nav-menu'} aria-label="Main navigation">
          {navLinks.map((link) => (
            <div className="nav-item" key={link.href}>
              <a className={link.href === '#home' ? 'nav-link active' : 'nav-link'} href={link.href} onClick={close}>
                <span>{link.label}</span>
                {menus[link.label] && <ChevronDown size={14} aria-hidden="true" />}
              </a>
              {menus[link.label] && (
                <div className="nav-drop">
                  {menus[link.label].map((item) => (
                    <a key={item} href={enquire(item)} onClick={close} {...newTab}>{item}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <ThemeToggle />
        <a className="nav-wa" href={wa('Hello KD Tours & Travels, I would like to plan a trip.')} aria-label="WhatsApp KD Tours & Travels" {...newTab}>
          <MessageCircle size={22} aria-hidden="true" />
        </a>
        <button ref={toggle} type="button" className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
