import { useEffect, useState } from 'react';

const CACHE_KEY = 'gh_followers_herii9';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// Membaca cache jumlah followers GitHub dari localStorage
function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.count === 'number' && typeof parsed?.timestamp === 'number') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

// Menyimpan jumlah followers GitHub beserta timestamp ke localStorage (TTL 1 jam)
function writeCache(count) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ count, timestamp: Date.now() })
    );
  } catch {
    // ignore storage errors
  }
}

// Hook mengambil jumlah followers GitHub otomatis dengan cache 1 jam dan fallback cache lama jika gagal
export function useGitHubFollowers(apiUrl) {
  const [followers, setFollowers] = useState(() => {
    if (typeof window === 'undefined') return null;
    const cached = readCache();
    return cached ? cached.count : null;
  });

  useEffect(() => {
    if (!apiUrl || typeof window === 'undefined') return undefined;

    const cached = readCache();
    const isFresh = cached && Date.now() - cached.timestamp < CACHE_TTL_MS;
    if (isFresh) {
      setFollowers(cached.count);
      return undefined;
    }

    const controller = new AbortController();

    fetch(apiUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (typeof data?.followers === 'number') {
          writeCache(data.followers);
          setFollowers(data.followers);
        }
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        // Keep last cached value if available, otherwise null
        if (cached) setFollowers(cached.count);
      });

    return () => controller.abort();
  }, [apiUrl]);

  return followers;
}
