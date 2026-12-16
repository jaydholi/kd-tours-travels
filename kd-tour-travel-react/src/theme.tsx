import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';
const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

/** The initial theme is set by a small script in index.html so the page never flashes the wrong colours. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current);
  const flip = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('kd-theme', next); } catch { /* storage can be blocked */ }
    setTheme(next);
  };
  return (
    <button type="button" className="theme-toggle" role="switch" aria-checked={theme === 'dark'} aria-label="Dark theme" onClick={flip}>
      <Sun size={14} aria-hidden="true" />
      <Moon size={14} aria-hidden="true" />
      <span className="knob" />
    </button>
  );
}
