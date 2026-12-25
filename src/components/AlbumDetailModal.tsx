import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Columns2,
  GalleryHorizontal,
  LayoutGrid,
  Maximize2,
  Rows3,
  X,
} from 'lucide-react';
import type { Album, AlbumLayout } from '../types/portfolio';
import { SafeMedia } from './SafeMedia';
import {
  BlossomFlower,
  ButterflyMotif,
  CircularStampText,
  HandDrawnSwirl,
  PearlCorner,
  RibbonBow,
  SparkleCluster,
  WashiTape,
  WaxSeal,
} from './ScrapbookOrnaments';

interface AlbumDetailModalProps {
  album: Album | null;
  allAlbums: Album[];
  onClose: () => void;
  onSelectAlbum: (album: Album) => void;
  onOpenLightbox: (album: Album, index: number) => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

type ConceptMotif = 'viet-phuc' | 'christmas' | 'kimono' | 'street' | 'fairy';

function getConceptMotif(id: string): ConceptMotif {
  if (id === 'mong-co' || id === 'ngay-xuan' || id === 'dau-xua-pho-hoi') {
    return 'viet-phuc';
  }
  if (id === 'giang-sinh-do' || id === 'tho-noel') {
    return 'christmas';
  }
  if (id === 'huyen-anh') {
    return 'kimono';
  }
  if (id === 'anh-den-sau-pho') {
    return 'street';
  }
  return 'fairy';
}

const LAYOUT_OPTIONS: Array<{
  id: AlbumLayout;
  label: string;
  icon: typeof LayoutGrid;
}> = [
  { id: 'magazine', label: 'Tạp chí', icon: Columns2 },
  { id: 'fullbleed', label: 'Toàn khung', icon: Rows3 },
  { id: 'asymmetric', label: 'Sổ lưu niệm', icon: LayoutGrid },
  { id: 'horizontal', label: 'Cuộn ngang', icon: GalleryHorizontal },
];

function renderHeroOrnaments(motif: ConceptMotif, accent: string, id: string) {
  if (motif === 'viet-phuc') {
    return (
      <>
        <CircularStampText
          id={`modal-stamp-${id}`}
          text="DI SẢN • VIỆT PHỤC • TERA TRẦN • "
          color={accent}
          className="absolute -top-8 -right-6 z-20 h-28 w-28 opacity-90 sm:h-32 sm:w-32"
        />
        <BlossomFlower
          petalColor="#F4B6C7"
          centerColor="#FAEBC0"
          className="animate-float-gentle absolute -bottom-7 -left-6 z-20 h-16 w-16"
        />
      </>
    );
  }
  if (motif === 'christmas') {
    return (
      <>
        <RibbonBow
          color="#C62849"
          accent="#FAEBC0"
          className="absolute -top-10 left-1/2 z-20 h-20 w-28 -translate-x-1/2 drop-shadow-md"
        />
        <SparkleCluster
          color="#FAEBC0"
          className="absolute -top-6 -right-5 z-20 h-14 w-14"
        />
        <WaxSeal
          label="TT"
          color="#FAEBC0"
          textColor="#8A152C"
          className="absolute -bottom-6 -right-4 z-20 h-16 w-16"
        />
      </>
    );
  }
  if (motif === 'kimono') {
    return (
      <>
        <BlossomFlower
          petalColor="#F4B6C7"
          centerColor="#FAEBC0"
          className="animate-float-gentle absolute -top-8 -left-6 z-20 h-20 w-20"
        />
        <CircularStampText
          id={`modal-kimono-${id}`}
          text="HUYỀN ẢNH • KIMONO • NGHỆ THUẬT • "
          color="#FAEBC0"
          className="absolute -right-7 -top-8 z-20 hidden h-28 w-28 sm:block"
        />
        <PearlCorner className="absolute -right-2 -bottom-2 z-20 h-16 w-16 rotate-90" />
      </>
    );
  }
  if (motif === 'street') {
    return (
      <>
        <SparkleCluster
          color="#FAEBC0"
          className="absolute -top-7 -right-5 z-20 h-14 w-14"
        />
        <WashiTape
          color="rgba(227, 194, 138, 0.8)"
          pattern="dot"
          rotate={-10}
          className="absolute -top-3 left-8 z-20"
        />
      </>
    );
  }
  return (
    <>
      <ButterflyMotif
        primary="#DFC9FA"
        secondary="#8C1830"
        className="absolute -top-8 -right-5 z-20 h-16 w-16 sm:h-20 sm:w-20"
      />
      <WashiTape
        color="rgba(244, 182, 199, 0.82)"
        pattern="stripe"
        rotate={-8}
        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
      />
      <PearlCorner className="absolute -bottom-3 -left-3 z-20 h-14 w-14 -rotate-90" />
    </>
  );
}

export function AlbumDetailModal({
  album,
  allAlbums,
  onClose,
  onSelectAlbum,
  onOpenLightbox,
  onCursorLabel,
}: AlbumDetailModalProps) {
  const [activeLayout, setActiveLayout] = useState<AlbumLayout>('magazine');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const horizontalStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (album) {
      setActiveLayout(album.layout);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [album]);

  useEffect(() => {
    if (!album) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [album]);

  if (!album) return null;

  const { palette } = album;
  const motif = getConceptMotif(album.id);
  const sorted = [...allAlbums].sort((a, b) => a.order - b.order);
  const currentIdx = sorted.findIndex((a) => a.id === album.id);
  const prevAlbum = sorted[(currentIdx - 1 + sorted.length) % sorted.length];
  const nextAlbum = sorted[(currentIdx + 1) % sorted.length];
  const isLandscape = (w?: number, h?: number) => Boolean(w && h && w > h);

  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const strip = horizontalStripRef.current;
    if (!strip || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    strip.scrollLeft += e.deltaY;
  };

  const scrollStrip = (dir: -1 | 1) => {
    horizontalStripRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' });
  };

  const isStreetFilm = motif === 'street';
  const coverFrameClass = isStreetFilm
    ? 'relative bg-[#141016] px-7 py-4 shadow-2xl sm:px-9'
    : motif === 'viet-phuc'
      ? 'stamp-frame'
      : 'lace-frame';

  return (
    <AnimatePresence>
      <motion.div
        key={album.id}
        ref={scrollContainerRef}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
        transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
        className="dark-grain fixed inset-0 z-50 overflow-y-auto"
        style={{
          backgroundColor: palette.bg,
          color: palette.text,
          backgroundImage: `radial-gradient(ellipse 70% 50% at 85% 15%, ${palette.glow}, transparent 65%), radial-gradient(ellipse 55% 45% at 10% 85%, ${palette.glow}, transparent 68%)`,
        }}
      >
        {/* Sticky top bar */}
        <div
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-dashed px-5 backdrop-blur-xl sm:px-8 lg:px-14"
          style={{
            borderColor: palette.border,
            backgroundColor: `${palette.bg}e6`,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            <span>Quay lại bộ ảnh</span>
          </button>

          <span className="font-script hidden truncate text-2xl sm:inline">
            Chương {album.numberLabel} · {album.title}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng triển lãm"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-current/25 transition-opacity hover:opacity-70"
          >
            <X className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-24 sm:px-8 lg:px-14 lg:pt-16">
          {/* Scrapbook Editorial Opening Spread */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-script text-2xl sm:text-3xl" style={{ color: palette.accent }}>
                Chương {album.numberLabel} · {album.categoryDetail}
              </p>
              <h1 className="font-display mt-1 text-[clamp(3rem,6.8vw,5.6rem)] leading-[0.94] font-semibold italic">
                {album.title}
              </h1>
              <HandDrawnSwirl color={palette.accent} className="mt-3 h-6 w-48" />

              <p
                className="mt-6 text-[15px] leading-[1.82] sm:text-base"
                style={{ opacity: 0.92 }}
              >
                {album.story}
              </p>

              <p className="mt-5 text-xs leading-relaxed" style={{ color: palette.muted }}>
                <span style={{ color: palette.text }} className="font-semibold">
                  Ý tưởng &amp; Concept:{' '}
                </span>
                {album.concept}
              </p>

              {album.outcome && (
                <div
                  className="mt-5 border-l-2 border-dashed pl-4 text-xs leading-relaxed"
                  style={{ borderColor: palette.accent, color: palette.text }}
                >
                  <span className="font-semibold" style={{ color: palette.accent }}>
                    Dấu ấn bộ ảnh:{' '}
                  </span>
                  <span style={{ opacity: 0.9 }}>{album.outcome}</span>
                </div>
              )}

              {/* Credits ledger */}
              <dl
                className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-dashed pt-5 text-xs"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <dt style={{ color: palette.muted }}>Địa điểm</dt>
                  <dd className="mt-0.5 font-medium">{album.credits.location}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Thời gian</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{album.year}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Nhiếp ảnh gia</dt>
                  <dd className="mt-0.5 font-medium">{album.credits.photographer}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Stylist</dt>
                  <dd className="mt-0.5 font-medium">{album.credits.stylist}</dd>
                </div>
                <div className="col-span-2">
                  <dt style={{ color: palette.muted }}>Trang điểm</dt>
                  <dd className="mt-0.5 font-medium">{album.credits.makeup}</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
              <motion.div
                initial={{ opacity: 0, rotate: -3, y: 20 }}
                animate={{ opacity: 1, rotate: isStreetFilm ? -1.5 : 1.5, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {renderHeroOrnaments(motif, palette.accent, album.id)}
                <div className={coverFrameClass}>
                  {isStreetFilm && (
                    <>
                      <div
                        aria-hidden="true"
                        className="film-sprockets pointer-events-none absolute top-3 bottom-3 left-2 w-3"
                      />
                      <div
                        aria-hidden="true"
                        className="film-sprockets pointer-events-none absolute top-3 right-2 bottom-3 w-3"
                      />
                    </>
                  )}
                  <div className="aspect-[3/4] max-h-[74vh] w-full overflow-hidden">
                    <SafeMedia
                      src={album.coverImage}
                      alt={album.title}
                      objectPosition={album.coverPosition ?? '50% 18%'}
                      loading="eager"
                    />
                  </div>
                  {isStreetFilm && (
                    <div className="mt-2.5 flex justify-between text-[10px] tracking-[0.2em] text-[#FAEBC0]/80 tabular-nums">
                      <span>FILM 35MM · {album.numberLabel}</span>
                      <span>{album.year}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Layout switcher toolbar */}
          <div
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-y border-dashed py-4"
            style={{ borderColor: palette.border }}
          >
            <p className="text-xs tabular-nums" style={{ color: palette.muted }}>
              {album.media.length} tác phẩm gốc · Nhấn từng khung hình để phóng to
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {LAYOUT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = activeLayout === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveLayout(opt.id)}
                    style={
                      active
                        ? {
                            backgroundColor: palette.accent,
                            color: palette.accentText,
                            borderColor: palette.accent,
                          }
                        : { borderColor: palette.border, color: palette.text }
                    }
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity ${
                      active ? 'opacity-100 shadow-sm' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Media gallery layouts */}
          <div className="mt-14">
            {activeLayout === 'horizontal' && (
              <div>
                <div className="mb-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => scrollStrip(-1)}
                    aria-label="Cuộn sang trái"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border hover:opacity-75"
                    style={{ borderColor: palette.border }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollStrip(1)}
                    aria-label="Cuộn sang phải"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border hover:opacity-75"
                    style={{ borderColor: palette.border }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div
                  ref={horizontalStripRef}
                  onWheel={handleHorizontalWheel}
                  className="no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto pt-4 pb-8"
                >
                  {album.media.map((item, idx) => (
                    <figure
                      key={item.id}
                      className={`group relative w-[84vw] shrink-0 snap-center sm:w-[54vw] lg:w-[38vw] ${
                        idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                      } transition-transform duration-300 hover:rotate-0`}
                    >
                      <WashiTape
                        color={idx % 2 === 0 ? 'rgba(244,182,199,0.82)' : 'rgba(227,194,138,0.8)'}
                        pattern="stripe"
                        rotate={idx % 2 === 0 ? -8 : 8}
                        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className="relative block w-full cursor-pointer bg-[#FFFAF2] p-3 pb-10 text-left polaroid-shadow sm:p-4 sm:pb-12"
                      >
                        <div
                          className={`overflow-hidden ${
                            isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4]'
                          }`}
                        >
                          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                            <SafeMedia
                              src={item.src}
                              alt={item.caption ?? `${album.title} - ${idx + 1}`}
                              type={item.type}
                              poster={item.poster}
                            />
                          </div>
                        </div>
                        <span className="absolute right-6 bottom-14 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                        <div className="mt-2.5 flex items-baseline justify-between gap-3">
                          <span className="font-script truncate text-xl text-[#5C1024]">
                            {item.caption ?? `Khung hình ${idx + 1}`}
                          </span>
                          <span className="shrink-0 text-[11px] text-[#8A6170] tabular-nums">
                            {String(idx + 1).padStart(2, '0')} / {String(album.media.length).padStart(2, '0')}
                          </span>
                        </div>
                      </button>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {activeLayout === 'fullbleed' && (
              <div className="space-y-16 lg:space-y-24">
                {album.media.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.72 }}
                    className="group relative mx-auto max-w-4xl"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(album, idx)}
                      onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                      onMouseLeave={() => onCursorLabel(null, null)}
                      className={`relative block w-full cursor-pointer overflow-hidden ${
                        isStreetFilm ? 'bg-[#141016] px-8 py-4 shadow-2xl' : 'lace-frame'
                      }`}
                    >
                      {isStreetFilm && (
                        <>
                          <div aria-hidden="true" className="film-sprockets pointer-events-none absolute top-3 bottom-3 left-2 w-3" />
                          <div aria-hidden="true" className="film-sprockets pointer-events-none absolute top-3 right-2 bottom-3 w-3" />
                        </>
                      )}
                      <div
                        className={`overflow-hidden ${
                          isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4] max-h-[82vh]'
                        }`}
                      >
                        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]">
                          <SafeMedia
                            src={item.src}
                            alt={item.caption ?? `${album.title} - ${idx + 1}`}
                            type={item.type}
                            poster={item.poster}
                          />
                        </div>
                      </div>
                    </button>
                    <figcaption className="mt-3 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                      <span className="font-script text-xl" style={{ color: palette.text }}>
                        {item.caption ?? `Khung hình ${idx + 1}`}
                      </span>
                      <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            )}

            {activeLayout === 'magazine' && (
              <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
                {album.media.map((item, idx) => {
                  const land = isLandscape(item.width, item.height);
                  const span =
                    idx === 0
                      ? 'md:col-span-7'
                      : idx === 1
                        ? 'md:col-span-5 md:mt-20'
                        : land
                          ? 'md:col-span-12'
                          : 'md:col-span-6';
                  return (
                    <figure key={item.id} className={`group relative ${span}`}>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className="relative block w-full cursor-pointer overflow-hidden bg-[#FFF8EC]/12 p-2.5 shadow-xl"
                      >
                        <div
                          className={`overflow-hidden ${
                            land ? 'aspect-[3/2]' : 'aspect-[3/4]'
                          }`}
                        >
                          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                            <SafeMedia
                              src={item.src}
                              alt={item.caption ?? `${album.title} - ${idx + 1}`}
                              type={item.type}
                              poster={item.poster}
                            />
                          </div>
                        </div>
                      </button>
                      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                        <span className="font-script text-xl" style={{ color: palette.text }}>
                          {item.caption ?? `Khung hình ${idx + 1}`}
                        </span>
                        <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            {/* Scrapbook Collage Mode */}
            {activeLayout === 'asymmetric' && (
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                {album.media.map((item, idx) => {
                  const tilt =
                    idx % 3 === 0 ? '-rotate-2' : idx % 3 === 1 ? 'rotate-2 lg:mt-14' : '-rotate-1';
                  const isStamp = idx % 2 === 1;
                  return (
                    <figure
                      key={item.id}
                      className={`group relative transition-transform duration-500 hover:rotate-0 ${tilt} ${
                        isLandscape(item.width, item.height) ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <WashiTape
                        color={
                          idx % 3 === 0
                            ? 'rgba(244,182,199,0.85)'
                            : idx % 3 === 1
                              ? 'rgba(212,240,229,0.88)'
                              : 'rgba(227,194,138,0.85)'
                        }
                        pattern={idx % 2 === 0 ? 'stripe' : 'dot'}
                        rotate={idx % 2 === 0 ? -9 : 9}
                        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className={`relative block w-full cursor-pointer text-left ${
                          isStamp
                            ? 'stamp-frame'
                            : 'bg-[#FFFAF2] p-3 pb-10 polaroid-shadow sm:p-4 sm:pb-12'
                        }`}
                      >
                        <div
                          className={`overflow-hidden ${
                            isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4]'
                          }`}
                        >
                          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                            <SafeMedia
                              src={item.src}
                              alt={item.caption ?? `${album.title} - ${idx + 1}`}
                              type={item.type}
                              poster={item.poster}
                            />
                          </div>
                        </div>
                        {!isStamp && (
                          <div className="mt-2.5 flex items-baseline justify-between gap-2">
                            <span className="font-script truncate text-lg text-[#5C1024]">
                              {item.caption ?? `Khoảnh khắc ${idx + 1}`}
                            </span>
                            <span className="text-[11px] text-[#8A6170] tabular-nums">
                              #{String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        )}
                      </button>
                      {isStamp && (
                        <figcaption className="mt-2 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                          <span className="font-script text-lg" style={{ color: palette.text }}>
                            {item.caption ?? `Khung hình ${idx + 1}`}
                          </span>
                          <span className="tabular-nums">#{String(idx + 1).padStart(2, '0')}</span>
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            )}
          </div>

          {/* Prev / Next Chapter Switchers */}
          <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {prevAlbum && (
              <button
                type="button"
                onClick={() => onSelectAlbum(prevAlbum)}
                style={{
                  backgroundColor: prevAlbum.palette.surface,
                  color: prevAlbum.palette.text,
                  borderColor: prevAlbum.palette.border,
                }}
                className="group cursor-pointer border border-dashed p-6 text-left transition-transform hover:-translate-y-0.5 sm:p-8"
              >
                <span className="inline-flex items-center gap-2 text-xs" style={{ color: prevAlbum.palette.muted }}>
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Chương trước</span>
                </span>
                <p className="font-display mt-2 text-2xl italic sm:text-3xl">{prevAlbum.title}</p>
              </button>
            )}
            {nextAlbum && (
              <button
                type="button"
                onClick={() => onSelectAlbum(nextAlbum)}
                style={{
                  backgroundColor: nextAlbum.palette.surface,
                  color: nextAlbum.palette.text,
                  borderColor: nextAlbum.palette.border,
                }}
                className="group cursor-pointer border border-dashed p-6 text-left transition-transform hover:-translate-y-0.5 sm:p-8 sm:text-right"
              >
                <span className="inline-flex items-center justify-end gap-2 text-xs" style={{ color: nextAlbum.palette.muted }}>
                  <span>Chương tiếp theo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <p className="font-display mt-2 text-2xl italic sm:text-3xl">{nextAlbum.title}</p>
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
