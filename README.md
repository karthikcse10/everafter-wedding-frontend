# EverAfter - Wedding Event Management (Frontend)

React 18 + Vite + React Router 6 + Framer Motion single page application.

AUTHER
NAME    : s.karthik
CONTACT : 9159421460
EMAIL   : s.karthik10cse@gmail.com
SKILLS  : Java Full Stack Application Development Frontend Reactjs




## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/gallery` | Gallery with filter and lightbox |
| `/packages` | Packages with side-by-side comparison |
| `/contact` | Contact |
| `/login` | Role selection (Admin, Customer, Vendor, Staff) |
| `/login/:role` | Role-specific login form |

## Folder structure

```
src/
  components/   common, layout, gallery, packages, booking, auth
  hooks/        useScrolled, useScrollTop, useLockBody, useBooking
  layouts/      MainLayout (Navbar + Footer + booking modal)
  pages/        Home, About, Services, Gallery, Packages, Contact, auth/*
  routes/       AppRoutes
  data/         siteData.js (content, packages, roles)
  styles/       global.css (design tokens)
```

## Connecting to your Spring Boot backend

- Login submit: `src/pages/auth/RoleLogin.jsx` (`POST /api/auth/login`)
- Booking inquiry: `src/components/booking/BookingModal.jsx` (`POST /api/inquiries`)
- Contact form: `src/pages/Contact.jsx` (`POST /api/contact`)

Gallery photos load from Unsplash. Replace URLs in `src/data/siteData.js` with your own images for production.
