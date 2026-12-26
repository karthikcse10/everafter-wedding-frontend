import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { addCustomerBooking, getCustomerRecord, removeCustomerBooking, updateCustomerBooking } from '../utils/customerData.js';
import { getCustomerVendorBookings } from '../utils/vendorBookingData.js';
import './CustomerDashboard.css';

const emptyBooking = { couple: '', weddingDate: '', venue: '', packageName: '', guests: '', amount: '' };

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem('everafter-customer-email');
  const [record, setRecord] = useState(() => email ? getCustomerRecord(email) : null);
  const [booking, setBooking] = useState(emptyBooking);
  const [message, setMessage] = useState('');
  const [editingBookingId, setEditingBookingId] = useState(null);
  const myVendorBookings = email ? getCustomerVendorBookings(email) : [];
  const customerBookings = record?.bookings || [];

  useEffect(() => {
    if (!email) return undefined;
    const refreshRecord = () => {
      const latest = getCustomerRecord(email);
      if (latest) setRecord(latest);
    };
    window.addEventListener('storage', refreshRecord);
    window.addEventListener('everafter-customer-bookings-updated', refreshRecord);
    window.addEventListener('everafter-vendor-bookings-updated', refreshRecord);
    return () => {
      window.removeEventListener('storage', refreshRecord);
      window.removeEventListener('everafter-customer-bookings-updated', refreshRecord);
      window.removeEventListener('everafter-vendor-bookings-updated', refreshRecord);
    };
  }, [email]);

  if (!email || !record) return <Navigate to="/login/customer" replace />;

  const update = (event) => setBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const updated = editingBookingId
      ? updateCustomerBooking(email, editingBookingId, booking)
      : addCustomerBooking(email, booking);
    setRecord(updated);
    setBooking(emptyBooking);
    setEditingBookingId(null);
    setMessage(editingBookingId ? 'Your booking request has been updated.' : 'Your booking request has been saved.');
  };
  const cancelBooking = (bookingId) => {
    const updated = removeCustomerBooking(email, bookingId);
    if (updated) {
      setRecord(updated);
      if (editingBookingId === bookingId) {
        setEditingBookingId(null);
        setBooking(emptyBooking);
      }
      setMessage('Your booking request has been cancelled.');
    }
  };
  const editBooking = (item) => {
    setEditingBookingId(item.id);
    setBooking(Object.fromEntries(Object.keys(emptyBooking).map((field) => [field, item[field] ?? ''])));
    setMessage('');
  };
  const logout = () => {
    sessionStorage.removeItem('everafter-customer-email');
    navigate('/login/customer');
  };

  return (
    <section className="customer-dashboard">
      <div className="container customer-dashboard-inner">
        <header className="customer-dashboard-heading">
          <div>
            <span className="eyebrow">Your EverAfter space</span>
            <h1>Welcome back <span>💛</span></h1>
            <p>Plan your celebration and keep all your booking details together.</p>
          </div>
          <button className="btn customer-logout" type="button" onClick={logout}>Log out</button>
        </header>

        <div className="customer-account-card">
          <span className="customer-avatar">💌</span>
          <div><span className="customer-card-label">Signed in as</span><strong>{email}</strong></div>
          <span className="customer-account-badge">Customer account</span>
        </div>

        {myVendorBookings.length > 0 && (
          <section className="customer-my-vendor-bookings">
            <div className="customer-vendor-heading customer-vendor-list-heading">
              <div><span className="eyebrow">Vendor requests</span><h2>Your vendor bookings</h2></div>
              <span className="customer-vendor-count">{myVendorBookings.length}</span>
            </div>
            <div className="customer-vendor-booking-list">
              {[...myVendorBookings].reverse().map((item) => (
                <article key={item.id}>
                  <div><strong>{item.vendorName}</strong><span>{item.status}</span></div>
                  <p>{item.vendorCategory} · {item.coupleName} · {item.eventDate} at {item.eventTime}</p>
                  <small>📍 {item.location} · ₹{Number(item.vendorAmount ?? item.amount ?? 0).toLocaleString('en-IN')}</small>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="customer-dashboard-grid">
          <section className="customer-booking-panel">
            <span className="eyebrow">Start planning</span>
            <h2>{editingBookingId ? 'Update your celebration' : 'Book your celebration'}</h2>
            <p>Share a few details and our team can help you plan the day.</p>
            {message && <div className="customer-booking-success" role="status">{message}</div>}
            <form className="customer-booking-form" onSubmit={submit}>
              <label>Couple’s names<input name="couple" value={booking.couple} onChange={update} placeholder="e.g. Anya & Rohan" required /></label>
              <label>Wedding date<input name="weddingDate" type="date" value={booking.weddingDate} onChange={update} required /></label>
              <label>Venue or city<input name="venue" value={booking.venue} onChange={update} placeholder="Where would you like to celebrate?" required /></label>
              <label>Package<select name="packageName" value={booking.packageName} onChange={update} required><option value="" disabled>Select a package</option><option>Intimate Moments</option><option>EverAfter Classic</option><option>Grand Celebration</option><option>Custom Package</option></select></label>
              <label>Expected guests<input name="guests" type="number" min="1" value={booking.guests} onChange={update} placeholder="Guest count" required /></label>
              <label>Total price (₹)<input name="amount" type="number" min="0" step="0.01" value={booking.amount} onChange={update} placeholder="Enter total price" required /></label>
              <button className="btn btn-block customer-book-btn" type="submit">{editingBookingId ? 'Save booking update' : 'Submit booking request'}</button>
              {editingBookingId && <button className="btn customer-edit-cancel" type="button" onClick={() => { setEditingBookingId(null); setBooking(emptyBooking); }}>Stop editing</button>}
            </form>
          </section>

          <section className="customer-bookings-panel">
            <div className="customer-bookings-heading"><div><span className="eyebrow">Your plans</span><h2>Your bookings</h2></div><span className="customer-booking-count">{customerBookings.length}</span></div>
            {customerBookings.length === 0 ? (
              <div className="customer-empty-bookings"><span>🌿</span><strong>Your celebration starts here</strong><p>Submit a booking request and its details will appear here.</p></div>
            ) : (
              <div className="customer-booking-list">
                {customerBookings.map((customerBooking) => (
                  <article className="customer-booking-item" key={customerBooking.id}>
                    <div className="customer-booking-item-top"><strong>{customerBooking.couple}</strong><span>{customerBooking.status || 'Request received'}</span></div>
                    <p>{customerBooking.weddingDate} <span>·</span> {customerBooking.venue}</p>
                    <div className="customer-booking-item-meta"><span>{customerBooking.packageName}</span><span>{customerBooking.guests} guests</span><strong>Total price: ₹{Number(customerBooking.amount || 0).toLocaleString('en-IN')}</strong></div>
                    <div className="customer-booking-actions">
                      <button className="btn customer-edit-booking" type="button" onClick={() => editBooking(customerBooking)}>Update</button>
                      <button className="btn customer-cancel-booking" type="button" onClick={() => cancelBooking(customerBooking.id)}>Delete booking</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}

