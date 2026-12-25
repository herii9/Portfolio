import { useEffect, useRef, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const UPDATE_INTERVAL_MS = 35;

// Efek text scramble untuk nama di Header: huruf acak lalu mengunci bertahap membentuk teks asli (~1 detik)
export function ScrambleText({
  text,
  duration = 1000,
  reducedMotion = false,
  onComplete,
}) {
  const hasPlayedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [displayText, setDisplayText] = useState(() =>
    reducedMotion ? text : text
  );

  useEffect(() => {
    if (reducedMotion || hasPlayedRef.current) {
      hasPlayedRef.current = true;
      setDisplayText(text);
      onCompleteRef.current?.();
      return undefined;
    }

    const startTime = performance.now();
    let lastUpdate = 0;
    let rafId = 0;

    // Mengacak karakter yang belum terkunci dan mengunci huruf asli dari kiri ke kanan
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress >= 1) {
        hasPlayedRef.current = true;
        setDisplayText(text);
        onCompleteRef.current?.();
        return;
      }

      if (now - lastUpdate >= UPDATE_INTERVAL_MS) {
        lastUpdate = now;
        const lockedCount = Math.floor(progress * text.length);
        let result = '';
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i];
          if (ch === ' ' || i < lockedCount) {
            result += ch;
          } else {
            const randIdx = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
            result += SCRAMBLE_CHARS[randIdx];
          }
        }
        setDisplayText(result);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [text, duration, reducedMotion]);

  return <span aria-hidden="true">{displayText}</span>;
}
