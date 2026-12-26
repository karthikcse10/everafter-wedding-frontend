const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=90`;

export const BRAND = {
  name: 'EverAfter',
  tagline: 'Weddings, beautifully orchestrated',
  email: 'hello@everafter.events',
  phone: '+91 98765 43210',
  address: '12 Garden Avenue, Erode, Tamil Nadu 638001',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/packages', label: 'Packages' },
  { to: '/contact', label: 'Contact' },
];

export const IMAGES = {
  hero: u('photo-1519741497674-611481863552', 2200),
  about: u('photo-1511795409834-ef04bbd61622', 1400),
  story: u('photo-1522673607200-164d1b6ce486', 1400),
  cta: u('photo-1464366400600-7168b8af9bc3', 2200),
};

export const STATS = [
  { value: '850+', label: 'Weddings Delivered' },
  { value: '12', label: 'Years of Experience' },
  { value: '120+', label: 'Trusted Vendors' },
  { value: '4.9/5', label: 'Average Client Rating' },
];

export const SERVICES = [
  { icon: '💍', title: 'Full Wedding Planning', text: 'From the first consultation to the final farewell, our planners manage timelines, budgets, vendors and every small detail.', points: ['Dedicated lead planner', 'Budget and timeline tracking', 'Vendor negotiation', 'Guest management', 'Ceremony rehearsal coordination', 'Personalised planning checklist'] },
  { icon: '💐', title: 'Floral and Decor Design', text: 'Natural, textured and seasonal decor concepts that turn any venue into a story that feels completely yours.', points: ['Mandap and stage design', 'Floral installations', 'Lighting and ambience', 'Table styling', 'Welcome area and signage styling', 'Seasonal flower selection'] },
  { icon: '🍽️', title: 'Catering and Dining', text: 'Curated South Indian, North Indian and continental menus prepared by hand-picked chefs and served with grace.', points: ['Menu tasting sessions', 'Live food counters', 'Custom dietary menus', 'Professional service staff', 'Beverage and dessert selections', 'Dining schedule coordination'] },
  { icon: '📸', title: 'Photography and Film', text: 'Candid, cinematic coverage that preserves every laugh, ritual and quiet glance for decades to come.', points: ['Pre-wedding shoots', 'Drone coverage', 'Highlight films', 'Premium albums', 'Family and group portraits', 'Coverage planned around key rituals'] },
  { icon: '🎶', title: 'Music and Entertainment', text: 'Live bands, DJs, traditional nadaswaram and choreographed sangeet performances that keep the celebration alive.', points: ['Live bands and DJs', 'Sangeet choreography', 'Traditional artists', 'Sound and stage setup', 'Event hosting and announcements', 'Music tailored to each celebration'] },
  { icon: '🚗', title: 'Guest Hospitality', text: 'Seamless travel, accommodation and welcome experiences so that every guest feels like family.', points: ['Airport and station pickups', 'Hotel block bookings', 'Welcome hampers', 'On-site help desk', 'Guest arrival and RSVP coordination', 'Travel support for elders and families'] },
];

export const PROCESS = [
  { step: '01', title: 'Discover', text: 'We listen to your vision, culture, guest list and budget in a relaxed consultation.' },
  { step: '02', title: 'Design', text: 'Moodboards, venue shortlists and vendor lineups are curated just for you.' },
  { step: '03', title: 'Coordinate', text: 'Our team locks timelines, rehearsals and logistics so nothing is left to chance.' },
  { step: '04', title: 'Celebrate', text: 'You enjoy the day while we quietly make everything run perfectly.' },
];

export const TESTIMONIALS = [
  { name: 'Priya and Arun', place: 'Erode', text: 'EverAfter handled three days of events without a single hiccup. Our families still talk about the decor.' },
  { name: 'Divya and Karthik', place: 'Coimbatore', text: 'The team felt like extended family. Every vendor arrived on time and the budget stayed exactly on track.' },
  { name: 'Meena and Suresh', place: 'Salem', text: 'A stress-free wedding is rare, and this was exactly that. Truly premium service from start to finish.' },
];

export const TEAM = [
  { name: 'Anitha Raghavan', role: 'Founder and Lead Planner', img: u('photo-1494790108377-be9c29b29330', 900) },
  { name: 'Vignesh Kumar', role: 'Head of Design', img: u('photo-1500648767791-00dcc994a43e', 900) },
  { name: 'Sowmya Iyer', role: 'Vendor Relations', img: u('photo-1438761681033-6461ffad8d80', 900) },
];

export const VALUES = [
  { title: 'Authenticity', text: 'Your traditions and personality lead every design decision.' },
  { title: 'Transparency', text: 'Clear pricing, honest advice and no hidden charges.' },
  { title: 'Craftsmanship', text: 'Detail-obsessed execution from invitations to farewells.' },
  { title: 'Care', text: 'We treat every family as our own, every single time.' },
];

export const GALLERY_CATEGORIES = ['All', 'Ceremony', 'Decor', 'Reception', 'Portraits'];

export const GALLERY = [
  { id: 1, cat: 'Ceremony', title: 'Sunrise Vows', src: u('photo-1519741497674-611481863552'), tall: true },
  { id: 2, cat: 'Decor', title: 'Garden Table Styling', src: u('photo-1511795409834-ef04bbd61622') },
  { id: 3, cat: 'Portraits', title: 'The First Look', src: u('photo-1522673607200-164d1b6ce486'), tall: true },
  { id: 4, cat: 'Decor', title: 'Floral Archway', src: u('photo-1464366400600-7168b8af9bc3') },
  { id: 5, cat: 'Reception', title: 'Golden Hour Toast', src: u('photo-1469371670807-013ccf25f16a') },
  { id: 6, cat: 'Decor', title: 'Soft Blooms', src: u('photo-1507504031003-b417219a0fde'), tall: true },
  { id: 7, cat: 'Ceremony', title: 'Aisle of Petals', src: u('photo-1519225421980-715cb0215aed') },
  { id: 8, cat: 'Portraits', title: 'Timeless Together', src: u('photo-1520854221256-17451cc331bf') },
  { id: 9, cat: 'Reception', title: 'Evening Celebration', src: u('photo-1478146896981-b80fe463b330') },
  { id: 10, cat: 'Ceremony', title: 'A Moment of Blessing', src: u('photo-1511285560929-80b456fea0bc'), tall: true },
  { id: 11, cat: 'Decor', title: 'An Evening in Bloom', src: u('photo-1529636798458-92182e662485') },
  { id: 12, cat: 'Reception', title: 'The Celebration Begins', src: u('photo-1469371670807-013ccf25f16a'), tall: true },
  { id: 13, cat: 'Portraits', title: 'Together in the Moment', src: u('photo-1537633552985-df8429e8048b') },
  { id: 14, cat: 'Decor', title: 'A Table Set with Care', src: u('photo-1523438885200-e635ba2c371e'), tall: true },
  { id: 15, cat: 'Ceremony', title: 'The Wedding Gathering', src: u('photo-1515934751635-c81c6bc9a2d8') },
  { id: 16, cat: 'Reception', title: 'Candlelit Reception', src: u('photo-1769812343775-85a27e6a076c'), tall: true },
  { id: 17, cat: 'Ceremony', title: 'Floral Arch and Aisle', src: u('photo-1770757588246-f1988bdd9b49') },
  { id: 18, cat: 'Ceremony', title: 'An Outdoor Gathering', src: u('photo-1772127822562-a898d9f5733c'), tall: true },
  { id: 19, cat: 'Decor', title: 'Flowers and Celebration', src: u('photo-1747115275473-bec127260d9c') },
  { id: 20, cat: 'Reception', title: 'An Evening at the Table', src: u('photo-1768594238792-95da17eb1fd2'), tall: true },
  { id: 21, cat: 'Ceremony', title: 'A Beachside Ceremony', src: u('photo-1783818413085-b6ec40e8e818') },
  { id: 22, cat: 'Decor', title: 'A Floral Wedding Hall', src: u('photo-1779308936221-89739e035a53') },
  { id: 23, cat: 'Reception', title: 'A Celebration in Style', src: u('photo-1751428948144-06efd8b6dcc2') },
  { id: 24, cat: 'Portraits', title: 'A Scenic Wedding Moment', src: u('photo-1792015939252-232064694652') },
];

export const PACKAGES = [
  {
    id: 'essential', name: 'Essential', price: 250000, tag: 'For intimate celebrations', featured: false,
    features: { guests: 'Up to 150', days: '1 day', planner: 'Day-of coordinator', decor: 'Standard decor', catering: 'Menu consultation', photography: '6 hours coverage', entertainment: false, hospitality: false, honeymoon: false },
  },
  {
    id: 'signature', name: 'Signature', price: 600000, tag: 'Our most loved package', featured: true,
    features: { guests: 'Up to 400', days: '2 days', planner: 'Dedicated planner', decor: 'Premium floral decor', catering: 'Tasting plus live counters', photography: 'Full day plus drone', entertainment: true, hospitality: true, honeymoon: false },
  },
  {
    id: 'royal', name: 'Royal', price: 1200000, tag: 'The complete grand experience', featured: false,
    features: { guests: '800+', days: '3 to 4 days', planner: 'Planning team of 3', decor: 'Bespoke designer decor', catering: 'Multi-cuisine premium', photography: 'Cinematic film team', entertainment: true, hospitality: true, honeymoon: true },
  },
];

export const FEATURE_LABELS = {
  guests: 'Guest capacity',
  days: 'Event duration',
  planner: 'Planning support',
  decor: 'Decor and floral',
  catering: 'Catering',
  photography: 'Photography and film',
  entertainment: 'Music and entertainment',
  hospitality: 'Guest hospitality',
  honeymoon: 'Honeymoon planning',
};

export const FAQS = [
  { q: 'How early should we book?', a: 'We recommend booking 8 to 12 months ahead for peak season dates, though we have also delivered beautiful weddings in under 3 months.' },
  { q: 'Can packages be customised?', a: 'Absolutely. Every package is a starting point and can be tailored to your guest list, traditions and budget.' },
  { q: 'Do you travel for destination weddings?', a: 'Yes. We plan weddings across Tamil Nadu, Kerala, Karnataka and select destinations across India.' },
  { q: 'What is the payment schedule?', a: 'A 30 percent booking amount, 40 percent two months before the event, and the balance one week prior.' },
];

export const ROLES = [
  { id: 'admin', title: 'Admin', icon: '🛡️', desc: 'Manage events, bookings, vendors and the entire platform.', accent: '#2f4a3a' },
  { id: 'customer', title: 'Customer', icon: '💞', desc: 'Track your wedding plan, budget, guests and timeline.', accent: '#b8924a' },
  { id: 'vendor', title: 'Vendor', icon: '🎨', desc: 'View assignments, send quotations and manage your services.', accent: '#7d6a8f' },
  { id: 'staff', title: 'Staff', icon: '🧑‍💼', desc: 'Access schedules, tasks and on-ground event coordination.', accent: '#4f7f8f' },
];

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
