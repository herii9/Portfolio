import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';

// Hook inisialisasi smooth scroll Lenis (nonaktif saat modal terbuka atau reduced motion)
export function useLenis({ disabled = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (disabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  // Menggulir halaman kembali ke atas menggunakan Lenis atau scroll native sebagai fallback
  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false });
    } else {
      window.scrollTo({ top: 0, behavior: disabled ? 'auto' : 'smooth' });
    }
  }, [disabled]);

  return { scrollToTop };
}
