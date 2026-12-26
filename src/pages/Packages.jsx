import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CtaBanner from '../components/common/CtaBanner.jsx';
import ComparisonTable from '../components/packages/ComparisonTable.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { FEATURE_LABELS, IMAGES, PACKAGES, formatINR } from '../data/siteData.js';
import './Packages.css';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

export default function Packages() {
  const { openBooking } = useBooking();
  const [selected, setSelected] = useState(PACKAGES.map((p) => p.id));

  const toggle = (id) =>
    setSelected((s) => {
      if (s.includes(id)) return s.length > 2 ? s.filter((x) => x !== id) : s;
      return [...s, id];
    });

  return (
    <>
      <PageHero eyebrow="Packages" title="Find your perfect package" subtitle="Transparent pricing, generous inclusions and the freedom to customise." image={IMAGES.hero} />

      <section className="section">
        <div className="container">
          <div className="grid grid-3 pkg-grid">
            {PACKAGES.map((p, i) => (
              <motion.div key={p.id} className={`card pkg ${p.featured ? 'pkg--featured' : ''}`} {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }} whileHover={{ y: -3 }}>
                {p.featured && <span className="pkg-ribbon">Most Popular</span>}
                <h3>{p.name}</h3>
                <p className="pkg-tag">{p.tag}</p>
                <div className="pkg-price">{formatINR(p.price)}<small>starting from</small></div>
                <ul>
                  {Object.entries(p.features).filter(([, v]) => v).slice(0, 7).map(([k, v]) => (
                    <li key={k}><b>{FEATURE_LABELS[k]}:</b> {v === true ? 'Included' : v}</li>
                  ))}
                </ul>
                <button className={`btn btn-block ${p.featured ? 'btn-gold' : 'btn-primary'}`} onClick={() => openBooking(p.id)}>Book This Package</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="Compare" title="Side-by-side comparison" text="Select at least two packages to compare the details that matter to you." />
          <div className="cmp-pick">
            {PACKAGES.map((p) => (
              <label key={p.id} className={selected.includes(p.id) ? 'on' : ''}>
                <input type="checkbox" checked={selected.includes(p.id)} onChange={() => toggle(p.id)} />
                {p.name}
              </label>
            ))}
          </div>
          <ComparisonTable selected={selected} onInquire={openBooking} />
          <p className="note center">All prices are indicative and exclude venue charges and applicable taxes. Final quotations are tailored to your requirements.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Flexible Planning" title="Shape the package around your day" text="Every celebration is different. Start with the level of support that suits you, then discuss the details with our planning team." />
          <div className="grid grid-3">
            {[
              { title: 'Choose your priorities', text: 'Tell us which parts matter most, from ceremony decor and food to photography and guest care.' },
              { title: 'Plan for your gathering', text: 'We consider the number of guests, event locations and the pace of your celebration.' },
              { title: 'Review the details', text: 'Your final proposal can outline inclusions, timings and costs for your family to review.' },
            ].map((item, i) => (
              <motion.article key={item.title} className="card value-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="value-num">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onInquire={() => openBooking()} />
    </>
  );
}
