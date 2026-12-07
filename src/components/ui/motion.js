import React, { createContext, useContext, useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const EASE = [0.16, 1, 0.3, 1];

/* Délai d'entrée : 0 au premier chargement, sinon le temps que le rideau se lève. */
const EnterDelay = createContext(0);
export const useEnterDelay = () => useContext(EnterDelay);
let firstPage = true;

/* Apparition douce quand l'élément entre à l'écran (une seule fois). */
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* Titre révélé ligne par ligne : chaque ligne glisse depuis un masque.
   `lines` est un tableau de chaînes (une par ligne voulue). */
export function LineReveal({ as = 'h1', lines, delay = 0, className, inView = false }) {
  const enter = useEnterDelay();
  const Tag = as;
  const animate = { y: '0%' };
  return (
    <Tag className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <span className="line-mask" key={line} aria-hidden="true">
          <motion.span
            className="line"
            initial={{ y: '108%' }}
            {...(inView
              ? { whileInView: animate, viewport: { once: true, amount: 0.6 } }
              : { animate })}
            transition={{ duration: 1, delay: (inView ? 0 : enter) + delay + i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* Rideau de transition entre les pages : deux panneaux (bleu roi puis encre)
   montent pour couvrir l'ancienne page, puis se retirent vers le haut sur la nouvelle,
   avec le nom de la page au centre. Masqué si l'utilisateur réduit les animations. */
const CURTAIN = [
  { className: 'curtain-panel curtain-ink', delayIn: 0, delayOut: 0.08 },
  { className: 'curtain-panel curtain-royal', delayIn: 0.08, delayOut: 0 },
];

function Curtain({ label }) {
  return (
    <div className="curtain" aria-hidden="true">
      {CURTAIN.map(({ className, delayIn, delayOut }) => (
        <motion.div
          key={className}
          className={className}
          initial={{ y: '0%' }}
          animate={{ y: '-100%', transition: { duration: 0.75, delay: 0.25 + delayOut, ease: [0.76, 0, 0.24, 1] } }}
          exit={{ y: ['100%', '0%'], transition: { duration: 0.55, delay: delayIn, ease: [0.76, 0, 0.24, 1] } }}
        />
      ))}
      <motion.span
        className="curtain-label"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -40, transition: { duration: 0.4, delay: 0.2, ease: EASE } }}
        exit={{ opacity: 0 }}
      >
        {label}
      </motion.span>
    </div>
  );
}

/* Enveloppe de chaque page : rideau de transition, retour en haut, titre d'onglet. */
export function Page({ title, children, className }) {
  const [enter] = useState(() => (firstPage ? 0 : 0.55));
  useEffect(() => {
    firstPage = false;
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title
      ? `${title} | Borel Tiefoue`
      : 'Borel Tiefoue, développeur front-end et designer UI';
  }, [title]);

  return (
    <motion.main id="main" className={className} exit={{ opacity: 1 }}>
      <Curtain label={title || 'Accueil'} />
      <EnterDelay.Provider value={enter}>{children}</EnterDelay.Provider>
    </motion.main>
  );
}
