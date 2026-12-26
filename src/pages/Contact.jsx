import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import useBooking from '../hooks/useBooking.jsx';
import { BRAND, IMAGES } from '../data/siteData.js';
import { addInquiry, deleteInquiry, getInquiries } from '../service/ApiService.js';
import './Contact.css';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

const INFO = [
  { icon: '📍', title: 'Visit Our Studio', lines: [BRAND.address] },
  { icon: '📞', title: 'Call Us', lines: [BRAND.phone, 'Mon to Sat, 9:30 AM to 7:00 PM'] },
  { icon: '✉️', title: 'Email Us', lines: [BRAND.email, 'We reply within 24 hours'] },
];

export default function Contact() {
  const { openBooking } = useBooking();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General question', message: '' });
  const [messages, setMessages] = useState([]);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 3000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    const refreshMessages = () => {
      if (submittedEmail) {
        setMessages(getInquiries().filter((item) => String(item.email || '').trim().toLowerCase() === submittedEmail));
      }
    };
    window.addEventListener('everafter-inquiries-updated', refreshMessages);
    return () => window.removeEventListener('everafter-inquiries-updated', refreshMessages);
  }, [submittedEmail]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    try {
      const email = form.email.trim().toLowerCase();
      addInquiry(form);
      setSubmittedEmail(email);
      setMessages(getInquiries().filter((item) => String(item.email || '').trim().toLowerCase() === email));
      setNotice('Your message has been sent.');
      setForm({ name: '', email: '', phone: '', subject: 'General question', message: '' });
    } catch {
      setNotice('We could not send your message. Please try again.');
    }
  };

  const deleteMessage = (id) => {
    try {
      if (deleteInquiry(id)) {
        setMessages(getInquiries().filter((item) => String(item.email || '').trim().toLowerCase() === submittedEmail));
        setNotice('Message deleted.');
      }
    } catch {
      setNotice('We could not delete your message. Please try again.');
    }
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Let us talk about your day" subtitle="Tell us your ideas, big or small. We would love to hear your story." image={IMAGES.about} />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {INFO.map((c, i) => (
              <motion.div key={c.title} className="card info-card" {...fade} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>
                <span className="info-icon">{c.icon}</span>
                <h3>{c.title}</h3>
                {c.lines.map((l) => <p key={l}>{l}</p>)}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container contact-grid">
          <motion.div {...fade}>
            <span className="eyebrow">Send a Message</span>
            <h2>We would love to hear from you</h2>
            <div className="divider" />
            {notice && <div className="form-success" role="status">{notice}</div>}
            <form onSubmit={submit}>
              <div className="form-row">
                <div className="field"><label htmlFor="c-name">Name</label><input id="c-name" name="name" required value={form.name} onChange={update} placeholder="Your full name" /></div>
                <div className="field"><label htmlFor="c-phone">Phone</label><input id="c-phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91" /></div>
              </div>
              <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" /></div>
              <div className="field">
                <label htmlFor="c-subject">Subject</label>
                <select id="c-subject" name="subject" value={form.subject} onChange={update}>
                  <option>General question</option>
                  <option>Wedding planning</option>
                  <option>Vendor partnership</option>
                  <option>Careers</option>
                </select>
              </div>
              <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" required value={form.message} onChange={update} placeholder="How can we help?" /></div>
              <button className="btn btn-primary" type="submit">Send Message</button>
            </form>

            <section className="contact-messages" aria-labelledby="contact-messages-title">
              <div className="contact-messages-heading">
                <div>
                  <span className="eyebrow">Your submitted messages</span>
                  <h3 id="contact-messages-title">Your messages</h3>
                </div>
                <span className="contact-message-count">{messages.length}</span>
              </div>
              {messages.length === 0 ? (
                <p className="contact-messages-empty">Messages you send will appear here.</p>
              ) : (
                <div className="contact-message-list">
                  {messages.map((item) => (
                    <article className="contact-message-card" key={item.id}>
                      <div className="contact-message-top">
                        <div>
                          <h4>{item.subject}</h4>
                          <span className="contact-message-date">
                            {new Date(item.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                          </span>
                        </div>
                        <button className="contact-message-delete" type="button" onClick={() => deleteMessage(item.id)} aria-label={`Delete message: ${item.subject}`}>
                          Delete
                        </button>
                      </div>
                      <p className="contact-message-body">{item.message}</p>
                      <div className="contact-message-details">
                        <span>{item.name}</span>
                        <a href={`mailto:${item.email}`}>{item.email}</a>
                        {item.phone && <a href={`tel:${item.phone.replace(/\s/g, '')}`}>{item.phone}</a>}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </motion.div>

          <motion.aside {...fade} className="contact-side">
            <div className="map-card">
              <iframe
                title="EverAfter studio location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.68%2C11.32%2C77.76%2C11.38&layer=mapnik"
                loading="lazy"
              />
            </div>
            <section className="contact-story-card" aria-labelledby="contact-story-title">
              <span className="eyebrow">Planning together</span>
              <h3 id="contact-story-title">Every celebration begins with a conversation.</h3>
              <p>Share a few details and our team can guide you toward the right next steps.</p>
              <ul>
                <li><span>01</span><div><strong>Your plans</strong><small>Date, location and guest count</small></div></li>
                <li><span>02</span><div><strong>Your priorities</strong><small>Traditions, ideas and must-have moments</small></div></li>
                <li><span>03</span><div><strong>Your next steps</strong><small>Planning support that fits your celebration</small></div></li>
              </ul>
            </section>
          </motion.aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Planning Together" title="A few details help us get started" text="When you contact us, sharing a little about your plans helps our team understand what kind of support would be useful." />
          <div className="grid grid-3">
            {[
              { title: 'Your date and location', text: 'If you have them in mind, share your preferred date and venue or city.' },
              { title: 'Your celebration', text: 'Tell us about the events you are planning, your guest count and any important traditions.' },
              { title: 'What you need help with', text: 'Let us know whether you are looking for complete planning or support with selected services.' },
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
    </>
  );
}
