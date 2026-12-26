import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <motion.div
      className={center ? 'center' : ''}
      style={{ maxWidth: 720, margin: center ? '0 auto 3.2rem' : '0 0 2.5rem' }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="divider" />
      {text && <p>{text}</p>}
    </motion.div>
  );
}
