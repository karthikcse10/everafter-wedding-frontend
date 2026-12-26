import AppRoutes from './routes/AppRoutes.jsx';
import { MotionConfig } from 'framer-motion';

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <AppRoutes />
    </MotionConfig>
  );
}
