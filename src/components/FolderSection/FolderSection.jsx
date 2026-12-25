import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { FolderCard } from './FolderCard.jsx';
import './FolderSection.css';

// Section 6: menampilkan dua folder (Proyek dan Sertifikat) dengan fade-up halus + animasi scroll-triggered fan-out sekali saja
export function FolderSection({
  projectItems,
  certificateItems,
  reducedMotion,
  onOpenFolder,
  t,
}) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const isRevealed = reducedMotion || isInView;

  return (
    <motion.section
      ref={sectionRef}
      id="folders"
      className="folders-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <h2 className="section-title">{t('folders.title')}</h2>
      <div className="folder-grid">
        <FolderCard
          folderId="projects"
          cardIndex={0}
          isRevealed={isRevealed}
          title={t('folders.projects.title')}
          countLabel={t('folders.projects.countLabel')}
          ctaLabel={t('folders.clickToView')}
          previews={projectItems.slice(0, 3).map((item) => item.image)}
          reducedMotion={reducedMotion}
          onOpen={onOpenFolder}
        />
        <FolderCard
          folderId="certificates"
          cardIndex={1}
          isRevealed={isRevealed}
          title={t('folders.certificates.title')}
          countLabel={t('folders.certificates.countLabel')}
          ctaLabel={t('folders.clickToView')}
          previews={certificateItems.slice(0, 3).map((item) => item.image)}
          reducedMotion={reducedMotion}
          onOpen={onOpenFolder}
        />
      </div>
    </motion.section>
  );
}
