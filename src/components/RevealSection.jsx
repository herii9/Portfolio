import { motion } from 'motion/react';

// Pembungkus animasi masuk section: fade up halus (opacity 0->1, naik 24px, 0.6s, sekali saja)
export function RevealSection({ id, className = '', children }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.section>
  );
}
