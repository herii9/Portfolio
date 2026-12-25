import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRightIcon } from '../Icons.jsx';

const SHARED_SPRING = { type: 'spring', stiffness: 300, damping: 30 };

// Grid kartu proyek atau sertifikat di dalam modal dengan hover lift, zoom gambar, panah pojok, dan shared element layoutId (F4, F5)
export function ProjectGrid({ folderId, items, onSelectItem, cardRefs, t }) {
  const isCert = folderId === 'certificates';
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanHover(hoverMq.matches && !motionMq.matches);
    sync();
    hoverMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      hoverMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="modal-grid">
      {items.map((item) => {
        const title = t(item.titleKey);
        const subtitle = isCert
          ? `${t(item.institutionKey)} · ${t(item.yearKey)}`
          : t(item.descKey);

        return (
          <motion.button
            key={item.id}
            ref={(el) => {
              if (cardRefs?.current) cardRefs.current[item.id] = el;
            }}
            type="button"
            className="modal-card"
            layoutId={`project-${item.id}`}
            style={{ borderRadius: 12 }}
            whileHover={canHover ? { y: -4 } : undefined}
            transition={SHARED_SPRING}
            onClick={() => onSelectItem(item.id)}
          >
            <motion.div
              className="modal-card-image-wrap"
              layoutId={`project-image-${item.id}`}
              transition={SHARED_SPRING}
            >
              <img
                className={`modal-card-image${isCert ? ' modal-card-image--contain' : ''}`}
                src={item.image}
                alt={title}
                width="800"
                height="500"
                loading="lazy"
                decoding="async"
              />
              <span className="modal-card-arrow" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </motion.div>
            <div className="modal-card-body">
              <h3 className="modal-card-title">{title}</h3>
              <p className="modal-card-meta">{subtitle}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
