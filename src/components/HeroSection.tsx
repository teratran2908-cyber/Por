import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Album, ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  ChromeRing,
  CircularEditionSeal,
  EditorialCornerBrackets,
  RegistrationMark,
  SculpturalArc,
} from './EditorialMotifs';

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
  const mainPlateY = useTransform(scrollY, [0, 900], [0, 72]);
  const titleY = useTransform(scrollY, [0, 900], [0, -34]);
  const insetY = useTransform(scrollY, [0, 900], [0, -68]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] ?? slides[0];
  const secondaryLook =
    featuredAlbums.find((a) => a.id === 'hong-nhan-giua-thac-ngan') ??
    slides[1] ??
    current;

  return (
    <section
      id="trang-chu"
      className="film-grain relative overflow-hidden bg-[#070709] pt-16 text-[#F2EDE4]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 56% 52% at 68% 36%, rgba(90, 13, 31, 0.42), transparent 66%), radial-gradient(ellipse 46% 48% at 14% 78%, rgba(17, 46, 142, 0.28), transparent 66%), radial-gradient(ellipse 40% 42% at 88% 82%, rgba(11, 65, 53, 0.24), transparent 68%)',
      }}
    >
      {/* Subtle architectural magazine grid lines */}
      <ArchitecturalGridOverlay tone="dark" />

      {/* Sculptural abstract curve behind composition */}
      <SculpturalArc
        color="rgba(212, 190, 152, 0.22)"
        className="absolute top-24 left-1/2 hidden h-64 w-[680px] -translate-x-1/2 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-8 pb-16 sm:px-8 lg:px-14 lg:pt-12 lg:pb-20">
        {/* Top magazine editorial metadata line (zero pills) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EDE4]/14 pb-4 text-[11px] tracking-[0.2em] text-[#C9CDD6]/80">
          <div className="flex items-center gap-3">
            <RegistrationMark className="h-3.5 w-3.5" />
            <span>Hồ sơ biên tập · Hà Nội, Việt Nam</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span>{featuredAlbums.length} bộ ảnh tuyển chọn</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4BE98]">Ấn phẩm 2025</span>
          </div>
        </div>

        {/* Main Asymmetric Avant-Garde Cover Stage */}
        <div className="relative grid grid-cols-1 items-center gap-12 lg:min-h-[690px] lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Column — Layered Bold Display overlapping into image column */}
          <motion.div
            style={{ y: titleY }}
            className="relative z-20 flex flex-col justify-between lg:col-span-6 lg:pr-6"
          >
            <div>
              <p className="text-xs tracking-[0.22em] text-[#D4BE98]">
                Người mẫu tự do · {profile.fullName}
              </p>

              {/* Monumental editorial masthead crossing into right frame */}
              <h1 className="font-display mt-4 leading-[0.86] tracking-[-0.025em]">
                <motion.span
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(4.4rem,10vw,8.8rem)] font-medium text-[#F2EDE4] lg:-mr-28"
                >
                  Tera
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.86, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-chrome block pl-8 text-[clamp(4.6rem,10.6vw,9.2rem)] font-normal italic sm:pl-16 lg:-mr-36 lg:pl-20"
                >
                  Trần
                </motion.span>
              </h1>

              <p className="font-editorial mt-7 max-w-md text-xl leading-relaxed italic text-[#D8CFC0] sm:text-2xl">
                “{profile.manifestoQuote}”
              </p>

              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-[#C9CDD6]/75">
                {profile.tagline} — Biến hóa linh hoạt giữa điện ảnh Á Đông,
                thời trang cao cấp, chân dung nghệ thuật và di sản Việt phục.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <MagneticButton
                  onClick={onExplore}
                  className="inline-flex cursor-pointer items-center gap-2.5 border border-[#F2EDE4] bg-[#F2EDE4] px-7 py-3.5 text-xs font-medium tracking-[0.1em] text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4BE98] hover:bg-[#D4BE98]"
                >
                  <span>Khám phá bộ ảnh</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </MagneticButton>
                <button
                  type="button"
                  onClick={onBook}
                  className="cursor-pointer border-b border-[#D4BE98]/65 pb-1 text-xs font-medium tracking-[0.1em] text-[#D4BE98] whitespace-nowrap shrink-0 transition-colors hover:border-[#F2EDE4] hover:text-[#F2EDE4]"
                >
                  Liên hệ &amp; Booking
                </button>
              </div>
            </div>

            {/* Asymmetric overlapping secondary plate on desktop */}
            {secondaryLook && (
              <motion.button
                type="button"
                style={{ y: insetY }}
                onClick={() => onOpenAlbum(secondaryLook)}
                onMouseEnter={() => onCursorLabel('Mở ảnh', secondaryLook.palette.accent)}
                onMouseLeave={() => onCursorLabel(null, null)}
                className="group relative mt-12 hidden w-48 cursor-pointer text-left lg:block xl:ml-8"
              >
                <div className="chrome-frame relative aspect-[3/4] overflow-hidden bg-[#111014]">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <SafeMedia
                      src={secondaryLook.coverImage}
                      alt={secondaryLook.title}
                      objectPosition={secondaryLook.coverPosition ?? '50% 18%'}
                    />
                  </div>
                  <div className="chrome-sheen pointer-events-none absolute inset-0" />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[11px] tracking-[0.12em] text-[#C9CDD6]/75">
                  <span className="truncate">{secondaryLook.title}</span>
                  <span className="text-[#D4BE98] tabular-nums">{secondaryLook.numberLabel}</span>
                </div>
              </motion.button>
            )}
          </motion.div>

          {/* Right Column: Monumental Framed Real Cover Photograph */}
          <div className="relative lg:col-span-6">
            <motion.div
              style={{ y: mainPlateY }}
              className="relative mx-auto max-w-[520px] lg:max-w-none"
            >
              {/* Brushed Chrome sculptural ring peeking behind top-right corner */}
              <ChromeRing
                id="hero-chrome-ring"
                className="absolute -top-12 -right-10 hidden h-44 w-44 opacity-55 sm:block"
              />

              {/* Razor-sharp rotating circular edition seal */}
              <CircularEditionSeal
                id="hero-edition-seal"
                text="TERA TRẦN · EDITORIAL ARCHIVE · HANOI · "
                color="#D4BE98"
                className="absolute -bottom-12 -left-12 z-30 hidden h-28 w-28 sm:block"
              />

              {/* Vertical spine coordinate label */}
              <span
                aria-hidden="true"
                className="writing-vertical absolute top-0 -right-7 hidden text-[10px] tracking-[0.28em] text-[#C9CDD6]/55 xl:block"
              >
                {current ? `Số ${current.numberLabel} · ${current.categoryDetail}` : 'Editorial'}
              </span>

              <div
                onClick={() => current && onOpenAlbum(current)}
                onMouseEnter={() =>
                  onCursorLabel('Mở triển lãm', current?.palette.accent)
                }
                onMouseLeave={() => onCursorLabel(null, null)}
                className="metallic-frame group relative cursor-pointer bg-[#111014]"
              >
                <EditorialCornerBrackets color="rgba(212, 190, 152, 0.72)" />

                <div className="relative aspect-[3/4] max-h-[78vh] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    {current && (
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0.18, scale: 1.06, clipPath: 'inset(0% 0% 10% 0%)' }}
                        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0.15, scale: 1.02 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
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

                  {/* Measured dark cinematic gradient scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/15 to-transparent" />
                  <div className="chrome-sheen pointer-events-none absolute inset-0" />

                  {current && (
                    <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7">
                      <div>
                        <p className="text-[11px] tracking-[0.2em] text-[#D4BE98] tabular-nums">
                          {current.numberLabel} · {current.category} · {current.year}
                        </p>
                        <h2 className="font-display mt-1 text-3xl font-medium italic text-[#F2EDE4] sm:text-4xl">
                          {current.title}
                        </h2>
                      </div>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#F2EDE4]/40 bg-[#070709]/60 text-[#F2EDE4] backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#D4BE98]">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Minimal editorial look-selector rail */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE4]/14 pt-4">
                <div className="flex flex-wrap items-center gap-4">
                  {slides.map((slide, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`cursor-pointer border-b pb-1 text-xs whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                          active
                            ? 'border-[#D4BE98] text-[#F2EDE4]'
                            : 'border-transparent text-[#C9CDD6]/55 hover:text-[#F2EDE4]'
                        }`}
                      >
                        {slide.numberLabel}. {slide.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Editorial Spec Bar */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#F2EDE4]/14 pt-6 text-xs sm:grid-cols-4 lg:mt-20">
          <div>
            <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Chiều cao</p>
            <p className="mt-1 text-sm font-medium text-[#F2EDE4] tabular-nums">{profile.height}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Số đo</p>
            <p className="mt-1 text-sm font-medium text-[#F2EDE4] tabular-nums">{profile.measurements}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Hoạt động tại</p>
            <p className="mt-1 text-sm font-medium text-[#F2EDE4]">{profile.location}</p>
          </div>
          <div className="flex items-end sm:justify-end">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex cursor-pointer items-center gap-2 text-xs tracking-[0.12em] text-[#D4BE98] transition-colors hover:text-[#F2EDE4]"
            >
              <span>Xem lưu trữ</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Sleek metallic editorial ticker ribbon */}
      <div className="overflow-hidden border-y border-[#F2EDE4]/14 bg-[#0D0C10] py-4 text-[#C9CDD6]">
        <div className="animate-marquee-left items-center gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12 text-sm tracking-[0.18em]">
              <span className="font-editorial text-lg italic text-[#F2EDE4]">Thời trang cao cấp</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-display italic">Việt phục &amp; Áo dài</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-editorial text-lg italic text-[#F2EDE4]">Nghệ thuật đương đại</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-display italic">Kimono điện ảnh</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-editorial text-lg italic text-[#F2EDE4]">Chân dung ấn phẩm</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
