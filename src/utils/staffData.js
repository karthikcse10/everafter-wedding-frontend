import {
  getStaffRecords as fetchStaffRecords,
  getStaffRecord as fetchStaffRecord,
  saveStaffRecord as createStaffRecord,
  authenticateStaff as loginStaff,
} from '../service/ApiService.js';

export const getStaffRecords = () => fetchStaffRecords();
export const getStaffRecord = (email) => fetchStaffRecord(email);
export const saveStaffRecord = (record) => createStaffRecord(record);
export const authenticateStaff = (email, password) => loginStaff(email, password);
