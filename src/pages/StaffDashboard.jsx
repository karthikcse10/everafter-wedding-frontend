import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getStaffRecord } from '../utils/staffData.js';
import { getStaffBookingRecords, removeStaffBooking, updateStaffBooking } from '../utils/staffBookingData.js';
import './StaffDashboard.css';

export default function StaffDashboard() {
  const navigate = useNavigate();
  const email = localStorage.getItem('everafter-staff-email');
  const staff = email ? getStaffRecord(email) : null;
  const [bookingsVersion, setBookingsVersion] = useState(0);
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editedBooking, setEditedBooking] = useState(null);
  const [bookingMessage, setBookingMessage] = useState('');
  const staffBookings = email
    ? getStaffBookingRecords().filter((booking) => String(booking.staffEmail || '').trim().toLowerCase() === email.trim().toLowerCase())
    : [];
  void bookingsVersion;

  useEffect(() => {
    const refreshBookings = () => { setEditingBookingId(null); setEditedBooking(null); setBookingsVersion((current) => current + 1); };
    window.addEventListener('storage', refreshBookings);
    window.addEventListener('everafter-staff-bookings-updated', refreshBookings);
    return () => {
      window.removeEventListener('storage', refreshBookings);
      window.removeEventListener('everafter-staff-bookings-updated', refreshBookings);
    };
  }, []);

  if (!email || !staff) return <Navigate to="/login/staff" replace />;

  const logout = () => {
    localStorage.removeItem('everafter-staff-email');
    navigate('/login/staff');
  };

  const startEditing = (booking) => {
    setEditingBookingId(booking.id);
    setEditedBooking({
      workType: booking.workType || '',
      description: booking.description || '',
      location: booking.location || '',
      shiftTime: booking.shiftTime || '',
      amount: booking.amount ?? '',
      status: booking.status || '',
    });
    setBookingMessage('');
  };

  const updateEditedBooking = (event) => {
    setEditedBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const saveEditedBooking = (event) => {
    event.preventDefault();
    if (updateStaffBooking(editingBookingId, editedBooking)) {
      setEditingBookingId(null);
      setEditedBooking(null);
      setBookingMessage('Booking details have been updated.');
    }
  };

  const deleteBooking = (bookingId) => {
    if (removeStaffBooking(bookingId)) {
      if (editingBookingId === bookingId) {
        setEditingBookingId(null);
        setEditedBooking(null);
      }
      setBookingMessage('Booking has been deleted.');
    }
  };

  return (
    <section className="staff-dashboard">
      <div className="container staff-dashboard-inner">
        <header className="staff-dashboard-heading">
          <div>
            <span className="eyebrow">Staff workspace</span>
            <h1>Welcome, {staff.name}</h1>
          </div>
          <button type="button" className="btn staff-logout" onClick={logout}>Log out</button>
        </header>

        <section className="staff-profile-card" aria-label="Staff details">
          <div><span>Staff name</span><strong>{staff.name}</strong></div>
          <div><span>Email</span><strong>{staff.email}</strong></div>
        </section>

        <section className="staff-bookings-panel" aria-label="Staff bookings">
          <div className="staff-bookings-heading">
            <div><span className="eyebrow">Your assignments</span><h2>Staff bookings</h2></div>
            <span className="staff-bookings-count">{staffBookings.length}</span>
          </div>
          {bookingMessage && <p className="staff-bookings-message" role="status">{bookingMessage}</p>}
          {staffBookings.length === 0 ? (
            <p className="staff-bookings-empty">No bookings assigned yet.</p>
          ) : (
            <div className="staff-bookings-list">
              {staffBookings.map((booking) => (
                <article key={booking.id}>
                  {editingBookingId === booking.id ? (
                    <form className="staff-booking-edit-form" onSubmit={saveEditedBooking}>
                      <label>Work / role<input name="workType" value={editedBooking.workType} onChange={updateEditedBooking} required /></label>
                      <label>Description<textarea name="description" value={editedBooking.description} onChange={updateEditedBooking} required /></label>
                      <label>Location<input name="location" value={editedBooking.location} onChange={updateEditedBooking} required /></label>
                      <label>Shift time<input name="shiftTime" type="time" value={editedBooking.shiftTime} onChange={updateEditedBooking} required /></label>
                      <label>Amount (₹)<input name="amount" type="number" min="0" step="0.01" value={editedBooking.amount} onChange={updateEditedBooking} required /></label>
                      <label>Status<input name="status" value={editedBooking.status} onChange={updateEditedBooking} required /></label>
                      <div className="staff-booking-actions"><button className="btn staff-booking-save" type="submit">Save update</button><button className="btn staff-booking-close" type="button" onClick={() => { setEditingBookingId(null); setEditedBooking(null); }}>Close</button></div>
                    </form>
                  ) : (
                    <>
                      <div className="staff-bookings-item-heading"><strong>{booking.workType}</strong><span>{booking.status || 'Booking received'}</span></div>
                      <p>{booking.description}</p>
                      <div className="staff-bookings-item-details">
                        <span>Location: <strong>{booking.location}</strong></span>
                        <span>Shift: <strong>{booking.shiftTime}</strong></span>
                        <span>Amount: <strong>₹{Number(booking.amount || 0).toLocaleString('en-IN')}</strong></span>
                      </div>
                      <div className="staff-booking-actions"><button className="btn staff-booking-save" type="button" onClick={() => startEditing(booking)}>Update</button><button className="btn staff-booking-delete" type="button" onClick={() => deleteBooking(booking.id)}>Delete</button></div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
