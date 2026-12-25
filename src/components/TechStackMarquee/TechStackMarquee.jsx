import { RevealSection } from '../RevealSection.jsx';
import { TechIcon } from '../Icons.jsx';
import './TechStackMarquee.css';

// Section 5 (Tech Stack): marquee horizontal dengan ikon logo; berhenti dan bersinar saat item di-hover non-touch (F2)
export function TechStackMarquee({ items, t }) {
  return (
    <RevealSection id="tech-stack" className="tech-section">
      <h2 className="section-title">{t('techStack.title')}</h2>
      <div className="marquee-wrapper" role="region" aria-label={t('techStack.title')}>
        <div className="marquee-track">
          <ul className="marquee-list">
            {items.map((item) => (
              <li
                key={`primary-${item.id}`}
                className="marquee-item"
                style={{ '--tech-glow': item.glow }}
              >
                <TechIcon id={item.id} size={18} />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
          <ul className="marquee-list marquee-list--duplicate" aria-hidden="true">
            {items.map((item) => (
              <li
                key={`dup-${item.id}`}
                className="marquee-item"
                style={{ '--tech-glow': item.glow }}
              >
                <TechIcon id={item.id} size={18} />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  );
}
