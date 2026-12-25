import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

interface EditorialCursorProps {
  label: string | null;
  color?: string | null;
}

export function EditorialCursor({ label, color }: EditorialCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const springX = useSpring(-120, { stiffness: 360, damping: 32, mass: 0.4 });
  const springY = useSpring(-120, { stiffness: 360, damping: 32, mass: 0.4 });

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
  const borderColor = color ?? '#D4BE98';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[130] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full lg:flex"
      style={{ x: springX, y: springY }}
      animate={{
        width: isExpanded ? 92 : 18,
        height: isExpanded ? 92 : 18,
        opacity: visible ? 1 : 0,
        backgroundColor: isExpanded
          ? 'rgba(7, 7, 9, 0.78)'
          : 'rgba(242, 237, 228, 0.06)',
        border: isExpanded
          ? `1px solid ${borderColor}`
          : '1px solid rgba(212, 190, 152, 0.7)',
        backdropFilter: isExpanded ? 'blur(8px)' : 'none',
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {isExpanded ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[11px] font-medium tracking-[0.1em] text-[#F2EDE4]"
        >
          {label}
        </motion.span>
      ) : (
        <span className="h-1 w-1 rounded-full bg-[#D4BE98]" />
      )}
    </motion.div>
  );
}
