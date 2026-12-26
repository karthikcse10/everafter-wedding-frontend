import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import { BookingProvider } from '../hooks/useBooking.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Services from '../pages/Services.jsx';
import Gallery from '../pages/Gallery.jsx';
import Packages from '../pages/Packages.jsx';
import Contact from '../pages/Contact.jsx';
import Login from '../pages/auth/Login.jsx';
import RoleLogin from '../pages/auth/RoleLogin.jsx';
import AdminDashboard from '../pages/AdminDashboard.jsx';
import CustomerDashboard from '../pages/CustomerDashboard.jsx';
import VendorDashboard from '../pages/VendorDashboard.jsx';
import StaffDashboard from '../pages/StaffDashboard.jsx';
import NotFound from '../pages/NotFound.jsx';

export default function AppRoutes() {
  return (
    <BookingProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/:role" element={<RoleLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/customer-dashboard" element={<CustomerDashboard />} />
          <Route path="/vendor-dashboard" element={<VendorDashboard />} />
          <Route path="/staff-dashboard" element={<StaffDashboard />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BookingProvider>
  );
}
