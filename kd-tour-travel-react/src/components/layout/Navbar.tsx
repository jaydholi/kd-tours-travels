import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import Brand from '../Brand';
import ThemeToggle from '../../theme';
import { navLinks, newTab, services, wa } from '../../data/site';
import { packagePath, servicePath } from '../../data/pages';
import './Navbar.css';

const menus: Record<string, { label: string; to: string }[]> = {
  Services: services.map((s) => ({ label: s.title, to: servicePath(s.title) })),
  'Tour Package': [
    { label: 'Gujarat Tour Package', to: packagePath('gujarat-tour-package') },
    { label: 'Kutch Tour Package', to: packagePath('kutch-tour-package') },
    { label: 'Kutch Rann Utsav Package', to: packagePath('kutch-rann-utsav-package') },
  ],
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const { pathname, hash } = useLocation();
  const current = pathname + hash;
  const isActive = (href: string) => (href === '/' ? current === '/' : href.includes('#') ? current === href : pathname === href || pathname.startsWith(`${href}/`));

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
              <Link className={isActive(link.href) ? 'nav-link active' : 'nav-link'} to={link.href} onClick={close} aria-current={isActive(link.href) ? 'page' : undefined}>
                <span>{link.label}</span>
                {menus[link.label] && <ChevronDown size={14} aria-hidden="true" />}
              </Link>
              {menus[link.label] && (
                <div className="nav-drop">
                  {menus[link.label].map((item) => (
                    <Link key={item.label} to={item.to} onClick={close}>{item.label}</Link>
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
