import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './FaceAvatar.css';

const MAX_OFFSET = 2;
const SPRING_CONFIG = { stiffness: 320, damping: 24, mass: 0.4 };

// Avatar wajah SVG interaktif di Bar Atas dengan pupil yang mengikuti kursor atau sentuhan (F8)
export function FaceAvatar({ size = 32, reducedMotion = false }) {
  const svgRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pupilX = useSpring(rawX, SPRING_CONFIG);
  const pupilY = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (reducedMotion) {
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }

    // Menghitung sudut arah kursor terhadap pusat avatar dan membatasi pergeseran pupil maks 2px
    const updatePupils = (clientX, clientY) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.001) {
        rawX.set(0);
        rawY.set(0);
        return;
      }
      const angle = Math.atan2(dy, dx);
      const clamped = Math.min(MAX_OFFSET, distance / 20);
      rawX.set(Math.cos(angle) * clamped);
      rawY.set(Math.sin(angle) * clamped);
    };

    const handleMouseMove = (event) => {
      updatePupils(event.clientX, event.clientY);
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];
      if (touch) updatePupils(touch.clientX, touch.clientY);
    };

    // Mengembalikan posisi pupil ke tengah saat sentuhan dilepas
    const resetPupils = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', resetPupils, { passive: true });
    window.addEventListener('touchcancel', resetPupils, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', resetPupils);
      window.removeEventListener('touchcancel', resetPupils);
    };
  }, [reducedMotion, rawX, rawY]);

  return (
    <svg
      ref={svgRef}
      className="face-avatar-svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      {/* Head */}
      <circle
        cx="16"
        cy="16"
        r="15"
        fill="var(--avatar-face)"
        stroke="var(--avatar-border)"
        strokeWidth="1.25"
      />
      {/* Left Eye */}
      <circle
        cx="11.2"
        cy="15"
        r="4"
        fill="var(--avatar-eye-bg)"
        stroke="var(--avatar-eye-stroke)"
        strokeWidth="1.15"
      />
      {/* Right Eye */}
      <circle
        cx="20.8"
        cy="15"
        r="4"
        fill="var(--avatar-eye-bg)"
        stroke="var(--avatar-eye-stroke)"
        strokeWidth="1.15"
      />
      {/* Left Pupil */}
      <motion.circle
        className="face-pupil"
        cx="11.2"
        cy="15"
        r="1.65"
        fill="var(--avatar-pupil)"
        style={reducedMotion ? undefined : { x: pupilX, y: pupilY }}
      />
      {/* Right Pupil */}
      <motion.circle
        className="face-pupil"
        cx="20.8"
        cy="15"
        r="1.65"
        fill="var(--avatar-pupil)"
        style={reducedMotion ? undefined : { x: pupilX, y: pupilY }}
      />
      {/* Subtle mouth */}
      <path
        d="M13 21.5c1.2 1.2 4.8 1.2 6 0"
        fill="none"
        stroke="var(--avatar-mouth)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
