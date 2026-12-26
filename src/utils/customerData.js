import {
  getCustomerRecords as fetchCustomerRecords,
  getCustomerRecord as fetchCustomerRecord,
  saveCustomerRecord as createCustomerRecord,
  addCustomerBooking as createCustomerBooking,
  updateCustomerBooking as changeCustomerBooking,
  removeCustomerBooking as deleteCustomerBooking,
} from '../service/ApiService.js';

export const getCustomerRecords = () => fetchCustomerRecords();
export const getCustomerRecord = (email) => fetchCustomerRecord(email);
export const saveCustomerRecord = (record) => createCustomerRecord(record);
export function addCustomerBooking(email, booking) {
  const saved = createCustomerBooking(email, booking);
  return saved ? fetchCustomerRecord(email) : null;
}

export function updateCustomerBooking(email, bookingId, changes) {
  const saved = changeCustomerBooking(email, bookingId, changes);
  return saved ? fetchCustomerRecord(email) : null;
}

export function removeCustomerBooking(email, bookingId) {
  const saved = deleteCustomerBooking(email, bookingId);
  return saved ? fetchCustomerRecord(email) : null;
}
