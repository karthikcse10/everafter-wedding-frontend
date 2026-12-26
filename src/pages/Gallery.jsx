import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import CtaBanner from '../components/common/CtaBanner.jsx';
import Lightbox from '../components/gallery/Lightbox.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { GALLERY, GALLERY_CATEGORIES, IMAGES } from '../data/siteData.js';
import './Gallery.css';

export default function Gallery() {
  const { openBooking } = useBooking();
  const { pathname } = useLocation();
  const [cat, setCat] = useState('All');
  const [active, setActive] = useState(null);

  useEffect(() => setActive(null), [pathname]);

  const items = useMemo(() => (cat === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === cat)), [cat]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments worth remembering" subtitle="A glimpse into the celebrations we have had the honour of creating." image={IMAGES.cta} />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <motion.div layout className="masonry">
            <AnimatePresence mode="popLayout">
              {items.map((g, i) => (
                <motion.figure
                  layout
                  key={g.id}
                  className={`tile ${g.tall ? 'tall' : ''}`}
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97, y: 6 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActive(i)}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
                  role="button"
                  aria-label={`Open ${g.title}`}
                >
                  <SmartImage src={g.src} alt={g.title} />
                  <figcaption><strong>{g.title}</strong><span>{g.cat}</span></figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="Behind the Moments" title="A celebration is made of many little stories" text="The gallery holds more than beautiful settings. It reflects the feelings, people and thoughtful details that make each occasion memorable." />
          <div className="grid grid-3">
            {[
              { title: 'The traditions', text: 'Family blessings, familiar rituals and meaningful details carried with care.' },
              { title: 'The atmosphere', text: 'Seasonal flowers, warm light and welcoming spaces shaped around each couple.' },
              { title: 'The people', text: 'The laughter, embraces and quiet in-between moments shared by everyone.' },
            ].map((item, i) => (
              <motion.article key={item.title} className="card service-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={items} index={active} onClose={() => setActive(null)} onChange={setActive} />
      <CtaBanner onInquire={() => openBooking()} />
    </>
  );
}
