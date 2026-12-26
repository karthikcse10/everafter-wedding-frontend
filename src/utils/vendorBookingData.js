import {
  getVendorBookingRecords as fetchVendorBookingRecords,
  getVendorBookings as fetchVendorBookings,
  getCustomerVendorBookings as fetchCustomerVendorBookings,
  addVendorBooking as createVendorBooking,
  updateVendorBooking as changeVendorBooking,
  removeVendorBooking as deleteVendorBooking,
} from '../service/ApiService.js';

export const getVendorBookingRecords = () => fetchVendorBookingRecords();
export const getVendorBookings = (vendorId, vendorName) => fetchVendorBookings(vendorId, vendorName);
export const getCustomerVendorBookings = (email) => fetchCustomerVendorBookings(email);
export const addVendorBooking = (booking) => createVendorBooking(booking);
export const updateVendorBooking = (bookingId, changes) => changeVendorBooking(bookingId, changes);
export const removeVendorBooking = (bookingId) => deleteVendorBooking(bookingId);
