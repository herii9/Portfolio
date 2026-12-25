import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftIcon, ArrowUpRightIcon, GitHubIcon } from '../Icons.jsx';

const SHARED_SPRING = { type: 'spring', stiffness: 300, damping: 30 };

// Tampilan detail shared element untuk item Proyek maupun Sertifikat & Pendidikan (F5)
export function ProjectDetail({ folderId, item, onBack, t }) {
  const backBtnRef = useRef(null);
  const isCert = folderId === 'certificates';
  const title = t(item.titleKey);

  // Memindahkan fokus keyboard ke tombol Kembali saat tampilan detail terbuka
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      backBtnRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [item.id]);

  return (
    <motion.article
      className="project-detail"
      layoutId={`project-${item.id}`}
      style={{ borderRadius: 12 }}
      transition={SHARED_SPRING}
    >
      <div className="detail-toolbar">
        <button
          ref={backBtnRef}
          type="button"
          className="detail-back-btn"
          onClick={onBack}
        >
          <ArrowLeftIcon size={16} />
          <span>{t('modal.back')}</span>
        </button>
      </div>

      <motion.div
        className="detail-image-wrap"
        layoutId={`project-image-${item.id}`}
        transition={SHARED_SPRING}
      >
        <img
          className={`detail-image${isCert ? ' detail-image--contain' : ''}`}
          src={item.image}
          alt={title}
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        className="detail-content"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.08 }}
      >
        <h3 className="project-detail-title">{title}</h3>

        {isCert ? (
          <>
            <dl className="detail-meta-grid">
              <div className="detail-meta-item">
                <dt className="detail-label">{t('modal.institutionLabel')}</dt>
                <dd className="detail-value">{t(item.institutionKey)}</dd>
              </div>
              <div className="detail-meta-item">
                <dt className="detail-label">{t('modal.yearLabel')}</dt>
                <dd className="detail-value">{t(item.yearKey)}</dd>
              </div>
            </dl>

            {item.link && (
              <div className="detail-links">
                <a
                  className="detail-link"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{t('modal.credentialLink')}</span>
                  <ArrowUpRightIcon size={16} />
                </a>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="detail-desc">{t(item.descKey)}</p>

            <dl className="detail-meta-grid">
              <div className="detail-meta-item">
                <dt className="detail-label">{t('modal.roleLabel')}</dt>
                <dd className="detail-value">{t(item.roleKey)}</dd>
              </div>
              <div className="detail-meta-item">
                <dt className="detail-label">{t('modal.techLabel')}</dt>
                <dd className="detail-tech-list">
                  {item.tech.map((techName) => (
                    <span key={techName} className="detail-tech-pill">
                      {techName}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="detail-links">
              {item.demoUrl && (
                <a
                  className="detail-link detail-link--primary"
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{t('modal.demoLink')}</span>
                  <ArrowUpRightIcon size={16} />
                </a>
              )}
              {item.githubUrl && (
                <a
                  className="detail-link"
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={15} />
                  <span>{t('modal.githubLink')}</span>
                </a>
              )}
            </div>
          </>
        )}
      </motion.div>
    </motion.article>
  );
}
