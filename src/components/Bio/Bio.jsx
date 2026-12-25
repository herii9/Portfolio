import { BlurRevealText, BlurRevealWord } from '../BlurRevealText.jsx';
import { profile } from '../../data/profile.js';
import './Bio.css';

// Section 2 (Bio): dua paragraf perkenalan dengan blur reveal per kata dan tautan mailto "Say hi." / "Sapa saya."
export function Bio({ t, shouldAnimateIntro, reducedMotion, stepDelay, startIndex = 0 }) {
  const mailtoHref = `mailto:${profile.email.address}?subject=${encodeURIComponent(t(profile.email.subjectKey))}`;
  const line1 = t('bio.line1');
  const line2Before = t('bio.line2Before').trimEnd();
  const line1Count = line1.split(' ').filter(Boolean).length;
  const line2Count = line2Before.split(' ').filter(Boolean).length;

  return (
    <section id="bio" className="bio-section">
      <p className="bio-paragraph">
        <BlurRevealText
          text={line1}
          startIndex={startIndex}
          stepDelay={stepDelay}
          shouldAnimate={shouldAnimateIntro}
          reducedMotion={reducedMotion}
        />
      </p>
      <p className="bio-paragraph">
        <BlurRevealText
          text={line2Before}
          startIndex={startIndex + line1Count}
          stepDelay={stepDelay}
          shouldAnimate={shouldAnimateIntro}
          reducedMotion={reducedMotion}
        />{' '}
        <BlurRevealWord
          startIndex={startIndex + line1Count + line2Count}
          stepDelay={stepDelay}
          shouldAnimate={shouldAnimateIntro}
          reducedMotion={reducedMotion}
        >
          <a className="bio-link" href={mailtoHref}>
            {t('bio.sayHi')}
          </a>
        </BlurRevealWord>
      </p>
    </section>
  );
}
