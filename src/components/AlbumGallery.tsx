import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { ALBUM_CATEGORIES, ALBUM_CHAPTERS } from '../data/portfolioData';
import type {
  Album,
  AlbumCategory,
  AlbumChapterId,
  AlbumChapterMeta,
} from '../types/portfolio';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  ArchitecturalPlateFrame,
  ChromeRing,
  EditorialCornerBrackets,
  EditorialRule,
  EditorialUnderline,
  PointerDrift,
  RegistrationMark,
  SculpturalSphere3D,
} from './EditorialMotifs';
import {
  ChapterPaletteSwatches,
  ChapterTransitionBridge,
  CrystallineStarAxis,
  FashionAxisOverlay,
  FashionCropCrosshair,
  HeritageBronzeSeal,
  HeritageConcentricArc,
  HeritageLatticePanel,
  HeritageRoofCurve,
  KatanaLightShaft,
  LunarEclipseDisc,
  SilkContourWaves,
} from './ExhibitionMotifs';

interface AlbumGalleryProps {
  albums: Album[];
  onSelectAlbum: (album: Album) => void;
  onOpenManager: () => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

function getPreviewFrames(
  album: Album,
  count: number,
  excludeSrcs: string[] = []
): string[] {
  const unique = album.media
    .map((m) => m.src)
    .filter((src) => src !== album.coverImage && !excludeSrcs.includes(src));
  return unique.slice(0, count);
}

/** Shared unobtrusive caption bar placed strictly below photography */
function AlbumCaptionBlock({
  album,
  headingColor,
  mutedColor,
  accentColor,
  ruleColor,
  titleSizeClass = 'text-2xl sm:text-3xl',
}: {
  album: Album;
  headingColor: string;
  mutedColor: string;
  accentColor: string;
  ruleColor: string;
  titleSizeClass?: string;
}) {
  return (
    <div
      className="mt-4 flex items-start justify-between gap-4 border-t pt-3.5"
      style={{ borderColor: ruleColor }}
    >
      <div className="min-w-0">
        <div
          className="mb-1.5 flex flex-wrap items-center gap-2 text-[10px] tracking-[0.18em] tabular-nums"
          style={{ color: mutedColor }}
        >
          <span style={{ color: accentColor }} className="font-medium">
            {album.numberLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{album.year}</span>
          <span aria-hidden="true">·</span>
          <span>{album.media.length} ảnh</span>
        </div>
        <h4
          className={`font-display font-medium italic leading-[1.22] transition-opacity group-hover:opacity-80 ${titleSizeClass}`}
          style={{ color: headingColor }}
        >
          {album.title}
        </h4>
        <p
          className="mt-2 line-clamp-2 max-w-lg text-[13px] leading-[1.68]"
          style={{ color: mutedColor }}
        >
          {album.shortDesc}
        </p>
      </div>
      <ArrowUpRight
        className="mt-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.6}
        style={{ color: accentColor }}
      />
    </div>
  );
}

/** Extra albums strip if user creates additional albums in a chapter via Studio Manager */
function ExtraChapterAlbums({
  albums,
  lightSurface = false,
  onSelect,
  onCursor,
}: {
  albums: Album[];
  lightSurface?: boolean;
  onSelect: (album: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  if (albums.length === 0) return null;
  const headingColor = lightSurface ? '#151416' : '#F2EDE4';
  const mutedColor = lightSurface ? '#544D47' : 'rgba(201, 205, 214, 0.78)';
  const accentColor = lightSurface ? '#5A0D1F' : '#D4BE98';
  const ruleColor = lightSurface
    ? 'rgba(21, 20, 22, 0.16)'
    : 'rgba(242, 237, 228, 0.16)';

  return (
    <div
      className="mt-16 border-t pt-12"
      style={{ borderColor: ruleColor }}
    >
      <p
        className="mb-8 text-[11px] tracking-[0.22em]"
        style={{ color: accentColor }}
      >
        Bộ ảnh bổ sung trong chương ({albums.length})
      </p>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {albums.map((album) => (
          <motion.article
            key={album.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="group"
          >
            <button
              type="button"
              onClick={() => onSelect(album)}
              onMouseEnter={() => onCursor('Mở ảnh', album.palette.accent)}
              onMouseLeave={() => onCursor(null, null)}
              className="block w-full cursor-pointer text-left"
            >
              <ArchitecturalPlateFrame
                borderColor={ruleColor}
                offsetColor={
                  lightSurface
                    ? 'rgba(21, 20, 22, 0.06)'
                    : 'rgba(212, 190, 152, 0.08)'
                }
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
                    <SafeMedia
                      src={album.coverImage}
                      alt={`Ảnh bìa bộ ảnh ${album.title}`}
                      objectPosition={album.coverPosition ?? '50% 18%'}
                    />
                  </div>
                </div>
              </ArchitecturalPlateFrame>
              <AlbumCaptionBlock
                album={album}
                headingColor={headingColor}
                mutedColor={mutedColor}
                accentColor={accentColor}
                ruleColor={ruleColor}
              />
            </button>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

/** Shared Chapter Opening Header Block — structured, clean, high-contrast */
function ChapterHeaderBanner({
  meta,
  albumCount,
  rightSlot,
}: {
  meta: AlbumChapterMeta;
  albumCount: number;
  rightSlot?: React.ReactNode;
}) {
  const isLight = Boolean(meta.lightSurface);
  const borderColor = isLight
    ? 'rgba(22, 21, 23, 0.16)'
    : 'rgba(242, 237, 228, 0.16)';
  const mutedColor = isLight
    ? 'rgba(22, 21, 23, 0.68)'
    : 'rgba(220, 223, 230, 0.78)';

  return (
    <div
      className="relative z-10 grid grid-cols-1 items-end gap-10 border-b pb-12 lg:grid-cols-12 lg:gap-12"
      style={{ borderColor }}
    >
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center gap-4">
          <span
            className="font-display text-6xl font-normal italic leading-[1.08] tabular-nums sm:text-7xl lg:text-8xl"
            style={{ color: meta.accentColor }}
          >
            {meta.chapterNumber}
          </span>
          <div className="hidden h-10 w-px sm:block" style={{ backgroundColor: borderColor }} />
          <div>
            <p
              className="text-[11px] tracking-[0.22em]"
              style={{ color: meta.accentColor }}
            >
              {meta.vietnameseLabel}
            </p>
            <p
              className="mt-1 text-[11px] tracking-[0.16em] tabular-nums"
              style={{ color: mutedColor }}
            >
              {albumCount} bộ ảnh chính thức · {meta.moodNote}
            </p>
          </div>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-6 text-[clamp(2.1rem,5vw,4.3rem)] leading-[1.12] font-medium"
          style={{ color: meta.textColor }}
        >
          {meta.title}
        </motion.h3>

        <p
          className="mt-4 max-w-2xl text-sm leading-[1.82] sm:text-[15px]"
          style={{ color: mutedColor }}
        >
          {meta.intro}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ChapterPaletteSwatches
            swatches={meta.paletteSwatches}
            borderColor={borderColor}
          />
          <EditorialUnderline
            color={`${meta.accentColor}88`}
            className="w-28"
          />
        </div>
      </div>

      {rightSlot ? <div className="lg:col-span-5">{rightSlot}</div> : null}
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * CHAPTER 01: FASHION EDITORIAL
 * Aesthetic: Obsidian Graphite × Cobalt × Crimson × Chrome, Geometric Axes,
 * Contact-Sheet Multi-Frame Strips, 35mm Cinema Frame
 * ─────────────────────────────────────────────────────────────────────────── */
function FashionEditorialChapter({
  meta,
  albums,
  onSelect,
  onCursor,
}: {
  meta: AlbumChapterMeta;
  albums: Album[];
  onSelect: (a: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  const street = albums.find((a) => a.id === 'anh-den-sau-pho');
  const waterfall = albums.find((a) => a.id === 'hong-nhan-giua-thac-ngan');
  const extras = albums.filter(
    (a) => a.id !== 'anh-den-sau-pho' && a.id !== 'hong-nhan-giua-thac-ngan'
  );

  return (
    <div
      id={`chapter-${meta.id}`}
      className="film-grain relative overflow-x-clip py-20 text-[#F2EDE4] lg:py-28"
      style={{
        background:
          'radial-gradient(ellipse 52% 46% at 86% 24%, rgba(158, 26, 51, 0.24), transparent 68%), radial-gradient(ellipse 50% 48% at 14% 72%, rgba(22, 49, 134, 0.3), transparent 68%), #0B0D12',
      }}
    >
      <ArchitecturalGridOverlay tone="dark" />
      <FashionAxisOverlay className="pointer-events-none absolute inset-x-0 top-10 z-0 h-[420px] w-full opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-12 z-0 hidden opacity-35 lg:block"
      >
        <PointerDrift strength={14}>
          <SculpturalSphere3D id="ch1-chrome-orb" tone="chrome" className="h-56 w-56" />
        </PointerDrift>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <ChapterHeaderBanner
          meta={meta}
          albumCount={albums.length}
          rightSlot={
            waterfall ? (
              <div className="flex items-end justify-end gap-5">
                {street && (
                  <div className="hidden w-28 shrink-0 sm:block">
                    <PointerDrift strength={6}>
                      <button
                        type="button"
                        onClick={() => onSelect(street)}
                        onMouseEnter={() => onCursor('Mở bộ ảnh', street.palette.accent)}
                        onMouseLeave={() => onCursor(null, null)}
                        aria-label={`Mở bộ ảnh ${street.title}`}
                        className="group/opener block w-full cursor-pointer overflow-hidden border border-[#C9CDD6]/28 bg-[#141722] p-1 transition-colors hover:border-[#D4BE98]"
                      >
                        <div className="aspect-[3/4] overflow-hidden">
                          <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.06]">
                            <SafeMedia
                              src="./images/albums/01/05.jpg"
                              alt={`Khung hình phụ ${street.title}`}
                              objectPosition="50% 24%"
                            />
                          </div>
                        </div>
                      </button>
                    </PointerDrift>
                  </div>
                )}
                <div className="relative w-full max-w-[290px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2.5 -right-2.5 h-full w-full border border-[#9E1A33]/45 bg-[#9E1A33]/12"
                  />
                  <button
                    type="button"
                    onClick={() => onSelect(waterfall)}
                    onMouseEnter={() => onCursor('Mở bộ ảnh', waterfall.palette.accent)}
                    onMouseLeave={() => onCursor(null, null)}
                    aria-label={`Mở bộ ảnh ${waterfall.title}`}
                    className="group/opener relative z-10 block aspect-[4/3] w-full cursor-pointer overflow-hidden border border-[#F2EDE4]/24 bg-[#171216] transition-colors hover:border-[#D4BE98]"
                  >
                    <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.05]">
                      <SafeMedia
                        src={waterfall.media[1]?.src ?? waterfall.coverImage}
                        alt={`Ảnh tuyên ngôn ${waterfall.title}`}
                        objectPosition="50% 22%"
                      />
                    </div>
                  </button>
                </div>
              </div>
            ) : null
          }
        />

        {/* Exhibition Stage — Asymmetric Multi-Layer Composition */}
        <div className="mt-16 space-y-24 lg:mt-20">
          {/* Plate A: 01. Ánh Đèn Sau Phố — 35mm Cinema Frame + Side Contact Strip */}
          {street && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-8">
                <button
                  type="button"
                  onClick={() => onSelect(street)}
                  onMouseEnter={() => onCursor('Mở bộ ảnh', street.palette.accent)}
                  onMouseLeave={() => onCursor(null, null)}
                  className="block w-full cursor-pointer text-left"
                >
                  <div className="relative border border-[#C9CDD6]/22 bg-[#07080B] px-6 py-4 shadow-[0_32px_64px_-22px_rgba(0,0,0,0.85)] sm:px-9 sm:py-5">
                    <div
                      aria-hidden="true"
                      className="film-sprockets pointer-events-none absolute top-3 bottom-3 left-2 w-2.5"
                    />
                    <div
                      aria-hidden="true"
                      className="film-sprockets pointer-events-none absolute top-3 right-2 bottom-3 w-2.5"
                    />
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#15204A]">
                      <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.035]">
                        <SafeMedia
                          src={street.coverImage}
                          alt={`Ảnh bìa bộ ảnh ${street.title}`}
                          objectPosition={street.coverPosition ?? '50% 18%'}
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[10px] tracking-[0.22em] text-[#C9CDD6]/65 tabular-nums">
                      <span>35MM STREET · {street.numberLabel}</span>
                      <span>{street.categoryDetail}</span>
                    </div>
                  </div>
                  <AlbumCaptionBlock
                    album={street}
                    headingColor="#F2EDE4"
                    mutedColor="rgba(201, 205, 214, 0.78)"
                    accentColor="#C9CDD6"
                    ruleColor="rgba(201, 205, 214, 0.2)"
                    titleSizeClass="text-3xl sm:text-4xl"
                  />
                </button>
              </div>

              {/* Layered Companion Contact Sheet Column */}
              <div className="flex flex-col gap-5 lg:col-span-4 lg:pt-8">
                <div className="flex items-center justify-between border-b border-[#C9CDD6]/18 pb-2.5">
                  <span className="text-[10px] tracking-[0.22em] text-[#C9CDD6]/75">
                    Trích đoạn bối cảnh
                  </span>
                  <FashionCropCrosshair className="h-5 w-5" />
                </div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                  {getPreviewFrames(street, 2, [
                    './images/albums/01/02.jpg',
                    './images/albums/01/03.jpg',
                  ]).map((src, i) => (
                    <PointerDrift
                      key={src}
                      strength={4}
                      className="w-full"
                    >
                      <button
                        type="button"
                        onClick={() => onSelect(street)}
                        onMouseEnter={() => onCursor('Mở bộ ảnh', street.palette.accent)}
                        onMouseLeave={() => onCursor(null, null)}
                        className="group/preview block w-full cursor-pointer overflow-hidden border border-[#C9CDD6]/22 bg-[#121625] p-1.5 transition-colors hover:border-[#C9CDD6]/55"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <div className="h-full w-full transition-transform duration-700 group-hover/preview:scale-[1.05]">
                            <SafeMedia
                              src={src}
                              alt={`${street.title} khung phụ ${i + 1}`}
                              objectPosition="50% 22%"
                            />
                          </div>
                        </div>
                      </button>
                    </PointerDrift>
                  ))}
                </div>
              </div>
            </motion.article>
          )}

          {/* Plate B: 07. Hồng Nhan Giữa Thác Ngàn — Monumental Crimson Layered Feature */}
          {waterfall && (
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-5">
                <div className="flex items-end gap-4">
                  <span className="font-display text-7xl italic leading-none text-[#DCE0E8]/90 tabular-nums sm:text-8xl">
                    {waterfall.numberLabel}
                  </span>
                  <div className="pb-2">
                    <p className="text-[10px] tracking-[0.22em] text-[#DFBFC6]">
                      Artistic Fashion · 2025
                    </p>
                    <p className="mt-1 text-xs text-[#C9CDD6]/75">
                      {waterfall.concept}
                    </p>
                  </div>
                </div>
                <EditorialRule color="rgba(201, 205, 214, 0.3)" />
                <div className="grid grid-cols-2 gap-4">
                  {getPreviewFrames(waterfall, 2).map((src, i) => (
                    <PointerDrift key={src} strength={4}>
                      <button
                        type="button"
                        onClick={() => onSelect(waterfall)}
                        className="block w-full cursor-pointer border border-[#9E1A33]/40 bg-[#2A0810]/60 p-1.5 transition-colors hover:border-[#DCE0E8]/60"
                      >
                        <div className="aspect-[3/4] overflow-hidden">
                          <SafeMedia
                            src={src}
                            alt={`${waterfall.title} chi tiết ${i + 1}`}
                            objectPosition="50% 16%"
                          />
                        </div>
                      </button>
                    </PointerDrift>
                  ))}
                </div>
                {waterfall.outcome && (
                  <p className="text-xs leading-relaxed text-[#DFBFC6]/82">
                    {waterfall.outcome}
                  </p>
                )}
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <button
                  type="button"
                  onClick={() => onSelect(waterfall)}
                  onMouseEnter={() =>
                    onCursor('Mở bộ ảnh', waterfall.palette.accent)
                  }
                  onMouseLeave={() => onCursor(null, null)}
                  className="block w-full cursor-pointer text-left"
                >
                  <ArchitecturalPlateFrame
                    borderColor="rgba(220, 224, 232, 0.34)"
                    offsetColor="rgba(115, 18, 41, 0.36)"
                    offsetClass="translate-x-3.5 translate-y-3.5 sm:translate-x-5 sm:translate-y-5"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#4A0C19] sm:aspect-[4/3]">
                      <EditorialCornerBrackets color="rgba(242, 237, 228, 0.45)" />
                      <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                        <SafeMedia
                          src={waterfall.coverImage}
                          alt={`Ảnh bìa bộ ảnh ${waterfall.title}`}
                          objectPosition={waterfall.coverPosition ?? '50% 16%'}
                        />
                      </div>
                      <div className="chrome-sheen pointer-events-none absolute inset-0" />
                    </div>
                  </ArchitecturalPlateFrame>
                  <AlbumCaptionBlock
                    album={waterfall}
                    headingColor="#F2EDE4"
                    mutedColor="rgba(223, 191, 198, 0.8)"
                    accentColor="#DCE0E8"
                    ruleColor="rgba(220, 224, 232, 0.22)"
                    titleSizeClass="text-3xl sm:text-4xl"
                  />
                </button>
              </div>
            </motion.article>
          )}
        </div>

        <ExtraChapterAlbums
          albums={extras}
          onSelect={onSelect}
          onCursor={onCursor}
        />
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * CHAPTER 02: VIETNAMESE HERITAGE (STRICTLY INDEPENDENT)
 * Aesthetic: Deep Lacquer Crimson × Antique Bronze × Jade × Dó Paper Weave,
 * Stylized Roof Eave Curves, Lattice Backing, Concentric Drum Geometry
 * ─────────────────────────────────────────────────────────────────────────── */
function VietnameseHeritageChapter({
  meta,
  albums,
  onSelect,
  onCursor,
}: {
  meta: AlbumChapterMeta;
  albums: Album[];
  onSelect: (a: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  const mongCo = albums.find((a) => a.id === 'mong-co');
  const ngayXuan = albums.find((a) => a.id === 'ngay-xuan');
  const phoHoi = albums.find((a) => a.id === 'dau-xua-pho-hoi');
  const extras = albums.filter(
    (a) =>
      a.id !== 'mong-co' && a.id !== 'ngay-xuan' && a.id !== 'dau-xua-pho-hoi'
  );

  const orderedTriad = [
    { album: mongCo, offsetClass: '', tint: 'rgba(14, 35, 104, 0.36)', inset: '02-04' },
    { album: ngayXuan, offsetClass: 'lg:mt-16', tint: 'rgba(78, 34, 40, 0.42)', inset: '09-02' },
    { album: phoHoi, offsetClass: 'lg:mt-6', tint: 'rgba(91, 20, 32, 0.46)', inset: '10-01' },
  ].filter((item): item is { album: Album; offsetClass: string; tint: string; inset: string } =>
    Boolean(item.album)
  );

  return (
    <div
      id={`chapter-${meta.id}`}
      className="heritage-paper relative overflow-x-clip py-20 text-[#F2E9DA] lg:py-32"
      style={{
        backgroundColor: '#241416',
        backgroundImage:
          'radial-gradient(ellipse 56% 48% at 18% 22%, rgba(24, 61, 59, 0.45), transparent 68%), radial-gradient(ellipse 52% 48% at 86% 78%, rgba(91, 20, 32, 0.48), transparent 68%)',
      }}
    >
      {/* Subtle bronze concentric architectural geometry in margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 z-0 hidden opacity-35 lg:block"
      >
        <PointerDrift strength={10}>
          <HeritageConcentricArc className="h-96 w-96" />
        </PointerDrift>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 left-4 z-0 hidden opacity-35 lg:block"
      >
        <HeritageLatticePanel className="h-52 w-52" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <ChapterHeaderBanner
          meta={meta}
          albumCount={albums.length}
          rightSlot={
            <div className="space-y-4">
              <div className="flex justify-end">
                <HeritageBronzeSeal label="VĂN HÓA · VIỆT PHỤC · ÁO DÀI" />
              </div>
              {mongCo && (
                <button
                  type="button"
                  onClick={() => onSelect(mongCo)}
                  onMouseEnter={() => onCursor('Mở di sản', mongCo.palette.accent)}
                  onMouseLeave={() => onCursor(null, null)}
                  aria-label={`Mở bộ ảnh ${mongCo.title}`}
                  className="group/opener relative block w-full cursor-pointer overflow-hidden border border-[#C9A46B]/40 bg-[#1B1012] p-2 transition-colors hover:border-[#C9A46B]"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.05]">
                      <SafeMedia
                        src={mongCo.media[1]?.src ?? mongCo.coverImage}
                        alt={`Không gian kiến trúc cổ Việt Nam — ${mongCo.title}`}
                        objectPosition="50% 35%"
                      />
                    </div>
                  </div>
                </button>
              )}
            </div>
          }
        />

        {/* Stylized sweeping Vietnamese communal roof horizon divider */}
        <div className="mx-auto mt-10 max-w-3xl">
          <HeritageRoofCurve className="w-full" />
        </div>

        {/* Staggered 3-column Museum Exhibition with recessed lattice detail frames */}
        <div className="mt-10 grid grid-cols-1 items-start gap-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {orderedTriad.map(({ album, offsetClass, tint, inset }) => {
            const detailSrc =
              album.media.find((m) => m.id === inset)?.src ??
              getPreviewFrames(album, 1)[0];

            return (
              <motion.article
                key={album.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col gap-5 ${offsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(album)}
                  onMouseEnter={() => onCursor('Mở di sản', album.palette.accent)}
                  onMouseLeave={() => onCursor(null, null)}
                  className="block w-full cursor-pointer text-left"
                >
                  {/* Layered Bronze Recessed Mat Frame */}
                  <div
                    className="relative border border-[#C9A46B]/36 p-2.5 sm:p-3"
                    style={{ backgroundColor: tint }}
                  >
                    <EditorialCornerBrackets color="rgba(201, 164, 107, 0.65)" />
                    <div className="aspect-[3/4] w-full overflow-hidden border border-[#F2E9DA]/16 bg-[#1A1012]">
                      <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                        <SafeMedia
                          src={album.coverImage}
                          alt={`Ảnh bìa bộ ảnh ${album.title}`}
                          objectPosition={album.coverPosition ?? '50% 18%'}
                        />
                      </div>
                    </div>
                  </div>

                  <AlbumCaptionBlock
                    album={album}
                    headingColor="#F2E9DA"
                    mutedColor="rgba(227, 208, 184, 0.8)"
                    accentColor="#C9A46B"
                    ruleColor="rgba(201, 164, 107, 0.28)"
                    titleSizeClass="text-2xl sm:text-[1.95rem]"
                  />
                </button>

                {/* Paired Secondary Detail Strip strictly separated below caption */}
                {detailSrc && (
                  <button
                    type="button"
                    onClick={() => onSelect(album)}
                    className="flex cursor-pointer items-center gap-4 border border-[#C9A46B]/22 bg-[#1B0F12]/65 p-2.5 text-left transition-colors hover:border-[#C9A46B]/55"
                  >
                    <div className="h-16 w-24 shrink-0 overflow-hidden border border-[#C9A46B]/25">
                      <SafeMedia
                        src={detailSrc}
                        alt={`Chi tiết phụ ${album.title}`}
                        objectPosition="50% 25%"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] tracking-[0.2em] text-[#C9A46B]">
                        Chi tiết lưu trữ
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#E8DCCB]/75">
                        {album.concept}
                      </p>
                    </div>
                  </button>
                )}
              </motion.article>
            );
          })}
        </div>

        <ExtraChapterAlbums
          albums={extras}
          onSelect={onSelect}
          onCursor={onCursor}
        />
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * CHAPTER 03: DARK ASIAN EDITORIAL
 * Aesthetic: Abyssal Black × Blood Wine × Smoked Silver × Espresso Glass,
 * Lunar Eclipse Disc, Katana Light Shafts, Multi-Frame Chiaroscuro Diptych
 * ─────────────────────────────────────────────────────────────────────────── */
function DarkAsianEditorialChapter({
  meta,
  albums,
  onSelect,
  onCursor,
}: {
  meta: AlbumChapterMeta;
  albums: Album[];
  onSelect: (a: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  const huyenAnh = albums.find((a) => a.id === 'huyen-anh');
  const buomDem = albums.find((a) => a.id === 'buom-dem');
  const extras = albums.filter(
    (a) => a.id !== 'huyen-anh' && a.id !== 'buom-dem'
  );

  return (
    <div
      id={`chapter-${meta.id}`}
      className="film-grain relative overflow-x-clip py-20 text-[#F3ECEF] lg:py-32"
      style={{
        background:
          'radial-gradient(ellipse 52% 46% at 24% 30%, rgba(110, 15, 36, 0.36), transparent 68%), radial-gradient(ellipse 46% 42% at 80% 74%, rgba(62, 36, 26, 0.42), transparent 68%), #050507',
      }}
    >
      <KatanaLightShaft className="pointer-events-none absolute inset-x-0 top-6 z-0 h-44 w-full opacity-90" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-4 z-0 hidden opacity-38 lg:block"
      >
        <PointerDrift strength={-10}>
          <LunarEclipseDisc id="ch3-eclipse" className="h-72 w-72" />
        </PointerDrift>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <ChapterHeaderBanner
          meta={meta}
          albumCount={albums.length}
          rightSlot={
            huyenAnh ? (
              <button
                type="button"
                onClick={() => onSelect(huyenAnh)}
                onMouseEnter={() => onCursor('Bước vào', huyenAnh.palette.accent)}
                onMouseLeave={() => onCursor(null, null)}
                aria-label={`Mở bộ ảnh ${huyenAnh.title}`}
                className="group/opener smoked-glass-plate block w-full cursor-pointer border border-[#AEB4C2]/22 p-2 transition-colors hover:border-[#C96476]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.05]">
                    <SafeMedia
                      src={huyenAnh.media[2]?.src ?? huyenAnh.coverImage}
                      alt={`Màn mở đầu điện ảnh Á Đông — ${huyenAnh.title}`}
                      objectPosition="50% 25%"
                    />
                  </div>
                </div>
              </button>
            ) : null
          }
        />

        <div className="mt-16 space-y-24 lg:mt-20">
          {/* Plate A: 12. Huyền Ảnh — Dominant Smoked-Glass Kimono Diptych */}
          {huyenAnh && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => onSelect(huyenAnh)}
                  onMouseEnter={() =>
                    onCursor('Bước vào', huyenAnh.palette.accent)
                  }
                  onMouseLeave={() => onCursor(null, null)}
                  className="block w-full cursor-pointer text-left"
                >
                  <ArchitecturalPlateFrame
                    borderColor="rgba(184, 29, 53, 0.48)"
                    offsetColor="rgba(110, 15, 36, 0.24)"
                    offsetClass="translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#120A0E] sm:aspect-[4/3]">
                      <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
                        <SafeMedia
                          src={huyenAnh.coverImage}
                          alt={`Ảnh bìa bộ ảnh ${huyenAnh.title}`}
                          objectPosition={huyenAnh.coverPosition ?? '50% 20%'}
                        />
                      </div>
                      <div className="chrome-sheen pointer-events-none absolute inset-0" />
                    </div>
                  </ArchitecturalPlateFrame>
                  <AlbumCaptionBlock
                    album={huyenAnh}
                    headingColor="#F3ECEF"
                    mutedColor="rgba(200, 184, 190, 0.8)"
                    accentColor="#C96476"
                    ruleColor="rgba(184, 162, 169, 0.24)"
                    titleSizeClass="text-3xl sm:text-4xl"
                  />
                </button>
              </div>

              <div className="smoked-glass-plate space-y-5 border border-[#AEB4C2]/18 p-5 lg:col-span-5 lg:mt-10">
                <div className="flex items-baseline justify-between border-b border-[#AEB4C2]/18 pb-3">
                  <span className="font-display text-5xl italic text-[#AEB4C2]/90 tabular-nums">
                    {huyenAnh.numberLabel}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] text-[#C8B8BE]/80">
                    {huyenAnh.categoryDetail}
                  </span>
                </div>
                <p className="text-xs leading-[1.85] text-[#DDD0D5]/82">
                  {huyenAnh.story}
                </p>
                <div className="grid grid-cols-2 gap-3.5 pt-1">
                  {getPreviewFrames(huyenAnh, 2).map((src, i) => (
                    <PointerDrift key={src} strength={4}>
                      <button
                        type="button"
                        onClick={() => onSelect(huyenAnh)}
                        className="block w-full cursor-pointer overflow-hidden border border-[#B81D35]/35 bg-[#0A0608] transition-colors hover:border-[#E6E9F0]/55"
                      >
                        <div className="aspect-[3/4] overflow-hidden">
                          <SafeMedia
                            src={src}
                            alt={`${huyenAnh.title} khung phụ ${i + 1}`}
                            objectPosition="50% 18%"
                          />
                        </div>
                      </button>
                    </PointerDrift>
                  ))}
                </div>
              </div>
            </motion.article>
          )}

          {/* Plate B: 08. Bướm Đêm — Espresso & Champagne Chiaroscuro Slab */}
          {buomDem && (
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border border-[#D4BE98]/22 bg-[#1A110E]/82 p-5 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 space-y-5 lg:order-1 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-[#D4BE98]/22 pb-3">
                    <span className="font-display text-5xl italic text-[#D4BE98] tabular-nums">
                      {buomDem.numberLabel}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] text-[#CFC2B2]/80">
                      {buomDem.categoryDetail}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={() => onSelect(buomDem)}
                      className="col-span-2 block cursor-pointer overflow-hidden border border-[#D4BE98]/28 bg-[#0E0908] transition-colors hover:border-[#D4BE98]/60"
                    >
                      <div className="aspect-[16/9] overflow-hidden">
                        <SafeMedia
                          src={buomDem.media[1]?.src ?? buomDem.coverImage}
                          alt={`${buomDem.title} toàn cảnh ánh nến`}
                          objectPosition="50% 35%"
                        />
                      </div>
                    </button>
                  </div>
                  <p className="text-xs leading-[1.82] text-[#CFC2B2]/82">
                    {buomDem.story}
                  </p>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => onSelect(buomDem)}
                    onMouseEnter={() =>
                      onCursor('Bước vào', buomDem.palette.accent)
                    }
                    onMouseLeave={() => onCursor(null, null)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <ArchitecturalPlateFrame
                      borderColor="rgba(212, 190, 152, 0.36)"
                      offsetColor="rgba(212, 190, 152, 0.1)"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-[#231612] sm:aspect-[4/3]">
                        <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
                          <SafeMedia
                            src={buomDem.coverImage}
                            alt={`Ảnh bìa bộ ảnh ${buomDem.title}`}
                            objectPosition={buomDem.coverPosition ?? '50% 24%'}
                          />
                        </div>
                      </div>
                    </ArchitecturalPlateFrame>
                    <AlbumCaptionBlock
                      album={buomDem}
                      headingColor="#F4EEE6"
                      mutedColor="rgba(207, 194, 178, 0.8)"
                      accentColor="#D4BE98"
                      ruleColor="rgba(212, 190, 152, 0.24)"
                      titleSizeClass="text-3xl sm:text-4xl"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </div>

        <ExtraChapterAlbums
          albums={extras}
          onSelect={onSelect}
          onCursor={onCursor}
        />
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * CHAPTER 04: DREAMY & ARTISTIC PORTRAIT
 * Aesthetic: Alabaster Silk × Frosted Vellum Mats × Organic Contour Curves,
 * Arched Museum Portrait Portal, Serene Light Triptych
 * ─────────────────────────────────────────────────────────────────────────── */
function DreamyPortraitChapter({
  meta,
  albums,
  onSelect,
  onCursor,
}: {
  meta: AlbumChapterMeta;
  albums: Album[];
  onSelect: (a: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  const giacMo = albums.find((a) => a.id === 'giac-mo-trang');
  const emXinh = albums.find((a) => a.id === 'em-xinh');
  const ngayEm = albums.find((a) => a.id === 'ngay-em');
  const extras = albums.filter(
    (a) =>
      a.id !== 'giac-mo-trang' && a.id !== 'em-xinh' && a.id !== 'ngay-em'
  );

  return (
    <div
      id={`chapter-${meta.id}`}
      className="monograph-paper relative overflow-x-clip bg-[#EAE5DC] py-20 text-[#161517] lg:py-32"
    >
      <ArchitecturalGridOverlay tone="light" />
      <SilkContourWaves className="pointer-events-none absolute inset-x-0 top-14 z-0 h-52 w-full opacity-90" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <ChapterHeaderBanner
          meta={meta}
          albumCount={albums.length}
          rightSlot={
            giacMo ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelect(giacMo)}
                  onMouseEnter={() => onCursor('Mở bộ ảnh', '#161517')}
                  onMouseLeave={() => onCursor(null, null)}
                  aria-label={`Mở bộ ảnh ${giacMo.title}`}
                  className="group/opener vellum-mat block cursor-pointer border border-[#161517]/12 p-2.5 shadow-[0_24px_48px_-26px_rgba(22,21,23,0.22)] transition-colors hover:border-[#161517]/40"
                >
                  <div className="aspect-[3/4] w-44 overflow-hidden rounded-t-full sm:w-52">
                    <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.05]">
                      <SafeMedia
                        src={giacMo.coverImage}
                        alt={`Chân dung mở đầu Dreamy & Artistic Portrait — ${giacMo.title}`}
                        objectPosition="50% 16%"
                      />
                    </div>
                  </div>
                </button>
              </div>
            ) : null
          }
        />

        {/* Poetic Layered Row 1: Arched Giấc Mơ Trắng + Emerald-Tinted Em Xinh */}
        <div className="mt-16 grid grid-cols-1 items-start gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {giacMo && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="group lg:col-span-6"
            >
              <button
                type="button"
                onClick={() => onSelect(giacMo)}
                onMouseEnter={() => onCursor('Mở bộ ảnh', '#161517')}
                onMouseLeave={() => onCursor(null, null)}
                className="block w-full cursor-pointer text-left"
              >
                <div className="vellum-mat border border-[#161517]/14 p-4 sm:p-6 shadow-[0_24px_56px_-28px_rgba(22,21,23,0.2)]">
                  <div className="mx-auto max-w-md overflow-hidden rounded-t-full border border-[#161517]/12 bg-[#DDD5C7]">
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                        <SafeMedia
                          src={giacMo.coverImage}
                          alt={`Ảnh bìa bộ ảnh ${giacMo.title}`}
                          objectPosition={giacMo.coverPosition ?? '50% 16%'}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center">
                    <div className="aspect-[16/9] w-full max-w-sm overflow-hidden border border-[#161517]/10">
                      <SafeMedia
                        src={giacMo.media[1]?.src ?? giacMo.coverImage}
                        alt={`${giacMo.title} khung ngang`}
                        objectPosition="50% 30%"
                      />
                    </div>
                  </div>
                </div>
                <AlbumCaptionBlock
                  album={giacMo}
                  headingColor="#161517"
                  mutedColor="#544D47"
                  accentColor="#161517"
                  ruleColor="rgba(22, 21, 23, 0.16)"
                  titleSizeClass="text-3xl sm:text-4xl"
                />
              </button>
            </motion.article>
          )}

          {emXinh && (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group lg:col-span-5 lg:col-start-8 lg:mt-20"
            >
              <button
                type="button"
                onClick={() => onSelect(emXinh)}
                onMouseEnter={() => onCursor('Mở bộ ảnh', '#1E463B')}
                onMouseLeave={() => onCursor(null, null)}
                className="block w-full cursor-pointer text-left"
              >
                <ArchitecturalPlateFrame
                  borderColor="rgba(30, 70, 59, 0.34)"
                  offsetColor="rgba(30, 70, 59, 0.12)"
                  offsetClass="translate-x-3.5 translate-y-3.5"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#1E463B]/10">
                    <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                      <SafeMedia
                        src={emXinh.coverImage}
                        alt={`Ảnh bìa bộ ảnh ${emXinh.title}`}
                        objectPosition={emXinh.coverPosition ?? '50% 20%'}
                      />
                    </div>
                  </div>
                </ArchitecturalPlateFrame>
                <AlbumCaptionBlock
                  album={emXinh}
                  headingColor="#161517"
                  mutedColor="#544D47"
                  accentColor="#1E463B"
                  ruleColor="rgba(30, 70, 59, 0.22)"
                  titleSizeClass="text-3xl sm:text-4xl"
                />
              </button>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {getPreviewFrames(emXinh, 2).map((src, i) => (
                  <PointerDrift key={src} strength={4}>
                    <button
                      type="button"
                      onClick={() => onSelect(emXinh)}
                      className="block w-full cursor-pointer border border-[#1E463B]/20 bg-white/45 p-1.5"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <SafeMedia
                          src={src}
                          alt={`${emXinh.title} chi tiết ${i + 1}`}
                          objectPosition="50% 25%"
                        />
                      </div>
                    </button>
                  </PointerDrift>
                ))}
              </div>
            </motion.article>
          )}
        </div>

        {/* Poetic Row 2: Full-Width Vellum Triptych for 05. Ngày Êm */}
        {ngayEm && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="group vellum-mat mt-20 border border-[#161517]/12 p-5 sm:p-8 lg:mt-24 lg:p-10"
          >
            <button
              type="button"
              onClick={() => onSelect(ngayEm)}
              onMouseEnter={() => onCursor('Mở bộ ảnh', '#0E2368')}
              onMouseLeave={() => onCursor(null, null)}
              className="block w-full cursor-pointer text-left"
            >
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
                <div className="aspect-[4/3] overflow-hidden bg-[#D3CDC3] md:col-span-6">
                  <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.035]">
                    <SafeMedia
                      src={ngayEm.coverImage}
                      alt={`Ảnh bìa bộ ảnh ${ngayEm.title}`}
                      objectPosition={ngayEm.coverPosition ?? '50% 20%'}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 md:col-span-6">
                  {getPreviewFrames(ngayEm, 2).map((src, i) => (
                    <div
                      key={src}
                      className={`overflow-hidden border border-[#161517]/12 bg-white/55 p-1.5 ${
                        i === 1 ? 'md:mt-8' : ''
                      }`}
                    >
                      <div className="aspect-[3/4] overflow-hidden">
                        <SafeMedia
                          src={src}
                          alt={`${ngayEm.title} khoảnh khắc ${i + 1}`}
                          objectPosition="50% 18%"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <AlbumCaptionBlock
                album={ngayEm}
                headingColor="#161517"
                mutedColor="#544D47"
                accentColor="#0E2368"
                ruleColor="rgba(22, 21, 23, 0.16)"
                titleSizeClass="text-3xl sm:text-4xl"
              />
            </button>
          </motion.article>
        )}

        <ExtraChapterAlbums
          albums={extras}
          lightSurface
          onSelect={onSelect}
          onCursor={onCursor}
        />
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * CHAPTER 05: SEASONAL EDITORIAL
 * Aesthetic: Dual-Temperature Couture Split (Winter Burgundy × Glacial Silver),
 * Architectural 8-Point Star Compass, Double-Bevel Metallic Alcoves
 * ─────────────────────────────────────────────────────────────────────────── */
function SeasonalEditorialChapter({
  meta,
  albums,
  onSelect,
  onCursor,
}: {
  meta: AlbumChapterMeta;
  albums: Album[];
  onSelect: (a: Album) => void;
  onCursor: (label: string | null, color?: string | null) => void;
}) {
  const redXmas = albums.find((a) => a.id === 'giang-sinh-do');
  const thoNoel = albums.find((a) => a.id === 'tho-noel');
  const extras = albums.filter(
    (a) => a.id !== 'giang-sinh-do' && a.id !== 'tho-noel'
  );

  return (
    <div
      id={`chapter-${meta.id}`}
      className="film-grain relative overflow-x-clip py-20 text-[#F4F2EE] lg:py-32"
      style={{
        background:
          'linear-gradient(128deg, #3F0814 0%, #240B13 44%, #14161D 62%, #1D222D 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-8 z-0 hidden opacity-35 lg:block"
      >
        <PointerDrift strength={12}>
          <CrystallineStarAxis className="h-60 w-60" />
        </PointerDrift>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-8 z-0 hidden opacity-35 lg:block"
      >
        <ChromeRing id="ch5-winter-ring" className="h-44 w-44" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <ChapterHeaderBanner
          meta={meta}
          albumCount={albums.length}
          rightSlot={
            redXmas && thoNoel ? (
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => onSelect(redXmas)}
                  onMouseEnter={() => onCursor('Mở bộ ảnh', '#D4BE98')}
                  onMouseLeave={() => onCursor(null, null)}
                  aria-label={`Mở bộ ảnh ${redXmas.title}`}
                  className="group/opener block w-28 cursor-pointer overflow-hidden border border-[#D4BE98]/40 bg-[#4A0B18] p-1 transition-colors hover:border-[#F4F2EE] sm:w-32"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.06]">
                      <SafeMedia
                        src={redXmas.media[2]?.src ?? redXmas.coverImage}
                        alt={`Mở bộ ảnh ${redXmas.title}`}
                        objectPosition="50% 18%"
                      />
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onSelect(thoNoel)}
                  onMouseEnter={() => onCursor('Mở bộ ảnh', '#D8DDE6')}
                  onMouseLeave={() => onCursor(null, null)}
                  aria-label={`Mở bộ ảnh ${thoNoel.title}`}
                  className="group/opener mt-6 block w-28 cursor-pointer overflow-hidden border border-[#D8DDE6]/40 bg-[#1B1F29] p-1 transition-colors hover:border-[#F4F2EE] sm:w-32"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 group-hover/opener:scale-[1.06]">
                      <SafeMedia
                        src={thoNoel.media[1]?.src ?? thoNoel.coverImage}
                        alt={`Mở bộ ảnh ${thoNoel.title}`}
                        objectPosition="50% 18%"
                      />
                    </div>
                  </div>
                </button>
              </div>
            ) : null
          }
        />

        {/* Dual-Temperature Couture Alcoves */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-12">
          {/* Warm Burgundy Alcove — 06. Giáng Sinh Đỏ */}
          {redXmas && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col border border-[#D4BE98]/32 bg-[#4C0A18]/78 p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => onSelect(redXmas)}
                onMouseEnter={() => onCursor('Mở bộ ảnh', '#D4BE98')}
                onMouseLeave={() => onCursor(null, null)}
                className="flex flex-1 cursor-pointer flex-col text-left"
              >
                <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.24em] text-[#D4BE98]">
                  <span>WARM BURGUNDY EDITION</span>
                  <span className="tabular-nums">{redXmas.numberLabel}</span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="aspect-[4/3] overflow-hidden border border-[#F4F2EE]/20 bg-[#320610]">
                    <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                      <SafeMedia
                        src={redXmas.coverImage}
                        alt={`Ảnh bìa bộ ảnh ${redXmas.title}`}
                        objectPosition={redXmas.coverPosition ?? '50% 20%'}
                      />
                    </div>
                  </div>
                  <div className="aspect-[16/9] overflow-hidden border border-[#D4BE98]/24 bg-[#320610]">
                    <SafeMedia
                      src={redXmas.media[1]?.src ?? redXmas.coverImage}
                      alt={`${redXmas.title} toàn cảnh lễ hội`}
                      objectPosition="50% 35%"
                    />
                  </div>
                </div>
                <div className="mt-auto pt-2">
                  <AlbumCaptionBlock
                    album={redXmas}
                    headingColor="#F4F2EE"
                    mutedColor="rgba(222, 195, 198, 0.84)"
                    accentColor="#D4BE98"
                    ruleColor="rgba(212, 190, 152, 0.28)"
                    titleSizeClass="text-3xl sm:text-4xl"
                  />
                </div>
              </button>
            </motion.article>
          )}

          {/* Glacial Silver Alcove — 11. Thỏ Noel */}
          {thoNoel && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col border border-[#D8DDE6]/30 bg-[#181B24]/86 p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => onSelect(thoNoel)}
                onMouseEnter={() => onCursor('Mở bộ ảnh', '#D8DDE6')}
                onMouseLeave={() => onCursor(null, null)}
                className="flex flex-1 cursor-pointer flex-col text-left"
              >
                <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.24em] text-[#D8DDE6]">
                  <span>GLACIAL SILVER EDITION</span>
                  <span className="tabular-nums">{thoNoel.numberLabel}</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="aspect-[3/4] overflow-hidden border border-[#F4F2EE]/20 bg-[#111319] sm:col-span-7">
                    <div className="h-full w-full transition-transform duration-[850ms] ease-out group-hover:scale-[1.04]">
                      <SafeMedia
                        src={thoNoel.coverImage}
                        alt={`Ảnh bìa bộ ảnh ${thoNoel.title}`}
                        objectPosition={thoNoel.coverPosition ?? '50% 20%'}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1">
                    {getPreviewFrames(thoNoel, 2).map((src, i) => (
                      <div
                        key={src}
                        className="aspect-[4/3] overflow-hidden border border-[#D8DDE6]/24 bg-[#111319]"
                      >
                        <SafeMedia
                          src={src}
                          alt={`${thoNoel.title} chi tiết ${i + 1}`}
                          objectPosition="50% 20%"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-auto pt-2">
                  <AlbumCaptionBlock
                    album={thoNoel}
                    headingColor="#F4F2EE"
                    mutedColor="rgba(192, 195, 204, 0.84)"
                    accentColor="#D8DDE6"
                    ruleColor="rgba(216, 221, 230, 0.25)"
                    titleSizeClass="text-3xl sm:text-4xl"
                  />
                </div>
              </button>
            </motion.article>
          )}
        </div>

        <ExtraChapterAlbums
          albums={extras}
          onSelect={onSelect}
          onCursor={onCursor}
        />
      </div>
    </div>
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

  const byChapter = (chapterId: AlbumChapterId) =>
    sorted.filter((a) => a.chapter === chapterId);

  const showChapter = (chapterId: AlbumChapterId) => {
    if (activeCategory === 'Tất cả') return true;
    const meta = ALBUM_CHAPTERS.find((c) => c.id === chapterId);
    return meta?.category === activeCategory;
  };

  return (
    <section id="bo-anh" className="relative overflow-x-clip bg-[#070709] text-[#F2EDE4]">
      {/* Archive Header & 5-Chapter Exhibition Index */}
      <div className="relative mx-auto max-w-[1440px] px-5 pt-24 pb-10 sm:px-8 lg:px-14 lg:pt-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EDE4]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#D4BE98]">
              <RegistrationMark className="h-3.5 w-3.5" />
              <span>Triển lãm 5 chương · {albums.length} bộ ảnh chính thức</span>
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.3rem,5.2vw,4.6rem)] leading-[1.12] font-medium">
              <span>Ấn phẩm &amp; </span>
              <span className="text-chrome font-normal italic">Triển lãm</span>
            </h2>
            <EditorialUnderline color="rgba(212, 190, 152, 0.55)" className="mt-4 w-40" />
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

        {/* Clean Single-Line Chapter Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Chọn chương triển lãm"
          className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {ALBUM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const meta = ALBUM_CHAPTERS.find((c) => c.category === category);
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
                    : 'border-[#F2EDE4]/14 bg-transparent text-[#C9CDD6]/78 hover:border-[#F2EDE4]/45 hover:text-[#F2EDE4]'
                }`}
              >
                {meta ? (
                  <span className="mr-1.5 font-display italic opacity-75 tabular-nums">
                    {meta.chapterNumber}.
                  </span>
                ) : null}
                <span>{category}</span>
                <span className="ml-1.5 opacity-65 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Full Curated Chapters with Distinct Art Direction & Transitions */}
      {showChapter('fashion-editorial') && (
        <FashionEditorialChapter
          meta={ALBUM_CHAPTERS[0]}
          albums={byChapter('fashion-editorial')}
          onSelect={onSelectAlbum}
          onCursor={onCursorLabel}
        />
      )}

      {activeCategory === 'Tất cả' && (
        <ChapterTransitionBridge
          fromLabel="KẾT THÚC CHƯƠNG 01 · FASHION EDITORIAL"
          toNumber="02"
          toLabel="VIETNAMESE HERITAGE"
          accentColor="#C9A46B"
          borderColor="rgba(201, 164, 107, 0.28)"
          textColor="#F2E9DA"
          bgStyle="linear-gradient(90deg, #0B0D12 0%, #241416 100%)"
        />
      )}

      {showChapter('vietnamese-heritage') && (
        <VietnameseHeritageChapter
          meta={ALBUM_CHAPTERS[1]}
          albums={byChapter('vietnamese-heritage')}
          onSelect={onSelectAlbum}
          onCursor={onCursorLabel}
        />
      )}

      {activeCategory === 'Tất cả' && (
        <ChapterTransitionBridge
          fromLabel="KẾT THÚC CHƯƠNG 02 · VIETNAMESE HERITAGE"
          toNumber="03"
          toLabel="DARK ASIAN EDITORIAL"
          accentColor="#C96476"
          borderColor="rgba(184, 162, 169, 0.22)"
          textColor="#F3ECEF"
          bgStyle="linear-gradient(90deg, #241416 0%, #050507 100%)"
        />
      )}

      {showChapter('dark-asian-editorial') && (
        <DarkAsianEditorialChapter
          meta={ALBUM_CHAPTERS[2]}
          albums={byChapter('dark-asian-editorial')}
          onSelect={onSelectAlbum}
          onCursor={onCursorLabel}
        />
      )}

      {activeCategory === 'Tất cả' && (
        <ChapterTransitionBridge
          fromLabel="KẾT THÚC CHƯƠNG 03 · DARK ASIAN EDITORIAL"
          toNumber="04"
          toLabel="DREAMY & ARTISTIC PORTRAIT"
          accentColor="#2B3A36"
          borderColor="rgba(22, 21, 23, 0.14)"
          textColor="#161517"
          bgStyle="linear-gradient(90deg, #CFC8BC 0%, #EAE5DC 100%)"
        />
      )}

      {showChapter('dreamy-artistic-portrait') && (
        <DreamyPortraitChapter
          meta={ALBUM_CHAPTERS[3]}
          albums={byChapter('dreamy-artistic-portrait')}
          onSelect={onSelectAlbum}
          onCursor={onCursorLabel}
        />
      )}

      {activeCategory === 'Tất cả' && (
        <ChapterTransitionBridge
          fromLabel="KẾT THÚC CHƯƠNG 04 · DREAMY & ARTISTIC PORTRAIT"
          toNumber="05"
          toLabel="SEASONAL EDITORIAL"
          accentColor="#D8DDE6"
          borderColor="rgba(216, 221, 230, 0.24)"
          textColor="#F4F2EE"
          bgStyle="linear-gradient(90deg, #3F0814 0%, #14161D 100%)"
        />
      )}

      {showChapter('seasonal-editorial') && (
        <SeasonalEditorialChapter
          meta={ALBUM_CHAPTERS[4]}
          albums={byChapter('seasonal-editorial')}
          onSelect={onSelectAlbum}
          onCursor={onCursorLabel}
        />
      )}
    </section>
  );
}
