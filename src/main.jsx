import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import App from './App.jsx';

// Titik masuk React; membungkus aplikasi dengan MotionConfig agar menghormati reduced motion sistem
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
