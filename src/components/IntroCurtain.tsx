import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChromeRing } from './EditorialMotifs';

export function IntroCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="film-grain fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[#070709] text-[#F2EDE4]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center px-8 text-center"
          >
            <ChromeRing
              id="intro-chrome-ring"
              className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-40"
            />
            <p className="relative text-[11px] tracking-[0.28em] text-[#D4BE98]">
              Ấn phẩm thời trang · Hà Nội
            </p>
            <p className="font-display relative mt-3 text-5xl font-medium italic tracking-tight text-chrome sm:text-7xl">
              Tera Trần
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-5 h-px w-28 origin-center bg-[#D4BE98]/65"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
