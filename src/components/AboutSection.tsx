import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import type { ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  EditorialCornerBrackets,
  EditorialRule,
  RegistrationMark,
} from './EditorialMotifs';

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
  const floatY = useTransform(scrollYProgress, [0, 1], [38, -38]);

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
      className="monograph-paper relative overflow-hidden bg-[#F2EDE4] py-24 text-[#121012] sm:py-28 lg:py-32"
    >
      {/* Architectural espresso/cobalt color-block anchor on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 hidden h-[64%] w-[34%] bg-[#111014] lg:block"
      />
      <ArchitecturalGridOverlay tone="light" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Magazine Portrait Composition */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <motion.div
              style={{ y: mainY }}
              className="relative"
            >
              <EditorialCornerBrackets color="rgba(212, 190, 152, 0.72)" />
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#DDD5C7] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.45)]">
                <SafeMedia
                  src={profile.portraitImage}
                  alt={`Chân dung ${profile.stageName}`}
                  objectPosition="50% 18%"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] text-[#59504A] lg:text-[#C9CDD6]">
                <span className="lg:text-[#59504A]">Chân dung biên tập</span>
                <span className="tabular-nums text-[#5A0D1F]">09 / 03</span>
              </div>
            </motion.div>

            <motion.div
              style={{ y: floatY }}
              className="absolute -right-4 -bottom-10 hidden w-[170px] border border-[#121012]/18 bg-[#F2EDE4] p-2 shadow-2xl sm:block lg:-right-12 lg:w-[196px]"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <SafeMedia
                  src={profile.secondaryPortrait}
                  alt="Tera Trần trong Việt phục"
                  objectPosition="50% 18%"
                />
              </div>
            </motion.div>
          </div>

          {/* Open Magazine Model Dossier Spread */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pl-10"
          >
            <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#5A0D1F]">
              <RegistrationMark color="#5A0D1F" className="h-3.5 w-3.5" />
              <span>Hồ sơ người mẫu · Model Dossier</span>
            </div>

            <h2 className="font-display mt-3 text-[clamp(3rem,6vw,5.2rem)] leading-[0.92] font-medium text-[#121012]">
              {profile.stageName}
              <span className="font-editorial mt-1.5 block text-2xl font-normal italic text-[#0E2368] sm:text-3xl">
                {profile.fullName} · {profile.location}
              </span>
            </h2>

            <EditorialRule color="rgba(90, 13, 31, 0.32)" className="my-7 max-w-xs" />

            {profile.manifestoQuote && (
              <blockquote className="font-editorial text-2xl leading-snug italic text-[#3F0B16] sm:text-[1.75rem]">
                “{profile.manifestoQuote}”
              </blockquote>
            )}

            <p className="mt-5 max-w-2xl text-[15px] leading-[1.82] text-[#2B2623]">
              {profile.bioIntro}
            </p>

            {/* Razor-thin architectural model stats ledger */}
            <dl className="mt-10 grid grid-cols-1 gap-x-12 border-t border-[#121012]/18 sm:grid-cols-2">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#121012]/12 py-3 text-[13px]"
                >
                  <dt className="text-[#625951]">{item.label}</dt>
                  <dd className="text-right font-medium text-[#121012] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Editorial fields list (quiet unboxed prose) */}
            {profile.fields && profile.fields.length > 0 && (
              <div className="mt-9">
                <p className="text-[11px] tracking-[0.2em] text-[#625951]">
                  Lĩnh vực hoạt động
                </p>
                <p className="mt-2.5 text-sm leading-loose text-[#121012]">
                  {profile.fields.map((field, idx) => (
                    <span key={field}>
                      <span>{field}</span>
                      {idx < profile.fields!.length - 1 && (
                        <span aria-hidden="true" className="mx-2.5 text-[#5A0D1F]">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <MagneticButton
                onClick={onBook}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#111014] bg-[#111014] px-7 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F2EDE4] whitespace-nowrap shrink-0 transition-colors hover:border-[#5A0D1F] hover:bg-[#5A0D1F]"
              >
                <span>Liên hệ hợp tác</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </MagneticButton>
              <a
                href="./Tera-Tran-CV-Comp-Card.pdf"
                download="Tera-Tran-CV-Comp-Card.pdf"
                className="inline-flex items-center gap-2 border border-[#121012]/35 bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-[#121012] whitespace-nowrap shrink-0 transition-colors hover:border-[#5A0D1F] hover:text-[#5A0D1F]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Tải CV / Comp Card (PDF)</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
