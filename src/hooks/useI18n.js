import { useCallback, useEffect, useState } from 'react';
import en from '../i18n/en.json';
import id from '../i18n/id.json';

const STORAGE_KEY = 'lang';
const dictionaries = { en, id };

// Mengambil bahasa awal dari localStorage (default: EN)
function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

// Membaca teks bersarang dari kamus JSON memakai kunci bertitik (misal: "bio.line1")
function resolveKey(dict, key) {
  if (!key) return '';
  return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict) ?? key;
}

// Hook multi-bahasa ID/EN (F12) dengan sinkronisasi atribut <html lang>
export function useI18n() {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Mengganti bahasa antara EN dan ID serta menyimpannya ke localStorage
  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'en' ? 'id' : 'en';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  // Mengambil terjemahan berdasarkan key; fallback ke EN jika tidak ditemukan di bahasa aktif
  const t = useCallback(
    (key) => {
      const value = resolveKey(dictionaries[lang], key);
      if (value !== key) return value;
      return resolveKey(dictionaries.en, key);
    },
    [lang]
  );

  return { lang, toggleLang, t };
}
