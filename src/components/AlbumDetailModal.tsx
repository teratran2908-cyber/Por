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
  ArchitecturalPlateFrame,
  EditorialCornerBrackets,
  EditorialRule,
  RegistrationMark,
  SculpturalSphere3D,
} from './EditorialMotifs';

interface AlbumDetailModalProps {
  album: Album | null;
  allAlbums: Album[];
  onClose: () => void;
  onSelectAlbum: (album: Album) => void;
  onOpenLightbox: (album: Album, index: number) => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

const LAYOUT_OPTIONS: Array<{
  id: AlbumLayout;
  label: string;
  icon: typeof LayoutGrid;
}> = [
  { id: 'magazine', label: 'Tạp chí', icon: Columns2 },
  { id: 'fullbleed', label: 'Toàn khung', icon: Rows3 },
  { id: 'asymmetric', label: 'Bất đối xứng', icon: LayoutGrid },
  { id: 'horizontal', label: 'Cuộn ngang', icon: GalleryHorizontal },
];

function getOrbTone(id: string): 'chrome' | 'champagne' | 'burgundy' | 'cobalt' {
  if (id === 'mong-co' || id === 'anh-den-sau-pho') return 'cobalt';
  if (id === 'huyen-anh' || id === 'hong-nhan-giua-thac-ngan' || id === 'giang-sinh-do') {
    return 'burgundy';
  }
  if (id === 'buom-dem' || id === 'dau-xua-pho-hoi') return 'champagne';
  return 'chrome';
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
  const sorted = [...allAlbums].sort((a, b) => a.order - b.order);
  const currentIdx = sorted.findIndex((a) => a.id === album.id);
  const prevAlbum = sorted[(currentIdx - 1 + sorted.length) % sorted.length];
  const nextAlbum = sorted[(currentIdx + 1) % sorted.length];
  const isLandscape = (w?: number, h?: number) => Boolean(w && h && w > h);
  const isLightTheme = album.id === 'giac-mo-trang' || album.id === 'ngay-em';
  const orbTone = getOrbTone(album.id);

  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const strip = horizontalStripRef.current;
    if (!strip || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    strip.scrollLeft += e.deltaY;
  };

  const scrollStrip = (dir: -1 | 1) => {
    horizontalStripRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      <motion.div
        key={album.id}
        ref={scrollContainerRef}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.72 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
        transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
        className={`${isLightTheme ? 'monograph-paper' : 'film-grain'} fixed inset-0 z-50 overflow-y-auto overflow-x-clip`}
        style={{
          backgroundColor: palette.bg,
          color: palette.text,
          backgroundImage: `radial-gradient(ellipse 64% 48% at 88% 12%, ${palette.glow}, transparent 66%), radial-gradient(ellipse 48% 44% at 8% 82%, ${palette.glow}, transparent 68%)`,
        }}
      >
        {/* Sticky razor-thin masthead */}
        <div
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-5 backdrop-blur-xl sm:px-8 lg:px-14"
          style={{
            borderColor: palette.border,
            backgroundColor: `${palette.bg}e8`,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Quay lại bộ ảnh</span>
          </button>

          <span className="font-display hidden truncate text-lg italic sm:inline">
            {album.numberLabel}. {album.title}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng triển lãm"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center transition-opacity hover:opacity-70"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 pt-12 pb-24 sm:px-8 lg:px-14 lg:pt-16">
          {/* Subtle sculptural 3D sphere strictly in background margin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 -right-12 z-0 hidden opacity-25 lg:block"
          >
            <SculpturalSphere3D id={`modal-orb-${album.id}`} tone={orbTone} className="h-64 w-64" />
          </div>

          {/* 1. DEDICATED TITLE & EDITORIAL DOSSIER HEADER (strictly separated from photos) */}
          <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div
                className="flex items-center gap-3 text-[11px] tracking-[0.22em]"
                style={{ color: palette.muted }}
              >
                <RegistrationMark color={palette.accent} className="h-3.5 w-3.5" />
                <span className="tabular-nums">
                  Chương {album.numberLabel} · {album.categoryDetail} · {album.year}
                </span>
              </div>

              <h1 className="font-display mt-4 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] font-medium italic">
                {album.title}
              </h1>

              <EditorialRule color={palette.border} className="my-6 max-w-[220px]" />

              <p className="max-w-xl text-[15px] leading-[1.82]" style={{ opacity: 0.92 }}>
                {album.story}
              </p>

              <p className="mt-5 max-w-xl text-xs leading-relaxed" style={{ color: palette.muted }}>
                <span style={{ color: palette.text }} className="font-semibold">
                  Ý tưởng &amp; Concept:{' '}
                </span>
                {album.concept}
              </p>

              {album.outcome && (
                <p
                  className="mt-5 max-w-xl border-t pt-4 text-xs leading-relaxed"
                  style={{ borderColor: palette.border, color: palette.muted }}
                >
                  <span style={{ color: palette.accent }} className="font-semibold">
                    Kết quả bộ ảnh:{' '}
                  </span>
                  {album.outcome}
                </p>
              )}

              {/* Credits Ledger */}
              <dl
                className="mt-8 grid max-w-xl grid-cols-2 gap-x-8 gap-y-4 border-t pt-5 text-xs"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <dt style={{ color: palette.muted }}>Địa điểm thực hiện</dt>
                  <dd className="mt-1 font-medium">{album.credits.location}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Thời gian</dt>
                  <dd className="mt-1 font-medium tabular-nums">{album.year}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Nhiếp ảnh gia</dt>
                  <dd className="mt-1 font-medium">{album.credits.photographer}</dd>
                </div>
                <div>
                  <dt style={{ color: palette.muted }}>Stylist</dt>
                  <dd className="mt-1 font-medium">{album.credits.stylist}</dd>
                </div>
                <div className="col-span-2">
                  <dt style={{ color: palette.muted }}>Trang điểm</dt>
                  <dd className="mt-1 font-medium">{album.credits.makeup}</dd>
                </div>
              </dl>
            </div>

            {/* Statement Cover Plate — unobstructed, double-offset framed */}
            <div className="mx-auto w-full max-w-md lg:col-span-6 lg:ml-auto lg:max-w-[520px]">
              <button
                type="button"
                onClick={() => onOpenLightbox(album, 0)}
                onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                onMouseLeave={() => onCursorLabel(null, null)}
                className="group block w-full cursor-pointer text-left"
              >
                <ArchitecturalPlateFrame
                  borderColor={palette.border}
                  offsetColor={isLightTheme ? 'rgba(18,16,18,0.06)' : 'rgba(255,255,255,0.05)'}
                >
                  <div className="relative aspect-[3/4] max-h-[72vh] w-full overflow-hidden">
                    <EditorialCornerBrackets color={palette.accent} />
                    <SafeMedia
                      src={album.coverImage}
                      alt={album.title}
                      objectPosition={album.coverPosition ?? '50% 18%'}
                      loading="eager"
                    />
                    <div className="chrome-sheen pointer-events-none absolute inset-0" />
                  </div>
                </ArchitecturalPlateFrame>
                <div
                  className="mt-3 flex items-center justify-between gap-4 text-[11px] tracking-[0.14em]"
                  style={{ color: palette.muted }}
                >
                  <span>Ảnh tuyên ngôn · Nhấn để phóng to</span>
                  <span className="tabular-nums">01 / {String(album.media.length).padStart(2, '0')}</span>
                </div>
              </button>
            </div>
          </div>

          {/* 2. EXHIBITION LAYOUT TOOLBAR */}
          <div
            className="mt-20 flex flex-wrap items-center justify-between gap-4 border-y py-4"
            style={{ borderColor: palette.border }}
          >
            <p className="text-xs tabular-nums" style={{ color: palette.muted }}>
              {album.media.length} tác phẩm gốc · Nhấn từng khung hình để phóng to
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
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
                      active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. EXHIBITION MEDIA GALLERY (captions always below images, zero overlap) */}
          <div className="mt-14">
            {activeLayout === 'horizontal' && (
              <div>
                <div className="mb-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => scrollStrip(-1)}
                    aria-label="Cuộn sang trái"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border hover:opacity-75"
                    style={{ borderColor: palette.border }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollStrip(1)}
                    aria-label="Cuộn sang phải"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border hover:opacity-75"
                    style={{ borderColor: palette.border }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div
                  ref={horizontalStripRef}
                  onWheel={handleHorizontalWheel}
                  className="no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6"
                >
                  {album.media.map((item, idx) => (
                    <figure
                      key={item.id}
                      className="group w-[84vw] shrink-0 snap-center sm:w-[54vw] lg:w-[40vw]"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className={`relative block w-full cursor-pointer overflow-hidden border ${
                          isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4]'
                        }`}
                        style={{ borderColor: palette.border }}
                      >
                        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                          <SafeMedia
                            src={item.src}
                            alt={item.caption ?? `${album.title} - ${idx + 1}`}
                            type={item.type}
                            poster={item.poster}
                          />
                        </div>
                        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                      </button>
                      <figcaption
                        className="mt-3 flex justify-between gap-4 border-t pt-2.5 text-xs"
                        style={{ borderColor: palette.border, color: palette.muted }}
                      >
                        <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                        <span className="shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, '0')} / {String(album.media.length).padStart(2, '0')}
                        </span>
                      </figcaption>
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
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-70px' }}
                    transition={{ duration: 0.7 }}
                    className="group mx-auto max-w-4xl"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(album, idx)}
                      onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                      onMouseLeave={() => onCursorLabel(null, null)}
                      className={`relative block w-full cursor-pointer overflow-hidden border ${
                        isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4] max-h-[82vh]'
                      }`}
                      style={{ borderColor: palette.border }}
                    >
                      <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]">
                        <SafeMedia
                          src={item.src}
                          alt={item.caption ?? `${album.title} - ${idx + 1}`}
                          type={item.type}
                          poster={item.poster}
                        />
                      </div>
                    </button>
                    <figcaption
                      className="mt-3 flex justify-between gap-4 border-t pt-2.5 text-xs"
                      style={{ borderColor: palette.border, color: palette.muted }}
                    >
                      <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                      <span className="shrink-0 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            )}

            {activeLayout === 'magazine' && (
              <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-12">
                {album.media.map((item, idx) => {
                  const land = isLandscape(item.width, item.height);
                  const span =
                    idx === 0
                      ? 'md:col-span-7'
                      : idx === 1
                        ? 'md:col-span-5 md:mt-16'
                        : land
                          ? 'md:col-span-12'
                          : 'md:col-span-6';
                  return (
                    <figure key={item.id} className={`group ${span}`}>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className={`relative block w-full cursor-pointer overflow-hidden border ${
                          land ? 'aspect-[3/2]' : 'aspect-[3/4]'
                        }`}
                        style={{ borderColor: palette.border }}
                      >
                        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                          <SafeMedia
                            src={item.src}
                            alt={item.caption ?? `${album.title} - ${idx + 1}`}
                            type={item.type}
                            poster={item.poster}
                          />
                        </div>
                      </button>
                      <figcaption
                        className="mt-3 flex justify-between gap-4 border-t pt-2.5 text-xs"
                        style={{ borderColor: palette.border, color: palette.muted }}
                      >
                        <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                        <span className="shrink-0 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            {activeLayout === 'asymmetric' && (
              <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                {album.media.map((item, idx) => (
                  <figure
                    key={item.id}
                    className={`group ${idx % 3 === 1 ? 'lg:mt-14' : ''} ${
                      isLandscape(item.width, item.height) ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(album, idx)}
                      onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                      onMouseLeave={() => onCursorLabel(null, null)}
                      className={`relative block w-full cursor-pointer overflow-hidden border ${
                        isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4]'
                      }`}
                      style={{ borderColor: palette.border }}
                    >
                      <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                        <SafeMedia
                          src={item.src}
                          alt={item.caption ?? `${album.title} - ${idx + 1}`}
                          type={item.type}
                          poster={item.poster}
                        />
                      </div>
                    </button>
                    <figcaption
                      className="mt-3 flex justify-between gap-4 border-t pt-2.5 text-xs"
                      style={{ borderColor: palette.border, color: palette.muted }}
                    >
                      <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                      <span className="shrink-0 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          {/* 4. PREV / NEXT CHAPTER SWITCHERS */}
          <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {prevAlbum && (
              <button
                type="button"
                onClick={() => onSelectAlbum(prevAlbum)}
                style={{
                  backgroundColor: prevAlbum.palette.surface,
                  color: prevAlbum.palette.text,
                  borderColor: prevAlbum.palette.border,
                }}
                className="group cursor-pointer border p-6 text-left transition-transform hover:-translate-y-0.5 sm:p-8"
              >
                <span className="inline-flex items-center gap-2 text-xs" style={{ color: prevAlbum.palette.muted }}>
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Bộ ảnh trước</span>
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
                className="group cursor-pointer border p-6 text-left transition-transform hover:-translate-y-0.5 sm:p-8 sm:text-right"
              >
                <span className="inline-flex items-center gap-2 text-xs" style={{ color: nextAlbum.palette.muted }}>
                  <span>Bộ ảnh tiếp theo</span>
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
