import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getCustomerRecords, removeCustomerBooking, updateCustomerBooking } from '../utils/customerData.js';
import { getVendorBookingRecords, removeVendorBooking, updateVendorBooking } from '../utils/vendorBookingData.js';
import { getVendorRecords } from '../utils/vendorData.js';
import { getStaffRecords } from '../utils/staffData.js';
import { addStaffBooking, getStaffBookingRecords, removeStaffBooking, updateStaffBooking as saveStaffBookingRecord } from '../utils/staffBookingData.js';
import { deleteInquiry, getInquiries } from '../service/ApiService.js';
import './AdminDashboard.css';

const summary = [
  { icon: '💍', label: 'Upcoming weddings', value: '24', tone: 'rose' },
  { icon: '📋', label: 'Pending bookings', value: '08', tone: 'gold' },
  { icon: '🤝', label: 'Active vendors', value: '36', tone: 'lavender' },
  { icon: '💰', label: 'Monthly revenue', value: '₹8.4L', tone: 'mint' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const customers = getCustomerRecords();
  const customersWithBookings = customers.filter((customer) => customer.bookings?.length);
  const allBookings = customersWithBookings.flatMap((customer) => customer.bookings.map((booking) => ({ ...booking, email: customer.email })));
  const vendorBookings = getVendorBookingRecords();
  const vendorRecords = getVendorRecords();
  const staffRecords = getStaffRecords();
  const inquiries = getInquiries();
  const [bookingsVersion, setBookingsVersion] = useState(0);
  const staffBookings = getStaffBookingRecords();
  void bookingsVersion;
  const [staffBooking, setStaffBooking] = useState({
    staffEmail: '',
    workType: '',
    location: '',
    amount: '',
    description: '',
    shiftTime: '',
  });
  const [staffMessage, setStaffMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const refresh = () => setBookingsVersion((current) => current + 1);
    window.addEventListener('storage', refresh);
    window.addEventListener('everafter-staff-bookings-updated', refresh);
    window.addEventListener('everafter-vendor-bookings-updated', refresh);
    window.addEventListener('everafter-customer-bookings-updated', refresh);
    window.addEventListener('everafter-inquiries-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('everafter-staff-bookings-updated', refresh);
      window.removeEventListener('everafter-vendor-bookings-updated', refresh);
      window.removeEventListener('everafter-customer-bookings-updated', refresh);
      window.removeEventListener('everafter-inquiries-updated', refresh);
    };
  }, []);

  useEffect(() => {
    if (editing) document.getElementById('admin-booking-editor')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [editing]);

  if (localStorage.getItem('everafter-admin-authenticated') !== 'true') {
    return <Navigate to="/login/admin" replace />;
  }

  const logout = () => {
    localStorage.removeItem('everafter-admin-authenticated');
    navigate('/login/admin');
  };

  const updateStaffBooking = (event) => {
    setStaffBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submitStaffBooking = (event) => {
    event.preventDefault();
    const staff = staffRecords.find((item) => item.email === staffBooking.staffEmail);
    if (!staff) {
      setStaffMessage('Please select a registered staff member.');
      return;
    }
    addStaffBooking({
      ...staffBooking,
      staffName: staff.name,
    });
    setStaffBooking({ staffEmail: '', workType: '', location: '', amount: '', description: '', shiftTime: '' });
    setBookingsVersion((current) => current + 1);
    setStaffMessage(`${staff.name}'s booking details have been saved.`);
  };

  const startEdit = (type, booking, email = '') => {
    setActionMessage('');
    const fieldSets = {
      customer: [
        ['couple', 'Couple', 'text'], ['weddingDate', 'Date', 'date'], ['venue', 'Venue', 'text'],
        ['packageName', 'Package', 'text'], ['guests', 'Guests', 'number'], ['amount', 'Total price', 'number'],
      ],
      vendor: [
        ['vendorName', 'Vendor', 'text'], ['vendorCategory', 'Category', 'text'], ['coupleName', 'Couple', 'text'],
        ['eventDate', 'Date', 'date'], ['eventTime', 'Time', 'time'], ['location', 'Venue', 'text'],
        ['guests', 'Guests', 'number'], ['amount', 'Budget', 'number'], ['status', 'Status', 'text'], ['requirements', 'Requirements', 'text'],
      ],
      staff: [
        ['staffName', 'Staff name', 'text'], ['staffEmail', 'Email', 'email'], ['workType', 'Work / role', 'text'],
        ['location', 'Work location', 'text'], ['amount', 'Total amount', 'number'], ['shiftTime', 'Shift time', 'time'],
        ['description', 'Description', 'text'], ['status', 'Status', 'text'],
      ],
    };
    setEditing({
      type,
      id: booking.id,
      email,
      values: Object.fromEntries(fieldSets[type].map(([key]) => [key, booking[key] ?? ''])),
      fields: fieldSets[type],
    });
  };

  const updateEditValue = (event) => {
    setEditing((current) => ({ ...current, values: { ...current.values, [event.target.name]: event.target.value } }));
  };

  const saveEdit = (event) => {
    event.preventDefault();
    let saved = false;
    if (editing.type === 'customer') {
      saved = Boolean(updateCustomerBooking(editing.email, editing.id, editing.values));
    } else if (editing.type === 'vendor') {
      saved = updateVendorBooking(editing.id, editing.values);
    } else {
      saved = saveStaffBookingRecord(editing.id, editing.values);
    }
    if (saved) {
      setEditing(null);
      setActionMessage('Booking details have been updated.');
      setBookingsVersion((current) => current + 1);
    }
  };

  const cancelBooking = (type, booking, email = '') => {
    let removed = false;
    if (type === 'customer') removed = Boolean(removeCustomerBooking(email, booking.id));
    else if (type === 'vendor') removed = removeVendorBooking(booking.id);
    else removed = removeStaffBooking(booking.id);
    if (removed) {
      if (editing?.id === booking.id) setEditing(null);
      setActionMessage('Booking has been cancelled.');
      setBookingsVersion((current) => current + 1);
    }
  };

  const removeInquiry = (inquiry) => {
    if (deleteInquiry(inquiry.id)) setActionMessage('Inquiry has been deleted.');
  };

  return (
    <section className="admin-dashboard">
      <div className="container admin-dashboard-inner">
        <div className="admin-dashboard-heading">
          <div>
            <span className="eyebrow">EverAfter overview</span>
            <h1>Welcome, Admin <span>✨</span></h1>
            <p>Here’s what’s happening across your wedding planning platform.</p>
          </div>
          <button type="button" className="btn admin-refresh-btn" onClick={() => { setBookingsVersion((c) => c + 1); setActionMessage("Synced latest customer, vendor, and staff records."); }}>Get latest</button>
            <button type="button" className="btn admin-logout" onClick={logout}>Log out</button>
        </div>

        <div className="admin-stat-grid">
          {summary.map((item) => (
            <article className={`admin-stat-card admin-stat-${item.tone}`} key={item.label}>
              <span className="admin-stat-icon" aria-hidden="true">{item.icon}</span>
              <div><p>{item.label}</p><strong>{item.label === 'Active vendors' ? vendorRecords.length : item.value}</strong></div>
            </article>
          ))}
        </div>

        <div className="admin-dashboard-lower">
          <article className="admin-panel admin-activity">
            <div className="admin-panel-heading"><h2>Recent activity</h2><span>Today</span></div>
            <ul>
              <li><span className="activity-dot dot-rose" /><div><strong>New wedding booking</strong><p>Aarav &amp; Meera · Garden Celebration</p></div><time>10:42 AM</time></li>
              <li><span className="activity-dot dot-gold" /><div><strong>Vendor application received</strong><p>Petal &amp; Pine · Floral design</p></div><time>09:18 AM</time></li>
              <li><span className="activity-dot dot-mint" /><div><strong>Payment completed</strong><p>Priya &amp; Kavin · ₹1,25,000</p></div><time>Yesterday</time></li>
            </ul>
          </article>

          <article className="admin-panel admin-highlight">
            <span className="admin-highlight-icon">🌷</span>
            <span className="eyebrow">This month</span>
            <h2>Beautiful moments are in the making</h2>
            <p>Your team has 12 celebrations coming up in the next 30 days.</p>
            <div className="admin-progress"><span /></div>
            <small>Planning calendar · 72% prepared</small>
          </article>
        </div>

        <section className="admin-panel admin-all-bookings">
          <div className="admin-panel-heading"><div><h2>Booking &amp; contact inquiries</h2><p>Requests submitted from the booking form and Contact page</p></div><span>{inquiries.length} inquiries</span></div>
          {inquiries.length === 0 ? (
            <p className="admin-no-bookings">No booking or contact inquiries have been submitted yet.</p>
          ) : (
            <div className="admin-booking-table-wrap">
              <table className="admin-booking-table">
                <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Wedding details / message</th><th>Received</th><th>Action</th></tr></thead>
                <tbody>
                  {[...inquiries].reverse().map((inquiry) => (
                    <tr key={inquiry.id}>
                      <td>{inquiry.name}</td><td>{inquiry.email}</td><td>{inquiry.phone || '—'}</td>
                      <td>{inquiry.subject}</td><td className="admin-inquiry-message">{inquiry.message}</td>
                      <td>{inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleString('en-IN') : '—'}</td>
                      <td><button className="btn admin-row-cancel" type="button" onClick={() => removeInquiry(inquiry)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {actionMessage && <div className="admin-booking-action-message" role="status">{actionMessage}</div>}
        {editing && (
          <form id="admin-booking-editor" className="admin-booking-editor" onSubmit={saveEdit}>
            <div className="admin-booking-editor-heading"><h2>Update {editing.type} booking</h2><button className="btn admin-editor-close" type="button" onClick={() => setEditing(null)}>Close</button></div>
            <div className="admin-booking-editor-fields">
              {editing.fields.map(([name, label, type]) => (
                <label key={name}>{label}
                  {type === 'textarea' ? <textarea name={name} value={editing.values[name]} onChange={updateEditValue} /> : <input name={name} type={type} value={editing.values[name]} onChange={updateEditValue} />}
                </label>
              ))}
            </div>
            <button className="btn admin-editor-save" type="submit">Save update</button>
          </form>
        )}

        <section className="admin-panel admin-all-bookings">
          <div className="admin-panel-heading"><div><h2>Customer bookings</h2><p>All customer accounts and booking requests</p></div><span>{customersWithBookings.length} customers · {allBookings.length} bookings</span></div>
          {allBookings.length === 0 ? (
            <p className="admin-no-bookings">Customer is empty</p>
          ) : (
            <div className="admin-booking-table-wrap">
              <table className="admin-booking-table">
                <thead><tr><th>Customer email</th><th>Couple</th><th>Date</th><th>Venue</th><th>Package</th><th>Guests</th><th>Total price</th><th>Actions</th></tr></thead>
                <tbody>
                  {customersWithBookings.map((customer) => customer.bookings.map((booking) => (
                    <tr key={`${customer.email}-${booking.id}`}><td>{customer.email}</td><td>{booking.couple}</td><td>{booking.weddingDate}</td><td>{booking.venue}</td><td>{booking.packageName}</td><td>{booking.guests}</td><td>₹{Number(booking.amount || 0).toLocaleString('en-IN')}</td><td><div className="admin-row-actions"><button className="btn admin-row-update" type="button" onClick={() => startEdit('customer', booking, customer.email)}>Update</button><button className="btn admin-row-cancel" type="button" onClick={() => cancelBooking('customer', booking, customer.email)}>Cancel</button></div></td></tr>
                  )))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="admin-panel admin-staff-booking-section">
          <div className="admin-panel-heading">
            <div><h2>Staff booking</h2><p>Assign registered staff to an event</p></div>
            <span>{staffBookings.length} bookings</span>
          </div>
          {staffMessage && <div className="admin-staff-message" role="status">{staffMessage}</div>}
          <form className="admin-staff-form" onSubmit={submitStaffBooking}>
            <label>Staff member
              <select name="staffEmail" value={staffBooking.staffEmail} onChange={updateStaffBooking} required>
                <option value="" disabled>Select a staff member</option>
                {staffRecords.map((staff) => <option key={staff.email} value={staff.email}>{staff.name} · {staff.email}</option>)}
              </select>
            </label>
            <label>Work / role<input name="workType" value={staffBooking.workType} onChange={updateStaffBooking} placeholder="Event coordination, decor, logistics..." required /></label>
            <label>Work location<input name="location" value={staffBooking.location} onChange={updateStaffBooking} placeholder="Venue or event location" required /></label>
            <label>Total amount (₹)<input name="amount" type="number" min="0" step="0.01" value={staffBooking.amount} onChange={updateStaffBooking} placeholder="Amount given to staff" required /></label>
            <label>Shift time<input name="shiftTime" type="time" value={staffBooking.shiftTime} onChange={updateStaffBooking} required /></label>
            <label className="admin-staff-description">Description<textarea name="description" value={staffBooking.description} onChange={updateStaffBooking} placeholder="Describe the staff duties and event details" required /></label>
            <button type="submit" className="btn admin-staff-submit">Book Staff</button>
          </form>

          {staffBookings.length > 0 && (
            <div className="admin-booking-table-wrap">
              <table className="admin-booking-table admin-staff-table">
                <thead><tr><th>Staff name</th><th>Email</th><th>Work / role</th><th>Work location</th><th>Total amount</th><th>Shift time</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {[...staffBookings].reverse().map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.staffName}</td>
                      <td>{booking.staffEmail}</td>
                      <td>{booking.workType}</td>
                      <td>{booking.location}</td>
                      <td>₹{Number(booking.amount || 0).toLocaleString('en-IN')}</td>
                      <td>{booking.shiftTime}</td>
                      <td>{booking.description}</td>
                      <td>{booking.status}</td>
                      <td><div className="admin-row-actions"><button className="btn admin-row-update" type="button" onClick={() => startEdit('staff', booking)}>Update</button><button className="btn admin-row-cancel" type="button" onClick={() => cancelBooking('staff', booking)}>Cancel</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="admin-panel admin-all-bookings">
          <div className="admin-panel-heading"><div><h2>Vendors</h2><p>Vendor details from Spring Boot and MySQL</p></div><span>{vendorRecords.length} vendors</span></div>
          {vendorRecords.length === 0 ? (
            <p className="admin-no-bookings">No vendor records have been added yet.</p>
          ) : (
            <div className="admin-booking-table-wrap">
              <table className="admin-booking-table">
                <thead><tr><th>Vendor ID</th><th>Business name</th><th>Owner</th><th>Category</th><th>City</th><th>Email</th><th>Phone</th></tr></thead>
                <tbody>
                  {vendorRecords.map((vendor) => (
                    <tr key={vendor.id ?? vendor.vendorId}>
                      <td>{vendor.vendorId}</td><td>{vendor.businessName}</td><td>{vendor.ownerName}</td>
                      <td>{vendor.category}</td><td>{vendor.city}</td><td>{vendor.email}</td><td>{vendor.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="admin-panel admin-all-bookings admin-vendor-bookings">
          <div className="admin-panel-heading"><div><h2>Vendor bookings</h2><p>All vendor booking requests across every vendor and customer</p></div><span>{vendorBookings.length} bookings</span></div>
          {vendorBookings.length === 0 ? (
            <p className="admin-no-bookings">No vendor bookings have been submitted yet.</p>
          ) : (
            <div className="admin-booking-table-wrap">
              <table className="admin-booking-table">
                <thead><tr><th>Booked by</th><th>Vendor</th><th>Category</th><th>Couple</th><th>Date &amp; Time</th><th>Venue</th><th>Guests</th><th>Budget</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {[...vendorBookings].reverse().map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.bookingType === 'vendor' ? `${booking.bookedByVendorName || 'Vendor'} (${booking.bookedByVendorId || '-'})` : booking.customerEmail}</td>
                      <td>{booking.vendorName}<br /><small>{booking.vendorId}</small></td>
                      <td>{booking.vendorCategory}</td>
                      <td>{booking.coupleName}</td>
                      <td>{booking.eventDate}<br />{booking.eventTime}</td>
                      <td>{booking.location}</td>
                      <td>{booking.guests}</td>
                      <td>₹{Number(booking.amount || 0).toLocaleString('en-IN')}</td>
                      <td>{booking.status}</td>
                      <td><div className="admin-row-actions"><button className="btn admin-row-update" type="button" onClick={() => startEdit('vendor', booking)}>Update</button><button className="btn admin-row-cancel" type="button" onClick={() => cancelBooking('vendor', booking)}>Cancel</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
