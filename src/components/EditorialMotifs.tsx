import { motion } from 'framer-motion';

/** Razor-thin print registration crosshair placed on editorial plate corners */
export function RegistrationMark({
  color = 'rgba(212, 190, 152, 0.55)',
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
      className={`pointer-events-none h-5 w-5 ${className}`}
    >
      <line x1="14" y1="0" x2="14" y2="28" stroke={color} strokeWidth="0.9" />
      <line x1="0" y1="14" x2="28" y2="14" stroke={color} strokeWidth="0.9" />
      <circle cx="14" cy="14" r="5" stroke={color} strokeWidth="0.9" />
    </svg>
  );
}

/** Sculptural abstract architectural ellipse/arc inspired by luxury print campaigns */
export function SculpturalArc({
  color = 'rgba(212, 190, 152, 0.35)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M12 188 C90 22, 260 12, 408 124"
        stroke={color}
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.ellipse
        cx="210"
        cy="112"
        rx="168"
        ry="62"
        transform="rotate(-14 210 112)"
        stroke={color}
        strokeWidth="0.7"
        strokeDasharray="4 6"
        initial={{ pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/** Brushed metallic ring / sculptural chrome lens motif */
export function ChromeRing({
  id = 'chrome-ring',
  className = '',
}: {
  id?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#888F9E" stopOpacity="0.85" />
          <stop offset="32%" stopColor="#F5F7FA" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#4A4E58" stopOpacity="0.4" />
          <stop offset="82%" stopColor="#D4BE98" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#6D727E" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="98" stroke={`url(#${id})`} strokeWidth="1.2" />
      <circle
        cx="110"
        cy="110"
        r="82"
        stroke={`url(#${id})`}
        strokeWidth="0.7"
        strokeDasharray="2 7"
      />
      <line x1="110" y1="2" x2="110" y2="20" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="110" y1="200" x2="110" y2="218" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="2" y1="110" x2="20" y2="110" stroke={`url(#${id})`} strokeWidth="1" />
      <line x1="200" y1="110" x2="218" y2="110" stroke={`url(#${id})`} strokeWidth="1" />
    </svg>
  );
}

/** Razor-sharp circular editorial edition seal (minimal, high-fashion) */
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
      <circle cx="80" cy="80" r="74" fill="none" stroke={color} strokeWidth="0.7" opacity="0.48" />
      <circle cx="80" cy="80" r="42" fill="none" stroke={color} strokeWidth="0.6" opacity="0.32" />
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
      <line x1="72" y1="80" x2="88" y2="80" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <line x1="80" y1="72" x2="80" y2="88" stroke={color} strokeWidth="0.9" opacity="0.8" />
    </svg>
  );
}

/** Minimal geometric hairline bracket corners wrapping a hero/featured plate */
export function EditorialCornerBrackets({
  color = 'rgba(212, 190, 152, 0.55)',
}: {
  color?: string;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-t border-l"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-t border-r"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-5 w-5 border-r border-b"
        style={{ borderColor: color }}
      />
    </>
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
      className={`pointer-events-none flex items-center gap-4 ${className}`}
    >
      <div className="h-px flex-1" style={{ backgroundColor: color }} />
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="none">
        <path d="M6 0.5 L11.5 6 L6 11.5 L0.5 6 Z" stroke={color} strokeWidth="1" />
      </svg>
      <div className="h-px flex-1" style={{ backgroundColor: color }} />
    </div>
  );
}

/** Architectural editorial grid lines overlay for avant-garde depth */
export function ArchitecturalGridOverlay({
  tone = 'dark',
}: {
  tone?: 'dark' | 'light';
}) {
  const lineColor =
    tone === 'dark' ? 'rgba(242, 237, 228, 0.045)' : 'rgba(17, 16, 20, 0.06)';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
    >
      <div
        className="grid h-full grid-cols-4 border-x px-0 lg:grid-cols-12"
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
      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px origin-left ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}
