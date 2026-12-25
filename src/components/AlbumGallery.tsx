import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { ALBUM_CATEGORIES } from '../data/portfolioData';
import type { Album, AlbumCategory } from '../types/portfolio';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  ChromeRing,
  CircularEditionSeal,
  EditorialCornerBrackets,
  EditorialRule,
  EditorialUnderline,
  RegistrationMark,
  SculpturalArc,
} from './EditorialMotifs';

interface AlbumGalleryProps {
  albums: Album[];
  onSelectAlbum: (album: Album) => void;
  onOpenManager: () => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

interface EditorialPlateProps {
  album: Album;
  aspectClass: string;
  titleSizeClass?: string;
  overlayTitle?: boolean;
  verticalIndex?: boolean;
  hugeNumber?: boolean;
  filmStrip?: boolean;
  brackets?: boolean;
  lightSurface?: boolean;
  onSelect: (album: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}

function EditorialPlate({
  album,
  aspectClass,
  titleSizeClass = 'text-3xl sm:text-4xl',
  overlayTitle = false,
  verticalIndex = false,
  hugeNumber = false,
  filmStrip = false,
  brackets = false,
  lightSurface = false,
  onSelect,
  onCursor,
}: EditorialPlateProps) {
  const { palette } = album;
  const headingColor = lightSurface ? '#121012' : '#F2EDE4';
  const mutedColor = lightSurface ? '#59504A' : 'rgba(201, 205, 214, 0.72)';
  const accentColor = lightSurface ? '#5A0D1F' : '#D4BE98';

  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onSelect(album)}
        onMouseEnter={() => onCursor('Mở ảnh', palette.accent)}
        onMouseLeave={() => onCursor(null, null)}
        className="relative block w-full cursor-pointer text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#D4BE98]"
      >
        {/* Vertical spine graphic index */}
        {verticalIndex && (
          <span
            aria-hidden="true"
            className="writing-vertical font-display pointer-events-none absolute top-0 -left-7 z-20 hidden text-[11px] tracking-[0.28em] opacity-65 transition-opacity group-hover:opacity-100 xl:block"
            style={{ color: accentColor }}
          >
            Số {album.numberLabel} · {album.category}
          </span>
        )}

        {/* Oversized graphic display numeral perched at top corner */}
        {hugeNumber && (
          <span
            aria-hidden="true"
            className="font-display pointer-events-none absolute -top-9 -right-3 z-20 text-7xl font-normal italic leading-none opacity-85 transition-transform duration-500 group-hover:-translate-y-1 sm:text-8xl"
            style={{ color: lightSurface ? '#5A0D1F' : '#D4BE98' }}
          >
            {album.numberLabel}
          </span>
        )}

        {/* Main sharp-edged photographic plate */}
        <div
          className={`relative w-full ${
            filmStrip
              ? 'bg-[#0B0C10] px-6 py-4 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)] sm:px-8'
              : 'border border-current/12'
          }`}
          style={{
            borderColor: lightSurface
              ? 'rgba(18, 16, 18, 0.16)'
              : 'rgba(242, 237, 228, 0.14)',
          }}
        >
          {brackets && (
            <EditorialCornerBrackets
              color={lightSurface ? 'rgba(90, 13, 31, 0.45)' : 'rgba(212, 190, 152, 0.5)'}
            />
          )}

          {filmStrip && (
            <>
              <div
                aria-hidden="true"
                className="film-sprockets pointer-events-none absolute top-3 bottom-3 left-2 w-2.5"
              />
              <div
                aria-hidden="true"
                className="film-sprockets pointer-events-none absolute top-3 right-2 bottom-3 w-2.5"
              />
            </>
          )}

          <div
            className={`relative w-full overflow-hidden ${aspectClass}`}
            style={{ backgroundColor: palette.surface }}
          >
            <div className="h-full w-full transition-transform duration-[950ms] ease-out group-hover:scale-[1.045]">
              <SafeMedia
                src={album.coverImage}
                alt={`Ảnh bìa bộ ảnh ${album.title}`}
                type={album.previewVideoUrl ? 'video' : 'image'}
                poster={album.coverImage}
                objectPosition={album.coverPosition ?? '50% 18%'}
              />
            </div>

            <div className="chrome-sheen pointer-events-none absolute inset-0" />

            {/* Subtle color-grading veil on hover */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-28"
              style={{
                background: `linear-gradient(145deg, ${palette.bg}, transparent 68%)`,
              }}
            />

            {/* Measured dark scrim + title overlay for campaign plates */}
            {overlayTitle && (
              <>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 42%, rgba(7, 7, 9, 0.88) 100%)',
                  }}
                />
                <div className="absolute right-5 bottom-5 left-5 sm:right-8 sm:bottom-8 sm:left-8">
                  <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] text-[#D4BE98] tabular-nums">
                    <span>{album.numberLabel}</span>
                    <span aria-hidden="true">/</span>
                    <span>{album.category}</span>
                    <span aria-hidden="true">/</span>
                    <span>{album.year}</span>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h3
                      className={`font-display font-medium italic leading-[0.94] text-[#F2EDE4] ${titleSizeClass}`}
                    >
                      {album.title}
                    </h3>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#F2EDE4]/45 bg-[#070709]/60 text-[#F2EDE4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#D4BE98]">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          {filmStrip && (
            <div className="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.24em] text-[#C9CDD6]/70 tabular-nums">
              <span>35MM · {album.numberLabel}A</span>
              <span>{album.credits.location}</span>
            </div>
          )}
        </div>

        {/* Crisp magazine editorial caption underneath */}
        {!overlayTitle && (
          <div className="mt-4 flex items-start justify-between gap-4 border-t pt-3.5" style={{ borderColor: lightSurface ? 'rgba(18,16,18,0.14)' : 'rgba(242,237,228,0.14)' }}>
            <div className="min-w-0">
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] tracking-[0.16em] tabular-nums"
                style={{ color: mutedColor }}
              >
                <span style={{ color: accentColor }}>{album.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{album.category}</span>
                <span aria-hidden="true">·</span>
                <span>{album.year}</span>
              </div>
              <h3
                className={`font-display mt-1.5 font-medium italic leading-[1.04] transition-opacity group-hover:opacity-80 ${titleSizeClass}`}
                style={{ color: headingColor }}
              >
                {album.title}
              </h3>
              <p
                className="mt-1.5 line-clamp-2 max-w-md text-[13px] leading-relaxed"
                style={{ color: mutedColor }}
              >
                {album.shortDesc}
              </p>
            </div>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.6}
              style={{ color: accentColor }}
            />
          </div>
        )}
      </button>
    </motion.article>
  );
}

export function AlbumGallery({
  albums,
  onSelectAlbum,
  onOpenManager,
  onCursorLabel,
}: AlbumGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<AlbumCategory>('Tất cả');

  const sorted = useMemo(
    () => [...albums].sort((a, b) => a.order - b.order),
    [albums]
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'Tất cả') return sorted;
    return sorted.filter((a) => a.category === activeCategory);
  }, [sorted, activeCategory]);

  const byId = (id: string) => sorted.find((a) => a.id === id);

  const curatedIds = [
    'huyen-anh',
    'hong-nhan-giua-thac-ngan',
    'mong-co',
    'giac-mo-trang',
    'ngay-em',
    'ngay-xuan',
    'anh-den-sau-pho',
    'em-xinh',
    'buom-dem',
    'giang-sinh-do',
    'dau-xua-pho-hoi',
    'tho-noel',
  ];

  const showCuratedIssue =
    activeCategory === 'Tất cả' &&
    sorted.length >= 12 &&
    curatedIds.every((id) => Boolean(byId(id)));

  const extraAlbums = showCuratedIssue
    ? sorted.filter((a) => !curatedIds.includes(a.id))
    : [];

  return (
    <section id="bo-anh" className="relative overflow-hidden bg-[#070709] text-[#F2EDE4]">
      {/* Archive Header & Filter Rail */}
      <div className="relative mx-auto max-w-[1440px] px-5 pt-24 pb-12 sm:px-8 lg:px-14 lg:pt-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EDE4]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#D4BE98]">
              <RegistrationMark className="h-3.5 w-3.5" />
              <span>Lưu trữ tuyển chọn · {albums.length} bộ ảnh</span>
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.94] font-medium">
              <span>Ấn phẩm &amp; </span>
              <span className="text-chrome font-normal italic">Triển lãm</span>
            </h2>
            <EditorialUnderline color="rgba(212, 190, 152, 0.55)" className="mt-4 w-44" />
          </div>

          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#F2EDE4]/25 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F2EDE4] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4BE98] hover:text-[#D4BE98]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Quản lý bộ ảnh</span>
          </button>
        </div>

        {/* Hairline Editorial Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc theo thể loại bộ ảnh"
          className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {ALBUM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'Tất cả'
                ? albums.length
                : albums.filter((a) => a.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer border px-4 py-2 text-xs font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'border-[#D4BE98] bg-[#F2EDE4] text-[#070709]'
                    : 'border-[#F2EDE4]/14 bg-transparent text-[#C9CDD6]/75 hover:border-[#F2EDE4]/45 hover:text-[#F2EDE4]'
                }`}
              >
                <span>{category}</span>
                <span className="ml-1.5 opacity-65 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {showCuratedIssue ? (
        <div>
          {/* ─── SPREAD I: Obsidian & Deep Crimson — 12. Huyền Ảnh ─── */}
          <div
            className="film-grain relative py-14 lg:py-24"
            style={{
              background:
                'radial-gradient(ellipse 60% 58% at 72% 45%, rgba(115, 18, 41, 0.34), transparent 68%), #070709',
            }}
          >
            <ArchitecturalGridOverlay tone="dark" />
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
              <div className="relative lg:col-span-4 lg:pr-6">
                <span
                  aria-hidden="true"
                  className="font-display block text-7xl font-normal italic text-champagne-foil leading-none"
                >
                  12
                </span>
                <p className="mt-4 text-[11px] tracking-[0.22em] text-[#D4BE98]">
                  Chương mở màn · Kimono Editorial
                </p>
                <h3 className="font-display mt-2 text-5xl leading-[0.95] font-medium italic text-[#F2EDE4] sm:text-6xl">
                  Huyền Ảnh
                </h3>
                <EditorialRule color="rgba(212, 190, 152, 0.4)" className="my-5 max-w-[200px]" />
                <p className="text-sm leading-relaxed text-[#C9CDD6]/80">
                  {byId('huyen-anh')!.shortDesc}
                </p>
                {byId('huyen-anh')!.outcome && (
                  <p className="mt-4 text-xs leading-relaxed text-[#D8CFC0]/75">
                    {byId('huyen-anh')!.outcome}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => onSelectAlbum(byId('huyen-anh')!)}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 border-b border-[#D4BE98] pb-1 text-xs font-medium tracking-[0.08em] text-[#F2EDE4] transition-colors hover:text-[#D4BE98]"
                >
                  <span>Bước vào bộ ảnh</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="relative lg:col-span-8">
                <ChromeRing
                  id="gallery-ring-12"
                  className="absolute -top-10 -right-8 hidden h-40 w-40 opacity-40 lg:block"
                />
                <EditorialPlate
                  album={byId('huyen-anh')!}
                  aspectClass="aspect-[3/4] sm:aspect-[16/11]"
                  overlayTitle
                  brackets
                  titleSizeClass="text-4xl sm:text-6xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* ─── SPREAD II: Deep Burgundy → Imperial Cobalt — 07 & 02 ─── */}
          <div
            className="film-grain relative py-20 lg:py-28"
            style={{
              background:
                'linear-gradient(128deg, #4E0B1A 0%, #240B16 52%, #0E2368 100%)',
            }}
          >
            <ArchitecturalGridOverlay tone="dark" />
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-16 px-5 sm:px-8 md:grid-cols-12 lg:px-14">
              <div className="md:col-span-7">
                <EditorialPlate
                  album={byId('hong-nhan-giua-thac-ngan')!}
                  aspectClass="aspect-[3/4]"
                  verticalIndex
                  hugeNumber
                  brackets
                  titleSizeClass="text-4xl sm:text-5xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="relative md:col-span-5 md:mt-40">
                <CircularEditionSeal
                  id="seal-mong-co"
                  text="VIỆT PHỤC • MỘNG CỔ • HÀ NỘI • "
                  color="#D4BE98"
                  className="absolute -top-14 -right-6 z-20 hidden h-28 w-28 opacity-75 lg:block"
                />
                <EditorialPlate
                  album={byId('mong-co')!}
                  aspectClass="aspect-[3/4]"
                  brackets
                  titleSizeClass="text-3xl sm:text-4xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* ─── SPREAD III: Warm Ivory Print Monograph — 03, 05, 09 ─── */}
          <div className="monograph-paper relative bg-[#EDE7DC] py-20 text-[#121012] lg:py-28">
            <ArchitecturalGridOverlay tone="light" />
            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#121012]/16 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] tracking-[0.24em] text-[#5A0D1F]">
                    Tạp chí in · Ánh sáng &amp; Chất liệu
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-medium italic text-[#121012] sm:text-4xl">
                    Khoảng Lặng &amp; Đường Nét
                  </h3>
                </div>
                <p className="font-editorial text-xl italic text-[#4F4740]">
                  Tinh khôi · Thanh xuân · Tự nhiên
                </p>
              </div>

              <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
                <div className="md:col-span-5">
                  <EditorialPlate
                    album={byId('giac-mo-trang')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    verticalIndex
                    hugeNumber
                    brackets
                    titleSizeClass="text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-3 md:mt-28">
                  <EditorialPlate
                    album={byId('ngay-em')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    titleSizeClass="text-2xl sm:text-3xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-4 md:mt-10">
                  <EditorialPlate
                    album={byId('ngay-xuan')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    brackets
                    titleSizeClass="text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ─── SPREAD IV: Midnight Cobalt × Deep Emerald — 01 & 04 ─── */}
          <div
            className="film-grain relative py-20 lg:py-28"
            style={{
              background:
                'radial-gradient(ellipse 62% 56% at 22% 28%, rgba(17, 46, 142, 0.46), transparent 68%), radial-gradient(ellipse 55% 50% at 86% 74%, rgba(11, 65, 53, 0.48), transparent 68%), #090D18',
            }}
          >
            <ArchitecturalGridOverlay tone="dark" />
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-14 px-5 sm:px-8 md:grid-cols-12 lg:gap-16 lg:px-14">
              <div className="md:col-span-7">
                <EditorialPlate
                  album={byId('anh-den-sau-pho')!}
                  aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                  overlayTitle
                  filmStrip
                  titleSizeClass="text-4xl sm:text-5xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="md:col-span-5 md:mb-10">
                <EditorialPlate
                  album={byId('em-xinh')!}
                  aspectClass="aspect-[3/4]"
                  hugeNumber
                  brackets
                  titleSizeClass="text-3xl sm:text-4xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* ─── SPREAD V: Espresso / Chocolate Gallery Pedestal — 08. Bướm Đêm ─── */}
          <div
            className="film-grain relative py-24 lg:py-32"
            style={{
              background:
                'radial-gradient(ellipse 56% 58% at 50% 48%, rgba(212, 190, 152, 0.18), transparent 66%), #231612',
            }}
          >
            <SculpturalArc
              color="rgba(212, 190, 152, 0.25)"
              className="absolute top-12 left-1/2 hidden h-60 w-[760px] -translate-x-1/2 md:block"
            />
            <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
              <div className="mb-6 flex items-center justify-center gap-4 text-[11px] tracking-[0.28em] text-[#D4BE98]">
                <span className="h-px w-10 bg-[#D4BE98]/45" />
                <span>Số 08 · Fine Art Vintage</span>
                <span className="h-px w-10 bg-[#D4BE98]/45" />
              </div>
              <EditorialPlate
                album={byId('buom-dem')!}
                aspectClass="aspect-[3/4] sm:aspect-[4/3]"
                overlayTitle
                brackets
                titleSizeClass="text-4xl sm:text-6xl"
                onSelect={onSelectAlbum}
                onCursor={onCursorLabel}
              />
            </div>
          </div>

          {/* ─── SPREAD VI: Gunmetal Slate × Deep Wine Triptych — 06, 10, 11 ─── */}
          <div
            className="film-grain relative py-20 lg:py-28"
            style={{
              background:
                'linear-gradient(155deg, #580B1A 0%, #1F1218 48%, #101217 100%)',
            }}
          >
            <ArchitecturalGridOverlay tone="dark" />
            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#F2EDE4]/14 pb-6">
                <p className="text-[11px] tracking-[0.24em] text-[#D4BE98]">
                  Chương kết · Văn hóa &amp; Mùa lễ hội
                </p>
                <p className="font-editorial text-xl italic text-[#D8CFC0]">
                  Tương phản sắc độ &amp; nhịp điệu đô thị
                </p>
              </div>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
                <div className="md:col-span-4 md:mt-16">
                  <EditorialPlate
                    album={byId('giang-sinh-do')!}
                    aspectClass="aspect-[3/4]"
                    verticalIndex
                    titleSizeClass="text-3xl sm:text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-4">
                  <EditorialPlate
                    album={byId('dau-xua-pho-hoi')!}
                    aspectClass="aspect-[3/4]"
                    hugeNumber
                    brackets
                    titleSizeClass="text-3xl sm:text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-4 md:mt-24">
                  <EditorialPlate
                    album={byId('tho-noel')!}
                    aspectClass="aspect-[3/4]"
                    titleSizeClass="text-3xl sm:text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
              </div>

              {/* Automatically render any newly added albums (album #13+) */}
              {extraAlbums.length > 0 && (
                <div className="mt-24 border-t border-[#F2EDE4]/14 pt-14">
                  <p className="mb-8 text-[11px] tracking-[0.24em] text-[#D4BE98]">
                    Bộ ảnh bổ sung ({extraAlbums.length})
                  </p>
                  <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                    {extraAlbums.map((album) => (
                      <EditorialPlate
                        key={album.id}
                        album={album}
                        aspectClass="aspect-[3/4]"
                        brackets
                        onSelect={onSelectAlbum}
                        onCursor={onCursorLabel}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Filtered asymmetric editorial spread */
        <div className="mx-auto max-w-[1440px] px-5 pt-6 pb-24 sm:px-8 lg:px-14">
          {filtered.length === 0 ? (
            <div className="border-y border-[#F2EDE4]/14 py-20 text-center">
              <p className="font-display text-2xl italic text-[#F2EDE4]">
                Chưa có bộ ảnh nào trong danh mục này
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('Tất cả')}
                className="mt-4 cursor-pointer border-b border-[#D4BE98] pb-0.5 text-xs tracking-[0.08em] text-[#D4BE98]"
              >
                Xem tất cả bộ ảnh
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
              {filtered.map((album, idx) => (
                <div
                  key={album.id}
                  className={
                    idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'
                  }
                >
                  <EditorialPlate
                    album={album}
                    aspectClass={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}
                    verticalIndex={idx % 2 === 0}
                    hugeNumber={idx % 2 === 1}
                    brackets
                    titleSizeClass="text-3xl sm:text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
