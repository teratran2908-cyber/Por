import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function IntroCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[#0B0A0D] text-[#F4F1EC]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 30%, rgba(22, 56, 168, 0.42), transparent 55%), radial-gradient(circle at 75% 70%, rgba(140, 24, 48, 0.42), transparent 55%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="text-[11px] tracking-[0.28em] text-[#D6DAE2]/75">
              Hồ sơ nghệ thuật · Hà Nội
            </p>
            <p className="font-display text-chrome mt-2 text-5xl font-semibold italic sm:text-7xl">
              Tera Trần
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-5 h-px w-40 origin-left bg-gradient-to-r from-[#2852D6] via-[#D6DAE2] to-[#B81D35]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
