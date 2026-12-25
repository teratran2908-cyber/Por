import { motion } from 'framer-motion';

export function WashiTape({
  color = 'rgba(223, 156, 176, 0.72)',
  pattern = 'stripe',
  className = '',
  rotate = -6,
}: {
  color?: string;
  pattern?: 'stripe' | 'dot' | 'solid';
  className?: string;
  rotate?: number;
}) {
  const bgStyle: React.CSSProperties =
    pattern === 'stripe'
      ? {
          backgroundColor: color,
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.34) 0px, rgba(255,255,255,0.34) 4px, transparent 4px, transparent 10px)',
        }
      : pattern === 'dot'
        ? {
            backgroundColor: color,
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.52) 1.5px, transparent 1.6px)',
            backgroundSize: '8px 8px',
          }
        : { backgroundColor: color };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-6 w-24 shadow-sm backdrop-blur-[1px] ${className}`}
      style={{
        ...bgStyle,
        transform: `rotate(${rotate}deg)`,
        clipPath:
          'polygon(2% 0%, 98% 2%, 100% 24%, 97% 50%, 100% 78%, 97% 100%, 2% 98%, 0% 72%, 3% 44%, 0% 18%)',
      }}
    />
  );
}

export function RibbonBow({
  color = '#C62849',
  accent = '#F9DFE6',
  className = '',
}: {
  color?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Left flowing tail */}
      <path
        d="M58 40 C46 58, 30 70, 14 84 L28 74 L32 86 C45 68, 55 56, 62 42 Z"
        fill={color}
      />
      {/* Right flowing tail */}
      <path
        d="M62 40 C74 58, 90 70, 106 84 L92 74 L88 86 C75 68, 65 56, 58 42 Z"
        fill={color}
      />
      {/* Left loop */}
      <path
        d="M58 38 C38 8, 8 12, 12 36 C16 54, 42 48, 58 40 Z"
        fill={color}
      />
      <path
        d="M50 37 C36 20, 20 22, 22 34 C24 44, 38 42, 50 37 Z"
        fill={accent}
        opacity="0.35"
      />
      {/* Right loop */}
      <path
        d="M62 38 C82 8, 112 12, 108 36 C104 54, 78 48, 62 40 Z"
        fill={color}
      />
      <path
        d="M70 37 C84 20, 100 22, 98 34 C96 44, 82 42, 70 37 Z"
        fill={accent}
        opacity="0.35"
      />
      {/* Center knot */}
      <rect x="52" y="30" width="16" height="16" rx="6" fill={color} stroke={accent} strokeWidth="1.5" />
    </svg>
  );
}

export function ButterflyMotif({
  primary = '#D8B4F8',
  secondary = '#A1182F',
  className = '',
}: {
  primary?: string;
  secondary?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 84"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none animate-flutter ${className}`}
    >
      <path
        d="M48 42 C34 10, 4 6, 8 32 C10 48, 28 50, 46 45 Z"
        fill={primary}
        fillOpacity="0.92"
        stroke={secondary}
        strokeWidth="1.4"
      />
      <path
        d="M52 42 C66 10, 96 6, 92 32 C90 48, 72 50, 54 45 Z"
        fill={primary}
        fillOpacity="0.92"
        stroke={secondary}
        strokeWidth="1.4"
      />
      <path
        d="M47 46 C30 50, 18 68, 30 76 C40 82, 46 66, 48 50 Z"
        fill={primary}
        fillOpacity="0.82"
        stroke={secondary}
        strokeWidth="1.3"
      />
      <path
        d="M53 46 C70 50, 82 68, 70 76 C60 82, 54 66, 52 50 Z"
        fill={primary}
        fillOpacity="0.82"
        stroke={secondary}
        strokeWidth="1.3"
      />
      <circle cx="24" cy="28" r="3" fill={secondary} opacity="0.65" />
      <circle cx="76" cy="28" r="3" fill={secondary} opacity="0.65" />
      <line x1="50" y1="24" x2="50" y2="62" stroke={secondary} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M50 25 C46 14, 40 12, 37 14" stroke={secondary} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M50 25 C54 14, 60 12, 63 14" stroke={secondary} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function BlossomFlower({
  petalColor = '#F4B6C7',
  centerColor = '#E7BA68',
  className = '',
}: {
  petalColor?: string;
  centerColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="26"
          rx="16"
          ry="24"
          fill={petalColor}
          fillOpacity="0.92"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="11" fill={centerColor} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx="50"
          cy="34"
          r="2.2"
          fill="#FFF8EC"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
    </svg>
  );
}

export function SparkleCluster({
  color = '#E6B84D',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M36 4 C38 24, 44 30, 64 32 C44 34, 38 40, 36 60 C34 40, 28 34, 8 32 C28 30, 34 24, 36 4 Z"
        fill={color}
      />
      <path
        d="M62 50 C63 59, 65 61, 74 62 C65 63, 63 65, 62 74 C61 65, 59 63, 50 62 C59 61, 61 59, 62 50 Z"
        fill={color}
        opacity="0.85"
      />
      <circle cx="16" cy="60" r="3" fill={color} opacity="0.7" />
    </svg>
  );
}

export function WaxSeal({
  label = 'TT',
  color = '#8C1830',
  textColor = '#FAEBC0',
  className = '',
}: {
  label?: string;
  color?: string;
  textColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 90 90"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-md ${className}`}
    >
      <path
        d="M45 4 C54 3, 61 10, 69 12 C77 14, 83 22, 84 31 C86 39, 88 47, 84 55 C81 63, 77 73, 69 78 C61 83, 52 87, 43 85 C34 83, 25 82, 18 76 C11 70, 6 61, 6 52 C5 43, 4 34, 10 26 C15 18, 22 12, 30 9 C36 6, 40 5, 45 4 Z"
        fill={color}
      />
      <circle cx="45" cy="45" r="30" fill="none" stroke={textColor} strokeWidth="1.2" opacity="0.65" />
      <circle cx="45" cy="45" r="25" fill="none" stroke={textColor} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
      <text
        x="45"
        y="53"
        textAnchor="middle"
        fill={textColor}
        fontFamily="Playfair Display, Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="24"
      >
        {label}
      </text>
    </svg>
  );
}

export function CircularStampText({
  text = 'TERA TRẦN • HÀ NỘI • TẠP CHÍ ẢNH • ',
  color = '#8C1830',
  className = '',
  id = 'stamp-circle',
}: {
  text?: string;
  color?: string;
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      aria-hidden="true"
      className={`pointer-events-none animate-spin-slow ${className}`}
    >
      <defs>
        <path
          id={id}
          d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
        />
      </defs>
      <circle cx="70" cy="70" r="64" fill="none" stroke={color} strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <text fill={color} fontSize="10.2" fontWeight="600" letterSpacing="2.2">
        <textPath href={`#${id}`} startOffset="0%">
          {text}
        </textPath>
      </text>
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill={color}
        fontSize="18"
        fontFamily="Playfair Display, Georgia, serif"
        fontStyle="italic"
      >
        ✦
      </text>
    </svg>
  );
}

export function HandDrawnSwirl({
  color = '#A1182F',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M4 22 C44 6, 88 30, 128 18 C168 6, 206 28, 256 12"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function TornPaperDivider({
  fill = '#FBF1F0',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block h-8 w-full sm:h-11 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        d="M0,26 L42,18 L86,31 L138,14 L184,28 L236,12 L292,29 L348,16 L402,30 L458,15 L516,28 L572,11 L628,27 L684,18 L740,32 L796,13 L854,28 L912,16 L968,31 L1026,12 L1084,27 L1142,17 L1198,30 L1254,13 L1312,28 L1372,16 L1440,26 L1440,48 L0,48 Z"
        fill={fill}
      />
    </svg>
  );
}

export function PearlCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {[
        [10, 10, 4.5],
        [24, 11, 5.2],
        [39, 14, 4.5],
        [53, 21, 5],
        [65, 31, 4.2],
        [74, 44, 5],
        [79, 59, 4.4],
        [80, 74, 3.8],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="#FFF8F0"
          stroke="#D4BEC6"
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}

export function FloatingPetalsLayer() {
  const petals = [
    { left: '6%', delay: '0s', dur: '16s', color: '#F4B6C7', size: 16 },
    { left: '22%', delay: '4s', dur: '19s', color: '#DFC9FA', size: 14 },
    { left: '44%', delay: '2s', dur: '17s', color: '#FAEBC0', size: 13 },
    { left: '68%', delay: '6s', dur: '21s', color: '#F4B6C7', size: 18 },
    { left: '84%', delay: '1s', dur: '18s', color: '#CFF0E4', size: 14 },
    { left: '93%', delay: '8s', dur: '20s', color: '#F1A8BE', size: 15 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {petals.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute -top-6"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animation: `petal-drift ${p.dur} linear ${p.delay} infinite`,
          }}
        >
          <path
            d="M12 2 C19 4, 22 12, 12 22 C2 12, 5 4, 12 2 Z"
            fill={p.color}
            fillOpacity="0.72"
          />
        </svg>
      ))}
    </div>
  );
}
