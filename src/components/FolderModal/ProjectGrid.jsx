import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRightIcon } from '../Icons.jsx';

const SHARED_SPRING = { type: 'spring', stiffness: 300, damping: 30 };
const SCATTER_SPRING = { type: 'spring', stiffness: 220, damping: 20, mass: 0.9 };
const GRID_SETTLE_SPRING = { type: 'spring', stiffness: 200, damping: 24, mass: 0.9 };

// Pola sebaran acak & tidak simetris untuk 5 kartu di sekitar tengah layar
// Sudut di rentang -18..18°, ukuran 0.85..1.05, z-index berbeda, dan delta melayang halus saat fase hold
const SCATTER_PRESETS = [
  { x: -118, y: -54, rotate: -15, scale: 0.96, z: 2, floatY: -7, floatRotate: -1.6 },
  { x: 96, y: -72, rotate: 14, scale: 0.88, z: 4, floatY: 6, floatRotate: 1.4 },
  { x: -78, y: 66, rotate: 8, scale: 1.04, z: 5, floatY: -5, floatRotate: 1.2 },
  { x: 114, y: 44, rotate: -12, scale: 0.91, z: 3, floatY: 7, floatRotate: -1.3 },
  { x: 14, y: -8, rotate: 5, scale: 1.0, z: 6, floatY: -6, floatRotate: 1.5 },
];

// Grid kartu proyek di dalam modal:
// - Saat dibuka: mulai menumpuk di posisi folder (scale 0.3), meledak acak dengan jeda 60ms,
//   diam 0.6s sambil sedikit melayang, lalu meluncur ke grid 3+2 (HP 1 kolom)
// - Saat acak/hold: kartu hanya berisi gambar 16:10 tanpa panel judul di bawahnya
// - Tetap mendukung hover dan shared element layoutId untuk tampilan detail
export function ProjectGrid({
  items,
  phase = 'grid',
  showTitles = true,
  reducedMotion = false,
  originRef,
  onSelectItem,
  cardRefs,
  t,
}) {
  const slotRefs = useRef({});
  const [canHover, setCanHover] = useState(false);
  const [offsets, setOffsets] = useState(null);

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

  // Mengukur posisi asli setiap slot grid terhadap titik tengah folder asal dan titik tengah layar
  // Menggunakan elemen slot tanpa transform supaya koordinat akhir selalu akurat
  useLayoutEffect(() => {
    if (reducedMotion || phase === 'grid' || offsets) return;

    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;
    const folderRect = originRef?.current?.getBoundingClientRect();
    const folderCenterX = folderRect ? folderRect.left + folderRect.width / 2 : viewportCenterX;
    const folderCenterY = folderRect ? folderRect.top + folderRect.height / 2 : viewportCenterY;

    const nextOffsets = {};
    let measured = 0;

    items.forEach((item) => {
      const slotEl = slotRefs.current[item.id];
      if (!slotEl) return;
      const r = slotEl.getBoundingClientRect();
      const slotCenterX = r.left + r.width / 2;
      const slotCenterY = r.top + r.height / 2;
      nextOffsets[item.id] = {
        origin: {
          x: folderCenterX - slotCenterX,
          y: folderCenterY - slotCenterY,
        },
        center: {
          x: viewportCenterX - slotCenterX,
          y: viewportCenterY - slotCenterY,
        },
      };
      measured += 1;
    });

    if (measured > 0) {
      setOffsets(nextOffsets);
    }
  }, [items, phase, reducedMotion, originRef, offsets]);

  const isScattered = !reducedMotion && (phase === 'scatter' || phase === 'hold');
  const needsMeasurement = !reducedMotion && phase !== 'grid' && !offsets;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const jitterScale = isMobile ? 0.36 : 1;
  const mobileCardScale = isMobile ? 0.88 : 1;

  return (
    <div
      className={`modal-grid${isScattered ? ' is-scattered' : ''}`}
      data-phase={phase}
    >
      {items.map((item, index) => {
        const title = t(item.titleKey);
        const subtitle = t(item.descKey);
        const preset = SCATTER_PRESETS[index % SCATTER_PRESETS.length];
        const coords = offsets?.[item.id];
        const origin = coords?.origin ?? { x: 0, y: 0 };
        const center = coords?.center ?? { x: 0, y: 0 };

        const targetAnimate =
          phase === 'scatter' && !reducedMotion
            ? {
                x: center.x + preset.x * jitterScale,
                y: center.y + preset.y * jitterScale,
                rotate: preset.rotate,
                scale: preset.scale * mobileCardScale,
                opacity: 1,
              }
            : phase === 'hold' && !reducedMotion
              ? {
                  x: center.x + preset.x * jitterScale,
                  y: center.y + (preset.y + preset.floatY) * jitterScale,
                  rotate: preset.rotate + preset.floatRotate,
                  scale: preset.scale * mobileCardScale,
                  opacity: 1,
                }
              : {
                  x: 0,
                  y: 0,
                  rotate: 0,
                  scale: 1,
                  opacity: 1,
                };

        const transition = reducedMotion
          ? { duration: 0 }
          : phase === 'scatter'
            ? { ...SCATTER_SPRING, delay: index * 0.06 }
            : phase === 'hold'
              ? { duration: 0.6, ease: 'easeInOut' }
              : phase === 'grid' && offsets
                ? { ...GRID_SETTLE_SPRING, delay: index * 0.06 }
                : SHARED_SPRING;

        return (
          <div
            key={item.id}
            ref={(el) => {
              slotRefs.current[item.id] = el;
            }}
            className="modal-grid-slot"
            style={{ zIndex: isScattered ? preset.z : 'auto' }}
          >
            {needsMeasurement ? (
              <div className="modal-card-slot-placeholder" aria-hidden="true" />
            ) : (
              <motion.button
                ref={(el) => {
                  if (cardRefs?.current) cardRefs.current[item.id] = el;
                }}
                type="button"
                className="modal-card"
                layoutId={`project-${item.id}`}
                style={{
                  '--card-border-color': item.borderColor,
                  borderRadius: 12,
                  zIndex: isScattered ? preset.z : 'auto',
                  position: 'relative',
                }}
                initial={
                  reducedMotion || phase === 'grid'
                    ? false
                    : {
                        x: origin.x,
                        y: origin.y,
                        rotate: 0,
                        scale: 0.3,
                        opacity: 0.2,
                      }
                }
                animate={targetAnimate}
                whileHover={canHover && phase === 'grid' && showTitles ? { y: -4 } : undefined}
                transition={transition}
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
                    loading="eager"
                    decoding="async"
                  />
                  {showTitles && (
                    <span className="modal-card-arrow" aria-hidden="true">
                      <ArrowUpRightIcon size={15} />
                    </span>
                  )}
                </motion.div>

                {showTitles && (
                  <motion.div
                    className="modal-card-body"
                    initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <h3 className="modal-card-title">{title}</h3>
                    <p className="modal-card-meta">{subtitle}</p>
                  </motion.div>
                )}
              </motion.button>
            )}
          </div>
        );
      })}
    </div>
  );
}
