import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpIcon } from '../Icons.jsx';
import { profile } from '../../data/profile.js';
import './Footer.css';

const RIVER_PATTERNS = [
  ' ~  ~   ≈≈  ~     -   ~  ~  ≈   ~    ~  ≈≈    ~  ~   -   ~  ≈  ~    ~   ~  ≈≈  ~    -  ~   ~  ',
  '   ≈   ~   ~  ·  ~   ≈≈   ~   ~   -    ~   ~  ≈   ~   ·   ~   ≈≈  ~   ~   -   ~  ≈   ~   ·    ',
  ' ·   ~   -   ~  ~   ·   ~   ≈  ~    ·   -   ~   ~   ≈   ·   ~   -   ~  ~   ·   ~   ≈   ·   ~  ',
  '  ~   ·   ≈   ~   -   ~   ~   ·   ≈   ~   -   ·   ~   ≈≈  ~   -   ~   ·   ~   ≈   ~   -   ·   ',
];

const PEKANBARU_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// Memformat jam saat ini di zona waktu Pekanbaru (Asia/Jakarta) menjadi "Pekanbaru, HH:MM WIB"
function formatPekanbaruTime() {
  return `Pekanbaru, ${PEKANBARU_FORMATTER.format(new Date())} WIB`;
}

// Section 7 (Footer): tautan teknologi resmi dotted, jam live Pekanbaru di atas tombol bulat ↑, dan animasi sungai full-width
export function Footer({ onScrollTop, reducedMotion, t }) {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: false, amount: 0.05 });
  const shouldAnimateWater = isInView && !reducedMotion;
  const [pekanbaruTime, setPekanbaruTime] = useState(formatPekanbaruTime);

  // Memperbarui jam Pekanbaru secara berkala selama komponen ter-mount
  useEffect(() => {
    const updateClock = () => setPekanbaruTime(formatPekanbaruTime());
    updateClock();
    const intervalId = window.setInterval(updateClock, 10000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <motion.footer
      ref={footerRef}
      className="site-footer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="container footer-top">
        <div className="footer-meta">
          <span className="footer-name">{profile.name}</span>
          <p className="footer-built">
            {t('footer.builtWithPrefix')}
            <a
              className="footer-link"
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              React
            </a>
            {', '}
            <a
              className="footer-link"
              href="https://motion.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Motion
            </a>
            {t('footer.builtWithAnd')}
            <a
              className="footer-link"
              href="https://lenis.darkroom.engineering"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lenis
            </a>
          </p>
        </div>

        <div className="footer-right">
          <time className="footer-clock" aria-live="off">
            {pekanbaruTime}
          </time>
          <button
            type="button"
            className="footer-top-btn"
            onClick={onScrollTop}
            aria-label={t('footer.backToTop')}
            title={t('footer.backToTop')}
          >
            <ArrowUpIcon size={18} />
          </button>
        </div>
      </div>

      {/* Sungai ASCII selebar layar (~60px, 4 baris): bergelombang pelan hanya saat footer terlihat */}
      <div className="siak-river-bleed" aria-hidden="true">
        <div className={`siak-river${shouldAnimateWater ? ' is-flowing' : ''}`}>
          {RIVER_PATTERNS.map((pattern, rowIndex) => {
            const repeated = pattern.repeat(4);
            return (
              <div key={rowIndex} className="siak-river-row">
                <div className={`siak-river-track siak-river-track--${rowIndex}`}>
                  <span className="siak-river-chunk">{repeated}</span>
                  <span className="siak-river-chunk">{repeated}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.footer>
  );
}
