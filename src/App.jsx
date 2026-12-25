import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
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

  // Menghitung jeda antar kata agar total animasi blur reveal bio selesai dalam ~1 detik
  const introStepDelay = useMemo(() => {
    const bio1Words = t('bio.line1').split(' ').filter(Boolean).length;
    const bio2Words = t('bio.line2Before').trim().split(' ').filter(Boolean).length;
    const totalWords = bio1Words + bio2Words + 1;
    return Math.max(0.01, 0.64 / Math.max(totalWords, 1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Menandai animasi blur reveal bio selesai sekali saja supaya tidak terulang saat ganti bahasa
  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 1250);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Mengunci scroll halaman belakang saat modal folder terbuka
  useEffect(() => {
    document.body.classList.toggle('modal-open', isModalOpen);
    return () => document.body.classList.remove('modal-open');
  }, [isModalOpen]);

  // Memantau foto profil di Header untuk menampilkan/menyembunyikan avatar mata di TopBar
  // Memakai cek deterministik scrollY + getBoundingClientRect selain IntersectionObserver agar akurat saat load awal dan reload
  useEffect(() => {
    const el = avatarRef.current;
    if (!el) return undefined;

    const evaluateAvatarVisibility = () => {
      if (window.scrollY <= 4) {
        setShowTopBarAvatar(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.height === 0) return;
      const shouldShow = rect.bottom <= 0;
      setShowTopBarAvatar((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const rafId = window.requestAnimationFrame(evaluateAvatarVisibility);
    window.addEventListener('scroll', evaluateAvatarVisibility, { passive: true });
    window.addEventListener('resize', evaluateAvatarVisibility, { passive: true });
    window.addEventListener('load', evaluateAvatarVisibility);
    document.addEventListener('visibilitychange', evaluateAvatarVisibility);

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(evaluateAvatarVisibility, {
        threshold: [0, 1],
        rootMargin: '0px',
      });
      observer.observe(el);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', evaluateAvatarVisibility);
      window.removeEventListener('resize', evaluateAvatarVisibility);
      window.removeEventListener('load', evaluateAvatarVisibility);
      document.removeEventListener('visibilitychange', evaluateAvatarVisibility);
      if (observer) observer.disconnect();
    };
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
        <motion.div
          className="intro-group"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Header
            ref={avatarRef}
            t={t}
            reducedMotion={reducedMotion}
          />
          <Bio
            t={t}
            shouldAnimateIntro={shouldAnimateIntro}
            reducedMotion={reducedMotion}
            stepDelay={introStepDelay}
            startIndex={0}
          />
        </motion.div>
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
      </main>
      <Footer
        onScrollTop={scrollToTop}
        reducedMotion={reducedMotion}
        t={t}
      />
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
