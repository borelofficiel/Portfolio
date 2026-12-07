import React, { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import './Lightbox.css';

/* Visionneuse plein écran basée sur <dialog> (focus, Échap et arrière-plan inerte gérés par le navigateur).
   index = null quand elle est fermée. */
export default function Lightbox({ images, title, index, onChange, onClose }) {
  const ref = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = useCallback(
    (delta) => onChange((index + delta + images.length) % images.length),
    [index, images.length, onChange]
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`${title}, captures d'écran`}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && (
        <div className="lightbox-inner">
          <div className="lightbox-bar">
            <p>
              {title} <span className="muted">{index + 1} sur {images.length}</span>
            </p>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
              <X weight="bold" />
            </button>
          </div>

          <div className="lightbox-stage">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={images[index]}
                src={images[index]}
                alt={`${title}, capture ${index + 1}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              />
            </AnimatePresence>
          </div>

          {images.length > 1 && (
            <div className="lightbox-nav">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Capture précédente">
                <CaretLeft weight="bold" />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Capture suivante">
                <CaretRight weight="bold" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
