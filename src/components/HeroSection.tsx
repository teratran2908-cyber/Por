import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import type { Album, ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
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
  const centerY = useTransform(scrollY, [0, 850], [0, 65]);
  const leftPolaroidY = useTransform(scrollY, [0, 850], [0, -55]);
  const rightStampY = useTransform(scrollY, [0, 850], [0, 90]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] ?? slides[0];
  const leftLook = featuredAlbums.find((a) => a.id === 'giac-mo-trang') ?? slides[1] ?? current;
  const rightLook = featuredAlbums.find((a) => a.id === 'hong-nhan-giua-thac-ngan') ?? slides[2] ?? current;

  return (
    <section
      id="trang-chu"
      className="paper-texture relative overflow-hidden pt-20 text-[#2A1522]"
      style={{
        backgroundColor: '#FBEAF0',
        backgroundImage:
          'radial-gradient(ellipse 58% 50% at 15% 22%, rgba(232, 220, 248, 0.92), transparent 68%), radial-gradient(ellipse 55% 48% at 88% 20%, rgba(250, 235, 192, 0.85), transparent 65%), radial-gradient(ellipse 60% 52% at 62% 88%, rgba(212, 240, 229, 0.72), transparent 68%), radial-gradient(rgba(92,16,36,0.05) 1px, transparent 0)',
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 26px 26px',
      }}
    >
      {/* Decorative Ambient Ornaments floating around hero canvas */}
      <BlossomFlower
        petalColor="#F1A8BE"
        centerColor="#E7BA68"
        className="animate-float-gentle absolute top-24 left-[4%] h-14 w-14 opacity-90 sm:h-20 sm:w-20"
      />
      <ButterflyMotif
        primary="#D4BDF7"
        secondary="#5C1024"
        className="absolute top-28 right-[6%] h-14 w-16 opacity-95 sm:h-20 sm:w-24"
      />
      <SparkleCluster
        color="#D49E3B"
        className="absolute bottom-40 left-[10%] hidden h-12 w-12 sm:block"
      />
      <BlossomFlower
        petalColor="#FAEBC0"
        centerColor="#A1182F"
        className="absolute right-[10%] bottom-36 hidden h-16 w-16 opacity-85 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-12 lg:pb-24">
        {/* Top scrapbook header strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#A1182F]/25 pb-4 text-xs text-[#5C1024]">
          <span className="font-script text-xl text-[#A1182F]">
            Cuốn sổ lưu niệm thời trang · Hà Nội
          </span>
          <span className="tabular-nums tracking-wider">
            Số 01 – {String(featuredAlbums.length).padStart(2, '0')} · {profile.stageName}
          </span>
        </div>

        {/* Center multi-layer scrapbook collage stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Side: Expressive Name + Tilted Mini Polaroid */}
          <div className="relative z-20 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
            >
              <p className="font-script text-2xl text-[#A1182F] sm:text-3xl">
                Thế giới hình ảnh của
              </p>

              <h1 className="font-display mt-1 leading-[0.86] tracking-tight">
                <span className="block text-[clamp(4rem,9vw,7.6rem)] font-bold text-[#5C1024]">
                  Tera
                </span>
                <span className="block pl-6 text-[clamp(4.4rem,9.8vw,8.2rem)] font-semibold italic text-[#1D3FA8] sm:pl-14">
                  Trần
                </span>
              </h1>

              <HandDrawnSwirl
                color="#DF7C9A"
                className="-mt-1 ml-2 h-8 w-56 sm:w-72"
              />

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#462637] sm:text-[15px]">
                {profile.tagline} — nơi tạp chí thời trang giao thoa cùng nét
                mộng mơ cổ tích và sổ lưu niệm cắt dán sáng tạo.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <MagneticButton
                  onClick={onExplore}
                  className="cursor-pointer bg-[#A1182F] px-7 py-3.5 text-xs font-medium tracking-wide text-[#FFF8EC] whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(161,24,47,0.3)] transition-colors hover:bg-[#1D3FA8]"
                >
                  Khám phá bộ ảnh ✦
                </MagneticButton>
                <button
                  type="button"
                  onClick={onBook}
                  className="cursor-pointer border-b-2 border-dashed border-[#5C1024]/50 pb-1 font-script text-xl text-[#5C1024] transition-colors hover:border-[#A1182F] hover:text-[#A1182F]"
                >
                  Đặt lịch chụp hình
                </button>
              </div>
            </motion.div>

            {/* Decorative tilted polaroid overlapping under text (desktop/tablet) */}
            {leftLook && (
              <motion.button
                type="button"
                style={{ y: leftPolaroidY }}
                onClick={() => onOpenAlbum(leftLook)}
                onMouseEnter={() => onCursorLabel('Xem!', '#A1182F')}
                onMouseLeave={() => onCursorLabel(null, null)}
                whileHover={{ rotate: 0, scale: 1.04 }}
                className="polaroid-shadow relative mt-10 hidden w-48 -rotate-6 cursor-pointer bg-[#FFFAF2] p-2.5 pb-7 text-left transition-transform sm:block lg:ml-6 lg:w-52"
              >
                <WashiTape
                  color="rgba(191, 162, 232, 0.8)"
                  pattern="dot"
                  rotate={-8}
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                />
                <div className="aspect-[3/4] overflow-hidden">
                  <SafeMedia
                    src={leftLook.coverImage}
                    alt={leftLook.title}
                    objectPosition={leftLook.coverPosition ?? '50% 18%'}
                  />
                </div>
                <p className="font-script mt-2 text-center text-lg text-[#5C1024]">
                  {leftLook.title}
                </p>
              </motion.button>
            )}
          </div>

          {/* Right/Center Stage: Lace-framed main real hero portrait + Postage stamp inset */}
          <div className="relative lg:col-span-7">
            <motion.div
              style={{ y: centerY }}
              className="relative mx-auto max-w-[460px] lg:max-w-[500px]"
            >
              {/* Rotating circular stamp badge */}
              <CircularStampText
                id="hero-circular-stamp"
                color="#A1182F"
                className="absolute -top-10 -left-10 z-30 hidden h-28 w-28 sm:block"
              />

              {/* Satin Ribbon Bow perched on top-right corner */}
              <RibbonBow
                color="#B81D3A"
                accent="#FCE4EC"
                className="absolute -top-9 -right-7 z-30 h-20 w-28 rotate-12"
              />

              {/* Lace-edged vintage editorial frame */}
              <div
                onClick={() => current && onOpenAlbum(current)}
                onMouseEnter={() =>
                  onCursorLabel('Mở sổ ảnh', current?.palette.accent)
                }
                onMouseLeave={() => onCursorLabel(null, null)}
                className="lace-frame group relative -rotate-1 cursor-pointer transition-transform duration-500 hover:rotate-0"
              >
                <PearlCorner className="absolute top-1 left-1 z-20 h-14 w-14 opacity-85" />
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EBDCE1]">
                  <AnimatePresence mode="wait">
                    {current && (
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0.2, scale: 1.06 }}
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

                  {/* Soft bottom scrim for handwritten caption */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1522]/75 via-transparent to-transparent" />

                  {current && (
                    <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-[#FFF8EC]">
                      <div>
                        <span className="text-[11px] tracking-widest opacity-85 tabular-nums">
                          Số {current.numberLabel} · {current.category}
                        </span>
                        <p className="font-display text-2xl font-semibold italic sm:text-3xl">
                          {current.title}
                        </p>
                      </div>
                      <span className="font-script text-xl text-[#FAEBC0]">
                        Xem →
                      </span>
                    </div>
                  )}
                </div>

                {/* Washi tape bottom-left */}
                <WashiTape
                  color="rgba(250, 235, 192, 0.85)"
                  pattern="stripe"
                  rotate={-14}
                  className="absolute -bottom-3 -left-5 z-20"
                />
              </div>

              {/* Wax Seal overlapping lower-right frame */}
              <WaxSeal
                label="TT"
                color="#8C1830"
                textColor="#FAEBC0"
                className="absolute -right-5 -bottom-6 z-30 h-20 w-20 rotate-12"
              />
            </motion.div>

            {/* Right Overlapping Postage Stamp real photo */}
            {rightLook && (
              <motion.button
                type="button"
                style={{ y: rightStampY }}
                onClick={() => onOpenAlbum(rightLook)}
                onMouseEnter={() => onCursorLabel('Mở!', rightLook.palette.accent)}
                onMouseLeave={() => onCursorLabel(null, null)}
                whileHover={{ rotate: 0, scale: 1.06 }}
                className="stamp-frame absolute top-14 -right-2 z-20 hidden w-40 rotate-6 cursor-pointer transition-transform xl:block"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <SafeMedia
                    src={rightLook.coverImage}
                    alt={rightLook.title}
                    objectPosition={rightLook.coverPosition ?? '50% 18%'}
                  />
                </div>
                <p className="font-script mt-1.5 text-center text-base text-[#A1182F]">
                  {rightLook.title}
                </p>
              </motion.button>
            )}

            {/* Interactive look switcher ribbon under portrait */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-all ${
                    idx === activeIndex
                      ? 'border-[#A1182F] bg-[#A1182F] text-[#FFF8EC] -rotate-2 shadow-sm'
                      : 'border-[#5C1024]/25 bg-[#FFFAF2]/80 text-[#5C1024] hover:border-[#A1182F]'
                  }`}
                >
                  0{idx + 1} · {slide.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll down invitation */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex cursor-pointer items-center gap-2 font-script text-2xl text-[#5C1024] transition-opacity hover:opacity-70"
          >
            <span>Lật mở những trang ảnh mộng mơ</span>
            <ArrowDown className="h-4 w-4 text-[#A1182F]" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Playful colorful scalloped ticker ribbon */}
      <div className="overflow-hidden border-y-2 border-dashed border-[#FFF8EC]/50 bg-gradient-to-r from-[#A1182F] via-[#7A3FA8] to-[#1D3FA8] py-3.5 text-[#FFF8EC]">
        <div className="animate-marquee-left items-center gap-10 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span className="font-script text-2xl">Thời trang cổ tích</span>
              <span aria-hidden="true" className="text-[#FAEBC0]">❀</span>
              <span className="font-display text-lg italic">Việt phục &amp; Áo dài</span>
              <span aria-hidden="true" className="text-[#F9DFE6]">✦</span>
              <span className="font-script text-2xl">Sổ lưu niệm nghệ thuật</span>
              <span aria-hidden="true" className="text-[#D4F0E5]">❀</span>
              <span className="font-display text-lg italic">Kimono điện ảnh</span>
              <span aria-hidden="true" className="text-[#FAEBC0]">✦</span>
              <span className="font-script text-2xl">Chân dung mộng mơ</span>
              <span aria-hidden="true" className="text-[#F9DFE6]">❀</span>
            </div>
          ))}
        </div>
      </div>

      {/* Torn paper transition into Chapter 1 */}
      <TornPaperDivider fill="#22102B" className="-mb-px" />
    </section>
  );
}
