import { motion } from 'framer-motion';

/* ─── CHAPTER 01: FASHION EDITORIAL ─── */

export function FashionAxisOverlay({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.line
        x1="0"
        y1="380"
        x2="1200"
        y2="40"
        stroke="rgba(201, 205, 214, 0.14)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.line
        x1="180"
        y1="0"
        x2="760"
        y2="420"
        stroke="rgba(158, 26, 51, 0.24)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      />
      <line
        x1="960"
        y1="0"
        x2="960"
        y2="420"
        stroke="rgba(201, 205, 214, 0.08)"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
    </svg>
  );
}

export function FashionCropCrosshair({
  color = 'rgba(201, 205, 214, 0.55)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${className}`}
    >
      <circle cx="20" cy="20" r="10" stroke={color} strokeWidth="0.9" />
      <line x1="20" y1="2" x2="20" y2="38" stroke={color} strokeWidth="0.85" />
      <line x1="2" y1="20" x2="38" y2="20" stroke={color} strokeWidth="0.85" />
    </svg>
  );
}

/* ─── CHAPTER 02: VIETNAMESE HERITAGE ─── */

export function HeritageRoofCurve({
  color = 'rgba(201, 164, 107, 0.42)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 760 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Stylized sweeping communal roof eave silhouette */}
      <motion.path
        d="M12 36 C120 96, 260 104, 380 86 C500 104, 640 96, 748 36"
        stroke={color}
        strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0.35 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M64 48 C156 88, 274 92, 380 78 C486 92, 604 88, 696 48"
        stroke={color}
        strokeWidth="0.65"
        strokeDasharray="3 6"
        initial={{ pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      />
      <path d="M380 62 L386 78 L380 94 L374 78 Z" stroke={color} strokeWidth="0.9" />
    </svg>
  );
}

export function HeritageLatticePanel({
  color = 'rgba(201, 164, 107, 0.14)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect x="8" y="8" width="204" height="204" stroke={color} strokeWidth="1" />
      <rect x="22" y="22" width="176" height="176" stroke={color} strokeWidth="0.8" />
      {/* Geometric Vietnamese wooden window lattice */}
      <line x1="110" y1="22" x2="110" y2="198" stroke={color} strokeWidth="0.8" />
      <line x1="22" y1="110" x2="198" y2="110" stroke={color} strokeWidth="0.8" />
      <path
        d="M110 22 L198 110 L110 198 L22 110 Z"
        stroke={color}
        strokeWidth="0.85"
      />
      <circle cx="110" cy="110" r="34" stroke={color} strokeWidth="0.9" />
      <circle cx="110" cy="110" r="18" stroke={color} strokeWidth="0.65" strokeDasharray="2 4" />
    </svg>
  );
}

export function HeritageConcentricArc({
  color = 'rgba(201, 164, 107, 0.22)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <circle cx="180" cy="180" r="168" stroke={color} strokeWidth="0.9" />
      <circle cx="180" cy="180" r="146" stroke={color} strokeWidth="0.65" strokeDasharray="2 6" />
      <circle cx="180" cy="180" r="122" stroke={color} strokeWidth="0.9" />
      <circle cx="180" cy="180" r="96" stroke={color} strokeWidth="0.65" />
      <circle cx="180" cy="180" r="56" stroke={color} strokeWidth="0.85" strokeDasharray="5 5" />
      {/* Cardinal sun rays inspired by bronze drum geometry */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="180"
          y1="18"
          x2="180"
          y2="34"
          stroke={color}
          strokeWidth="0.85"
          transform={`rotate(${deg} 180 180)`}
        />
      ))}
    </svg>
  );
}

export function HeritageBronzeSeal({
  label = 'DI SẢN VIỆT',
  color = '#C9A46B',
  className = '',
}: {
  label?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-2.5 border px-3 py-1.5 text-[10px] font-medium tracking-[0.26em] ${className}`}
      style={{ borderColor: `${color}66`, color }}
    >
      <span
        className="h-2 w-2 rotate-45 border"
        style={{ borderColor: color }}
      />
      <span>{label}</span>
    </div>
  );
}

/* ─── CHAPTER 03: DARK ASIAN EDITORIAL ─── */

export function LunarEclipseDisc({
  id = 'lunar-eclipse',
  className = '',
}: {
  id?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="48%" stopColor="#9A1632" stopOpacity="0.34" />
          <stop offset="76%" stopColor="#6E0F24" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#060608" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E6E9F0" stopOpacity="0.72" />
          <stop offset="45%" stopColor="#7C8391" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#9A1632" stopOpacity="0.58" />
        </linearGradient>
      </defs>
      <circle cx="140" cy="140" r="134" fill={`url(#${id}-halo)`} />
      <circle cx="140" cy="140" r="88" fill="#060608" stroke={`url(#${id}-rim)`} strokeWidth="1.2" />
      <circle cx="152" cy="134" r="78" fill="#060608" />
      <ellipse
        cx="140"
        cy="140"
        rx="116"
        ry="26"
        transform="rotate(-18 140 140)"
        stroke={`url(#${id}-rim)`}
        strokeWidth="0.75"
        strokeDasharray="4 7"
      />
    </svg>
  );
}

export function KatanaLightShaft({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 180"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.line
        x1="0"
        y1="170"
        x2="900"
        y2="14"
        stroke="rgba(220, 224, 234, 0.24)"
        strokeWidth="0.9"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.line
        x1="120"
        y1="176"
        x2="900"
        y2="52"
        stroke="rgba(184, 29, 53, 0.36)"
        strokeWidth="0.8"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/* ─── CHAPTER 04: DREAMY & ARTISTIC PORTRAIT ─── */

export function SilkContourWaves({
  color = 'rgba(26, 25, 28, 0.14)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1100 220"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M0 150 C200 24, 420 212, 640 88 C820 -8, 960 144, 1100 72"
        stroke={color}
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M0 178 C240 58, 460 224, 700 116 C880 34, 990 162, 1100 104"
        stroke="rgba(30, 70, 59, 0.16)"
        strokeWidth="0.8"
        strokeDasharray="3 6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/* ─── CHAPTER 05: SEASONAL EDITORIAL ─── */

export function CrystallineStarAxis({
  color = 'rgba(216, 221, 230, 0.44)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Crisp architectural 8-point couture compass geometry */}
      <line x1="110" y1="6" x2="110" y2="214" stroke={color} strokeWidth="0.9" />
      <line x1="6" y1="110" x2="214" y2="110" stroke={color} strokeWidth="0.9" />
      <line x1="36" y1="36" x2="184" y2="184" stroke={color} strokeWidth="0.65" />
      <line x1="184" y1="36" x2="36" y2="184" stroke={color} strokeWidth="0.65" />
      <circle cx="110" cy="110" r="64" stroke={color} strokeWidth="0.7" strokeDasharray="3 6" />
      <path d="M110 62 L124 96 L158 110 L124 124 L110 158 L96 124 L62 110 L96 96 Z" stroke={color} strokeWidth="0.95" />
      <path d="M110 88 L132 110 L110 132 L88 110 Z" stroke={color} strokeWidth="0.7" />
    </svg>
  );
}

/* ─── SHARED: CHAPTER TRANSITION BRIDGE ─── */

export function ChapterTransitionBridge({
  fromLabel,
  toLabel,
  toNumber,
  accentColor,
  borderColor,
  textColor,
  bgStyle,
}: {
  fromLabel: string;
  toLabel: string;
  toNumber: string;
  accentColor: string;
  borderColor: string;
  textColor: string;
  bgStyle: string;
}) {
  return (
    <div
      className="relative overflow-x-clip border-y px-5 py-6 sm:px-8 lg:px-14"
      style={{
        background: bgStyle,
        borderColor,
        color: textColor,
      }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
        <span className="text-[10px] tracking-[0.24em] opacity-65">
          {fromLabel}
        </span>
        <div className="hidden h-px flex-1 max-w-md sm:block" style={{ backgroundColor: borderColor }} />
        <div className="flex items-center gap-3 text-[11px] tracking-[0.2em]">
          <span style={{ color: accentColor }} className="font-display text-base italic tabular-nums">
            {toNumber}
          </span>
          <span className="opacity-85">{toLabel}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── SHARED: PALETTE SWATCH STRIP (NO PILLS) ─── */

export function ChapterPaletteSwatches({
  swatches,
  borderColor,
}: {
  swatches: string[];
  borderColor: string;
}) {
  return (
    <div className="flex items-center gap-2" aria-hidden="true">
      {swatches.map((hex) => (
        <span
          key={hex}
          className="h-3.5 w-6 border"
          style={{ backgroundColor: hex, borderColor }}
        />
      ))}
    </div>
  );
}
