import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/* Thème clair / sombre : part du réglage posé dans index.html, mémorise le choix.
   Quand le navigateur le permet, le nouveau thème s'étend en cercle depuis le bouton cliqué. */
export default function useTheme() {
  const [theme, setThemeState] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* stockage indisponible : le thème reste valable pour cette visite */
    }
  }, [theme]);

  const setTheme = (next, origin) => {
    if (next === theme) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce || !origin) {
      setThemeState(next);
      return;
    }

    const { left, top, width, height } = origin.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      flushSync(() => setThemeState(next));
      document.documentElement.setAttribute('data-theme', next);
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  const toggle = (e) => setTheme(theme === 'dark' ? 'light' : 'dark', e?.currentTarget);
  return [theme, toggle, setTheme];
}
