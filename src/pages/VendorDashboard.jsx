import { useEffect, useState, useRef } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getVendorRecord, getVendorRecords } from '../utils/vendorData.js';
import { addVendorBooking, getVendorBookings, removeVendorBooking, updateVendorBooking } from '../utils/vendorBookingData.js';
import './VendorDashboard.css';
const emptyBooking = {
  vendorId: '',
  coupleName: '',
  eventDate: '',
  eventTime: '',
  location: '',
  guests: '',
  vendorAmount: '',
  requirements: '',
};
export default function VendorDashboard() {
  const navigate = useNavigate();
  const email = localStorage.getItem('everafter-vendor-email');
  const vendor = email ? getVendorRecord(email) : null;
  const [bookingsVersion, setBookingsVersion] = useState(0);
  const [optimisticBookingsByVendor, setOptimisticBookingsByVendor] = useState({});
  const [packagePickerOpen, setPackagePickerOpen] = useState(false);
  const packagePickerRef = useRef(null);
  const [booking, setBooking] = useState(emptyBooking);
  const [message, setMessage] = useState('');
  const [showCustomerBookForm, setShowCustomerBookForm] = useState(false);
  const [customerBookingForm, setCustomerBookingForm] = useState({ customerEmail: "", coupleName: "", eventDate: "", venue: "", packageName: "Standard Package", amount: "" });
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editedBooking, setEditedBooking] = useState(null);
  const vendors = getVendorRecords();
  const rawVendorBookings = vendor ? getVendorBookings(vendor.vendorId, vendor.businessName) : [];
    const currentVendorId = String(vendor?.vendorId || "").trim().toLowerCase();
    const vendorOptimistic = currentVendorId ? (optimisticBookingsByVendor[currentVendorId] || []) : [];
    const combinedBookings = [...rawVendorBookings, ...vendorOptimistic];
    const seenBookingIds = new Set();
    const incomingBookings = vendor
      ? combinedBookings.filter((b) => {
          const bVendorId = String(b.vendorId || "").trim().toLowerCase();
          const bBookedBy = String(b.bookedByVendorId || "").trim().toLowerCase();
          const belongsToVendor = (bVendorId && bVendorId === currentVendorId) || (bBookedBy && bBookedBy === currentVendorId);
          if (!belongsToVendor) return false;
          const key = String(b.id || "");
          if (key && seenBookingIds.has(key)) return false;
          if (key) seenBookingIds.add(key);
          return true;
        })
      : [];
  // Reset stale vendor state when a different vendor logs in
  useEffect(() => {
    setBooking(emptyBooking);
    setCustomerBookingForm({ customerEmail: "", coupleName: "", eventDate: "", venue: "", packageName: "Standard Package", amount: "" });
      setPackagePickerOpen(false);
    setEditingBookingId(null);
    setEditedBooking(null);
    setMessage("");
      setShowCustomerBookForm(false);
    }, [email, vendor?.vendorId]);
  void bookingsVersion;
  useEffect(() => {
    const refreshBookings = () => { setEditingBookingId(null); setEditedBooking(null); setBookingsVersion((current) => current + 1); };
    window.addEventListener('storage', refreshBookings);
    window.addEventListener('everafter-vendor-bookings-updated', refreshBookings);
    return () => {
      window.removeEventListener('storage', refreshBookings);
      window.removeEventListener('everafter-vendor-bookings-updated', refreshBookings);
    };
  }, []);
  const totalBookingAmount = incomingBookings.reduce((sum, booking) => sum + Number(booking.vendorAmount ?? booking.amount ?? 0), 0);
  const lastBookingDate = incomingBookings
    .map((booking) => booking.eventDate)
    .filter(Boolean)
    .sort()
    .at(-1);
  const formatBookingDate = (date) => {
    if (!date) return 'No date yet';
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${date}T00:00:00`));
  };
  if (!email || !vendor) return <Navigate to="/login/vendor" replace />;
  const logout = () => {
    localStorage.removeItem('everafter-vendor-email');
    navigate('/login/vendor');
  };
  const updateBooking = (event) => {
    setBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const startEditingBooking = (item) => {
    setEditingBookingId(item.id);
    setEditedBooking({
      coupleName: item.coupleName || '',
      eventDate: item.eventDate || '',
      eventTime: item.eventTime || '',
      location: item.location || '',
      guests: item.guests || '',
      vendorAmount: item.vendorAmount ?? item.amount ?? '',
      vendorCategory: item.vendorCategory || '',
      requirements: item.requirements || '',
    });
  };
  const updateEditedBooking = (event) => {
    setEditedBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const saveEditedBooking = (event) => {
    event.preventDefault();
    const updated = updateVendorBooking(editingBookingId, {
      ...editedBooking,
      amount: editedBooking.vendorAmount,
    });
    if (updated) {
      setEditingBookingId(null);
      setEditedBooking(null);
      setMessage('Booking details have been updated.');
    }
  };
  const cancelIncomingBooking = (bookingId) => {
      const currentKey = String(vendor?.vendorId || "").trim().toLowerCase();
      removeVendorBooking(bookingId);
      setOptimisticBookingsByVendor((prev) => ({
        ...prev,
        [currentKey]: (prev[currentKey] || []).filter((item) => String(item.id) !== String(bookingId)),
      }));
      {
        if (editingBookingId === bookingId) {
          setEditingBookingId(null);
          setEditedBooking(null);
        }
        setBookingsVersion((current) => current + 1);
        setMessage('Booking has been deleted.');
      }
    };
  const submitBooking = (event) => {
    event.preventDefault();
    const selectedVendor = vendors.find((item) => item.vendorId === booking.vendorId);
    if (!selectedVendor) {
      setMessage('Please select a vendor.');
      return;
    }
    addVendorBooking({
      ...booking,
      amount: booking.vendorAmount,
      vendorAmount: booking.vendorAmount,
      vendorName: selectedVendor.businessName,
      vendorCategory: selectedVendor.category,
      customerEmail: email,
      bookingType: 'vendor',
      bookedByVendorId: vendor.vendorId,
      bookedByVendorName: vendor.businessName,
    });
    setBooking(emptyBooking);
    setBookingsVersion((current) => current + 1);
    setMessage(`${selectedVendor.businessName} booking has been sent. Complete details are available in this and the selected vendor dashboard. All vendor bookings are available in Admin.`);
  };
  const VENDOR_PACKAGE_OPTIONS = [
    "Standard Package",
    "Silver Package",
    "Gold Package",
    "Platinum Package",
    "Bridal & Groom Combo",
    "Event Day Coverage",
    "Custom Package"
  ];
  const togglePackageOption = (option) => {
    setCustomerBookingForm((f) => ({ ...f, packageName: option }));
    setPackagePickerOpen(false);
  };
  useEffect(() => {
    if (!packagePickerOpen) return;
    const handleOutside = (e) => {
      if (packagePickerRef.current && !packagePickerRef.current.contains(e.target)) {
        setPackagePickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [packagePickerOpen]);
  const handleCustomerVendorBook = (e) => {
    e.preventDefault();
    if (!vendor) return;
    const customerEmail = String(customerBookingForm.customerEmail || "").trim().toLowerCase();
    if (!customerEmail) {
      setMessage("Please enter customer email.");
      return;
    }
    const payload = {
      vendorId: vendor.vendorId,
      vendorName: vendor.businessName,
      vendorCategory: vendor.category,
      customerEmail,
      coupleName: customerBookingForm.coupleName || customerEmail,
      eventDate: customerBookingForm.eventDate || "",
      venue: customerBookingForm.venue || "",
        location: customerBookingForm.venue || "",
        packageName: customerBookingForm.packageName,
      amount: Number(customerBookingForm.amount || 0),
      status: "Booked",
      bookingType: "customer"
    };
      const created = addVendorBooking(payload);
      const currentKey = String(vendor.vendorId || "").trim().toLowerCase();
      const optimisticRecord = {
        ...payload,
        id: (created && created.id) || `local-${Date.now()}`,
        location: payload.venue || payload.location || "",
        guests: payload.guests || 1,
        vendorAmount: Number(payload.amount || 0),
        status: payload.status || "Booked",
      };
      setOptimisticBookingsByVendor((prev) => ({
        ...prev,
        [currentKey]: [...(prev[currentKey] || []), optimisticRecord],
      }));
      if (created || optimisticRecord) {
        setCustomerBookingForm({ customerEmail: "", coupleName: "", eventDate: "", venue: "", packageName: "Standard Package", amount: "" });
        setShowCustomerBookForm(false);
        setBookingsVersion((current) => current + 1);
        setMessage("Vendor booked for customer.");
      }
  };
  return (
    <section className="vendor-dashboard">
      <div className="container vendor-dashboard-inner">
        <header className="vendor-dashboard-heading">
          <div>
            <span className="eyebrow">Vendor workspace</span>
            <h1>Vendor dashboard <span>🎨</span></h1>
            <p>Manage your EverAfter services and event assignments.</p>
          </div>
          <button type="button" className="btn vendor-logout" onClick={logout}>Log out</button>
        </header>
        <section className="vendor-profile-card" aria-label="Vendor details">
          <span className="vendor-avatar">🏬</span>
          <div className="vendor-profile-main">
            <strong>{vendor.businessName}</strong>
            <span>Owner: {vendor.ownerName} · {vendor.vendorId}</span>
          </div>
          <div className="vendor-profile-meta">
            <strong>{vendor.category} · {vendor.city}</strong>
            <span>{vendor.email} · {vendor.phone}</span>
          </div>
          <span className="vendor-active-badge">Vendor account</span>

        </section>
        <div className="vendor-stat-grid">
          <article><span>📅</span><div><p>Upcoming events</p><strong>{incomingBookings.length}</strong></div></article>
          <article><span>🗓️</span><div><p>Last vendor booking date</p><strong>{formatBookingDate(lastBookingDate)}</strong></div></article>
          <article><span>✅</span><div><p>Customer bookings</p><strong>{incomingBookings.length}</strong></div></article>
          <article><span>₹</span><div><p>Total amount given to vendors</p><strong>₹{totalBookingAmount.toLocaleString('en-IN')}</strong></div></article>
        </div>
        <form onSubmit={handleCustomerVendorBook} className="vendor-panel vendor-customer-book-form" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px", padding: "22px", marginBottom: "20px", borderRadius: "16px", fontSize: "15px" }}>
              <div className="vendor-panel-heading" style={{ gridColumn: "1 / -1", marginBottom: "2px" }}>
                <div>
                  <span className="eyebrow">Customer booking</span>
                  <h2 style={{ fontSize: "1.25rem", margin: "4px 0 0" }}>Book vendor for customer</h2>
                </div>
              </div>
              <input type="email" required placeholder="Customer Email" value={customerBookingForm.customerEmail} onChange={(e) => setCustomerBookingForm((f) => ({ ...f, customerEmail: e.target.value }))} style={{ padding: "11px 13px", fontSize: "15px", minHeight: "44px" }} />
              <input type="text" placeholder="Couple / Client Name" value={customerBookingForm.coupleName} onChange={(e) => setCustomerBookingForm((f) => ({ ...f, coupleName: e.target.value }))} style={{ padding: "11px 13px", fontSize: "15px", minHeight: "44px" }} />
              <input type="date" value={customerBookingForm.eventDate} onChange={(e) => setCustomerBookingForm((f) => ({ ...f, eventDate: e.target.value }))} style={{ padding: "11px 13px", fontSize: "15px", minHeight: "44px" }} />
              <input type="text" placeholder="Venue" value={customerBookingForm.venue} onChange={(e) => setCustomerBookingForm((f) => ({ ...f, venue: e.target.value }))} style={{ padding: "11px 13px", fontSize: "15px", minHeight: "44px" }} />
              <div ref={packagePickerRef} style={{ position: "relative", width: "100%", minWidth: 0, boxSizing: "border-box", }}>
              <input
                type="text"
                readOnly
                placeholder="Package"
                value={customerBookingForm.packageName}
                onClick={() => setPackagePickerOpen((o) => !o)}
                style={{ width: "100%", padding: "11px 13px", fontSize: "15px", minHeight: "44px", cursor: "pointer" }}
              />
              {packagePickerOpen && (
                <div
                  role="listbox"
                  aria-label="Package options"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 4px)",
                    left: 0,
                    right: 0,
                    zIndex: 40,
                    background: "#fff",
                    border: "1px solid #c9c9c9",
                    borderRadius: "8px",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.16)",
                    maxHeight: "230px",
                    overflowY: "auto"
                  }}
                >
                  {VENDOR_PACKAGE_OPTIONS.map((opt) => {
                    const selectedList = customerBookingForm.packageName ? [customerBookingForm.packageName] : [];
                    const selected = selectedList.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => togglePackageOption(opt)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 13px",
                          border: "none",
                          borderBottom: "1px solid rgba(0,0,0,0.06)",
                          background: selected ? "rgba(180, 120, 70, 0.14)" : "#fff",
                          color: "#1f1f1f",
                          fontSize: "14px",
                          textAlign: "left",
                          cursor: "pointer"
                        }}
                      >
                        <span>{opt}</span>
                        <span>{selected ? "✓" : ""}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <input type="number" min="0" placeholder="Amount" value={customerBookingForm.amount} onChange={(e) => setCustomerBookingForm((f) => ({ ...f, amount: e.target.value }))} style={{ width: "100%", minWidth: 0, boxSizing: "border-box", padding: "11px 13px", fontSize: "15px", minHeight: "44px" }} />
              <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "4px" }}>
                <button type="submit" className="btn" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "44px", padding: "11px 22px", fontSize: "15px", fontWeight: 600, cursor: "pointer",  padding: "11px 22px", fontSize: "15px", minHeight: "44px" }}>Book Vendor</button>
              </div>
              </div>
              </form>
              
        <div className="vendor-dashboard-grid">
          <section className="vendor-panel vendor-book-form-panel" style={{ display: "none" }} aria-hidden="true">
            <div className="vendor-panel-heading">
              <div><span className="eyebrow">Vendor booking</span><h2>Book another vendor</h2></div>
            </div>
            {message && <div className="vendor-booking-message" role="status">{message}</div>}
            <form className="vendor-booking-form" onSubmit={submitBooking}>
              <label>Vendor
                <select name="vendorId" value={booking.vendorId} onChange={updateBooking} required>
                  <option value="" disabled>Select a vendor</option>
                  {vendors.filter((item) => item.vendorId !== vendor.vendorId).map((item) => (
                    <option key={item.vendorId} value={item.vendorId}>{item.businessName} · {item.category} · {item.city}</option>
                  ))}
                </select>
              </label>
              <label>Couple’s names<input name="coupleName" value={booking.coupleName} onChange={updateBooking} placeholder="e.g. Anya & Rohan" required /></label>
              <label>Event date<input name="eventDate" type="date" value={booking.eventDate} onChange={updateBooking} required /></label>
              <label>Event time<input name="eventTime" type="time" value={booking.eventTime} onChange={updateBooking} required /></label>
              <label>Venue or city<input name="location" value={booking.location} onChange={updateBooking} placeholder="Venue, city" required /></label>
              <label>Expected guests<input name="guests" type="number" min="1" value={booking.guests} onChange={updateBooking} placeholder="Guest count" required /></label>
              <label>Amount given to vendor (₹)<input name="vendorAmount" type="number" min="0" step="0.01" value={booking.vendorAmount} onChange={updateBooking} placeholder="Enter amount" required /></label>
              <label className="vendor-booking-requirements">Requirements<textarea name="requirements" value={booking.requirements} onChange={updateBooking} placeholder="Describe the vendor service required" required /></label>
              <button type="submit" className="btn vendor-booking-submit">Book vendor</button>
            </form>
          </section>
          <section className="vendor-panel">
            <div className="vendor-panel-heading"><div><span className="eyebrow">Booking requests</span><h2>Vendor bookings</h2></div><span className="vendor-request-count">{incomingBookings.length}</span></div>
            {incomingBookings.length === 0 ? (
              <div className="vendor-empty-requests"><span>💌</span><strong>No vendor bookings yet</strong><p>Customer and vendor booking details for this vendor will appear here.</p></div>
            ) : (
              <div className="vendor-incoming-list">
                {[...incomingBookings].reverse().map((booking) => (
                  <article key={booking.id}>
                    <div className="vendor-incoming-top"><strong>{booking.coupleName}</strong><span>{booking.status}</span></div>
                    <div className="vendor-booking-date-amount">
                      <div><span>Vendor booking date</span><strong>{formatBookingDate(booking.eventDate)}</strong></div>
                      <div><span>Amount given to vendor</span><strong>₹{Number(booking.vendorAmount ?? booking.amount ?? 0).toLocaleString('en-IN')}</strong></div>
                    </div>
                    <p>🕒 {booking.eventTime || "Time not provided"} · 📍 {booking.location || booking.venue || "Venue not provided"}{booking.packageName ? ` · ${booking.packageName}` : ""}</p>
                    <div className="vendor-incoming-meta"><span>{booking.guests} guests</span><strong>Vendor category: {booking.vendorCategory}</strong></div>
                      <div className="vendor-incoming-actions">
                        <button className="btn vendor-booking-action-cancel" type="button" onClick={() => cancelIncomingBooking(booking.id)} style={{ display: inline-flex, alignItems: "center", justifyContent: "center", padding: "8px 14px", borderRadius: "10px", border: "1px solid rgba(220, 38, 38, 0.35)", background: "rgba(220, 38, 38, 0.08)", color: "#b91c1c", fontWeight: 600, fontSize: "13px", cursor: "pointer", marginTop: "10px" }}>Delete</button>
                      </div>
                    {booking.bookingType === 'vendor' ? (
                      <small>Booked by vendor: {booking.bookedByVendorName} · {booking.bookedByVendorId}</small>
                    ) : (
                      <small>Customer: {booking.customerEmail}</small>
                    )}
                    {booking.requirements && <p className="vendor-incoming-requirements">“{booking.requirements}”</p>}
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