import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import './JourneyTimeline.css';

const THRESHOLDS = [0.08, 0.45, 0.8];

// Section 4 (Perjalanan): timeline scroll-driven dua arah dengan garis scaleY dan titik aktif (F1)
export function JourneyTimeline({ items, reducedMotion, t }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 60%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSteps, setActiveSteps] = useState(() =>
    reducedMotion ? items.map(() => true) : items.map(() => false)
  );

  useEffect(() => {
    if (reducedMotion) {
      setActiveSteps(items.map(() => true));
    } else {
      const current = smoothProgress.get();
      setActiveSteps(items.map((_, index) => current >= (THRESHOLDS[index] ?? 0.8)));
    }
  }, [reducedMotion, items, smoothProgress]);

  // Mengaktifkan atau menonaktifkan titik dan item timeline mengikuti arah gerak garis scroll
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (reducedMotion) return;
    setActiveSteps((prev) => {
      const next = items.map((_, index) => latest >= (THRESHOLDS[index] ?? 0.8));
      const changed = next.some((value, idx) => value !== prev[idx]);
      return changed ? next : prev;
    });
  });

  return (
    <section ref={sectionRef} id="journey" className="journey-section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <h2 className="section-title">{t('journey.title')}</h2>
        <div className="journey-track">
          <span className="timeline-line-base" aria-hidden="true" />
          <motion.span
            className="timeline-line-fill"
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : smoothProgress }}
          />

          {items.map((item, index) => {
            const isActive = reducedMotion || activeSteps[index];
            return (
              <article
                key={item.id}
                className={`timeline-item${isActive ? ' is-active' : ''}`}
              >
                <span
                  className={`timeline-dot${isActive ? ' is-active' : ''}`}
                  aria-hidden="true"
                />
                <div className="timeline-header">
                  <h3 className="timeline-title">{t(item.titleKey)}</h3>
                  <span className="timeline-period">{t(item.periodKey)}</span>
                </div>
                <p className="timeline-org">{t(item.orgKey)}</p>
                <p className="timeline-desc">{t(item.descKey)}</p>
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
