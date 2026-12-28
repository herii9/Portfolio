import { RevealSection } from '../RevealSection.jsx';
import { ContactIcon } from '../Icons.jsx';
import { useGitHubFollowers } from '../../hooks/useGitHubFollowers.js';
import { profile } from '../../data/profile.js';
import './ContactLinks.css';

// Section 3 (Connect with Me & Currently): garis pemisah tipis di atas, pill kontak di kiri,
// dan status ketersediaan serta lokasi di kanan (menumpuk rata kiri di HP)
export function ContactLinks({ t }) {
  const githubContact = profile.contacts.find((c) => c.id === 'github');
  const githubFollowers = useGitHubFollowers(githubContact?.apiUrl);

  return (
    <RevealSection id="contact" className="contact-section">
      <div className="contact-grid">
        <div className="contact-col">
          <h2 className="section-title">{t('contact.title')}</h2>
          <ul className="contact-list">
            {profile.contacts.map((contact) => {
              const platformName = t(contact.labelKey);
              const value =
                contact.id === 'github'
                  ? githubFollowers !== null
                    ? githubFollowers
                    : platformName
                  : contact.count;

              return (
                <li key={contact.id}>
                  <a
                    className="contact-pill"
                    data-platform={contact.id}
                    href={contact.href}
                    aria-label={platformName}
                    title={platformName}
                    {...(contact.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <ContactIcon name={contact.icon} size={15} />
                    <span>{value}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="currently-col">
          <h2 className="section-title">{t('currently.title')}</h2>
          <div className="currently-list">
            <p className="currently-line currently-status">
              <span className="currently-dot" aria-hidden="true" />
              <span>{t('currently.status')}</span>
            </p>
            <p className="currently-line currently-location">
              {t('currently.location')}
            </p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
