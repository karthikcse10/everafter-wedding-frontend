// In development, Vite proxies /api to Spring Boot. Set VITE_API_BASE_URL
// when the backend is hosted at a different address or under another context path.
const BASE = (import.meta.env.VITE_API_BASE_URL || 'https://everafter-backend-production-a33757f7.up.railway.app/api').replace(/\/$/, '');

// Synchronous, so existing components work without changes
function api(method, path, body) {
    const xhr = new XMLHttpRequest();
    try {
        xhr.open(method, BASE + path, false);
        if (method === 'GET') {

            xhr.setRequestHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

            xhr.setRequestHeader('Pragma', 'no-cache');

        }

        if (body) xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(body ? JSON.stringify(body) : null);
    } catch (error) {
        if (method !== 'GET') window.alert('Backend is not reachable.');
        throw error;
    }
    if (xhr.status === 0) {
        const message = 'Backend is not reachable. Check the Spring Boot URL and that the server is running.';
        if (method !== 'GET') window.alert(message);
        throw new Error(message);
    }
    // Missing records and rejected credentials are expected for reads/login.
    // A write returning 404 is an API contract error and must not look successful.
    if ((xhr.status === 401 && (method === 'GET' || path.endsWith('/login')))
        || (xhr.status === 404 && (method === 'GET' || path.endsWith('/login')))) return null;
    if (xhr.status >= 400) {
        let message = 'Request failed. Check that Spring Boot is running.';
        try {
            const payload = JSON.parse(xhr.responseText);
            message = payload.detail || payload.message || message;
        } catch { /* Keep the fallback for non-JSON errors. */ }
        if (method !== 'GET') window.alert(message);
        throw new Error(message);
    }
    if (!xhr.responseText) return true;
    try {
        return JSON.parse(xhr.responseText);
    } catch {
        // Some Spring Boot endpoints return plain text for successful writes.
        return xhr.responseText;
    }
}


const SNAP_PREFIX = "everafter_snap_";
const saveSnap = (path, data) => {
  try {
    if (data === undefined) return;
    localStorage.setItem(SNAP_PREFIX + path, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
};
const readSnap = (path) => {
  try {
    const raw = localStorage.getItem(SNAP_PREFIX + path);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && "data" in parsed ? parsed.data : null;
  } catch { return null; }
};


const bgInflight = new Set();
const revalidateInBg = (path) => {
  if (bgInflight.has(path) || typeof fetch === "undefined") return;
  bgInflight.add(path);
  fetch(BASE + path, {
    method: "GET",
    headers: { "Cache-Control": "no-cache, no-store, must-revalidate", "Pragma": "no-cache" }
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data === null || data === undefined) return;
      const key = cacheKey(path);
      const prev = getCache.get(key)?.data ?? readSnap(path);
      getCache.set(key, { ts: Date.now(), data });
      saveSnap(path, data);
      if (JSON.stringify(prev) !== JSON.stringify(data)) {
        const ch = path.split("?")[0].replace(/^\//, "");
        if (ch) emitLocal(ch);
      }
    })
    .catch(() => {})
    .finally(() => bgInflight.delete(path));
};

const list = (path) => {
  const key = cacheKey(path);
  const hit = getCache.get(key);
  if (hit && Date.now() - hit.ts < GET_CACHE_TTL_MS) {
    return Array.isArray(hit.data) ? hit.data : [];
  }
  const snap = readSnap(path);
  if (Array.isArray(snap)) {
    getCache.set(key, { ts: Date.now(), data: snap });
    revalidateInBg(path);
    return snap;
  }
  try {
    const res = api("GET", path);
    const data = Array.isArray(res) ? res : [];
    saveSnap(path, data);
    getCache.set(key, { ts: Date.now(), data });
    return data;
  } catch {
    return [];
  }
};
const clean = (email) => String(email || "").trim().toLowerCase();
const GET_CACHE_TTL_MS = 60000;
const getCache = new Map();
const cacheKey = (path) => BASE + path;
const clearGetCache = (prefix = "") => {
    for (const key of getCache.keys()) {
        if (!prefix || key.includes(prefix)) getCache.delete(key);
    }
};
const cachedGet = (path) => {
    const key = cacheKey(path);
    const now = Date.now();
    const hit = getCache.get(key);
    if (hit && now - hit.ts < GET_CACHE_TTL_MS) return hit.data;
    const data = api("GET", path);
    saveSnap(path, data);
    getCache.set(key, { ts: now, data });
    return data;
};
const SYNC_BUS_NAME = 'everafter-live-sync';
const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(SYNC_BUS_NAME) : null;
const emitLocal = (name) => window.dispatchEvent(new Event(`everafter-${name}-updated`));
const notify = (name) => {
    emitLocal(name);
    try { syncChannel?.postMessage({ name, ts: Date.now() }); } catch {}
    try { localStorage.setItem('everafter-sync-ping', JSON.stringify({ name, ts: Date.now() })); } catch {}
};
if (syncChannel) {
    syncChannel.onmessage = (event) => {
        if (event?.data?.name) emitLocal(event.data.name);
    };
}
window.addEventListener('storage', (event) => {
    if (event.key === 'everafter-sync-ping' && event.newValue) {
        try {
            const payload = JSON.parse(event.newValue);
            if (payload?.name) emitLocal(payload.name);
        } catch {}
    }
});
const changed = (name, result) => { clearGetCache(); notify(name); return result; };

// Admin
export const adminLogin = (username, password) => api('POST', '/admin/login', { identifier: username, password });

// Customer
const customerPath = (email) => `/customers/${encodeURIComponent(clean(email))}`;
export const getCustomerRecords = () => list('/customers');
export const getCustomerRecord = (email) => cachedGet(customerPath(email));
export const saveCustomerRecord = (record) => { const res = api('POST', '/customers', { email: record.email }); clearGetCache("/customers"); return res; };
export const addCustomerBooking = (email, booking) =>
    changed('customer-bookings', api('POST', `${customerPath(email)}/bookings`, booking));
export const updateCustomerBooking = (email, id, changes) =>
    changed('customer-bookings', api('PUT', `${customerPath(email)}/bookings/${id}`, changes));
export const removeCustomerBooking = (email, id) =>
    changed('customer-bookings', api('DELETE', `${customerPath(email)}/bookings/${id}`));

// Vendor
export const getVendorRecords = () => list('/vendors');
export const getVendorRecord = (email) => getVendorRecords().find((r) => r.email === clean(email)) || null;
export const saveVendorRecord = (record) => changed('vendors', api('POST', '/vendors', record));
export const authenticateVendor = (identifier, password) =>
    api('POST', '/vendors/login', { identifier: identifier || '', password });

// Staff
export const getStaffRecords = () => list('/staff');
export const getStaffRecord = (email) => getStaffRecords().find((r) => r.email === clean(email)) || null;
export const saveStaffRecord = (record) => changed('staff', api('POST', '/staff', record));
export const authenticateStaff = (email, password) =>
    api('POST', '/staff/login', { identifier: email || '', password });

// Vendor bookings
export const getVendorBookingRecords = (vendorId = '') => {
    const query = vendorId ? `/vendor-bookings?vendorId=${encodeURIComponent(String(vendorId).trim())}` : '/vendor-bookings';
    return list(query);
};
export function getVendorBookings(vendorId, vendorName = '') {
    const normalizedVendorId = String(vendorId || '').trim().toLowerCase();
    const normalizedVendorName = String(vendorName || '').trim().toLowerCase();
    const records = normalizedVendorId ? getVendorBookingRecords(vendorId) : [];
    const matchesVendorTarget = (booking) =>
        String(booking.vendorId || '').trim().toLowerCase() === normalizedVendorId
        || (!booking.vendorId && normalizedVendorName && String(booking.vendorName || '').trim().toLowerCase() === normalizedVendorName);
    const fromCustomers = records.filter((b) =>
        matchesVendorTarget(b)
        && b.bookingType !== 'vendor'
        && !b.bookedByVendorId
    );
    const ownVendorBookings = records.filter((b) =>
        b.bookingType === 'vendor'
        && String(b.bookedByVendorId || '').trim().toLowerCase() === normalizedVendorId
    );
    return [...fromCustomers, ...ownVendorBookings];
}
export const getCustomerVendorBookings = (email) =>
    getVendorBookingRecords().filter((b) => b.customerEmail === clean(email) && !b.bookedByVendorId);
export const addVendorBooking = (booking) => changed('vendor-bookings', api('POST', '/vendor-bookings', booking));
export const updateVendorBooking = (id, changes) =>
    changed('vendor-bookings', Boolean(api('PUT', `/vendor-bookings/${id}`, changes)));
export const removeVendorBooking = (id) =>
    changed('vendor-bookings', Boolean(api('DELETE', `/vendor-bookings/${id}`)));

// Staff bookings
export const getStaffBookingRecords = () => list('/staff-bookings');
export const addStaffBooking = (booking) => changed('staff-bookings', api('POST', '/staff-bookings', booking));
export const updateStaffBooking = (id, changes) =>
    changed('staff-bookings', Boolean(api('PUT', `/staff-bookings/${id}`, changes)));
export const removeStaffBooking = (id) =>
    changed('staff-bookings', Boolean(api('DELETE', `/staff-bookings/${id}`)));

// Contact messages and booking inquiries
export const getInquiries = () => list('/inquiries');
export const addInquiry = (inquiry) => changed('inquiries', api('POST', '/inquiries', inquiry));
export const deleteInquiry = (id) => changed('inquiries', Boolean(api('DELETE', `/inquiries/${id}`)));


const inflightPrefetch = new Set();
export function prefetchPortalData(role = "customer", vendorId = "") {
  const targets = ["/vendors"];
  if (role === "admin") {
    targets.push("/staff", "/customer-bookings", "/vendor-bookings", "/staff-bookings", "/inquiries");
  } else if (role === "vendor") {
    targets.push(vendorId ? `/vendor-bookings?vendorId=${encodeURIComponent(String(vendorId).trim())}` : "/vendor-bookings");
  } else if (role === "staff") {
    targets.push("/staff", "/staff-bookings");
  } else {
    targets.push("/customer-bookings");
  }
  targets.forEach((path) => {
    if (inflightPrefetch.has(path)) return;
    inflightPrefetch.add(path);
    Promise.resolve().then(() => {
      try { list(path); } catch (_) {}
      finally { inflightPrefetch.delete(path); }
    });
  });
}

// Refresh data changed in other browsers
const SYNC_CHANNELS = ['vendors', 'staff', 'customer-bookings', 'vendor-bookings', 'staff-bookings', 'inquiries'];
const syncAll = () => SYNC_CHANNELS.forEach(notify);
setInterval(() => { syncAll(); }, 60000);
window.addEventListener('focus', syncAll);
window.addEventListener('online', syncAll);
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncAll(); });
