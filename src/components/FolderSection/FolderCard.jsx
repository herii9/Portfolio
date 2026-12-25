import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRightIcon } from '../Icons.jsx';

const HOVER_SPRING = { type: 'spring', stiffness: 320, damping: 24 };
const FAN_SPRING = { type: 'spring', stiffness: 220, damping: 22 };
const CARD_REVEAL_EASE = [0.22, 1, 0.36, 1];

const PREVIEW_REST_TRANSFORMS = [
  { x: '-62%', rotate: -9, y: 0 },
  { x: '-38%', rotate: 8, y: 0 },
  { x: '-50%', rotate: -1, y: -4 },
];

const PREVIEW_HIDDEN_TRANSFORM = {
  x: '-50%',
  rotate: 0,
  y: 26,
  scale: 0.9,
  opacity: 0,
};

// Kartu folder interaktif: muncul dari bawah saat di-scroll, lalu gambar di dalamnya mengembang seperti kipas (sekali saja); hover tetap jalan (F3)
export function FolderCard({
  folderId,
  cardIndex = 0,
  isRevealed = true,
  title,
  countLabel,
  ctaLabel,
  previews,
  reducedMotion,
  onOpen,
}) {
  const [hovered, setHovered] = useState(false);
  const [hasFanned, setHasFanned] = useState(reducedMotion);

  // Menandai animasi fan-out selesai supaya hover desktop berikutnya langsung responsif tanpa delay
  useEffect(() => {
    if (reducedMotion) {
      setHasFanned(true);
      return undefined;
    }
    if (!isRevealed || hasFanned) return undefined;
    const timer = window.setTimeout(() => setHasFanned(true), 750 + cardIndex * 100);
    return () => window.clearTimeout(timer);
  }, [isRevealed, hasFanned, reducedMotion, cardIndex]);

  const isLifted = hovered && !reducedMotion && hasFanned;

  return (
    <motion.button
      type="button"
      className="folder-card"
      data-folder={folderId}
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: cardIndex * 0.1, ease: CARD_REVEAL_EASE }
      }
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
            const rest = PREVIEW_REST_TRANSFORMS[index] ?? PREVIEW_REST_TRANSFORMS[0];
            const hoverShiftX = index === 0 ? '-65%' : index === 1 ? '-35%' : '-50%';
            const hoverRotate = index === 0 ? -11 : index === 1 ? 10 : 0;

            const animateTarget = !isRevealed
              ? PREVIEW_HIDDEN_TRANSFORM
              : {
                  x: isLifted ? hoverShiftX : rest.x,
                  rotate: isLifted ? hoverRotate : rest.rotate,
                  y: isLifted ? rest.y - 12 - index * 2 : rest.y,
                  scale: 1,
                  opacity: 1,
                };

            const transitionConfig = reducedMotion
              ? { duration: 0 }
              : hasFanned
                ? HOVER_SPRING
                : { ...FAN_SPRING, delay: 0.18 + cardIndex * 0.1 + index * 0.06 };

            return (
              <motion.div
                key={src}
                className={`folder-preview folder-preview--${index}`}
                initial={reducedMotion ? false : PREVIEW_HIDDEN_TRANSFORM}
                animate={animateTarget}
                transition={transitionConfig}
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
    </motion.button>
  );
}
