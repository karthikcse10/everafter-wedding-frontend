import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../../data/siteData.js';
import './Footer.css';

export default function Footer({ hideExplore = false }) {
  return (
    <footer className="footer">
      <div className={`container footer-grid${hideExplore ? ' footer-grid-no-explore' : ''}`}>
        <div>
          <Link to="/" className="footer-brand">{BRAND.name}</Link>
          <p>{BRAND.tagline}. We design heartfelt celebrations rooted in your traditions and made unforgettable by the details.</p>
        </div>
        {!hideExplore && <div>
          <h4>Explore</h4>
          <ul>
            {NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </div>}
        <div>
          <h4>Portals</h4>
          <ul>
            <li><Link to="/login/admin">Admin</Link></li>
            <li><Link to="/login/customer">Customer</Link></li>
            <li><Link to="/login/vendor">Vendor</Link></li>
            <li><Link to="/login/staff">Staff</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>{BRAND.address}</li>
            <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            <li><a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND.name} Wedding Events. All rights reserved.</span>
        <span>Crafted with care in Tamil Nadu</span>
      </div>
    </footer>
  );
}
