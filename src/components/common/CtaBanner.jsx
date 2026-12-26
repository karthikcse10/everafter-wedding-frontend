import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IMAGES } from '../../data/siteData.js';
import './CtaBanner.css';

export default function CtaBanner({ onInquire }) {
  return (
    <section className="cta-banner" style={{ backgroundImage: `linear-gradient(rgba(20,34,26,.7), rgba(20,34,26,.78)), url(${IMAGES.cta})` }}>
      <motion.div className="container" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <span className="eyebrow" style={{ color: 'var(--gold-light)' }}>Let us begin</span>
        <h2>Ready to plan the wedding of your dreams?</h2>
        <p>Book a complimentary consultation and let us craft a celebration as unique as your love story.</p>
        <div className="cta-actions">
          <button className="btn btn-gold" onClick={onInquire}>Book an Inquiry</button>
          <Link to="/packages" className="btn btn-light">View Packages</Link>
        </div>
      </motion.div>
    </section>
  );
}
