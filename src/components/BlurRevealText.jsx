import { motion } from 'motion/react';

const WORD_DURATION = 0.36;
const WORD_EASE = [0.22, 1, 0.36, 1];

// Menampilkan teks dengan animasi blur reveal per kata (sekali saja saat awal muat)
export function BlurRevealText({
  text,
  startIndex = 0,
  stepDelay = 0.02,
  shouldAnimate = true,
  reducedMotion = false,
}) {
  if (!shouldAnimate || reducedMotion) {
    return text;
  }

  const words = text.split(' ').filter(Boolean);

  return words.map((word, index) => (
    <motion.span
      key={`${word}-${index}`}
      className="blur-word"
      style={{ display: 'inline-block', willChange: 'filter, opacity, transform' }}
      initial={{ opacity: 0, filter: 'blur(8px)', y: 4 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{
        duration: WORD_DURATION,
        delay: (startIndex + index) * stepDelay,
        ease: WORD_EASE,
      }}
    >
      {word}
      {index < words.length - 1 ? '\u00A0' : ''}
    </motion.span>
  ));
}

// Pembungkus animasi blur reveal untuk elemen inline tunggal (misal tautan "Say hi." / "Sapa saya.")
export function BlurRevealWord({
  startIndex = 0,
  stepDelay = 0.02,
  shouldAnimate = true,
  reducedMotion = false,
  children,
}) {
  if (!shouldAnimate || reducedMotion) {
    return children;
  }

  return (
    <motion.span
      className="blur-word"
      style={{ display: 'inline-block', willChange: 'filter, opacity, transform' }}
      initial={{ opacity: 0, filter: 'blur(8px)', y: 4 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{
        duration: WORD_DURATION,
        delay: startIndex * stepDelay,
        ease: WORD_EASE,
      }}
    >
      {children}
    </motion.span>
  );
}
