import { motion } from 'motion/react';

const SHARED_SPRING = { type: 'spring', stiffness: 300, damping: 30 };

// Grid kartu proyek atau sertifikat di dalam modal dengan layoutId untuk transisi shared element (F4, F5)
export function ProjectGrid({ folderId, items, onSelectItem, cardRefs, t }) {
  const isCert = folderId === 'certificates';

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
            transition={SHARED_SPRING}
            onClick={() => onSelectItem(item.id)}
          >
            <motion.div
              className="modal-card-image-wrap"
              layoutId={`project-image-${item.id}`}
              transition={SHARED_SPRING}
            >
              <img
                className="modal-card-image"
                src={item.image}
                alt={title}
                width="800"
                height="500"
                loading="lazy"
                decoding="async"
              />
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
