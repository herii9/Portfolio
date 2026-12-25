import { forwardRef } from 'react';
import { ScrambleText } from '../ScrambleText.jsx';
import { profile } from '../../data/profile.js';
import './Header.css';

// Section 1 (Header): foto profil avatar.webp, nama dengan text scramble (~1s), dan subjudul profesi
export const Header = forwardRef(function Header(
  { t, reducedMotion },
  avatarRef
) {
  return (
    <header id="top" className="site-header">
      <div
        ref={avatarRef}
        className="header-avatar"
        data-testid="header-avatar"
      >
        <img
          className="header-avatar-img"
          src="/images/avatar.webp"
          alt={t('header.avatarAlt')}
          width="50"
          height="50"
          decoding="async"
        />
      </div>
      <div className="header-meta">
        <h1 className="header-name" aria-label={profile.name}>
          <ScrambleText
            text={profile.name}
            duration={1000}
            reducedMotion={reducedMotion}
          />
        </h1>
        <p className="header-role">{t('header.role')}</p>
      </div>
    </header>
  );
});
