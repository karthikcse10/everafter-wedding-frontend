/**
 * Per-role login configuration. Each role gets a distinct layout, copy and field set.
 * type: text | email | password | select | otp
 */
export const ROLE_CONFIG = {
  admin: {
    title: 'Admin Console',
    subtitle: 'Secure access for platform administrators.',
    icon: '🛡️',
    accent: '#2f4a3a',
    gradient: 'linear-gradient(160deg, #1f3327, #2f4a3a 60%, #3d5f4a)',
    layout: 'split',
    highlights: ['Manage bookings and events', 'Approve vendors and staff', 'Revenue and analytics'],
    notice: 'Sign in with your administrator username and password.',
    fields: [
      { name: 'username', label: 'Username', type: 'text', placeholder: 'Enter your username', required: true },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', required: true },
    ],
    cta: 'Access Console',
    links: [],
  },
  customer: {
    title: 'Customer Sign In',
    subtitle: 'Enter your email to continue to your wedding dashboard.',
    icon: '💞',
    accent: '#b8924a',
    gradient: 'linear-gradient(160deg, #f1dcd3, #e8d3a5)',
    layout: 'centered',
    highlights: ['Track planning progress', 'Manage guests and RSVPs', 'View invoices and payments'],
    notice: '',
    fields: [
      { name: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com', required: true },
    ],
    cta: 'Continue with email',
    links: [],
  },
  vendor: {
    title: 'Vendor Studio',
    subtitle: 'New vendors can register their business. Registered vendors can sign in to the studio.',
    icon: '🎨',
    accent: '#7d6a8f',
    gradient: 'linear-gradient(160deg, #3d3350, #7d6a8f)',
    layout: 'split-right',
    highlights: ['View upcoming event assignments', 'Send quotes and invoices', 'Update your service calendar'],
    notice: 'Your registration details are saved securely on this device for this demo.',
    fields: [
      { name: 'vendorId', label: 'Vendor ID or email', type: 'text', placeholder: 'VND-1024', required: true },
      { name: 'category', label: 'Service category', type: 'select', required: true, options: ['Decor and Floral', 'Catering', 'Photography', 'Music and Entertainment', 'Transport', 'Makeup and Styling', 'Other'] },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', required: true },
    ],
    remember: true,
    cta: 'Enter Studio',
    links: [{ label: 'Forgot password?', to: '#' }],
    footer: { text: 'Want to partner with us?', label: 'Get in touch', to: '/contact' },
  },
  staff: {
    title: 'Staff Portal',
    subtitle: 'Your schedule, tasks and on-ground coordination in one place.',
    icon: '🧑‍💼',
    accent: '#4f7f8f',
    gradient: 'linear-gradient(160deg, #26434d, #4f7f8f)',
    layout: 'centered-dark',
    highlights: ['Daily event schedule', 'Task checklists', 'Team announcements'],
    notice: 'Use your employee ID issued by HR.',
    fields: [
      { name: 'employeeId', label: 'Employee ID', type: 'text', placeholder: 'EMP-0042', required: true },
      { name: 'department', label: 'Department', type: 'select', required: true, options: ['Event Coordination', 'Decor and Setup', 'Guest Relations', 'Logistics', 'Finance'] },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', required: true },
    ],
    cta: 'Clock In to Portal',
    links: [{ label: 'Need help signing in?', to: '/contact' }],
  },
};
