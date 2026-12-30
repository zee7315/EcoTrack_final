import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const [dark, setDark] = useState(() => localStorage.getItem('ecotrackTheme') === 'dark-mode');
  useEffect(() => {
    document.body.classList.toggle('dark-mode', dark);
    localStorage.setItem('ecotrackTheme', dark ? 'dark-mode' : 'light');
  }, [dark]);
  return (
    <header>
      <NavLink to="/" className="brand">EcoTrack</NavLink>
      <nav>{[['/projects', 'Projects'], ['/calculator', 'Calculator'], ['/learn', 'Learn'], ['/about', 'About'], ['/contact', 'Contact']].map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}</nav>
      <button onClick={() => setDark(!dark)}>{dark ? 'Light mode' : 'Dark mode'}</button>
    </header>
  );
}
