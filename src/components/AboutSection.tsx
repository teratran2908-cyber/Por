import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download } from 'lucide-react';
import type { ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';
import {
  BlossomFlower,
  ButterflyMotif,
  HandDrawnSwirl,
  PearlCorner,
  RibbonBow,
  SparkleCluster,
  TornPaperDivider,
  WashiTape,
  WaxSeal,
} from './ScrapbookOrnaments';

interface AboutSectionProps {
  profile: ModelProfile;
  onBook: () => void;
}

export function AboutSection({ profile, onBook }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const mainY = useTransform(scrollYProgress, [0, 1], [-18, 28]);
  const floatY = useTransform(scrollYProgress, [0, 1], [34, -34]);

  const specs = [
    { label: 'Họ và tên', value: profile.fullName },
    { label: 'Nghệ danh', value: profile.stageName },
    { label: 'Năm sinh', value: profile.birthYear },
    { label: 'Chiều cao', value: profile.height },
    { label: 'Cân nặng', value: profile.weight },
    { label: 'Số đo ba vòng', value: profile.measurements },
    { label: 'Khu vực hoạt động', value: profile.location },
    { label: 'Tình trạng hợp tác', value: profile.availability },
  ];

  return (
    <section
      ref={sectionRef}
      id="ve-toi"
      className="journal-dots relative overflow-hidden bg-[#FFF8EC] pt-16 text-[#2A1522] sm:pt-24 lg:pt-28"
    >
      {/* Subtle watercolor blush & lavender ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F9DFE6]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#E8DCF8]/75 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Layered Scrapbook Diary Portrait Collage */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <motion.div
              style={{ y: mainY }}
              className="relative -rotate-[2deg] transition-transform duration-500 hover:rotate-0"
            >
              <WashiTape
                color="rgba(244, 182, 199, 0.85)"
                pattern="stripe"
                rotate={-10}
                className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
              />
              <RibbonBow
                color="#C62849"
                accent="#FFF8EC"
                className="absolute -top-8 -right-6 z-20 h-16 w-24 rotate-[14deg]"
              />
              <BlossomFlower
                petalColor="#DFC9FA"
                centerColor="#E3C28A"
                className="animate-float-gentle absolute -bottom-6 -left-6 z-20 h-16 w-16"
              />
              <div className="lace-frame">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F1E6DC]">
                  <SafeMedia
                    src={profile.portraitImage}
                    alt={`Chân dung ${profile.stageName}`}
                    objectPosition="50% 18%"
                  />
                </div>
                <p className="font-script mt-2.5 text-center text-2xl text-[#A1182F]">
                  {profile.stageName} · Hà Nội
                </p>
              </div>
              <PearlCorner className="absolute -right-2 -bottom-2 z-20 h-14 w-14 rotate-90" />
            </motion.div>

            {/* Overlapping secondary postage-stamp portrait */}
            <motion.div
              style={{ y: floatY }}
              className="absolute -right-4 -bottom-10 z-20 hidden w-[168px] rotate-[5deg] sm:block lg:-right-12 lg:w-[196px]"
            >
              <WaxSeal
                label="TT"
                color="#8C1830"
                textColor="#FAEBC0"
                className="absolute -top-6 -right-4 z-30 h-14 w-14"
              />
              <div className="stamp-frame">
                <div className="aspect-[3/4] overflow-hidden">
                  <SafeMedia
                    src={profile.secondaryPortrait}
                    alt="Tera Trần trong Việt phục"
                    objectPosition="50% 18%"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Open Magazine Diary Profile Spread */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.72 }}
            className="relative lg:col-span-7 lg:pl-8"
          >
            <ButterflyMotif
              primary="#E8DCF8"
              secondary="#A1182F"
              className="absolute -top-6 right-0 hidden h-14 w-14 sm:block"
            />
            <p className="font-script text-2xl text-[#A1182F] sm:text-3xl">
              Trang nhật ký · Hồ sơ người mẫu
            </p>
            <h2 className="font-display mt-1 text-[clamp(2.8rem,5.8vw,4.8rem)] leading-[0.95] font-semibold text-[#2A1522]">
              {profile.stageName}
              <span className="font-editorial mt-1 block text-2xl font-normal italic text-[#1D3FA8] sm:text-3xl">
                {profile.fullName} · {profile.location}
              </span>
            </h2>
            <HandDrawnSwirl color="#DF9CB0" className="mt-2 h-6 w-48" />

            {profile.manifestoQuote && (
              <blockquote className="font-editorial relative mt-6 border-l-2 border-dashed border-[#A1182F]/50 pl-5 text-xl leading-snug italic text-[#5C1024] sm:text-2xl">
                “{profile.manifestoQuote}”
              </blockquote>
            )}

            <p className="mt-6 max-w-2xl text-[15px] leading-[1.82] text-[#3F2834]">
              {profile.bioIntro}
            </p>

            {/* Scrapbook index card specs */}
            <div className="relative mt-9 bg-[#FFFAF2] p-5 shadow-[0_14px_30px_-14px_rgba(92,16,36,0.22)] ring-1 ring-dashed ring-[#A1182F]/25 sm:p-6">
              <WashiTape
                color="rgba(212, 240, 229, 0.85)"
                pattern="dot"
                rotate={-4}
                className="absolute -top-3 right-8"
              />
              <SparkleCluster
                color="#E3C28A"
                className="absolute -bottom-4 -left-4 h-10 w-10"
              />
              <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {specs.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#A1182F]/18 py-2.5 text-[13px]"
                  >
                    <dt className="text-[#7A5161]">{item.label}</dt>
                    <dd className="text-right font-semibold text-[#2A1522] tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Fields list as flowing editorial note */}
            {profile.fields && profile.fields.length > 0 && (
              <div className="mt-8">
                <p className="font-script text-xl text-[#1D3FA8]">
                  Lĩnh vực &amp; phong cách thế mạnh
                </p>
                <p className="mt-1.5 text-sm leading-loose text-[#3F2834]">
                  {profile.fields.map((field, idx) => (
                    <span key={field}>
                      <span className="font-medium">{field}</span>
                      {idx < profile.fields!.length - 1 && (
                        <span aria-hidden="true" className="mx-2.5 text-[#DF9CB0]">
                          ❀
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={onBook}
                className="cursor-pointer rounded-full bg-gradient-to-r from-[#A1182F] to-[#1D3FA8] px-7 py-3.5 text-xs font-medium tracking-wide text-[#FFF8EC] whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(161,24,47,0.28)] transition-all hover:brightness-110"
              >
                Liên hệ hợp tác
              </MagneticButton>
              <a
                href="./Tera-Tran-CV-Comp-Card.pdf"
                download="Tera-Tran-CV-Comp-Card.pdf"
                className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-[#A1182F]/45 bg-[#FFFAF2] px-6 py-3 text-xs font-semibold tracking-wide text-[#5C1024] whitespace-nowrap shrink-0 transition-colors hover:border-[#A1182F] hover:bg-[#F9DFE6]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Tải CV / Comp Card (PDF)</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Torn paper edge into romantic postcard contact section */}
      <TornPaperDivider fill="#5A0F24" className="-mb-px" />
    </section>
  );
}
