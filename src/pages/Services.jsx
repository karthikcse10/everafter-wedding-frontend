import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CtaBanner from '../components/common/CtaBanner.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { FAQS, IMAGES, PROCESS, SERVICES } from '../data/siteData.js';
import './Services.css';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

export default function Services() {
  const { openBooking } = useBooking();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <PageHero eyebrow="Our Services" title="Everything your wedding needs" subtitle="From the first idea to the final farewell, we cover every detail so you can simply enjoy the celebration." image={IMAGES.about} />

      <section className="section">
        <div className="container">
          <div className="grid grid-2 svc-grid">
            {SERVICES.map((s, i) => (
              <motion.article key={s.title} className="card svc" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.07 }} whileHover={{ y: -3 }}>
                <div className="svc-head">
                  <span className="svc-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.text}</p>
                <ul className="svc-points">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <button className="btn btn-outline" onClick={() => openBooking()}>Enquire About This</button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="Our Process" title="A calm, clear path to your big day" />
          <div className="grid grid-4">
            {PROCESS.map((p, i) => (
              <motion.div key={p.step} className="card step" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading eyebrow="The Details Matter" title="Support at every stage of the celebration" text="Our team keeps the practical details connected, from early decisions to the final guest departure." />
          <div className="grid grid-4">
            {[
              { step: '01', title: 'Before the day', text: 'Confirm plans, suppliers, timings and family requirements together.' },
              { step: '02', title: 'Set-up', text: 'Coordinate venue access, decor installation and final checks.' },
              { step: '03', title: 'During events', text: 'Guide the schedule and stay available to families and guests.' },
              { step: '04', title: 'After the event', text: 'Help bring the celebration to a smooth and thoughtful close.' },
            ].map((item, i) => (
              <motion.article key={item.title} className="card step" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          {FAQS.map((f, i) => (
            <div key={f.q} className={`faq ${openFaq === i ? 'open' : ''}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                <span>{f.q}</span><b>{openFaq === i ? '−' : '+'}</b>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner onInquire={() => openBooking()} />
    </>
  );
}
