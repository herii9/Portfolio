import { AnimatePresence, motion } from 'motion/react';
import { FaceAvatar } from '../FaceAvatar/FaceAvatar.jsx';
import { ChatIcon, FileTextIcon, MoonIcon, SunIcon } from '../Icons.jsx';
import { profile } from '../../data/profile.js';
import './TopBar.css';

// Bar navigasi atas yang selalu menempel dengan aksi tema (F9), resume (F10), chat (F11), bahasa (F12), dan avatar mata saat scroll (F7)
export function TopBar({
  showAvatar,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  onScrollTop,
  reducedMotion,
  t,
}) {
  const resumeHref = lang === 'id' ? '/resume-id.pdf' : '/resume-en.pdf';
  const mailtoHref = `mailto:${profile.email.address}?subject=${encodeURIComponent(t(profile.email.subjectKey))}`;

  return (
    <nav className="topbar" aria-label="Quick navigation">
      <div className="container topbar-inner">
        <div className="topbar-left">
          <AnimatePresence>
            {showAvatar && (
              <motion.button
                type="button"
                className="topbar-avatar-btn"
                onClick={onScrollTop}
                aria-label={t('topbar.backToTop')}
                title={t('topbar.backToTop')}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <FaceAvatar size={32} reducedMotion={reducedMotion} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="topbar-action-btn"
            data-action="theme"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? t('topbar.toggleThemeToLight')
                : t('topbar.toggleThemeToDark')
            }
            title={
              theme === 'dark'
                ? t('topbar.toggleThemeToLight')
                : t('topbar.toggleThemeToDark')
            }
          >
            {theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
          </button>

          <a
            className="topbar-action-btn"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('topbar.openResume')}
            title={t('topbar.openResume')}
          >
            <FileTextIcon size={20} />
          </a>

          <a
            className="topbar-action-btn"
            href={mailtoHref}
            aria-label={t('topbar.chatEmail')}
            title={t('topbar.chatEmail')}
          >
            <ChatIcon size={20} />
          </a>

          <button
            type="button"
            className="topbar-action-btn topbar-lang-btn"
            data-action="lang"
            onClick={onToggleLang}
            aria-label={t('topbar.toggleLang')}
            title={t('topbar.toggleLang')}
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </div>
    </nav>
  );
}
