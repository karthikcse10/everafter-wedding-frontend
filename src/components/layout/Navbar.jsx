import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import useScrolled from '../../hooks/useScrolled.js';
import { BRAND, NAV_LINKS } from '../../data/siteData.js';
import './Navbar.css';

export default function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isLoginPage = pathname === '/login' || pathname.startsWith('/login/');

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--solid' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label={`${BRAND.name} home`}>
          <span className="brand-mark">♥</span>
          <span className="brand-name">{BRAND.name}</span>
        </Link>

        {isLoginPage ? (
          <Link to="/" className="btn btn-gold login-back">Back to site</Link>
        ) : (
          <>
            <nav className="nav-desktop" aria-label="Primary">
              {NAV_LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <Link to="/login" className="btn btn-gold nav-login">Login</Link>

            <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
              <span /><span /><span />
            </button>
          </>
        )}
      </div>

      <AnimatePresence>
        {!isLoginPage && open && (
          <motion.nav className="nav-mobile" initial={{ opacity: 0, height: 0, y: -6 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -4 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/login" className="btn btn-gold btn-block">Login</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
