import { RevealSection } from '../RevealSection.jsx';
import { FolderCard } from './FolderCard.jsx';
import './FolderSection.css';

// Section 6: menampilkan dua folder (Proyek dan Sertifikat & Pendidikan) dalam grid responsif
export function FolderSection({
  projectItems,
  certificateItems,
  reducedMotion,
  onOpenFolder,
  t,
}) {
  return (
    <RevealSection id="folders" className="folders-section">
      <h2 className="section-title">{t('folders.title')}</h2>
      <div className="folder-grid">
        <FolderCard
          folderId="projects"
          title={t('folders.projects.title')}
          countLabel={t('folders.projects.countLabel')}
          ctaLabel={t('folders.clickToView')}
          previews={projectItems.slice(0, 3).map((item) => item.image)}
          reducedMotion={reducedMotion}
          onOpen={onOpenFolder}
        />
        <FolderCard
          folderId="certificates"
          title={t('folders.certificates.title')}
          countLabel={t('folders.certificates.countLabel')}
          ctaLabel={t('folders.clickToView')}
          previews={certificateItems.slice(0, 2).map((item) => item.image)}
          reducedMotion={reducedMotion}
          onOpen={onOpenFolder}
        />
      </div>
    </RevealSection>
  );
}
