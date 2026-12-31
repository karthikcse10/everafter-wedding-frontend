import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROLE_CONFIG } from '../../components/auth/roleConfig.js';
import { adminLogin } from '../../service/ApiService.js';
import { getCustomerRecord, saveCustomerRecord } from '../../utils/customerData.js';
import { authenticateVendor, getVendorRecords, saveVendorRecord } from '../../utils/vendorData.js';
import { authenticateStaff, getStaffRecords, saveStaffRecord } from '../../utils/staffData.js';
import './RoleLogin.css';

export default function RoleLogin() {
  const { role } = useParams();
  const navigate = useNavigate();
  const cfg = ROLE_CONFIG[role];

  const [values, setValues] = useState({});
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState('idle');
  const [customerOtp, setCustomerOtp] = useState(null);
  const [otpNotice, setOtpNotice] = useState('');
  const [vendorMode, setVendorMode] = useState(() => getVendorRecords().length === 0 ? 'register' : 'login');
  const [staffMode, setStaffMode] = useState(() => getStaffRecords().length === 0 ? 'register' : 'login');

  if (role === 'staff' && localStorage.getItem('everafter-staff-email')) {
    return <Navigate to="/staff-dashboard" replace />;
  }

  if (!cfg) return <Navigate to="/login" replace />;
  if (role === 'vendor' && localStorage.getItem('everafter-vendor-email')) {
    return <Navigate to="/vendor-dashboard" replace />;
  }
  if (role === 'customer' && localStorage.getItem('everafter-customer-email')) {
    return <Navigate to="/customer-dashboard" replace />;
  }

  const update = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const submit = (e) => {
    e.preventDefault();
    if (role === 'customer') {
      const email = (values.email || '').trim().toLowerCase();
      if (customerOtp === null) {
        if (getCustomerRecord(email)) {
          localStorage.setItem('everafter-customer-email', String(email || "").trim().toLowerCase());
          navigate('/customer-dashboard');
          return;
        }
        const generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
        setCustomerOtp(generatedOtp);
        setOtpNotice(`Demo OTP for ${email}: ${generatedOtp}`);
        setStatus('idle');
        return;
      }
      if (values.otp !== customerOtp) {
        setStatus('error');
        return;
      }
      saveCustomerRecord({ email, bookings: [] });
      localStorage.setItem('everafter-customer-email', String(email || "").trim().toLowerCase());
      navigate('/customer-dashboard');
      return;
    }
    if (role === 'admin') {
      const u = (values.username || '').trim();
      const pw = values.password || '';
      try {
        const admin = adminLogin(u, pw);
        if (admin) {
          localStorage.setItem('everafter-admin-authenticated', 'true');
          navigate('/admin-dashboard');
          return;
        }
      } catch {
        // Fall through to credential check below.
      }
      if (u === 'admin' && pw === 'admin@123') {
        localStorage.setItem('everafter-admin-authenticated', 'true');
        navigate('/admin-dashboard');
        return;
      }
      setStatus('error');
      return;
    }
    if (role === 'vendor') {
      if (vendorMode === 'register') {
        if (values.password !== values.confirmPassword) {
          setStatus('error');
          return;
        }
        const vendor = saveVendorRecord({
          ownerName: values.ownerName.trim(),
          businessName: values.businessName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          category: values.category,
          city: values.city.trim(),
          password: values.password,
        });
        localStorage.setItem('everafter-vendor-email', String(vendor.email || "").trim().toLowerCase());
        navigate('/vendor-dashboard');
        return;
      }
      const vendor = authenticateVendor(values.vendorId || values.email, values.password);
      if (!vendor) {
        setStatus('error');
        return;
      }
      localStorage.setItem('everafter-vendor-email', String(vendor.email || "").trim().toLowerCase());
      navigate('/vendor-dashboard');
      return;
    }
    if (role === 'staff') {
      if (staffMode === 'register') {
        if (values.password !== values.confirmPassword) {
          setStatus('error');
          return;
        }
        const staff = saveStaffRecord({
          name: (values.name || '').trim(),
          email: (values.email || '').trim(),
          password: values.password,
        });
        localStorage.setItem('everafter-staff-email', String(staff.email || "").trim().toLowerCase());
        navigate('/staff-dashboard');
        return;
      }
      const staff = authenticateStaff(values.email, values.password);
      if (!staff) {
        setStatus('error');
        return;
      }
      localStorage.setItem('everafter-staff-email', String(staff.email || "").trim().toLowerCase());
      navigate('/staff-dashboard');
      return;
    }
    setStatus('loading');
    // Replace with API call: POST /api/auth/login { role, ...values }
    setTimeout(() => setStatus('done'), 900);
  };

  const form = (
    <motion.div className="login-form-wrap" key={role} initial={{ opacity: 0, x: cfg.layout === 'split-right' ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
      <Link to="/login" className="back-link">← Choose another role</Link>
      <span className="eyebrow" style={{ color: cfg.accent }}>{role} login</span>
      <h2>{cfg.title}</h2>
      <p className="login-sub">{cfg.subtitle}</p>

      {status === 'done' && (
        <div className="form-success" role="status">
          Demo mode: credentials captured for the {role} portal. Connect this form to your authentication API to continue.
        </div>
      )}
      {status === 'error' && (
        <div className="form-error" role="alert">
          {role === 'customer'
            ? 'That OTP is incorrect. Please try again.'
            : role === 'staff'
              ? 'Please check your staff details and password.'
            : role === 'admin'
              ? 'Incorrect admin username or password. Please try again.'
            : role === 'vendor' && vendorMode === 'register'
              ? 'Please check the password and confirm password fields.'
              : 'Incorrect Vendor ID, email or password. Please try again.'}
        </div>
      )}
      {otpNotice && <div className="form-success" role="status">{otpNotice}</div>}

      <form onSubmit={submit} style={{ '--accent': cfg.accent }}>
        {role === 'staff' && staffMode === 'register' ? (
          <>
            <div className="field"><label htmlFor="staff-name">Staff name</label><input id="staff-name" name="name" type="text" required placeholder="Full name" value={values.name || ''} onChange={update} /></div>
            <div className="field"><label htmlFor="staff-email">Email address</label><input id="staff-email" name="email" type="email" required placeholder="you@everafter.com" value={values.email || ''} onChange={update} /></div>
            <div className="field pw"><label htmlFor="staff-password">Create password</label><div className="pw"><input id="staff-password" name="password" type={show ? 'text' : 'password'} required placeholder="Create a password" value={values.password || ''} onChange={update} autoComplete="new-password" /><button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></div></div>
            <div className="field"><label htmlFor="staff-confirmPassword">Confirm password</label><input id="staff-confirmPassword" name="confirmPassword" type={show ? 'text' : 'password'} required placeholder="Repeat your password" value={values.confirmPassword || ''} onChange={update} autoComplete="new-password" /></div>
          </>
        ) : role === 'staff' ? (
          <>
            <div className="field"><label htmlFor="staff-login-email">Email address</label><input id="staff-login-email" name="email" type="email" required placeholder="you@everafter.com" value={values.email || ''} onChange={update} /></div>
            <div className="field pw"><label htmlFor="staff-login-password">Password</label><div className="pw"><input id="staff-login-password" name="password" type={show ? 'text' : 'password'} required placeholder="Enter your password" value={values.password || ''} onChange={update} autoComplete="current-password" /><button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></div></div>
          </>
        ) : role === 'vendor' && vendorMode === 'register' ? (
          <>
            <div className="field"><label htmlFor="vendor-ownerName">Your name</label><input id="vendor-ownerName" name="ownerName" type="text" required placeholder="Full name" value={values.ownerName || ''} onChange={update} /></div>
            <div className="field"><label htmlFor="vendor-businessName">Business name</label><input id="vendor-businessName" name="businessName" type="text" required placeholder="Business or studio name" value={values.businessName || ''} onChange={update} /></div>
            <div className="field"><label htmlFor="vendor-email">Email address</label><input id="vendor-email" name="email" type="email" required placeholder="you@business.com" value={values.email || ''} onChange={update} /></div>
            <div className="field"><label htmlFor="vendor-phone">Phone number</label><input id="vendor-phone" name="phone" type="tel" required placeholder="+91 98765 43210" value={values.phone || ''} onChange={update} /></div>
            <div className="field"><label htmlFor="vendor-category">Service category</label><select id="vendor-category" name="category" required value={values.category || ''} onChange={update}><option value="" disabled>Select...</option>{['Decor and Floral','Catering','Photography','Music and Entertainment','Transport','Makeup and Styling','Other'].map((option) => <option key={option}>{option}</option>)}</select></div>
            <div className="field"><label htmlFor="vendor-city">City</label><input id="vendor-city" name="city" type="text" required placeholder="Your service city" value={values.city || ''} onChange={update} /></div>
            <div className="field pw"><label htmlFor="vendor-password">Create password</label><div className="pw"><input id="vendor-password" name="password" type={show ? 'text' : 'password'} required placeholder="Create a password" value={values.password || ''} onChange={update} autoComplete="new-password" /><button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></div></div>
            <div className="field"><label htmlFor="vendor-confirmPassword">Confirm password</label><input id="vendor-confirmPassword" name="confirmPassword" type={show ? 'text' : 'password'} required placeholder="Repeat your password" value={values.confirmPassword || ''} onChange={update} autoComplete="new-password" /></div>
          </>
        ) : role === 'vendor' ? (
          <>
            <div className="field"><label htmlFor="vendor-id">Vendor ID or email</label><input id="vendor-id" name="vendorId" type="text" required placeholder="VND-1024 or you@business.com" value={values.vendorId || ''} onChange={update} /></div>
            <div className="field pw"><label htmlFor="vendor-login-password">Password</label><div className="pw"><input id="vendor-login-password" name="password" type={show ? 'text' : 'password'} required placeholder="Enter your password" value={values.password || ''} onChange={update} autoComplete="current-password" /><button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></div></div>
          </>
        ) : cfg.fields.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={`${role}-${f.name}`}>{f.label}</label>
            {f.type === 'select' ? (
              <select id={`${role}-${f.name}`} name={f.name} required={f.required} value={values[f.name] || ''} onChange={update}>
                <option value="" disabled>Select...</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === 'password' ? (
              <div className="pw">
                <input id={`${role}-${f.name}`} name={f.name} type={show ? 'text' : 'password'} required={f.required} placeholder={f.placeholder} value={values[f.name] || ''} onChange={update} autoComplete="current-password" />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
              </div>
            ) : (
              <input id={`${role}-${f.name}`} name={f.name} type={f.type} required={f.required} placeholder={f.placeholder} maxLength={f.maxLength} inputMode={f.inputMode} value={values[f.name] || ''} onChange={update} />
            )}
          </div>
        ))}
        {role === 'customer' && customerOtp !== null && (
          <div className="field">
            <label htmlFor="customer-otp">4-digit OTP</label>
            <input id="customer-otp" name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={4} pattern="[0-9]{4}" placeholder="Enter the 4-digit OTP" required value={values.otp || ''} onChange={update} />
          </div>
        )}

        <div className="login-meta">
          {cfg.remember ? (
            <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          ) : <span />}
          {role === 'vendor' && (
            <button type="button" className="small-link" onClick={() => { setVendorMode((mode) => mode === 'register' ? 'login' : 'register'); setStatus('idle'); setValues({}); }}>
              {vendorMode === 'register' ? 'Already registered? Sign in' : 'New vendor? Register'}
            </button>
          )}
          {role === 'staff' && (
            <button type="button" className="small-link" onClick={() => { setStaffMode((mode) => mode === 'register' ? 'login' : 'register'); setStatus('idle'); setValues({}); }}>
              {staffMode === 'register' ? 'Already registered? Sign in' : 'New staff? Register'}
            </button>
          )}
          {cfg.links.map((l) => <Link key={l.label} to={l.to} className="small-link">{l.label}</Link>)}
        </div>

        <button type="submit" className="btn btn-block login-btn" style={{ background: cfg.accent, color: '#fff' }} disabled={status === 'loading'}>
          {status === 'loading'
            ? 'Signing in...'
            : role === 'customer' && customerOtp !== null
              ? 'Verify OTP'
              : role === 'staff' && staffMode === 'register'
                ? 'Register Staff'
              : role === 'staff'
                ? 'Sign in to Staff Portal'
              : role === 'vendor' && vendorMode === 'register'
                ? 'Register Vendor'
                : role === 'vendor'
                  ? 'Sign in to Vendor Studio'
                  : cfg.cta}
        </button>
      </form>

      {cfg.notice && <p className="login-notice">{cfg.notice}</p>}
      {cfg.footer && <p className="login-footer">{cfg.footer.text} <Link to={cfg.footer.to} style={{ color: cfg.accent }}>{cfg.footer.label}</Link></p>}
    </motion.div>
  );

  const panel = (
    <div className="login-panel" style={{ background: cfg.gradient, color: cfg.layout === 'centered' ? 'var(--forest-dark)' : '#fff' }}>
      <span className="panel-icon">{cfg.icon}</span>
      <h3 style={{ color: 'inherit' }}>{cfg.title}</h3>
      <ul>
        {cfg.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
    </div>
  );

  return (
    <section className={`login-page login-${cfg.layout}`}>
      <div className="login-shell">
        {cfg.layout === 'split-right' ? <>{form}{panel}</> : <>{panel}{form}</>}
      </div>
    </section>
  );
}
