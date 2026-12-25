import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import { CloseIcon } from '../Icons.jsx';
import { ProjectGrid } from './ProjectGrid.jsx';
import { ProjectDetail } from './ProjectDetail.jsx';
import './FolderModal.css';

const DEFAULT_ORIGIN = { x: 0, y: 0, scale: 0.92 };

// Pop-up modal folder dengan animasi zoom dari posisi folder (F4), transisi shared element (F5), dan tutup X/latar/Esc 2-tahap (F6)
export function FolderModal({
  activeFolder,
  items,
  origin = DEFAULT_ORIGIN,
  reducedMotion = false,
  returnFocusRef,
  onClose,
  t,
}) {
  const panelRef = useRef(null);
  const cardRefs = useRef({});
  const lastSelectedRef = useRef(null);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const isOpen = Boolean(activeFolder);

  useFocusTrap(panelRef, isOpen, returnFocusRef);

  useEffect(() => {
    if (!isOpen) {
      setSelectedItemId(null);
      lastSelectedRef.current = null;
    }
  }, [isOpen]);

  // Kembali dari tampilan detail ke grid dan memulihkan fokus ke kartu sebelumnya
  const handleBack = useCallback(() => {
    const idToRestore = selectedItemId ?? lastSelectedRef.current;
    setSelectedItemId(null);
    if (idToRestore) {
      window.requestAnimationFrame(() => {
        cardRefs.current[idToRestore]?.focus();
      });
    }
  }, [selectedItemId]);

  // Memilih satu kartu untuk membuka tampilan detail dan menggulir panel modal ke atas
  const handleSelectItem = useCallback((id) => {
    lastSelectedRef.current = id;
    setSelectedItemId(id);
    if (panelRef.current) {
      panelRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Menangani tombol Escape 2-tahap: dari detail kembali ke grid dulu, lalu dari grid tutup modal (F6)
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (selectedItemId !== null) {
          handleBack();
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedItemId, handleBack, onClose]);

  const selectedItem = selectedItemId
    ? items.find((item) => item.id === selectedItemId) ?? null
    : null;

  const isCertificates = activeFolder === 'certificates';
  const title = isCertificates
    ? t('folders.certificates.title')
    : t('folders.projects.title');

  const ctaText = isCertificates
    ? t('modal.moreCertificates')
    : t('modal.moreProjects');
  const ctaHref = isCertificates
    ? 'https://www.linkedin.com/in/heri-susilo/details/certifications/'
    : 'https://github.com/herii9';

  const safeOrigin = origin ?? DEFAULT_ORIGIN;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.24 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="folder-modal-title"
            data-lenis-prevent
            layoutScroll
            tabIndex={-1}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: safeOrigin.x, y: safeOrigin.y, scale: safeOrigin.scale }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: safeOrigin.x, y: safeOrigin.y, scale: safeOrigin.scale }
            }
            transition={
              reducedMotion
                ? { duration: 0.12 }
                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="modal-header">
              <h2 id="folder-modal-title" className="modal-title">
                {title}
              </h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label={t('modal.close')}
                title={t('modal.close')}
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <LayoutGroup>
              {selectedItem ? (
                <ProjectDetail
                  folderId={activeFolder}
                  item={selectedItem}
                  onBack={handleBack}
                  t={t}
                />
              ) : (
                <ProjectGrid
                  folderId={activeFolder}
                  items={items}
                  onSelectItem={handleSelectItem}
                  cardRefs={cardRefs}
                  t={t}
                />
              )}
            </LayoutGroup>

            <div className="modal-footer-cta">
              <a
                className="modal-footer-link"
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ctaText}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
