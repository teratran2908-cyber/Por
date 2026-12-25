import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Album, ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  ArchitecturalPlateFrame,
  ChromeRing,
  EditorialCornerBrackets,
  EditorialUnderline,
  PointerDrift,
  RegistrationMark,
  SculpturalArc,
  SculpturalSphere3D,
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
  const sphereScrollY = useTransform(scrollY, [0, 900], [0, -56]);
  const ringScrollY = useTransform(scrollY, [0, 900], [0, 48]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="trang-chu"
      className="film-grain relative overflow-x-clip bg-[#070709] pt-16 text-[#F2EDE4]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 52% 48% at 74% 34%, rgba(90, 13, 31, 0.42), transparent 66%), radial-gradient(ellipse 42% 44% at 12% 72%, rgba(17, 46, 142, 0.28), transparent 68%), radial-gradient(ellipse 38% 36% at 88% 84%, rgba(11, 65, 53, 0.22), transparent 70%)',
      }}
    >
      <ArchitecturalGridOverlay tone="dark" />

      {/* Background sculptural art-direction objects (strictly z-0 behind content, zero text obstruction) */}
      <motion.div
        style={{ y: sphereScrollY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -left-24 z-0 hidden opacity-35 lg:block"
      >
        <PointerDrift strength={14}>
          <SculpturalSphere3D id="hero-orb-left" tone="chrome" className="h-64 w-64" />
        </PointerDrift>
      </motion.div>

      <SculpturalArc
        color="rgba(212, 190, 152, 0.2)"
        className="pointer-events-none absolute top-24 left-1/3 z-0 hidden h-56 w-[600px] opacity-80 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-8 sm:px-8 lg:px-14 lg:pt-12">
        {/* Top Masthead Metadata Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EDE4]/14 pb-4 text-[11px] tracking-[0.2em] text-[#C9CDD6]/80">
          <div className="flex items-center gap-3">
            <RegistrationMark className="h-3.5 w-3.5" />
            <span>Ấn phẩm thời trang · Hà Nội, Việt Nam</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums">
            <span>{featuredAlbums.length} bộ ảnh tuyển chọn</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4BE98]">Số phát hành 2025</span>
          </div>
        </div>

        {/* Dedicated 2-Column Cover Split — zero negative margin overlap */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Zone: Brand Masthead, Editorial Intro & Actions */}
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.24em] text-[#D4BE98]">
              Người mẫu ảnh tự do · {profile.fullName}
            </p>

            <h1 className="font-display mt-5 leading-[1.06] tracking-[-0.02em]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[clamp(3.5rem,7.6vw,7rem)] font-medium text-[#F2EDE4]"
              >
                Tera
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-chrome block pb-1 text-[clamp(3.7rem,8vw,7.3rem)] font-normal italic"
              >
                Trần
              </motion.span>
            </h1>

            <EditorialUnderline color="#D4BE98" className="my-7 w-28" />

            <p className="font-editorial max-w-lg text-xl leading-relaxed italic text-[#E2DACB] sm:text-2xl">
              “{profile.manifestoQuote}”
            </p>

            <p className="mt-5 max-w-md text-sm leading-[1.78] text-[#C9CDD6]/80">
              {profile.tagline}. Hướng tới phong cách biên tập sắc sảo, biến hóa
              giữa thời trang đương đại, điện ảnh Á Đông và di sản Việt phục.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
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

          {/* Right Zone: Unobstructed Monumental Real Cover Portrait */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-6 lg:ml-auto lg:max-w-[500px]">
            {/* Brushed metallic halo strictly behind top-right corner */}
            <motion.div
              style={{ y: ringScrollY }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 z-0 hidden opacity-45 sm:block"
            >
              <PointerDrift strength={-16}>
                <ChromeRing id="hero-meridian-ring" className="h-44 w-44" />
              </PointerDrift>
            </motion.div>

            <div className="relative z-10">
              <button
                type="button"
                onClick={() => current && onOpenAlbum(current)}
                onMouseEnter={() => onCursorLabel('Mở ảnh', current?.palette.accent)}
                onMouseLeave={() => onCursorLabel(null, null)}
                className="group block w-full cursor-pointer text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#D4BE98]"
              >
                <ArchitecturalPlateFrame
                  borderColor="rgba(212, 190, 152, 0.48)"
                  offsetColor="rgba(90, 13, 31, 0.28)"
                >
                  <div className="relative aspect-[3/4] max-h-[68svh] w-full overflow-hidden bg-[#111014]">
                    <EditorialCornerBrackets color="rgba(242, 237, 228, 0.42)" />
                    <AnimatePresence mode="wait">
                      {current && (
                        <motion.div
                          key={current.id}
                          initial={{ opacity: 0.2, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.15, scale: 1.02 }}
                          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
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
                    <div className="chrome-sheen pointer-events-none absolute inset-0" />
                  </div>
                </ArchitecturalPlateFrame>

                {/* Dedicated Ruled Caption Strip strictly BELOW image (zero overlap on subject) */}
                {current && (
                  <div className="mt-4 flex items-end justify-between gap-4 border-t border-[#F2EDE4]/16 pt-3.5 pr-3 sm:pr-4">
                    <div className="min-w-0">
                      <p className="truncate text-[11px] leading-relaxed tracking-[0.16em] text-[#D4BE98] tabular-nums">
                        Số {current.numberLabel} · {current.category} · {current.year}
                      </p>
                      <p className="font-display mt-1 truncate pb-0.5 text-2xl leading-[1.2] font-medium italic text-[#F2EDE4]">
                        {current.title}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[#C9CDD6] transition-colors group-hover:text-[#D4BE98]">
                      <span>Xem</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated Independent Featured Index & Model Spec Band */}
        <div className="mt-16 border-t border-[#F2EDE4]/14 pt-6 pb-12 lg:mt-20">
          {/* Interactive featured cover tabs */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#F2EDE4]/10 pb-5">
            <span className="text-[11px] tracking-[0.2em] text-[#C9CDD6]/55">
              Bìa nổi bật:
            </span>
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
                      : 'border-transparent text-[#C9CDD6]/60 hover:text-[#F2EDE4]'
                  }`}
                >
                  {slide.numberLabel}. {slide.title}
                </button>
              );
            })}
          </div>

          {/* Crisp 4-column model metrics row */}
          <div className="grid grid-cols-2 gap-6 pt-6 text-xs sm:grid-cols-4">
            <div>
              <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Chiều cao</p>
              <p className="mt-1 text-sm font-medium text-[#F2EDE4] tabular-nums">{profile.height}</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Số đo</p>
              <p className="mt-1 text-sm font-medium text-[#F2EDE4] tabular-nums">{profile.measurements}</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.16em] text-[#C9CDD6]/55">Khu vực</p>
              <p className="mt-1 text-sm font-medium text-[#F2EDE4]">{profile.location}</p>
            </div>
            <div className="flex items-end sm:justify-end">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex cursor-pointer items-center gap-2 text-xs tracking-[0.12em] text-[#D4BE98] transition-colors hover:text-[#F2EDE4]"
              >
                <span>Chuyển tới lưu trữ</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated full-width ticker band (isolated outside hero content) */}
      <div className="overflow-hidden border-y border-[#F2EDE4]/14 bg-[#0D0C10] py-4 text-[#C9CDD6]">
        <div className="animate-marquee-left items-center gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12 text-xs tracking-[0.2em]">
              <span className="font-editorial text-lg tracking-normal italic text-[#F2EDE4]">Thời trang cao cấp</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-display text-base tracking-normal italic">Việt phục &amp; Áo dài</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-editorial text-lg tracking-normal italic text-[#F2EDE4]">Nghệ thuật đương đại</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-display text-base tracking-normal italic">Kimono điện ảnh</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
              <span className="font-editorial text-lg tracking-normal italic text-[#F2EDE4]">Chân dung biên tập</span>
              <span aria-hidden="true" className="text-[#D4BE98]">—</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
