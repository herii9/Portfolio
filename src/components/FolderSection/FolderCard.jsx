import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRightIcon } from '../Icons.jsx';

const SPRING_CONFIG = { type: 'spring', stiffness: 320, damping: 24 };

const PREVIEW_BASE_TRANSFORMS = [
  { x: '-56%', rotate: -5 },
  { x: '-44%', rotate: 4 },
  { x: '-50%', rotate: -1 },
];

// Kartu folder interaktif dengan pratinjau WebP yang naik 12px spring saat hover desktop atau fokus (F3)
export function FolderCard({
  folderId,
  title,
  countLabel,
  ctaLabel,
  previews,
  reducedMotion,
  onOpen,
}) {
  const [hovered, setHovered] = useState(false);
  const isLifted = hovered && !reducedMotion;

  return (
    <button
      type="button"
      className="folder-card"
      data-folder={folderId}
      onClick={(event) => onOpen(folderId, event.currentTarget)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setHovered(false);
      }}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="folder-back">
        <span className="folder-tab" aria-hidden="true" />
        <div className="folder-previews" aria-hidden="true">
          {previews.slice(0, 3).map((src, index) => {
            const base = PREVIEW_BASE_TRANSFORMS[index] ?? PREVIEW_BASE_TRANSFORMS[0];
            return (
              <motion.div
                key={src}
                className={`folder-preview folder-preview--${index}`}
                initial={{ x: base.x, rotate: base.rotate, y: 0 }}
                animate={{
                  x: base.x,
                  rotate: base.rotate,
                  y: isLifted ? -12 - index * 2 : 0,
                }}
                transition={SPRING_CONFIG}
              >
                <img
                  className="folder-preview-img"
                  src={src}
                  alt=""
                  width="400"
                  height="250"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            );
          })}
        </div>

        <div className="folder-front">
          <div className="folder-front-top">
            <div>
              <h3 className="folder-title">{title}</h3>
              <p className="folder-count">{countLabel}</p>
            </div>
            <span className="folder-arrow" aria-hidden="true">
              <ArrowUpRightIcon size={16} />
            </span>
          </div>
          <p className="folder-cta">{ctaLabel}</p>
        </div>
      </div>
    </button>
  );
}
