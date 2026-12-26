import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeading from '../components/common/SectionHeading.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import CtaBanner from '../components/common/CtaBanner.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { GALLERY, IMAGES, PACKAGES, PROCESS, SERVICES, STATS, TESTIMONIALS, formatINR } from '../data/siteData.js';
import './Home.css';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

export default function Home() {
  const { openBooking } = useBooking();
  const [t, setT] = useState(0);

  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(16,28,21,.45), rgba(16,28,21,.7)), url(${IMAGES.hero})` }}>
        <div className="container hero-content">
          <motion.span className="eyebrow" style={{ color: 'var(--gold-light)' }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            Premium Wedding Planners
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            Where every love story<br />finds its perfect setting
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            Thoughtful planning, natural elegance and flawless execution for weddings that feel effortlessly yours.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <button className="btn btn-gold" onClick={() => openBooking()}>Book an Inquiry</button>
            <Link to="/gallery" className="btn btn-light">View Our Work</Link>
          </motion.div>
        </div>
        <div className="scroll-hint" aria-hidden="true"><span /></div>
      </section>

      <section className="stats">
        <div className="container grid grid-4">
          {STATS.map((s, i) => (
            <motion.div key={s.label} className="stat" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What We Do" title="Services crafted around you" text="Everything your celebration needs, brought together under one caring, detail-driven team." />
          <div className="grid grid-3">
            {SERVICES.slice(0, 6).map((s, i) => (
              <motion.article key={s.title} className="card service-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.07 }} whileHover={{ y: -3 }}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.article>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2.5rem' }}>
            <Link to="/services" className="btn btn-outline">Explore All Services</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <motion.div {...fade} className="split-img"><SmartImage src={IMAGES.about} alt="Elegant wedding table setting" /></motion.div>
          <motion.div {...fade}>
            <span className="eyebrow">Our Approach</span>
            <h2>Natural elegance, <em>thoughtfully planned</em></h2>
            <div className="divider" />
            <p>We believe the most beautiful weddings feel personal, warm and unhurried. Our designs lean on natural textures, seasonal blooms and soft light to create spaces where your guests feel instantly at home.</p>
            <ul className="tick-list">
              <li>Personalised concepts, never templates</li>
              <li>Transparent budgets with zero surprises</li>
              <li>A single point of contact from day one</li>
            </ul>
            <Link to="/about" className="btn btn-primary">Our Story</Link>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="How It Works" title="From hello to happily ever after" />
          <div className="grid grid-4">
            {PROCESS.map((p, i) => (
              <motion.div key={p.step} className="process" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="process-step">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading eyebrow="Portfolio" title="Moments we have created" />
          <div className="home-gallery">
            {GALLERY.slice(0, 4).map((g) => (
              <motion.div key={g.id} className="home-gallery-item" {...fade} whileHover={{ scale: 1.02 }}>
                <SmartImage src={g.src} alt={g.title} />
                <span>{g.title}</span>
              </motion.div>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2.5rem' }}>
            <Link to="/gallery" className="btn btn-light">Open Full Gallery</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Packages" title="Choose the celebration that fits" text="Three thoughtfully designed tiers, each fully customisable to your needs." />
          <div className="grid grid-3">
            {PACKAGES.map((p) => (
              <motion.div key={p.id} className={`card mini-pkg ${p.featured ? 'mini-pkg--featured' : ''}`} {...fade} whileHover={{ y: -3 }}>
                {p.featured && <span className="badge">Most Popular</span>}
                <h3>{p.name}</h3>
                <p>{p.tag}</p>
                <div className="mini-price">{formatINR(p.price)}<small> onwards</small></div>
                <button className="btn btn-outline btn-block" onClick={() => openBooking(p.id)}>Inquire Now</button>
              </motion.div>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2.5rem' }}>
            <Link to="/packages" className="btn btn-primary">Compare Packages</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container testimonial">
          <SectionHeading eyebrow="Kind Words" title="Love notes from our couples" />
            <motion.blockquote key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <p>“{TESTIMONIALS[t].text}”</p>
            <footer><strong>{TESTIMONIALS[t].name}</strong> · {TESTIMONIALS[t].place}</footer>
          </motion.blockquote>
          <div className="dots">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} className={i === t ? 'dot active' : 'dot'} onClick={() => setT(i)} aria-label={`Show testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Made for Your Story" title="Every celebration has its own rhythm" text="From the first family gathering to the final farewell, we shape each moment around the people and traditions that make your wedding yours." />
          <div className="grid grid-3">
            {[
              { title: 'Meaningful rituals', text: 'We make room for the customs, blessings and family moments that give your celebration its meaning.' },
              { title: 'A warm welcome', text: 'Thoughtful guest arrivals, clear guidance and comfortable spaces help everyone feel at home.' },
              { title: 'A day that flows', text: 'A considered schedule brings ceremonies, dining and celebrations together at an easy pace.' },
            ].map((item, i) => (
              <motion.article key={item.title} className="card service-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="eyebrow">0{i + 1}</span>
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
