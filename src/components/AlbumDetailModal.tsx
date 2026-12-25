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
  CircularEditionSeal,
  EditorialCornerBrackets,
  EditorialRule,
  RegistrationMark,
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

  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const strip = horizontalStripRef.current;
    if (!strip || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    strip.scrollLeft += e.deltaY;
  };

  const scrollStrip = (dir: -1 | 1) => {
    horizontalStripRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' });
  };

  const isFullbleedOpening =
    album.galleryStyle === 'overlap-left' || album.galleryStyle === 'poster-bold';
  const isCenteredPedestal = album.galleryStyle === 'pedestal';
  const isLightTheme =
    album.id === 'giac-mo-trang' || album.id === 'ngay-em';

  return (
    <AnimatePresence>
      <motion.div
        key={album.id}
        ref={scrollContainerRef}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.72 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
        transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
        className={`${isLightTheme ? 'monograph-paper' : 'film-grain'} fixed inset-0 z-50 overflow-y-auto`}
        style={{
          backgroundColor: palette.bg,
          color: palette.text,
          backgroundImage: `radial-gradient(ellipse 68% 52% at 86% 14%, ${palette.glow}, transparent 66%), radial-gradient(ellipse 52% 48% at 10% 84%, ${palette.glow}, transparent 68%)`,
        }}
      >
        {/* Sticky razor-thin masthead */}
        <div
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-5 backdrop-blur-xl sm:px-8 lg:px-14"
          style={{
            borderColor: palette.border,
            backgroundColor: `${palette.bg}e0`,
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

        {/* BESPOKE STATEMENT OPENING PER ALBUM */}
        {isFullbleedOpening && (
          <div className="relative h-[76svh] min-h-[500px] w-full overflow-hidden">
            <SafeMedia
              src={album.coverImage}
              alt={album.title}
              objectPosition={album.coverPosition ?? '50% 18%'}
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isLightTheme
                  ? `linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 45%, ${palette.bg} 100%)`
                  : `linear-gradient(180deg, rgba(7,7,9,0.28) 0%, transparent 40%, ${palette.bg} 100%)`,
              }}
            />
            <div className="absolute right-0 bottom-0 left-0 mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-14">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.24em]" style={{ color: palette.muted }}>
                <RegistrationMark color={palette.accent} className="h-3.5 w-3.5" />
                <span>Chương {album.numberLabel} · {album.categoryDetail} · {album.year}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.72 }}
                className="font-display mt-3 text-[clamp(3.2rem,8.5vw,7rem)] leading-[0.9] font-medium italic"
              >
                {album.title}
              </motion.h1>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-24 sm:px-8 lg:px-14">
          {isCenteredPedestal ? (
            <div className="mx-auto max-w-4xl text-center">
              <p
                className="text-[11px] tracking-[0.26em]"
                style={{ color: palette.muted }}
              >
                Chương {album.numberLabel} · {album.categoryDetail} · {album.year}
              </p>
              <h1 className="font-display mt-3 text-[clamp(3rem,7vw,5.8rem)] leading-[0.94] font-medium italic">
                {album.title}
              </h1>
              <EditorialRule color={palette.border} className="mx-auto my-8 max-w-xs" />
              <div className="relative mx-auto max-w-3xl">
                <EditorialCornerBrackets color={palette.accent} />
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeMedia
                    src={album.coverImage}
                    alt={album.title}
                    objectPosition={album.coverPosition ?? '50% 22%'}
                    loading="eager"
                  />
                </div>
              </div>
              <p
                className="mx-auto mt-10 max-w-2xl text-[15px] leading-[1.82]"
                style={{ opacity: 0.9 }}
              >
                {album.story}
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed" style={{ color: palette.muted }}>
                <span className="font-medium" style={{ color: palette.text }}>Concept: </span>
                {album.concept}
              </p>
            </div>
          ) : isFullbleedOpening ? (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[15px] leading-[1.85] sm:text-base" style={{ opacity: 0.9 }}>
                  {album.story}
                </p>
                <p className="mt-5 text-xs leading-relaxed" style={{ color: palette.muted }}>
                  <span style={{ color: palette.text }} className="font-medium">
                    Ý tưởng &amp; Concept:{' '}
                  </span>
                  {album.concept}
                </p>
                {album.outcome && (
                  <p
                    className="mt-4 border-t pt-4 text-xs leading-relaxed"
                    style={{ borderColor: palette.border, color: palette.muted }}
                  >
                    <span style={{ color: palette.accent }} className="font-medium">
                      Kết quả bộ ảnh:{' '}
                    </span>
                    {album.outcome}
                  </p>
                )}
              </div>
              <div
                className="border-t pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
                style={{ borderColor: palette.border }}
              >
                <dl className="divide-y text-xs" style={{ borderColor: palette.border }}>
                  {[
                    { label: 'Địa điểm thực hiện', value: album.credits.location },
                    { label: 'Thời gian', value: album.year },
                    { label: 'Nhiếp ảnh gia', value: album.credits.photographer },
                    { label: 'Stylist', value: album.credits.stylist },
                    { label: 'Trang điểm', value: album.credits.makeup },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 border-b py-3"
                      style={{ borderColor: palette.border }}
                    >
                      <dt style={{ color: palette.muted }}>{row.label}</dt>
                      <dd className="text-right font-medium tabular-nums">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : (
            /* Asymmetric Split Editorial Opening */
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="text-[11px] tracking-[0.22em]" style={{ color: palette.muted }}>
                  Chương {album.numberLabel} · {album.category} · {album.year}
                </p>
                <h1 className="font-display mt-3 text-[clamp(3rem,6.8vw,5.8rem)] leading-[0.94] font-medium italic">
                  {album.title}
                </h1>
                <EditorialRule color={palette.border} className="my-6 max-w-[200px]" />
                <p className="text-[15px] leading-[1.82]" style={{ opacity: 0.9 }}>
                  {album.story}
                </p>
                <p className="mt-5 text-xs leading-relaxed" style={{ color: palette.muted }}>
                  <span style={{ color: palette.text }} className="font-medium">
                    Concept:{' '}
                  </span>
                  {album.concept}
                </p>
                {album.outcome && (
                  <p
                    className="mt-4 border-t pt-4 text-xs leading-relaxed"
                    style={{ borderColor: palette.border, color: palette.muted }}
                  >
                    <span style={{ color: palette.accent }} className="font-medium">
                      Kết quả bộ ảnh:{' '}
                    </span>
                    {album.outcome}
                  </p>
                )}
                <dl
                  className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-5 text-xs"
                  style={{ borderColor: palette.border }}
                >
                  <div>
                    <dt style={{ color: palette.muted }}>Địa điểm</dt>
                    <dd className="mt-0.5 font-medium">{album.credits.location}</dd>
                  </div>
                  <div>
                    <dt style={{ color: palette.muted }}>Nhiếp ảnh gia</dt>
                    <dd className="mt-0.5 font-medium">{album.credits.photographer}</dd>
                  </div>
                  <div>
                    <dt style={{ color: palette.muted }}>Stylist</dt>
                    <dd className="mt-0.5 font-medium">{album.credits.stylist}</dd>
                  </div>
                  <div>
                    <dt style={{ color: palette.muted }}>Trang điểm</dt>
                    <dd className="mt-0.5 font-medium">{album.credits.makeup}</dd>
                  </div>
                </dl>
              </div>
              <div className="relative lg:col-span-6">
                <CircularEditionSeal
                  id={`modal-seal-${album.id}`}
                  text={`TERA TRẦN · NO.${album.numberLabel} · ${album.year} · `}
                  color={palette.accent}
                  className="absolute -top-10 -right-6 z-20 hidden h-28 w-28 opacity-75 sm:block"
                />
                <div className="relative">
                  <EditorialCornerBrackets color={palette.accent} />
                  <div className="aspect-[3/4] max-h-[78vh] w-full overflow-hidden">
                    <SafeMedia
                      src={album.coverImage}
                      alt={album.title}
                      objectPosition={album.coverPosition ?? '50% 18%'}
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Layout switcher toolbar */}
          <div
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-y py-4"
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

          {/* Media gallery layouts */}
          <div className="mt-12">
            {activeLayout === 'horizontal' && (
              <div>
                <div className="mb-4 flex justify-end gap-2">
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
                  className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
                >
                  {album.media.map((item, idx) => (
                    <figure
                      key={item.id}
                      className="group w-[84vw] shrink-0 snap-center sm:w-[58vw] lg:w-[42vw]"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className={`relative block w-full cursor-pointer overflow-hidden ${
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
                        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                      </button>
                      <figcaption className="mt-3 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                        <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                        <span className="tabular-nums">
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
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.72 }}
                    className="group mx-auto max-w-5xl"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(album, idx)}
                      onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                      onMouseLeave={() => onCursorLabel(null, null)}
                      className={`relative block w-full cursor-pointer overflow-hidden ${
                        isLandscape(item.width, item.height) ? 'aspect-[3/2]' : 'aspect-[3/4] max-h-[84vh]'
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
                    </button>
                    <figcaption className="mt-3 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                      <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                      <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            )}

            {activeLayout === 'magazine' && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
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
                    <figure key={item.id} className={`group ${span}`}>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(album, idx)}
                        onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                        onMouseLeave={() => onCursorLabel(null, null)}
                        className={`relative block w-full cursor-pointer overflow-hidden ${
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
                      </button>
                      <figcaption className="mt-3 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                        <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                        <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            {activeLayout === 'asymmetric' && (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                {album.media.map((item, idx) => (
                  <figure
                    key={item.id}
                    className={`group ${idx % 3 === 1 ? 'lg:mt-16' : ''} ${
                      isLandscape(item.width, item.height) ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(album, idx)}
                      onMouseEnter={() => onCursorLabel('Phóng to', palette.accent)}
                      onMouseLeave={() => onCursorLabel(null, null)}
                      className={`relative block w-full cursor-pointer overflow-hidden ${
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
                    </button>
                    <figcaption className="mt-3 flex justify-between gap-4 text-xs" style={{ color: palette.muted }}>
                      <span>{item.caption ?? `Khung hình ${idx + 1}`}</span>
                      <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  </figure>
                ))}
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
