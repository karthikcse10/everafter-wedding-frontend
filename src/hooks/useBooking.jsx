import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [state, setState] = useState({ open: false, packageId: '' });

  const openBooking = useCallback((packageId = '') => setState({ open: true, packageId }), []);
  const closeBooking = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  const value = useMemo(() => ({ ...state, openBooking, closeBooking }), [state, openBooking, closeBooking]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export default function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}
