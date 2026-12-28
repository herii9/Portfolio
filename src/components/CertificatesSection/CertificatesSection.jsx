import { useCallback, useEffect, useRef, useState } from 'react';
import { RevealSection } from '../RevealSection.jsx';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../Icons.jsx';
import './CertificatesSection.css';

const LINKEDIN_CERTS_URL = 'https://www.linkedin.com/in/heri-susilo/details/certifications/';

// Section Certificates: carousel yang bisa digeser (tombol panah di desktop, usap di HP)
// Menampilkan gambar utuh (object-fit: contain), judul, penerbit, dan link "Verify" hanya jika ada URL-nya
export function CertificatesSection({ items, reducedMotion, t }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  // Memperbarui indeks aktif dan status tombol panah berdasarkan posisi scroll carousel
  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);

    const cards = [...track.querySelectorAll('.cert-card')];
    if (cards.length === 0) return;

    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - track.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState, items.length]);

  // Menggeser carousel ke kartu tertentu (dari tombol panah atau indikator titik)
  const scrollToSlide = useCallback(
    (index) => {
      const track = trackRef.current;
      if (!track) return;
      const cards = track.querySelectorAll('.cert-card');
      const clamped = Math.max(0, Math.min(index, cards.length - 1));
      const target = cards[clamped];
      if (!target) return;

      track.scrollTo({
        left: target.offsetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  // Handler tombol panah kiri/kanan pada desktop
  const handleStep = useCallback(
    (direction) => {
      scrollToSlide(activeIndex + direction);
    },
    [activeIndex, scrollToSlide]
  );

  return (
    <RevealSection id="certificates" className="certs-section">
      <div className="cert-header">
        <h2 className="section-title cert-title">{t('certificatesSection.title')}</h2>
        <a
          className="cert-more-link"
          href={LINKEDIN_CERTS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t('certificatesSection.moreCertificates')}</span>
          <ArrowUpRightIcon size={15} />
        </a>
      </div>

      <div className="cert-carousel">
        <div
          ref={trackRef}
          className="cert-track"
          data-lenis-prevent
          onScroll={syncScrollState}
          role="region"
          aria-label={t('certificatesSection.title')}
        >
          {items.map((item) => {
            const title = t(item.titleKey);
            const institution = t(item.institutionKey);
            const year = t(item.yearKey);

            return (
              <article key={item.id} className="cert-card">
                <div className="cert-image-wrap">
                  <img
                    className="cert-image"
                    src={item.image}
                    alt={title}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="cert-body">
                  <h3 className="cert-card-title">{title}</h3>
                  <p className="cert-card-meta">
                    {institution} · {year}
                  </p>
                  {item.link && (
                    <a
                      className="cert-verify-link"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{t('certificatesSection.verify')}</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="cert-controls">
          <div className="cert-dots" role="tablist" aria-label={t('certificatesSection.title')}>
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`${idx + 1} / ${items.length}: ${t(item.titleKey)}`}
                className={`cert-dot${activeIndex === idx ? ' is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>

          <div className="cert-nav-buttons">
            <button
              type="button"
              className="cert-nav-btn"
              data-dir="prev"
              onClick={() => handleStep(-1)}
              disabled={!canPrev}
              aria-label={t('certificatesSection.prevSlide')}
              title={t('certificatesSection.prevSlide')}
            >
              <ArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              className="cert-nav-btn"
              data-dir="next"
              onClick={() => handleStep(1)}
              disabled={!canNext}
              aria-label={t('certificatesSection.nextSlide')}
              title={t('certificatesSection.nextSlide')}
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
