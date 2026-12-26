import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useBooking from '../../hooks/useBooking.jsx';
import useLockBody from '../../hooks/useLockBody.js';
import { PACKAGES } from '../../data/siteData.js';
import { addInquiry } from '../../service/ApiService.js';
import './BookingModal.css';

const EMPTY = { name: '', email: '', phone: '', date: '', guests: '', packageId: '', message: '' };

export default function BookingModal() {
  const { open, packageId, closeBooking } = useBooking();
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  useLockBody(open);

  useEffect(() => {
    if (open) {
      setSent(false);
      setSubmitError('');
      setForm({ ...EMPTY, packageId });
    }
  }, [open, packageId]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeBooking();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeBooking]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const selectedPackage = PACKAGES.find((item) => String(item.id) === String(form.packageId));
    const details = [
      `Wedding date: ${form.date}`,
      `Expected guests: ${form.guests || 'Not specified'}`,
      `Package: ${selectedPackage?.name || 'Not sure yet'}`,
      form.message.trim() ? `Vision: ${form.message.trim()}` : '',
    ].filter(Boolean).join('\n');

    try {
      const saved = addInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: 'Wedding booking inquiry',
        message: details,
      });
      if (!saved) throw new Error('Inquiry was not saved.');
      setSubmitError('');
      setSent(true);
    } catch {
      setSubmitError('We could not send your inquiry. Please try again in a moment.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} onClick={closeBooking}>
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Booking inquiry"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 190, mass: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={closeBooking} aria-label="Close">✕</button>
            <span className="eyebrow">Booking Inquiry</span>
            <h3>Let us plan your big day</h3>
            <p className="modal-sub">Share a few details and our planners will reach out within 24 hours.</p>

            {sent ? (
              <div className="modal-done">
                <div className="modal-done-icon">✓</div>
                <h4>Thank you, {form.name.split(' ')[0] || 'friend'}!</h4>
                <p>Your inquiry has been received. We will contact you at {form.email || 'your email'} shortly.</p>
                <button className="btn btn-primary" onClick={closeBooking}>Close</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                {submitError && <div className="form-error" role="alert">{submitError}</div>}
                <div className="form-row">
                  <div className="field"><label htmlFor="bk-name">Full name</label><input id="bk-name" name="name" required value={form.name} onChange={update} placeholder="Your name" /></div>
                  <div className="field"><label htmlFor="bk-phone">Phone</label><input id="bk-phone" name="phone" type="tel" required value={form.phone} onChange={update} placeholder="+91" /></div>
                </div>
                <div className="field"><label htmlFor="bk-email">Email</label><input id="bk-email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" /></div>
                <div className="form-row">
                  <div className="field"><label htmlFor="bk-date">Wedding date</label><input id="bk-date" name="date" type="date" required value={form.date} onChange={update} /></div>
                  <div className="field"><label htmlFor="bk-guests">Expected guests</label><input id="bk-guests" name="guests" type="number" min="10" value={form.guests} onChange={update} placeholder="e.g. 300" /></div>
                </div>
                <div className="field">
                  <label htmlFor="bk-package">Package</label>
                  <select id="bk-package" name="packageId" value={form.packageId} onChange={update}>
                    <option value="">Not sure yet</option>
                    {PACKAGES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="field"><label htmlFor="bk-msg">Tell us about your vision</label><textarea id="bk-msg" name="message" value={form.message} onChange={update} placeholder="Theme, venue ideas, traditions..." /></div>
                <button className="btn btn-gold btn-block" type="submit">Send Inquiry</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
