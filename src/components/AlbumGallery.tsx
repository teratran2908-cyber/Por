import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { ALBUM_CATEGORIES } from '../data/portfolioData';
import type { Album, AlbumCategory } from '../types/portfolio';
import { SafeMedia } from './SafeMedia';

interface AlbumGalleryProps {
  albums: Album[];
  onSelectAlbum: (album: Album) => void;
  onOpenManager: () => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

interface UnboxedCoverProps {
  album: Album;
  aspectClass: string;
  titleSizeClass?: string;
  overlayTitle?: boolean;
  verticalNumber?: boolean;
  lightSurface?: boolean;
  onSelect: (album: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}

function UnboxedCover({
  album,
  aspectClass,
  titleSizeClass = 'text-3xl sm:text-4xl',
  overlayTitle = false,
  verticalNumber = false,
  lightSurface = false,
  onSelect,
  onCursor,
}: UnboxedCoverProps) {
  const { palette } = album;
  const textColor = lightSurface ? '#151216' : '#F6F3EE';
  const mutedColor = lightSurface ? '#55474D' : 'rgba(246, 243, 238, 0.72)';

  return (
    <motion.article
      initial={{ opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onSelect(album)}
        onMouseEnter={() => onCursor('Khám phá', palette.accent)}
        onMouseLeave={() => onCursor(null, null)}
        className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D294A5]"
      >
        {/* Oversized vertical editorial index hugging side edge */}
        {verticalNumber && (
          <span
            aria-hidden="true"
            className="writing-vertical font-display pointer-events-none absolute -top-2 -left-4 z-20 hidden text-6xl font-normal italic opacity-35 transition-opacity group-hover:opacity-75 lg:block"
            style={{ color: lightSurface ? '#8C1830' : palette.accent }}
          >
            {album.numberLabel}
          </span>
        )}

        {/* Unboxed edge-to-edge photograph plate */}
        <div
          className={`relative w-full overflow-hidden ${aspectClass}`}
          style={{ backgroundColor: palette.surface }}
        >
          <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]">
            <SafeMedia
              src={album.coverImage}
              alt={`Ảnh bìa bộ ảnh ${album.title}`}
              type={album.previewVideoUrl ? 'video' : 'image'}
              poster={album.coverImage}
              objectPosition={album.coverPosition ?? '50% 18%'}
            />
          </div>

          <div className="chrome-sheen pointer-events-none absolute inset-0" />

          {/* Dynamic hover color wash */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-35"
            style={{
              background: `linear-gradient(135deg, ${palette.bg}, transparent 65%)`,
            }}
          />

          {/* Overlay scrim & title for monumental covers */}
          {overlayTitle && (
            <>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 42%, rgba(10,9,12,0.88) 100%)',
                }}
              />
              <div className="absolute right-5 bottom-5 left-5 sm:right-8 sm:bottom-8 sm:left-8">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] text-[#F4F1EC]/80">
                  <span className="tabular-nums">{album.numberLabel}</span>
                  <span aria-hidden="true">/</span>
                  <span>{album.category}</span>
                  <span aria-hidden="true">/</span>
                  <span className="tabular-nums">{album.year}</span>
                </div>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <h3
                    className={`font-display leading-[0.95] font-semibold italic text-white ${titleSizeClass}`}
                  >
                    {album.title}
                  </h3>
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    style={{
                      backgroundColor: palette.accent,
                      color: palette.accentText,
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Unboxed editorial caption below photo */}
        {!overlayTitle && (
          <div className="mt-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] tracking-[0.14em]"
                style={{ color: mutedColor }}
              >
                <span className="tabular-nums">{album.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{album.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{album.year}</span>
              </div>
              <h3
                className={`font-display mt-1 leading-[1.04] font-semibold transition-opacity group-hover:opacity-80 ${titleSizeClass}`}
                style={{ color: textColor }}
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
              className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.6}
              style={{ color: lightSurface ? '#8C1830' : palette.accent }}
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

  // Check if default curated 12-album editorial issue layout should render
  const showCuratedIssue =
    activeCategory === 'Tất cả' &&
    sorted.length >= 12 &&
    Boolean(byId('huyen-anh') && byId('hong-nhan-giua-thac-ngan') && byId('mong-co'));

  const extraAlbums = showCuratedIssue
    ? sorted.filter(
        (a) =>
          ![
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
          ].includes(a.id)
      )
    : [];

  return (
    <section id="bo-anh" className="relative overflow-hidden bg-[#0A090C] text-[#F4F1EC]">
      {/* Gallery Header + Interactive Filter Bar */}
      <div className="mx-auto max-w-[1440px] px-5 pt-24 pb-12 sm:px-8 lg:px-14 lg:pt-28">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#D294A5]">
              Thư viện tuyển chọn · <span className="tabular-nums">{albums.length}</span> bộ ảnh
            </p>
            <h2 className="font-display mt-2 text-[clamp(2.8rem,6.6vw,5.4rem)] leading-[0.94] font-semibold">
              <span>Ấn phẩm &amp; </span>
              <span className="text-chrome italic font-normal">Triển lãm</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex cursor-pointer items-center gap-2 border border-white/25 px-4 py-2 text-xs font-medium text-[#F4F1EC] whitespace-nowrap shrink-0 transition-colors hover:border-[#D294A5] hover:bg-[#8C1830]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Quản lý bộ ảnh</span>
          </button>
        </div>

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
                className={`cursor-pointer border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'border-[#D294A5] bg-gradient-to-r from-[#8C1830] to-[#1638A8] text-white'
                    : 'border-white/15 bg-transparent text-[#D6DAE2]/75 hover:border-white/45 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className="ml-1.5 opacity-65 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CURATED HIGH-FASHION MAGAZINE ISSUE — Alternates Color-Blocked Bands with Unboxed Photos */}
      {showCuratedIssue ? (
        <div>
          {/* BAND 1 — Obsidian & Crimson: Monumental Cover 12 (Huyền Ảnh) */}
          <div
            className="film-grain relative py-12 lg:py-20"
            style={{
              background:
                'radial-gradient(ellipse 65% 60% at 75% 45%, rgba(184,29,53,0.34), transparent 68%), #0A090C',
            }}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
              <div className="lg:col-span-4 lg:pr-6">
                <p className="text-xs tracking-[0.22em] text-[#EBBFCF]">
                  Chương mở màn · 12
                </p>
                <h3 className="font-display mt-3 text-5xl leading-[0.95] font-semibold italic text-white sm:text-6xl">
                  Huyền Ảnh
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-[#D6DAE2]/75">
                  {byId('huyen-anh')!.shortDesc}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectAlbum(byId('huyen-anh')!)}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 border-b border-[#B81D35] pb-1 text-xs font-medium text-white hover:text-[#EBBFCF]"
                >
                  <span>Bước vào triển lãm</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="lg:col-span-8">
                <UnboxedCover
                  album={byId('huyen-anh')!}
                  aspectClass="aspect-[3/4] sm:aspect-[16/11]"
                  overlayTitle
                  titleSizeClass="text-4xl sm:text-6xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* BAND 2 — Deep Burgundy Collision: 07 (Hồng Nhan) + 02 (Mộng Cổ) */}
          <div
            className="relative py-20 lg:py-28"
            style={{
              background:
                'linear-gradient(125deg, #4A0C19 0%, #2A0A14 54%, #10256A 100%)',
            }}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-14 px-5 sm:px-8 md:grid-cols-12 lg:gap-16 lg:px-14">
              <div className="md:col-span-7">
                <UnboxedCover
                  album={byId('hong-nhan-giua-thac-ngan')!}
                  aspectClass="aspect-[3/4]"
                  verticalNumber
                  titleSizeClass="text-4xl sm:text-5xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="md:col-span-5 md:mt-36">
                <UnboxedCover
                  album={byId('mong-co')!}
                  aspectClass="aspect-[3/4]"
                  titleSizeClass="text-3xl sm:text-4xl italic"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* BAND 3 — Warm Ivory Open Print Magazine Spread: 03, 05, 09 */}
          <div className="bg-[#F3EDE3] py-20 text-[#151216] lg:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#151216]/15 pb-6 sm:flex-row sm:items-end">
                <p className="text-xs tracking-[0.22em] text-[#8C1830]">
                  Tạp chí in · Ánh sáng &amp; Chất thơ
                </p>
                <p className="font-editorial text-2xl italic text-[#151216]/75">
                  Tinh khôi · Thanh xuân · Tự nhiên
                </p>
              </div>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
                <div className="md:col-span-5">
                  <UnboxedCover
                    album={byId('giac-mo-trang')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    verticalNumber
                    titleSizeClass="text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-3 md:mt-24">
                  <UnboxedCover
                    album={byId('ngay-em')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    titleSizeClass="text-3xl italic"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
                <div className="md:col-span-4 md:mt-8">
                  <UnboxedCover
                    album={byId('ngay-xuan')!}
                    aspectClass="aspect-[3/4]"
                    lightSurface
                    titleSizeClass="text-4xl"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* BAND 4 — Midnight Electric Cobalt: 01 (Ánh Đèn Sau Phố) + 04 (Em Xinh) */}
          <div
            className="film-grain relative py-20 lg:py-28"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 20% 25%, rgba(40,82,214,0.45), transparent 68%), #0B122E',
            }}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-14 px-5 sm:px-8 md:grid-cols-12 lg:gap-16 lg:px-14">
              <div className="md:col-span-7">
                <UnboxedCover
                  album={byId('anh-den-sau-pho')!}
                  aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                  overlayTitle
                  titleSizeClass="text-4xl sm:text-5xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="md:col-span-5 md:mb-12">
                <UnboxedCover
                  album={byId('em-xinh')!}
                  aspectClass="aspect-[3/4]"
                  titleSizeClass="text-3xl sm:text-4xl italic"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* BAND 5 — Imperial Plum & Candlelight Gold: 08 (Bướm Đêm) Pedestal */}
          <div
            className="relative py-24 lg:py-32"
            style={{
              background:
                'radial-gradient(ellipse 55% 60% at 50% 45%, rgba(226,186,130,0.22), transparent 65%), #261036',
            }}
          >
            <div className="mx-auto max-w-4xl px-5 sm:px-8">
              <p className="mb-4 text-center text-xs tracking-[0.26em] text-[#E2BA82]">
                Số 08 · Fine Art Vintage
              </p>
              <UnboxedCover
                album={byId('buom-dem')!}
                aspectClass="aspect-[3/4] sm:aspect-[4/3]"
                overlayTitle
                titleSizeClass="text-4xl sm:text-6xl"
                onSelect={onSelectAlbum}
                onCursor={onCursorLabel}
              />
            </div>
          </div>

          {/* BAND 6 — Dusty Rose, Lacquer Wine & Berry Triptych: 06, 10, 11 */}
          <div
            className="relative py-20 lg:py-28"
            style={{
              background:
                'linear-gradient(155deg, #6E1022 0%, #8C4B60 52%, #3B1638 100%)',
            }}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 md:grid-cols-12 lg:gap-10 lg:px-14">
              <div className="md:col-span-4 md:mt-16">
                <UnboxedCover
                  album={byId('giang-sinh-do')!}
                  aspectClass="aspect-[3/4]"
                  verticalNumber
                  titleSizeClass="text-3xl sm:text-4xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="md:col-span-4">
                <UnboxedCover
                  album={byId('dau-xua-pho-hoi')!}
                  aspectClass="aspect-[3/4]"
                  titleSizeClass="text-3xl sm:text-4xl italic"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
              <div className="md:col-span-4 md:mt-24">
                <UnboxedCover
                  album={byId('tho-noel')!}
                  aspectClass="aspect-[3/4]"
                  titleSizeClass="text-3xl sm:text-4xl"
                  onSelect={onSelectAlbum}
                  onCursor={onCursorLabel}
                />
              </div>
            </div>
          </div>

          {/* Render any newly added albums (album #13+) automatically */}
          {extraAlbums.length > 0 && (
            <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14">
              <p className="mb-8 text-xs tracking-[0.2em] text-[#D294A5]">
                Bộ ảnh bổ sung
              </p>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                {extraAlbums.map((album) => (
                  <UnboxedCover
                    key={album.id}
                    album={album}
                    aspectClass="aspect-[3/4]"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Filtered asymmetric unboxed editorial spread */
        <div className="mx-auto max-w-[1440px] px-5 pt-6 pb-24 sm:px-8 lg:px-14">
          {filtered.length === 0 ? (
            <div className="border-y border-white/15 py-20 text-center">
              <p className="font-display text-2xl italic">
                Chưa có bộ ảnh nào trong danh mục này
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('Tất cả')}
                className="mt-4 cursor-pointer border-b border-[#D294A5] pb-0.5 text-xs text-[#D294A5]"
              >
                Xem tất cả bộ ảnh
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-14">
              {filtered.map((album, idx) => (
                <div
                  key={album.id}
                  className={
                    idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-20'
                  }
                >
                  <UnboxedCover
                    album={album}
                    aspectClass={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}
                    verticalNumber={idx % 2 === 0}
                    titleSizeClass="text-3xl sm:text-4xl italic"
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
