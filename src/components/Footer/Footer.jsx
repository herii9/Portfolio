import { profile } from '../../data/profile.js';
import './Footer.css';

// Section 7 (Footer): menampilkan nama dan kredit teknologi yang digunakan
export function Footer({ t }) {
  return (
    <footer className="site-footer">
      <span className="footer-name">{profile.name}</span>
      <span>{t('footer.builtWith')}</span>
    </footer>
  );
}
