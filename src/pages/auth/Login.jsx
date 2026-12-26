import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROLES } from '../../data/siteData.js';
import './Login.css';

export default function Login() {
  return (
    <section className="role-page">
      <div className="container">
        <motion.div className="role-head" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <span className="eyebrow">Welcome Back</span>
          <h1>Choose how you would like to sign in</h1>
          <div className="divider" />
          <p>Select your role to continue to your personalised EverAfter workspace.</p>
        </motion.div>

        <div className="grid grid-4 role-grid">
          {ROLES.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: 0.04 + i * 0.03 }} whileHover={{ y: -3 }}>
              <Link to={`/login/${r.id}`} className="role-card" style={{ '--accent': r.accent }}>
                <span className="role-icon">{r.icon}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="role-go">Continue as {r.title} →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
