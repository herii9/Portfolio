import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { FolderCard } from './FolderCard.jsx';
import { ArrowUpRightIcon, GitHubIcon } from '../Icons.jsx';
import './FolderSection.css';

// Section Projects: menampilkan judul kecil abu-abu, folder Projects di tengah dengan scroll-triggered fan-out,
// lalu daftar repositori 1 kolom tepat di bawah folder tanpa judul "Repositories"
export function FolderSection({
  projectItems,
  repoItems,
  reducedMotion,
  onOpenFolder,
  t,
}) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isRevealed = reducedMotion || isInView;

  return (
    <motion.section
      ref={sectionRef}
      id="folders"
      className="folders-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.12 }}
    >
      <h2 className="section-title">{t('folders.title')}</h2>

      <div className="folder-grid folder-grid--single">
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
      </div>

      {repoItems && repoItems.length > 0 && (
        <>
          <ul className="project-repos-list">
            {repoItems.map((repo) => (
              <li key={repo.id}>
                <a
                  className="project-repo-item"
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="project-repo-icon" aria-hidden="true">
                    <GitHubIcon size={15} />
                  </span>

                  <div className="project-repo-body">
                    <div className="project-repo-title-row">
                      <h3 className="project-repo-name">{repo.name}</h3>
                      <span className="project-repo-arrow" aria-hidden="true">
                        <ArrowUpRightIcon size={13} />
                      </span>
                    </div>
                    <p className="project-repo-desc">{t(repo.descKey)}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="project-repos-footer">
            <a
              className="project-repos-more-link"
              href="https://github.com/herii9?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t('repositories.moreOnGitHub')}</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </>
      )}
    </motion.section>
  );
}
