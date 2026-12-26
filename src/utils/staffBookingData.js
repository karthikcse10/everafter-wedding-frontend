import {
  getStaffBookingRecords as fetchStaffBookingRecords,
  addStaffBooking as createStaffBooking,
  updateStaffBooking as changeStaffBooking,
  removeStaffBooking as deleteStaffBooking,
} from '../service/ApiService.js';

export const getStaffBookingRecords = () => fetchStaffBookingRecords();
export const addStaffBooking = (booking) => createStaffBooking(booking);
export const updateStaffBooking = (bookingId, changes) => changeStaffBooking(bookingId, changes);
export const removeStaffBooking = (bookingId) => deleteStaffBooking(bookingId);
