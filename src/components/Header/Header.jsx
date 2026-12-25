import { forwardRef } from 'react';
import { BlurRevealText } from '../BlurRevealText.jsx';
import { profile } from '../../data/profile.js';
import './Header.css';

// Section 1 (Header): foto profil placeholder "HS", nama dengan blur reveal, dan subjudul profesi
export const Header = forwardRef(function Header(
  { t, shouldAnimateIntro, reducedMotion, stepDelay },
  avatarRef
) {
  return (
    <header id="top" className="site-header">
      <div
        ref={avatarRef}
        className="header-avatar"
        data-testid="header-avatar"
        role="img"
        aria-label={t('header.avatarAlt')}
      >
        {profile.initials}
      </div>
      <div className="header-meta">
        <h1 className="header-name">
          <BlurRevealText
            text={profile.name}
            startIndex={0}
            stepDelay={stepDelay}
            shouldAnimate={shouldAnimateIntro}
            reducedMotion={reducedMotion}
          />
        </h1>
        <p className="header-role">{t('header.role')}</p>
      </div>
    </header>
  );
});
