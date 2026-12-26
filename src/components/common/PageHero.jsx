import { motion } from 'framer-motion';
import './PageHero.css';

export default function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="page-hero" style={image ? { backgroundImage: `linear-gradient(rgba(20,34,26,.62), rgba(20,34,26,.72)), url(${image})` } : undefined}>
      <div className="container">
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          {eyebrow}
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
