import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import type { ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';
import {
  ArchitecturalGridOverlay,
  ArchitecturalPlateFrame,
  EditorialRule,
  RegistrationMark,
} from './EditorialMotifs';

interface AboutSectionProps {
  profile: ModelProfile;
  onBook: () => void;
}

export function AboutSection({ profile, onBook }: AboutSectionProps) {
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
      id="ve-toi"
      className="monograph-paper relative overflow-x-clip bg-[#F2EDE4] py-24 text-[#121012] sm:py-28 lg:py-32"
    >
      <ArchitecturalGridOverlay tone="light" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header Row */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#121012]/16 pb-6">
          <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#5A0D1F]">
            <RegistrationMark color="#5A0D1F" className="h-3.5 w-3.5" />
            <span>Hồ sơ người mẫu · Model Dossier</span>
          </div>
          <p className="text-[11px] tracking-[0.18em] text-[#59504A] tabular-nums">
            {profile.birthYear} · {profile.height} · {profile.measurements}
          </p>
        </div>

        {/* Clean 2-Column Layout — zero overlapping portraits or low-contrast captions */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Structured 2-Frame Editorial Portrait Pair */}
          <div className="grid grid-cols-12 items-start gap-5 lg:col-span-5">
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 sm:col-span-8 lg:col-span-12"
            >
              <ArchitecturalPlateFrame
                borderColor="rgba(18, 16, 18, 0.24)"
                offsetColor="rgba(17, 16, 20, 0.08)"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#DDD5C7]">
                  <SafeMedia
                    src={profile.portraitImage}
                    alt={`Chân dung ${profile.stageName}`}
                    objectPosition="50% 18%"
                  />
                </div>
              </ArchitecturalPlateFrame>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#4E463F]">
                <span>Chân dung Áo dài</span>
                <span className="tabular-nums text-[#5A0D1F]">09 / 03</span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-8 sm:col-span-4 lg:col-span-7 lg:mt-4"
            >
              <ArchitecturalPlateFrame
                borderColor="rgba(14, 35, 104, 0.32)"
                offsetColor="rgba(14, 35, 104, 0.08)"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#DDD5C7]">
                  <SafeMedia
                    src={profile.secondaryPortrait}
                    alt="Tera Trần trong Việt phục"
                    objectPosition="50% 18%"
                  />
                </div>
              </ArchitecturalPlateFrame>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#4E463F]">
                <span>Việt phục</span>
                <span className="tabular-nums text-[#0E2368]">02 / 03</span>
              </figcaption>
            </motion.figure>
          </div>

          {/* Right Column: Clear Editorial Biography & Tabular Measurements */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pl-6"
          >
            <h2 className="font-display text-[clamp(2.8rem,5.4vw,4.8rem)] leading-[0.96] font-medium text-[#121012]">
              {profile.stageName}
              <span className="font-editorial mt-2 block text-2xl font-normal italic text-[#0E2368] sm:text-3xl">
                {profile.fullName} · {profile.location}
              </span>
            </h2>

            <EditorialRule color="rgba(90, 13, 31, 0.32)" className="my-7 max-w-xs" />

            {profile.manifestoQuote && (
              <blockquote className="font-editorial max-w-2xl text-xl leading-snug italic text-[#3F0B16] sm:text-2xl">
                “{profile.manifestoQuote}”
              </blockquote>
            )}

            <p className="mt-6 max-w-2xl text-[15px] leading-[1.82] text-[#2B2623]">
              {profile.bioIntro}
            </p>

            {/* Razor-thin architectural stats ledger */}
            <dl className="mt-10 grid grid-cols-1 gap-x-12 border-t border-[#121012]/18 sm:grid-cols-2">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#121012]/12 py-3 text-[13px]"
                >
                  <dt className="text-[#59504A]">{item.label}</dt>
                  <dd className="text-right font-medium text-[#121012] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Quiet unboxed fields list */}
            {profile.fields && profile.fields.length > 0 && (
              <div className="mt-9">
                <p className="text-[11px] tracking-[0.2em] text-[#59504A]">
                  Lĩnh vực hoạt động
                </p>
                <p className="mt-2.5 max-w-2xl text-sm leading-loose text-[#121012]">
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
