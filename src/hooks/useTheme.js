import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'theme';

// Mengambil tema awal dari localStorage, atau fallback ke preferensi sistem (gelap/terang)
function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

// Menyimpan pilihan tema pengguna ke localStorage
function saveTheme(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

// Hook pengelolaan tema terang/gelap (F9) beserta animasi Circular Reveal
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Sinkronisasi otomatis jika preferensi tema sistem berubah dan user belum memilih manual
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEY)) {
          setTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Mengganti tema dengan animasi Circular Reveal via View Transitions API (~500ms), fallback langsung jika tidak didukung
  const toggleTheme = useCallback(
    (event, reducedMotion = false) => {
      const next = theme === 'dark' ? 'light' : 'dark';
      saveTheme(next);

      const canUseViewTransition =
        !reducedMotion &&
        typeof document !== 'undefined' &&
        typeof document.startViewTransition === 'function';

      if (!canUseViewTransition) {
        document.documentElement.setAttribute('data-theme', next);
        setTheme(next);
        return;
      }

      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', next);
        flushSync(() => {
          setTheme(next);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 1000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // ignore animation cancellation if user toggles rapidly
        });
    },
    [theme]
  );

  return { theme, toggleTheme };
}
