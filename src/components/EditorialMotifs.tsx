import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/** Subtle GPU-composited pointer parallax wrapper (desktop fine pointer only, reduced-motion safe) */
export function PointerDrift({
  strength = 18,
  className = '',
  children,
}: {
  strength?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.6 });
  const x = useTransform(smoothX, [-1, 1], [-strength, strength]);
  const y = useTransform(smoothY, [-1, 1], [-strength, strength]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setActive(true);

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [rawX, rawY]);

  if (!active) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Razor-thin print registration crosshair placed neatly inside layout rails */
export function RegistrationMark({
  color = 'rgba(212, 190, 152, 0.6)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 h-4 w-4 ${className}`}
    >
      <line x1="14" y1="1" x2="14" y2="27" stroke={color} strokeWidth="1" />
      <line x1="1" y1="14" x2="27" y2="14" stroke={color} strokeWidth="1" />
      <circle cx="14" cy="14" r="5" stroke={color} strokeWidth="0.9" />
    </svg>
  );
}

/** 3D-shaded sculptural metallic sphere (museum / avant-garde fashion object) */
export function SculpturalSphere3D({
  id = 'sphere-chrome',
  tone = 'chrome',
  className = '',
}: {
  id?: string;
  tone?: 'chrome' | 'champagne' | 'burgundy' | 'cobalt';
  className?: string;
}) {
  const stops =
    tone === 'champagne'
      ? ['#FFF6E5', '#D4BE98', '#6B5536', '#1F160E']
      : tone === 'burgundy'
        ? ['#D9A6B0', '#7B182E', '#3A0813', '#0D0406']
        : tone === 'cobalt'
          ? ['#C6D4F8', '#2A54C4', '#0E205E', '#060B21']
          : ['#FFFFFF', '#BDC2CC', '#4A4E59', '#0C0D12'];

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="34%" cy="30%" r="68%">
          <stop offset="0%" stopColor={stops[0]} stopOpacity="0.95" />
          <stop offset="32%" stopColor={stops[1]} stopOpacity="0.88" />
          <stop offset="72%" stopColor={stops[2]} stopOpacity="0.94" />
          <stop offset="100%" stopColor={stops[3]} stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#D4BE98" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="88" fill={`url(#${id}-body)`} />
      <circle cx="110" cy="110" r="88" stroke={`url(#${id}-rim)`} strokeWidth="1" />
      <ellipse
        cx="110"
        cy="110"
        rx="102"
        ry="34"
        transform="rotate(-22 110 110)"
        stroke={`url(#${id}-rim)`}
        strokeWidth="0.9"
      />
      <ellipse
        cx="110"
        cy="110"
        rx="96"
        ry="24"
        transform="rotate(34 110 110)"
        stroke={`url(#${id}-rim)`}
        strokeWidth="0.7"
        strokeDasharray="3 6"
      />
    </svg>
  );
}

/** Sculptural abstract architectural ribbon & meridian ellipse */
export function SculpturalArc({
  color = 'rgba(212, 190, 152, 0.28)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 520 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M16 190 C120 20, 320 12, 504 134"
        stroke={color}
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0.35 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.ellipse
        cx="260"
        cy="112"
        rx="208"
        ry="62"
        transform="rotate(-10 260 112)"
        stroke={color}
        strokeWidth="0.75"
        strokeDasharray="4 7"
        initial={{ pathLength: 0, opacity: 0.22 }}
        whileInView={{ pathLength: 1, opacity: 0.72 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/** Brushed metallic meridian ring for framing hero/pedestal sculpture */
export function ChromeRing({
  id = 'chrome-ring',
  className = '',
}: {
  id?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#888F9E" stopOpacity="0.8" />
          <stop offset="30%" stopColor="#F5F7FA" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#4A4E58" stopOpacity="0.32" />
          <stop offset="82%" stopColor="#D4BE98" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#6D727E" stopOpacity="0.24" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="108" stroke={`url(#${id})`} strokeWidth="1.1" />
      <circle
        cx="120"
        cy="120"
        r="90"
        stroke={`url(#${id})`}
        strokeWidth="0.75"
        strokeDasharray="2 7"
      />
      <ellipse
        cx="120"
        cy="120"
        rx="108"
        ry="36"
        transform="rotate(28 120 120)"
        stroke={`url(#${id})`}
        strokeWidth="0.65"
        opacity="0.7"
      />
      <line x1="120" y1="2" x2="120" y2="20" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="120" y1="220" x2="120" y2="238" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="2" y1="120" x2="20" y2="120" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="220" y1="120" x2="238" y2="120" stroke={`url(#${id})`} strokeWidth="1" />
    </svg>
  );
}

/** Razor-sharp circular editorial edition seal (always positioned inside a dedicated non-text zone) */
export function CircularEditionSeal({
  text = 'TERA TRẦN · HANOI · EDITORIAL ARCHIVE · ',
  color = '#D4BE98',
  id = 'edition-seal',
  className = '',
}: {
  text?: string;
  color?: string;
  id?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className={`pointer-events-none animate-spin-ultra-slow ${className}`}
    >
      <defs>
        <path
          id={id}
          d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
        />
      </defs>
      <circle cx="80" cy="80" r="74" fill="none" stroke={color} strokeWidth="0.7" opacity="0.46" />
      <circle cx="80" cy="80" r="40" fill="none" stroke={color} strokeWidth="0.6" opacity="0.3" />
      <text
        fill={color}
        fontSize="8.8"
        fontWeight="500"
        letterSpacing="2.8"
        style={{ fontFamily: 'Be Vietnam Pro, sans-serif' }}
      >
        <textPath href={`#${id}`} startOffset="0%">
          {text}
        </textPath>
      </text>
      <line x1="72" y1="80" x2="88" y2="80" stroke={color} strokeWidth="0.9" opacity="0.75" />
      <line x1="80" y1="72" x2="80" y2="88" stroke={color} strokeWidth="0.9" opacity="0.75" />
    </svg>
  );
}

/** Minimal geometric hairline bracket corners tightly hugging a photographic frame */
export function EditorialCornerBrackets({
  color = 'rgba(212, 190, 152, 0.6)',
}: {
  color?: string;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 h-4 w-4 border-t border-l"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-10 h-4 w-4 border-t border-r"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-4 w-4 border-b border-l"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-10 h-4 w-4 border-r border-b"
        style={{ borderColor: color }}
      />
    </>
  );
}

/** Double-offset architectural gallery frame — keeps graphic plane strictly behind the photograph */
export function ArchitecturalPlateFrame({
  borderColor = 'rgba(212, 190, 152, 0.34)',
  offsetColor = 'rgba(212, 190, 152, 0.14)',
  offsetClass = 'translate-x-2.5 translate-y-2.5 sm:translate-x-3.5 sm:translate-y-3.5',
  className = '',
  children,
}: {
  borderColor?: string;
  offsetColor?: string;
  offsetClass?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative pr-3 pb-3 sm:pr-4 sm:pb-4 ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border ${offsetClass}`}
        style={{ borderColor, backgroundColor: offsetColor }}
      />
      <div
        className="relative z-10 border"
        style={{ borderColor }}
      >
        {children}
      </div>
    </div>
  );
}

/** Sculptural horizontal rule with editorial center diamond tick */
export function EditorialRule({
  color = 'rgba(212, 190, 152, 0.35)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center gap-3.5 ${className}`}
    >
      <div className="h-px flex-1" style={{ backgroundColor: color }} />
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="none">
        <path d="M6 0.5 L11.5 6 L6 11.5 L0.5 6 Z" stroke={color} strokeWidth="1" />
      </svg>
      <div className="h-px flex-1" style={{ backgroundColor: color }} />
    </div>
  );
}

/** Subtle architectural 12-column editorial grid guide overlay */
export function ArchitecturalGridOverlay({
  tone = 'dark',
}: {
  tone?: 'dark' | 'light';
}) {
  const lineColor =
    tone === 'dark' ? 'rgba(242, 237, 228, 0.04)' : 'rgba(18, 16, 18, 0.055)';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
    >
      <div
        className="grid h-full grid-cols-4 border-x lg:grid-cols-12"
        style={{ borderColor: lineColor }}
      >
        <div className="border-r" style={{ borderColor: lineColor }} />
        <div className="border-r" style={{ borderColor: lineColor }} />
        <div className="border-r" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
        <div className="hidden border-r lg:block" style={{ borderColor: lineColor }} />
      </div>
    </div>
  );
}

/** Subtle animated hairline draw for section headings */
export function EditorialUnderline({
  color = '#D4BE98',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px origin-left ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}
