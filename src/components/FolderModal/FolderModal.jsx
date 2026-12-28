import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import { CloseIcon } from '../Icons.jsx';
import { ProjectGrid } from './ProjectGrid.jsx';
import { ProjectDetail } from './ProjectDetail.jsx';
import './FolderModal.css';

// Pop-up modal folder Projects:
// - Latar memudar dan blur
// - Kelima kartu keluar menumpuk kecil dari posisi folder (scale 0.3), meledak acak dengan jeda 60ms
// - Diam 0,6 detik sambil sedikit melayang, lalu meluncur ke grid 3+2 (kemiringan 0, ukuran normal)
// - Judul & deskripsi baru muncul setelah kartu berbaris rapi di grid
// - Reduced motion langsung menampilkan grid
export function FolderModal({
  isOpen,
  items,
  reducedMotion = false,
  returnFocusRef,
  onClose,
  t,
}) {
  const panelRef = useRef(null);
  const cardRefs = useRef({});
  const lastSelectedRef = useRef(null);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [phase, setPhase] = useState('grid');
  const [showTitles, setShowTitles] = useState(true);

  useFocusTrap(panelRef, isOpen, returnFocusRef);

  // Mengatur tahapan animasi scatter -> hold -> grid -> judul muncul setiap modal dibuka
  useEffect(() => {
    if (!isOpen) {
      setSelectedItemId(null);
      lastSelectedRef.current = null;
      return undefined;
    }

    if (reducedMotion) {
      setPhase('grid');
      setShowTitles(true);
      return undefined;
    }

    setPhase('scatter');
    setShowTitles(false);

    const holdTimer = window.setTimeout(() => {
      setPhase('hold');
    }, 650);

    const gridTimer = window.setTimeout(() => {
      setPhase('grid');
    }, 1250);

    const titlesTimer = window.setTimeout(() => {
      setShowTitles(true);
    }, 1750);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(gridTimer);
      window.clearTimeout(titlesTimer);
    };
  }, [isOpen, reducedMotion]);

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

  // Memilih satu kartu untuk membuka tampilan detail shared element (F5)
  const handleSelectItem = useCallback(
    (id) => {
      if (phase !== 'grid') return;
      lastSelectedRef.current = id;
      setSelectedItemId(id);
      if (panelRef.current) {
        panelRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [phase]
  );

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className={`modal-panel modal-panel--scatter${phase !== 'grid' ? ' is-gathering' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="folder-modal-title"
            data-lenis-prevent
            layoutScroll
            tabIndex={-1}
            initial={{ opacity: reducedMotion ? 0 : 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="modal-header"
              initial={false}
              animate={{ opacity: showTitles ? 1 : 0, y: showTitles ? 0 : 8 }}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 id="folder-modal-title" className="modal-title">
                {t('folders.projects.title')}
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
            </motion.div>

            <LayoutGroup>
              {selectedItem ? (
                <ProjectDetail
                  folderId="projects"
                  item={selectedItem}
                  onBack={handleBack}
                  t={t}
                />
              ) : (
                <ProjectGrid
                  items={items}
                  phase={phase}
                  showTitles={showTitles}
                  reducedMotion={reducedMotion}
                  originRef={returnFocusRef}
                  onSelectItem={handleSelectItem}
                  cardRefs={cardRefs}
                  t={t}
                />
              )}
            </LayoutGroup>

            <motion.div
              className="modal-footer-cta"
              initial={false}
              animate={{ opacity: showTitles ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
            >
              <a
                className="modal-footer-link"
                href="https://github.com/herii9"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('modal.moreProjects')}
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
