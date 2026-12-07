import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy } from '@phosphor-icons/react';
import { profile } from '../../data/profile';

/* Bouton qui copie l'adresse email, avec un retour visuel « Copiée ». */
export default function CopyEmail({ className = '' }) {
  const [state, setState] = useState('idle'); // idle | done | error

  useEffect(() => {
    if (state === 'idle') return undefined;
    const t = setTimeout(() => setState('idle'), 1800);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState('done');
    } catch (e) {
      setState('error');
    }
  };

  const label = state === 'done' ? 'Adresse copiée' : state === 'error' ? 'Copie impossible' : "Copier l'adresse";

  return (
    <button type="button" className={`copy-btn ${className}`} onClick={copy} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          className="copy-btn-inner"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
        >
          {state === 'done' ? <Check weight="bold" /> : <Copy />}
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
