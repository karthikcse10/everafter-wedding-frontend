import {
  getVendorRecords as fetchVendorRecords,
  getVendorRecord as fetchVendorRecord,
  saveVendorRecord as createVendorRecord,
  authenticateVendor as loginVendor,
} from '../service/ApiService.js';

export const getVendorRecords = () => fetchVendorRecords();
export const getVendorRecord = (email) => fetchVendorRecord(email);
export const saveVendorRecord = (record) => createVendorRecord(record);
export const authenticateVendor = (identifier, password) => loginVendor(identifier, password);
