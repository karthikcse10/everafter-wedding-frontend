import { motion } from 'framer-motion';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import CtaBanner from '../components/common/CtaBanner.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { IMAGES, STATS, TEAM, VALUES } from '../data/siteData.js';
import './About.css';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

const MILESTONES = [
  { year: '2014', text: 'EverAfter begins with a single garden wedding in Erode.' },
  { year: '2017', text: 'Expanded into full-service planning with an in-house design studio.' },
  { year: '2020', text: 'Introduced intimate micro-wedding collections and live-streamed ceremonies.' },
  { year: '2023', text: 'Crossed 500 weddings and built a network of 100+ trusted vendors.' },
  { year: '2026', text: 'Launching a digital portal for customers, vendors and staff.' },
];

export default function About() {
  const { openBooking } = useBooking();
  return (
    <>
      <PageHero eyebrow="About Us" title="The story behind EverAfter" subtitle="A team of planners, designers and storytellers who believe your wedding should feel unmistakably like you." image={IMAGES.story} />

      <section className="section">
        <div className="container split">
          <motion.div {...fade} className="about-img"><SmartImage src={IMAGES.story} alt="Couple at their wedding" /></motion.div>
          <motion.div {...fade}>
            <span className="eyebrow">Our Story</span>
            <h2>Built on love, polished by experience</h2>
            <div className="divider" />
            <p>EverAfter started in 2014 when our founder, Anitha, planned her sister's wedding in a family courtyard and discovered how deeply she loved turning emotion into design. Word spread quickly, and what began as a favour became a calling.</p>
            <p style={{ marginTop: '1rem' }}>Today we are a close-knit team that blends Tamil traditions with contemporary style. Whether it is an intimate ceremony or a four-day celebration, we bring the same calm, care and craftsmanship to every detail.</p>
          </motion.div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="grid grid-2 mv">
            <motion.div {...fade} className="mv-card"><h3>Our Mission</h3><p>To make wedding planning joyful, transparent and stress-free, so families can be fully present in the moments that matter most.</p></motion.div>
            <motion.div {...fade} className="mv-card"><h3>Our Vision</h3><p>To be the most trusted wedding partner in South India, known for natural elegance and heartfelt hospitality.</p></motion.div>
          </div>
          <div className="grid grid-4" style={{ marginTop: '3rem' }}>
            {STATS.map((s) => (
              <motion.div key={s.label} className="stat-dark" {...fade}><strong>{s.value}</strong><span>{s.label}</span></motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What We Stand For" title="Our core values" />
          <div className="grid grid-4">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} className="card value-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="value-num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="Our Journey" title="A decade of celebrations" />
          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <motion.div key={m.year} className={`tl-item ${i % 2 ? 'right' : ''}`} {...fade}>
                <div className="tl-card"><strong>{m.year}</strong><p>{m.text}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The People" title="Meet our leadership" />
          <div className="grid grid-3">
            {TEAM.map((m, i) => (
              <motion.div key={m.name} className="card team-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }} whileHover={{ y: -4 }}>
                <div className="team-img"><SmartImage src={m.img} alt={m.name} /></div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="The EverAfter Experience" title="Good planning should feel personal" text="We bring families, creative partners and practical details together so you can stay close to the moments that matter." />
          <div className="grid grid-3">
            {[
              { title: 'We listen first', text: 'Your story, priorities and family traditions guide every conversation and design decision.' },
              { title: 'We plan with care', text: 'Clear timelines and open conversations help everyone understand what comes next.' },
              { title: 'We stay by your side', text: 'Your planning team coordinates the details and supports your family through the celebration.' },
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
