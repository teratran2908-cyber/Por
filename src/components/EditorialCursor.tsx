import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

interface EditorialCursorProps {
  label: string | null;
  color?: string | null;
}

export function EditorialCursor({ label, color }: EditorialCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const springX = useSpring(-120, { stiffness: 360, damping: 30, mass: 0.4 });
  const springY = useSpring(-120, { stiffness: 360, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!media.matches || reduceMotion.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [springX, springY]);

  if (!enabled) return null;

  const isExpanded = Boolean(label);
  const bgColor = color ?? '#A1182F';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[130] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full lg:flex"
      style={{ x: springX, y: springY }}
      animate={{
        width: isExpanded ? 94 : 20,
        height: isExpanded ? 94 : 20,
        opacity: visible ? 1 : 0,
        backgroundColor: isExpanded ? bgColor : 'rgba(249, 223, 230, 0.45)',
        border: isExpanded
          ? '1.5px dashed rgba(255, 250, 242, 0.85)'
          : '1.5px solid #A1182F',
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {isExpanded ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-script text-lg font-semibold text-white"
        >
          {label}
        </motion.span>
      ) : (
        <span className="text-[10px] text-[#A1182F]">✦</span>
      )}
    </motion.div>
  );
}
