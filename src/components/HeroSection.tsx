import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Album, ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';

interface HeroSectionProps {
  profile: ModelProfile;
  featuredAlbums: Album[];
  onExplore: () => void;
  onBook: () => void;
  onOpenAlbum: (album: Album) => void;
  onCursorLabel: (label: string | null, color?: string | null) => void;
}

export function HeroSection({
  profile,
  featuredAlbums,
  onExplore,
  onBook,
  onOpenAlbum,
  onCursorLabel,
}: HeroSectionProps) {
  const slides = featuredAlbums.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 900], [1, 1.12]);
  const bgY = useTransform(scrollY, [0, 900], [0, 110]);
  const titleY = useTransform(scrollY, [0, 900], [0, -65]);
  const titleX = useTransform(scrollY, [0, 900], [0, -32]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] ?? slides[0];

  return (
    <section id="trang-chu" className="relative overflow-hidden bg-[#0A090C] text-[#F4F1EC]">
      {/* Monumental full-bleed cover viewport */}
      <div className="relative min-h-[100svh] w-full overflow-hidden">
        {/* Full-bleed rotating real photography canvas */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0"
        >
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0.2, clipPath: 'inset(0% 0% 0% 100%)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0.15, scale: 1.04 }}
                transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0"
              >
                <SafeMedia
                  src={current.coverImage}
                  alt={current.title}
                  objectPosition={current.coverPosition ?? '50% 18%'}
                  loading="eager"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Art-directed chromatic light washes & measured readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: current
              ? `linear-gradient(105deg, rgba(10,9,12,0.88) 0%, rgba(10,9,12,0.34) 48%, rgba(10,9,12,0.22) 100%), linear-gradient(180deg, rgba(10,9,12,0.45) 0%, transparent 36%, rgba(10,9,12,0.92) 100%), radial-gradient(ellipse 65% 55% at 15% 85%, ${current.palette.glow}, transparent 65%)`
              : undefined,
          }}
        />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-60" />

        {/* Vertical edition spine along left edge (desktop) */}
        <div className="pointer-events-none absolute top-28 left-5 z-20 hidden lg:block">
          <span className="writing-vertical rotate-180 text-[11px] tracking-[0.26em] text-[#F4F1EC]/65">
            {profile.location} · Hồ sơ thời trang · {featuredAlbums.length} bộ ảnh
          </span>
        </div>

        {/* Clickable active album hotzone on right half */}
        {current && (
          <button
            type="button"
            aria-label={`Mở bộ ảnh ${current.title}`}
            onClick={() => onOpenAlbum(current)}
            onMouseEnter={() => onCursorLabel('Mở bộ ảnh', current.palette.accent)}
            onMouseLeave={() => onCursorLabel(null, null)}
            className="absolute top-24 right-6 bottom-36 left-1/2 z-10 hidden cursor-pointer lg:block"
          />
        )}

        {/* Foreground overlapping magazine typography & controls */}
        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 lg:px-14 lg:pb-10">
          {/* Top quiet issue metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 text-[11px] tracking-[0.18em] text-[#F4F1EC]/80">
            <span>Người mẫu ảnh tự do</span>
            {current && (
              <button
                type="button"
                onClick={() => onOpenAlbum(current)}
                className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-white"
              >
                <span className="tabular-nums">Số {current.numberLabel}</span>
                <span aria-hidden="true" className="text-[#D294A5]">/</span>
                <span className="font-editorial text-sm italic tracking-normal">
                  {current.title}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            )}
          </div>

          {/* Center-bottom Monumental Overlapping Name */}
          <div className="mt-auto pt-24">
            <motion.div
              style={{ y: titleY, x: titleX }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none select-none"
            >
              <h1 className="font-display leading-[0.82] tracking-tight">
                <span className="block text-[clamp(4.4rem,13.5vw,11.8rem)] font-bold text-[#F7F4EF] drop-shadow-[0_14px_45px_rgba(0,0,0,0.55)]">
                  Tera
                </span>
                <span className="text-chrome -mt-2 block text-[clamp(4.6rem,14vw,12.4rem)] font-semibold italic sm:-mt-5 sm:pl-[8%]">
                  Trần
                </span>
              </h1>
            </motion.div>

            {/* Concise action row & interactive filmstrip switcher */}
            <div className="mt-8 flex flex-col justify-between gap-8 border-t border-white/18 pt-6 lg:flex-row lg:items-end">
              <div className="space-y-5">
                <p className="max-w-md text-sm tracking-wide text-[#F4F1EC]/90 sm:text-[15px]">
                  {profile.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={onExplore}
                    className="cursor-pointer bg-[#8C1830] px-7 py-3.5 text-xs font-medium tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1638A8]"
                  >
                    Khám phá portfolio
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={onBook}
                    className="cursor-pointer border-b border-white/55 pb-1 text-xs font-medium tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#D294A5] hover:text-[#EBBFCF]"
                  >
                    Đặt lịch hợp tác
                  </button>
                </div>
              </div>

              {/* Interactive real-photo mini look switcher */}
              <div className="flex flex-wrap items-center gap-3">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Xem bìa ${slide.title}`}
                      className={`group relative h-16 w-12 cursor-pointer overflow-hidden border transition-all duration-300 sm:h-20 sm:w-14 ${
                        isActive
                          ? 'scale-105 border-white shadow-lg'
                          : 'border-white/25 opacity-55 hover:opacity-95'
                      }`}
                    >
                      <SafeMedia
                        src={slide.coverImage}
                        alt={slide.title}
                        objectPosition={slide.coverPosition ?? '50% 18%'}
                      />
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px]"
                        style={{
                          backgroundColor: isActive
                            ? slide.palette.accent
                            : 'transparent',
                        }}
                      />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={onExplore}
                  aria-label="Cuộn xuống bộ ảnh"
                  className="ml-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-contrast dual-color editorial ticker */}
      <div className="overflow-hidden border-y border-white/15 bg-gradient-to-r from-[#5E0F20] via-[#13309A] to-[#2F1342] py-3.5 text-[#F4F1EC]">
        <div className="animate-marquee-left items-center gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12">
              <span className="font-display text-xl italic">Thời trang biên tập</span>
              <span aria-hidden="true" className="text-[#E2BA82]">✦</span>
              <span className="text-xs tracking-[0.22em]">VIỆT PHỤC &amp; ÁO DÀI</span>
              <span aria-hidden="true" className="text-[#D294A5]">✦</span>
              <span className="font-display text-xl italic">Nghệ thuật thị giác</span>
              <span aria-hidden="true" className="text-[#D6DAE2]">✦</span>
              <span className="text-xs tracking-[0.22em]">CHÂN DUNG ĐIỆN ẢNH</span>
              <span aria-hidden="true" className="text-[#E2BA82]">✦</span>
              <span className="font-display text-xl italic">Quảng cáo thương hiệu</span>
              <span aria-hidden="true" className="text-[#D294A5]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
