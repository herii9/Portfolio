import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from './hooks/useTheme.js';
import { useI18n } from './hooks/useI18n.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useLenis } from './hooks/useLenis.js';
import { TopBar } from './components/TopBar/TopBar.jsx';
import { Header } from './components/Header/Header.jsx';
import { Bio } from './components/Bio/Bio.jsx';
import { ContactLinks } from './components/ContactLinks/ContactLinks.jsx';
import { JourneyTimeline } from './components/JourneyTimeline/JourneyTimeline.jsx';
import { TechStackMarquee } from './components/TechStackMarquee/TechStackMarquee.jsx';
import { FolderSection } from './components/FolderSection/FolderSection.jsx';
import { FolderModal } from './components/FolderModal/FolderModal.jsx';
import { Footer } from './components/Footer/Footer.jsx';
import { journeyItems } from './data/journey.js';
import { projects } from './data/projects.js';
import { certificates } from './data/certificates.js';
import { profile } from './data/profile.js';

const DEFAULT_MODAL_ORIGIN = { x: 0, y: 0, scale: 0.92 };

// Komponen utama yang mengatur layout halaman, tema, bahasa, TopBar, Lenis, dan modal folder
export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useI18n();
  const reducedMotion = useReducedMotion();
  const avatarRef = useRef(null);
  const triggerRef = useRef(null);
  const [showTopBarAvatar, setShowTopBarAvatar] = useState(false);
  const [activeFolder, setActiveFolder] = useState(null);
  const [modalOrigin, setModalOrigin] = useState(DEFAULT_MODAL_ORIGIN);
  const [introDone, setIntroDone] = useState(false);

  const isModalOpen = Boolean(activeFolder);
  const { scrollToTop } = useLenis({ disabled: reducedMotion || isModalOpen });

  // Calculate intro word timing once (~1s total including 0.36s per-word duration)
  // Menghitung jeda antar kata agar total animasi blur reveal intro selesai dalam ~1 detik
  const introStepDelay = useMemo(() => {
    const nameWords = profile.name.split(' ').filter(Boolean).length;
    const bio1Words = t('bio.line1').split(' ').filter(Boolean).length;
    const bio2Words = t('bio.line2Before').trim().split(' ').filter(Boolean).length;
    const totalWords = nameWords + bio1Words + bio2Words + 1;
    return Math.max(0.014, 0.64 / Math.max(totalWords, 1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Menandai animasi intro selesai sekali saja supaya tidak terulang saat ganti bahasa
  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 1150);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Mengunci scroll halaman belakang saat modal folder terbuka
  useEffect(() => {
    document.body.classList.toggle('modal-open', isModalOpen);
    return () => document.body.classList.remove('modal-open');
  }, [isModalOpen]);

  // Memantau foto profil di Header untuk menampilkan/menyembunyikan avatar mata di TopBar (F7)
  useEffect(() => {
    const el = avatarRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTopBarAvatar(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Handler tombol tema yang meneruskan posisi klik dan status reduced motion ke Circular Reveal (F9)
  const handleToggleTheme = useCallback(
    (event) => {
      toggleTheme(event, reducedMotion);
    },
    [toggleTheme, reducedMotion]
  );

  // Membuka modal folder dan menghitung titik asal animasi zoom dari posisi kartu folder yang diklik (F4)
  const handleOpenFolder = useCallback((folderId, triggerEl) => {
    triggerRef.current = triggerEl;
    if (triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
      const rect = triggerEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2 - window.innerWidth / 2;
      const y = rect.top + rect.height / 2 - window.innerHeight / 2;
      const targetWidth = Math.min(800, window.innerWidth - 40);
      const scale = Math.max(0.25, Math.min(0.45, rect.width / targetWidth));
      setModalOrigin({ x, y, scale });
    } else {
      setModalOrigin(DEFAULT_MODAL_ORIGIN);
    }
    setActiveFolder(folderId);
  }, []);

  // Menutup modal folder aktif
  const handleCloseModal = useCallback(() => {
    setActiveFolder(null);
  }, []);

  const activeItems = activeFolder === 'certificates' ? certificates : projects;
  const shouldAnimateIntro = !introDone && !reducedMotion;
  const nameWordCount = profile.name.split(' ').filter(Boolean).length;

  return (
    <div className="page-shell">
      <TopBar
        showAvatar={showTopBarAvatar}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onScrollTop={scrollToTop}
        reducedMotion={reducedMotion}
        t={t}
      />
      <main className="container main-content">
        <Header
          ref={avatarRef}
          t={t}
          shouldAnimateIntro={shouldAnimateIntro}
          reducedMotion={reducedMotion}
          stepDelay={introStepDelay}
        />
        <Bio
          t={t}
          shouldAnimateIntro={shouldAnimateIntro}
          reducedMotion={reducedMotion}
          stepDelay={introStepDelay}
          startIndex={nameWordCount}
        />
        <ContactLinks t={t} />
        <JourneyTimeline items={journeyItems} reducedMotion={reducedMotion} t={t} />
        <TechStackMarquee items={profile.techStack} t={t} />
        <FolderSection
          projectItems={projects}
          certificateItems={certificates}
          reducedMotion={reducedMotion}
          onOpenFolder={handleOpenFolder}
          t={t}
        />
        <Footer t={t} />
      </main>
      <FolderModal
        activeFolder={activeFolder}
        items={activeItems}
        origin={modalOrigin}
        reducedMotion={reducedMotion}
        returnFocusRef={triggerRef}
        onClose={handleCloseModal}
        t={t}
      />
    </div>
  );
}
