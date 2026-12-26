import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useLockBody from '../../hooks/useLockBody.js';
import './Lightbox.css';

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && index >= 0;
  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onClose, onChange]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div className="lb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Image viewer">
          <button className="lb-btn lb-close" onClick={onClose} aria-label="Close">✕</button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }} aria-label="Previous">‹</button>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }} aria-label="Next">›</button>
          <motion.figure key={item.id} className="lb-figure" initial={{ opacity: 0, scale: 0.97, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.title} />
            <figcaption>
              <strong>{item.title}</strong>
              <span>{item.cat} · {index + 1} / {items.length}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
