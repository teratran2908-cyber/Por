import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BlossomFlower, SparkleCluster } from './ScrapbookOrnaments';

export function IntroCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1200);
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
          className="paper-texture fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[#FBEAF0] text-[#5C1024]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 22% 28%, rgba(232, 220, 248, 0.9), transparent 55%), radial-gradient(circle at 80% 72%, rgba(250, 235, 192, 0.85), transparent 55%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.55 }}
            className="relative flex flex-col items-center px-8 text-center"
          >
            <BlossomFlower
              className="mb-3 h-12 w-12 animate-spin-slow"
              petalColor="#EA9BB5"
              centerColor="#E7BA68"
            />
            <p className="font-script text-2xl text-[#A1182F] sm:text-3xl">
              Mở cuốn sổ lưu niệm của
            </p>
            <p className="font-display mt-1 text-5xl font-bold italic text-[#5C1024] sm:text-7xl">
              Tera Trần
            </p>
            <SparkleCluster
              color="#D4A13F"
              className="absolute -top-2 -right-6 h-10 w-10"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
