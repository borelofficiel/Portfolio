import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { House, SquaresFour, User, FileText, PaperPlaneTilt, Sun, Moon } from '@phosphor-icons/react';
import { navItems } from '../data/profile';
import useTheme from './ui/useTheme';
import './Header.css';

const icons = { '/': House, '/projets': SquaresFour, '/a-propos': User, '/cv': FileText, '/contact': PaperPlaneTilt };
const pillSpring = { type: 'spring', stiffness: 420, damping: 36 };

function Tabs({ variant }) {
  return (
    <ul className={`tabs tabs-${variant}`}>
      {navItems.map(({ to, label, end }) => {
        const Icon = icons[to];
        return (
          <li key={to}>
            <NavLink to={to} end={end} className="tab">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId={`tab-pill-${variant}`} className="tab-pill" transition={pillSpring} />
                  )}
                  {variant === 'bottom' && <Icon className="tab-icon" weight={isActive ? 'fill' : 'regular'} aria-hidden="true" />}
                  <span className="tab-label">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}

const modes = [
  { id: 'light', label: 'Clair', icon: Sun },
  { id: 'dark', label: 'Sombre', icon: Moon },
];

/* Interrupteur de thème visible, avec libellés : Clair | Sombre */
function ThemeSwitch({ theme, setTheme }) {
  return (
    <div className="theme-switch" role="group" aria-label="Thème d'affichage">
      {modes.map(({ id, label, icon: Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            className={`theme-opt ${active ? 'is-active' : ''}`}
            aria-pressed={active}
            onClick={(e) => setTheme(id, e.currentTarget)}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="theme-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <Icon weight={active ? 'fill' : 'bold'} aria-hidden="true" />
            <span className="theme-opt-label">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Header() {
  const [theme, , setTheme] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 8));

  return (
    <>
      <a href="#main" className="skip-link">Aller au contenu</a>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header-inner">
          <Link to="/" className="wordmark" aria-label="Borel Tiefoue, accueil">
            <span className="wordmark-mark" aria-hidden="true">BT</span>
            <span className="wordmark-name">Borel Tiefoue</span>
          </Link>

          <nav className="nav-top" aria-label="Navigation principale">
            <Tabs variant="top" />
          </nav>

          <ThemeSwitch theme={theme} setTheme={setTheme} />
        </div>
      </header>

      <nav className="nav-bottom" aria-label="Navigation principale (mobile)">
        <Tabs variant="bottom" />
      </nav>
    </>
  );
}
