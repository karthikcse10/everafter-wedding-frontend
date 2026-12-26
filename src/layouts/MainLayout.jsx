import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import BookingModal from '../components/booking/BookingModal.jsx';
import useScrollTop from '../hooks/useScrollTop.js';

export default function MainLayout() {
  useScrollTop();
  const location = useLocation();

  return (
    <>
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        style={{ minHeight: '70vh' }}
      >
        <Outlet />
      </motion.main>
      <Footer hideExplore={location.pathname === '/login' || location.pathname.startsWith('/login/')} />
      <BookingModal />
    </>
  );
}
