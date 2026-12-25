import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { ALBUM_CATEGORIES } from '../data/portfolioData';
import type { Album, AlbumCategory } from '../types/portfolio';
import { SafeMedia } from './SafeMedia';
import {
  BlossomFlower,
  ButterflyMotif,
  CircularStampText,
  HandDrawnSwirl,
  PearlCorner,
  RibbonBow,
  SparkleCluster,
  TornPaperDivider,
  WashiTape,
  WaxSeal,
} from './ScrapbookOrnaments';

interface AlbumGalleryProps {
  albums: Album[];
  onSelectAlbum: (album: Album) => void;
  onOpenManager: () => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

type FrameVariant = 'lace' | 'polaroid' | 'stamp' | 'film' | 'editorial';

interface ScrapbookCardProps {
  album: Album;
  variant: FrameVariant;
  aspectClass: string;
  rotateClass?: string;
  lightSurface?: boolean;
  handwrittenNote?: string;
  onSelect: (album: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
  children?: React.ReactNode;
}

function ScrapbookCard({
  album,
  variant,
  aspectClass,
  rotateClass = '',
  lightSurface = false,
  handwrittenNote,
  onSelect,
  onCursor,
  children,
}: ScrapbookCardProps) {
  const { palette } = album;
  const captionText = lightSurface ? '#2A1522' : '#FFF8EC';
  const captionMuted = lightSurface ? '#6A4754' : 'rgba(255, 248, 236, 0.78)';

  const frameWrapperClass =
    variant === 'lace'
      ? 'lace-frame'
      : variant === 'polaroid'
        ? 'bg-[#FFFAF2] p-3 pb-10 sm:p-4 sm:pb-12 polaroid-shadow'
        : variant === 'stamp'
          ? 'stamp-frame'
          : variant === 'film'
            ? 'relative bg-[#131016] px-7 py-4 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.65)] sm:px-9'
            : 'relative bg-[#FFF8EC]/10 p-2 backdrop-blur-xs shadow-[0_24px_50px_-16px_rgba(0,0,0,0.5)]';

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1 ${rotateClass}`}
    >
      {/* Decorative ornaments pinned around the frame */}
      {children}

      <button
        type="button"
        onClick={() => onSelect(album)}
        onMouseEnter={() => onCursor('Mở trang', palette.accent)}
        onMouseLeave={() => onCursor(null, null)}
        className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C28A]"
      >
        <div className={`relative ${frameWrapperClass}`}>
          {/* 35mm filmstrip perforated rails */}
          {variant === 'film' && (
            <>
              <div
                aria-hidden="true"
                className="film-sprockets pointer-events-none absolute top-3 bottom-3 left-2 w-2.5 sm:w-3"
              />
              <div
                aria-hidden="true"
                className="film-sprockets pointer-events-none absolute top-3 right-2 bottom-3 w-2.5 sm:w-3"
              />
            </>
          )}

          {/* Main single album cover photo */}
          <div
            className={`relative w-full overflow-hidden ${aspectClass}`}
            style={{ backgroundColor: palette.surface }}
          >
            <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]">
              <SafeMedia
                src={album.coverImage}
                alt={`Ảnh bìa bộ ảnh ${album.title}`}
                type={album.previewVideoUrl ? 'video' : 'image'}
                poster={album.coverImage}
                objectPosition={album.coverPosition ?? '50% 18%'}
              />
            </div>

            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-28"
              style={{
                background: `linear-gradient(135deg, ${palette.accent}, transparent 68%)`,
              }}
            />

            {/* Floating corner open cue */}
            <span
              className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
              style={{
                backgroundColor: '#FFFAF2',
                color: '#5C1024',
              }}
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>

          {/* Polaroid handwritten footer strip */}
          {variant === 'polaroid' && (
            <div className="absolute right-4 bottom-2 left-4 flex items-baseline justify-between gap-2 sm:bottom-2.5">
              <span className="font-script truncate text-xl text-[#5C1024] sm:text-2xl">
                {handwrittenNote ?? album.title}
              </span>
              <span className="shrink-0 text-[11px] font-medium tracking-[0.12em] text-[#8A6170] tabular-nums">
                No.{album.numberLabel}
              </span>
            </div>
          )}

          {/* Filmstrip frame number label */}
          {variant === 'film' && (
            <div className="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.22em] text-[#FAEBC0]/85 tabular-nums">
              <span>FILM 35MM · {album.numberLabel}A</span>
              <span>{album.year}</span>
            </div>
          )}
        </div>

        {/* Magazine caption beneath frame */}
        <div className="mt-4 px-1">
          <div
            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium tracking-[0.14em]"
            style={{ color: captionMuted }}
          >
            <span className="tabular-nums">{album.numberLabel}</span>
            <span aria-hidden="true">❀</span>
            <span>{album.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{album.year}</span>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-3">
            <h3
              className="font-display text-2xl leading-[1.06] font-semibold italic sm:text-3xl"
              style={{ color: captionText }}
            >
              {album.title}
            </h3>
            {variant !== 'polaroid' && handwrittenNote && (
              <span
                className="font-script hidden shrink-0 text-lg sm:inline"
                style={{ color: lightSurface ? '#A1182F' : '#FAEBC0' }}
              >
                {handwrittenNote}
              </span>
            )}
          </div>

          <p
            className="mt-1.5 line-clamp-2 max-w-md text-[13px] leading-relaxed"
            style={{ color: captionMuted }}
          >
            {album.shortDesc}
          </p>
        </div>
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

  const showCuratedIssue =
    activeCategory === 'Tất cả' &&
    sorted.length >= 12 &&
    Boolean(
      byId('huyen-anh') &&
        byId('buom-dem') &&
        byId('em-xinh') &&
        byId('giac-mo-trang') &&
        byId('ngay-em') &&
        byId('mong-co') &&
        byId('ngay-xuan') &&
        byId('dau-xua-pho-hoi') &&
        byId('anh-den-sau-pho') &&
        byId('hong-nhan-giua-thac-ngan') &&
        byId('giang-sinh-do') &&
        byId('tho-noel')
    );

  const curatedIds = [
    'huyen-anh',
    'buom-dem',
    'em-xinh',
    'giac-mo-trang',
    'ngay-em',
    'mong-co',
    'ngay-xuan',
    'dau-xua-pho-hoi',
    'anh-den-sau-pho',
    'hong-nhan-giua-thac-ngan',
    'giang-sinh-do',
    'tho-noel',
  ];

  const extraAlbums = showCuratedIssue
    ? sorted.filter((a) => !curatedIds.includes(a.id))
    : [];

  return (
    <section id="bo-anh" className="relative overflow-hidden bg-[#22102B] text-[#FFF8EC]">
      {/* Opening gallery header inside Chapter 1 velvet plum */}
      <div className="dark-grain relative">
        <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-14 lg:pt-20">
          <div className="relative flex flex-col justify-between gap-6 border-b border-dashed border-[#FAEBC0]/30 pb-8 lg:flex-row lg:items-end">
            <div className="relative">
              <SparkleCluster
                color="#E3C28A"
                className="pointer-events-none absolute -top-6 -left-6 hidden h-10 w-10 sm:block"
              />
              <p className="font-script text-2xl text-[#F4B6C7] sm:text-3xl">
                Cuốn lưu niệm · {albums.length} chương ảnh nghệ thuật
              </p>
              <h2 className="font-display mt-1 text-[clamp(2.6rem,6vw,4.9rem)] leading-[0.96] font-semibold text-[#FFF8EC]">
                <span>Bộ Sưu Tập </span>
                <span className="italic font-normal text-[#FAEBC0]">Cổ Tích</span>
              </h2>
              <HandDrawnSwirl color="#DF9CB0" className="mt-2 h-6 w-48" />
            </div>

            <button
              type="button"
              onClick={onOpenManager}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAEBC0]/45 bg-[#FFF8EC]/10 px-4 py-2 text-xs font-medium text-[#FFF8EC] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:border-[#FAEBC0] hover:bg-[#A1182F]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>Quản lý bộ ảnh</span>
            </button>
          </div>

          {/* Washi-tab category filters */}
          <div
            role="tablist"
            aria-label="Lọc theo thể loại bộ ảnh"
            className="no-scrollbar mt-7 flex items-center gap-2.5 overflow-x-auto pb-2"
          >
            {ALBUM_CATEGORIES.map((category, idx) => {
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
                      ? 'border-[#FAEBC0] bg-gradient-to-r from-[#A1182F] to-[#1D3FA8] text-[#FFF8EC] shadow-md -rotate-1'
                      : idx % 2 === 0
                        ? 'border-[#F4B6C7]/35 bg-[#FFF8EC]/8 text-[#FCEEF2] hover:bg-[#FFF8EC]/18'
                        : 'border-[#FAEBC0]/35 bg-[#FFF8EC]/8 text-[#FAEBC0] hover:bg-[#FFF8EC]/18'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 opacity-75 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showCuratedIssue ? (
        <div>
          {/* ─── CHAPTER 1: Velvet Plum (#22102B) — Đêm Hoa & Cánh Bướm ─── */}
          <div
            className="dark-grain relative pt-8 pb-20 lg:pb-28"
            style={{
              background:
                'radial-gradient(ellipse 60% 55% at 78% 36%, rgba(198,40,73,0.3), transparent 68%), radial-gradient(ellipse 50% 45% at 15% 78%, rgba(154,104,212,0.28), transparent 68%), #22102B',
            }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="font-script text-2xl text-[#E3C28A]">Chương I</span>
                  <h3 className="font-display text-3xl italic text-[#FFF8EC] sm:text-4xl">
                    Đêm Hoa &amp; Cánh Bướm
                  </h3>
                </div>
                <p className="font-editorial max-w-sm text-base italic text-[#F4B6C7]/90">
                  Vẻ đẹp u huyền của kimono đêm, ánh nến vàng và đôi cánh bướm mộng mơ.
                </p>
              </div>

              <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 lg:gap-16">
                <div className="relative md:col-span-7">
                  <ScrapbookCard
                    album={byId('huyen-anh')!}
                    variant="editorial"
                    aspectClass="aspect-[3/4] sm:aspect-[16/11]"
                    rotateClass="-rotate-[1deg]"
                    handwrittenNote="Sắc hoa trong đêm"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <BlossomFlower
                      petalColor="#F4B6C7"
                      centerColor="#FAEBC0"
                      className="animate-float-gentle absolute -top-7 -left-6 z-20 h-16 w-16 sm:-top-9 sm:-left-8 sm:h-20 sm:w-20"
                    />
                    <CircularStampText
                      id="stamp-huyen-anh"
                      text="KIMONO • HUYỀN ẢNH • TERA TRẦN • "
                      color="#FAEBC0"
                      className="absolute -right-6 -top-8 z-20 hidden h-28 w-28 opacity-85 sm:block"
                    />
                    <PearlCorner className="absolute -right-2 -bottom-2 z-20 h-16 w-16 rotate-90" />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-5 md:mt-14">
                  <ScrapbookCard
                    album={byId('buom-dem')!}
                    variant="polaroid"
                    aspectClass="aspect-[3/4]"
                    rotateClass="rotate-[2.4deg]"
                    handwrittenNote="Đêm nến & cánh bướm"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WashiTape
                      color="rgba(227, 194, 138, 0.85)"
                      pattern="dot"
                      rotate={-12}
                      className="absolute -top-3 left-1/3 z-20"
                    />
                    <ButterflyMotif
                      primary="#DFC9FA"
                      secondary="#8C1830"
                      className="absolute -top-8 -right-4 z-20 h-16 w-16 sm:h-20 sm:w-20"
                    />
                    <PearlCorner className="absolute -bottom-3 -left-3 z-20 h-14 w-14 -rotate-90" />
                  </ScrapbookCard>
                </div>
              </div>
            </div>
          </div>

          <TornPaperDivider fill="#EAE0F8" className="-mb-px -mt-px bg-[#22102B]" />

          {/* ─── CHAPTER 2: Lavender, Blush & Mint Pastel — Cổ Tích Vườn Hoa ─── */}
          <div
            className="paper-texture relative py-20 text-[#2A1522] lg:py-28"
            style={{
              background:
                'linear-gradient(155deg, #EAE0F8 0%, #F9DFE6 50%, #D4F0E5 100%)',
            }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-dashed border-[#A1182F]/25 pb-5">
                <div>
                  <span className="font-script text-2xl text-[#A1182F]">Chương II</span>
                  <h3 className="font-display text-3xl italic text-[#3F1630] sm:text-4xl">
                    Cổ Tích Vườn Hoa
                  </h3>
                </div>
                <p className="font-script text-xl text-[#6A2B5E] sm:text-2xl">
                  Ren trắng, cánh hoa rơi và nắng chiều dịu ngọt ❀
                </p>
              </div>

              <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-12 lg:gap-10">
                <div className="relative md:col-span-4 md:mt-8">
                  <ScrapbookCard
                    album={byId('em-xinh')!}
                    variant="lace"
                    aspectClass="aspect-[3/4]"
                    rotateClass="-rotate-[2deg]"
                    lightSurface
                    handwrittenNote="Vườn cổ tích"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <BlossomFlower
                      petalColor="#FFFFFF"
                      centerColor="#F09CB5"
                      className="animate-float-gentle absolute -top-6 -right-5 z-20 h-14 w-14"
                    />
                    <ButterflyMotif
                      primary="#F9DFE6"
                      secondary="#7A3FA8"
                      className="absolute bottom-14 -left-7 z-20 h-14 w-14"
                    />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-4">
                  <ScrapbookCard
                    album={byId('giac-mo-trang')!}
                    variant="lace"
                    aspectClass="aspect-[3/4]"
                    rotateClass="rotate-[1.2deg]"
                    lightSurface
                    handwrittenNote="Nàng thơ áo trắng"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <RibbonBow
                      color="#DF9CB0"
                      accent="#FFF8EC"
                      className="absolute -top-9 left-1/2 z-20 h-16 w-24 -translate-x-1/2"
                    />
                    <PearlCorner className="absolute -bottom-3 -right-3 z-20 h-14 w-14 rotate-90" />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-4 md:mt-20">
                  <ScrapbookCard
                    album={byId('ngay-em')!}
                    variant="polaroid"
                    aspectClass="aspect-[3/4]"
                    rotateClass="-rotate-[2.8deg]"
                    lightSurface
                    handwrittenNote="Nắng gió ngày êm"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WashiTape
                      color="rgba(164, 224, 200, 0.88)"
                      pattern="stripe"
                      rotate={10}
                      className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                    />
                    <SparkleCluster
                      color="#7A3FA8"
                      className="absolute -bottom-5 -right-4 z-20 h-12 w-12"
                    />
                  </ScrapbookCard>
                </div>
              </div>
            </div>
          </div>

          <div className="-mb-px -mt-px bg-[#D4F0E5]">
            <TornPaperDivider fill="#F7EFE2" />
          </div>

          {/* ─── CHAPTER 3: Dó Paper (#F7EFE2) & Cobalt Heritage — Di Sản & Phố Hội ─── */}
          <div
            className="paper-texture relative bg-[#F7EFE2] py-20 text-[#221A24] lg:py-28"
            style={{
              backgroundImage:
                'radial-gradient(rgba(29,63,168,0.06) 1px, transparent 0), radial-gradient(rgba(140,24,48,0.05) 1px, transparent 0)',
              backgroundSize: '26px 26px, 38px 38px',
            }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-dashed border-[#1D3FA8]/30 pb-5">
                <div>
                  <span className="font-script text-2xl text-[#1D3FA8]">Chương III</span>
                  <h3 className="font-display text-3xl italic text-[#1D3FA8] sm:text-4xl">
                    Di Sản &amp; Phố Hội
                  </h3>
                </div>
                <p className="font-editorial text-lg italic text-[#5C1024]">
                  Giấy dó, tem thư, dấu sáp đỏ và nét duyên Việt phục
                </p>
              </div>

              <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 lg:gap-12">
                <div className="relative md:col-span-5">
                  <ScrapbookCard
                    album={byId('mong-co')!}
                    variant="stamp"
                    aspectClass="aspect-[3/4]"
                    rotateClass="-rotate-[1.6deg]"
                    lightSurface
                    handwrittenNote="Sắc xanh cổ tích"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WashiTape
                      color="rgba(29, 63, 168, 0.72)"
                      pattern="dot"
                      rotate={-14}
                      className="absolute -top-3 left-6 z-20"
                    />
                    <CircularStampText
                      id="stamp-mong-co"
                      text="VIỆT PHỤC • MỘNG CỔ • HÀ NỘI • "
                      color="#1D3FA8"
                      className="absolute -right-7 -bottom-7 z-20 h-28 w-28"
                    />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-4 md:mt-20">
                  <ScrapbookCard
                    album={byId('ngay-xuan')!}
                    variant="polaroid"
                    aspectClass="aspect-[3/4]"
                    rotateClass="rotate-[2.5deg]"
                    lightSurface
                    handwrittenNote="Xuân hồng áo dài"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WashiTape
                      color="rgba(244, 182, 199, 0.88)"
                      pattern="stripe"
                      rotate={-8}
                      className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                    />
                    <BlossomFlower
                      petalColor="#F29EB8"
                      centerColor="#E6B84D"
                      className="absolute -right-5 -top-6 z-20 h-14 w-14"
                    />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-3 md:-mt-10">
                  <ScrapbookCard
                    album={byId('dau-xua-pho-hoi')!}
                    variant="stamp"
                    aspectClass="aspect-[3/4]"
                    rotateClass="-rotate-[2deg]"
                    lightSurface
                    handwrittenNote="Phố hội dấu xưa"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WaxSeal
                      label="TT"
                      color="#8C1830"
                      textColor="#FAEBC0"
                      className="absolute -top-6 -right-5 z-20 h-16 w-16"
                    />
                  </ScrapbookCard>
                </div>
              </div>
            </div>
          </div>

          <div className="-mb-px -mt-px bg-[#F7EFE2]">
            <TornPaperDivider fill="#0E1B4D" />
          </div>

          {/* ─── CHAPTER 4: Midnight Cobalt & Cherry Wine — Đêm Phố & Sắc Đỏ ─── */}
          <div
            className="dark-grain relative py-20 lg:py-28"
            style={{
              background:
                'radial-gradient(ellipse 58% 60% at 22% 30%, rgba(45,94,228,0.42), transparent 68%), radial-gradient(ellipse 60% 55% at 82% 72%, rgba(161,24,47,0.46), transparent 66%), linear-gradient(135deg, #0E1B4D 0%, #2B1033 55%, #5C0F23 100%)',
            }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-dashed border-[#FAEBC0]/30 pb-5">
                <div>
                  <span className="font-script text-2xl text-[#FAEBC0]">Chương IV</span>
                  <h3 className="font-display text-3xl italic text-[#FFF8EC] sm:text-4xl">
                    Đêm Phố &amp; Sắc Đỏ
                  </h3>
                </div>
                <p className="font-editorial text-lg italic text-[#F4B6C7]">
                  Cuộn phim 35mm đêm phố và thần thái đỏ rực giữa thác ngàn
                </p>
              </div>

              <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 lg:gap-16">
                <div className="relative md:col-span-6">
                  <ScrapbookCard
                    album={byId('anh-den-sau-pho')!}
                    variant="film"
                    aspectClass="aspect-[4/3]"
                    rotateClass="-rotate-[1.8deg]"
                    handwrittenNote="Cuộn phim đêm"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <SparkleCluster
                      color="#FAEBC0"
                      className="absolute -top-7 -left-5 z-20 h-14 w-14"
                    />
                    <WashiTape
                      color="rgba(227, 194, 138, 0.78)"
                      pattern="solid"
                      rotate={8}
                      className="absolute -top-3 right-8 z-20"
                    />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-6 md:mt-10">
                  <ScrapbookCard
                    album={byId('hong-nhan-giua-thac-ngan')!}
                    variant="editorial"
                    aspectClass="aspect-[3/4] sm:aspect-[4/5]"
                    rotateClass="rotate-[1.2deg]"
                    handwrittenNote="Sắc đỏ giữa thác"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <SparkleCluster
                      color="#F4B6C7"
                      className="absolute -top-6 -right-5 z-20 h-16 w-16"
                    />
                    <CircularStampText
                      id="stamp-hong-nhan"
                      text="EDITORIAL • THÁC NGÀN • TERA TRẦN • "
                      color="#FAEBC0"
                      className="absolute -bottom-8 -left-6 z-20 hidden h-28 w-28 sm:block"
                    />
                  </ScrapbookCard>
                </div>
              </div>
            </div>
          </div>

          <div
            className="-mb-px -mt-px"
            style={{ background: 'linear-gradient(135deg, #0E1B4D 0%, #5C0F23 100%)' }}
          >
            <TornPaperDivider fill="#8A152C" />
          </div>

          {/* ─── CHAPTER 5: Cherry Red, Blush & Buttercream — Mùa Đông Cổ Tích ─── */}
          <div
            className="dark-grain relative py-20 lg:py-28"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 75% 25%, rgba(250,235,192,0.22), transparent 64%), linear-gradient(155deg, #8A152C 0%, #B02B48 56%, #74224E 100%)',
            }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-dashed border-[#FAEBC0]/35 pb-5">
                <div>
                  <span className="font-script text-2xl text-[#FAEBC0]">Chương V</span>
                  <h3 className="font-display text-3xl italic text-[#FFF8EC] sm:text-4xl">
                    Mùa Đông Cổ Tích
                  </h3>
                </div>
                <p className="font-script text-2xl text-[#F9DFE6]">
                  Nơ ruy băng đỏ, tuyết trắng và điều ước đêm Giáng Sinh ✦
                </p>
              </div>

              <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 md:grid-cols-12 lg:gap-16">
                <div className="relative md:col-span-6">
                  <ScrapbookCard
                    album={byId('giang-sinh-do')!}
                    variant="lace"
                    aspectClass="aspect-[3/4]"
                    rotateClass="-rotate-[1.8deg]"
                    handwrittenNote="Hộp quà đỏ thắm"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <RibbonBow
                      color="#C62849"
                      accent="#FAEBC0"
                      className="absolute -top-10 left-1/2 z-20 h-20 w-28 -translate-x-1/2 drop-shadow-md"
                    />
                    <SparkleCluster
                      color="#FAEBC0"
                      className="absolute -bottom-5 -left-5 z-20 h-14 w-14"
                    />
                  </ScrapbookCard>
                </div>

                <div className="relative md:col-span-6 md:mt-16">
                  <ScrapbookCard
                    album={byId('tho-noel')!}
                    variant="polaroid"
                    aspectClass="aspect-[3/4]"
                    rotateClass="rotate-[2.8deg]"
                    handwrittenNote="Thỏ nhỏ mùa đông"
                    onSelect={onSelectAlbum}
                    onCursor={onCursorLabel}
                  >
                    <WashiTape
                      color="rgba(161, 24, 47, 0.85)"
                      pattern="dot"
                      rotate={-10}
                      className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                    />
                    <SparkleCluster
                      color="#FFF8EC"
                      className="absolute -top-6 -right-4 z-20 h-14 w-14"
                    />
                    <WaxSeal
                      label="12"
                      color="#FAEBC0"
                      textColor="#8A152C"
                      className="absolute -bottom-6 -right-4 z-20 h-16 w-16"
                    />
                  </ScrapbookCard>
                </div>
              </div>

              {/* Render any newly added albums (album #13+) automatically */}
              {extraAlbums.length > 0 && (
                <div className="mt-24 border-t border-dashed border-[#FAEBC0]/35 pt-14">
                  <p className="font-script mb-8 text-center text-3xl text-[#FAEBC0]">
                    Trang lưu niệm mới thêm
                  </p>
                  <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                    {extraAlbums.map((album, idx) => (
                      <ScrapbookCard
                        key={album.id}
                        album={album}
                        variant={idx % 2 === 0 ? 'polaroid' : 'stamp'}
                        aspectClass="aspect-[3/4]"
                        rotateClass={idx % 2 === 0 ? '-rotate-[1.5deg]' : 'rotate-[1.5deg]'}
                        onSelect={onSelectAlbum}
                        onCursor={onCursorLabel}
                      >
                        <WashiTape
                          color="rgba(249, 223, 230, 0.88)"
                          pattern="stripe"
                          rotate={idx % 2 === 0 ? -8 : 8}
                          className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                        />
                      </ScrapbookCard>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className="-mb-px -mt-px"
            style={{ background: 'linear-gradient(155deg, #8A152C 0%, #74224E 100%)' }}
          >
            <TornPaperDivider fill="#FFF8EC" />
          </div>
        </div>
      ) : (
        /* Filtered asymmetric scrapbook collage spread */
        <div>
          <div className="dark-grain mx-auto max-w-[1440px] px-5 pt-8 pb-24 sm:px-8 lg:px-14">
            {filtered.length === 0 ? (
              <div className="border-y border-dashed border-[#FAEBC0]/35 py-20 text-center">
                <p className="font-script text-3xl text-[#F4B6C7]">
                  Chưa có bộ ảnh nào trong mục này
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('Tất cả')}
                  className="mt-5 cursor-pointer border-b border-[#FAEBC0] pb-0.5 text-xs font-medium text-[#FAEBC0]"
                >
                  Xem tất cả {albums.length} bộ ảnh
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-14 md:grid-cols-12 lg:gap-16">
                {filtered.map((album, idx) => {
                  const variants: FrameVariant[] = ['lace', 'polaroid', 'stamp', 'film'];
                  const variant = variants[idx % variants.length];
                  return (
                    <div
                      key={album.id}
                      className={
                        idx % 2 === 0 ? 'md:col-span-6' : 'md:col-span-6 md:mt-16'
                      }
                    >
                      <ScrapbookCard
                        album={album}
                        variant={variant}
                        aspectClass={idx % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}
                        rotateClass={idx % 2 === 0 ? '-rotate-[1.5deg]' : 'rotate-[1.8deg]'}
                        onSelect={onSelectAlbum}
                        onCursor={onCursorLabel}
                      >
                        {idx % 2 === 0 ? (
                          <WashiTape
                            color="rgba(244, 182, 199, 0.85)"
                            pattern="stripe"
                            rotate={-9}
                            className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                          />
                        ) : (
                          <BlossomFlower
                            petalColor="#FAEBC0"
                            centerColor="#C62849"
                            className="absolute -top-6 -right-5 z-20 h-14 w-14"
                          />
                        )}
                      </ScrapbookCard>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <TornPaperDivider fill="#FFF8EC" className="-mb-px -mt-px bg-[#22102B]" />
        </div>
      )}
    </section>
  );
}
