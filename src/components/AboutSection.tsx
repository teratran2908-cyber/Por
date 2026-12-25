import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { ModelProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { SafeMedia } from './SafeMedia';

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
  const mainY = useTransform(scrollYProgress, [0, 1], [-22, 32]);
  const floatY = useTransform(scrollYProgress, [0, 1], [44, -44]);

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
      className="relative overflow-hidden bg-[#F2ECE3] py-24 text-[#141216] sm:py-28 lg:py-32"
    >
      {/* Dramatic cobalt architectural backing stripe on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 hidden h-[68%] w-[36%] bg-[#143092] lg:block"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Magazine portrait collage */}
          <div className="relative lg:col-span-5">
            <motion.div
              style={{ y: mainY }}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#DED5C9] shadow-2xl"
            >
              <SafeMedia
                src={profile.portraitImage}
                alt={`Chân dung ${profile.stageName}`}
                objectPosition="50% 18%"
              />
            </motion.div>

            <motion.div
              style={{ y: floatY }}
              className="absolute -right-4 -bottom-10 hidden w-[170px] overflow-hidden border-4 border-[#F2ECE3] bg-[#1638A8] shadow-xl sm:block lg:-right-12 lg:w-[200px]"
            >
              <div className="aspect-[3/4]">
                <SafeMedia
                  src={profile.secondaryPortrait}
                  alt={`Tera Trần trong Việt phục`}
                  objectPosition="50% 18%"
                />
              </div>
            </motion.div>
          </div>

          {/* Open Magazine Feature Profile */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.72 }}
            className="lg:col-span-7 lg:pl-8"
          >
            <p className="text-xs tracking-[0.22em] text-[#8C1830]">
              Về tôi · Chân dung tạp chí
            </p>
            <h2 className="font-display mt-3 text-[clamp(3rem,6vw,5rem)] leading-[0.94] font-semibold text-[#141216]">
              {profile.stageName}
              <span className="mt-1 block font-editorial text-2xl font-normal italic text-[#143092] sm:text-3xl">
                {profile.fullName} · {profile.location}
              </span>
            </h2>

            {profile.manifestoQuote && (
              <blockquote className="font-editorial mt-7 text-2xl leading-snug italic text-[#4A0C19] sm:text-[1.75rem]">
                “{profile.manifestoQuote}”
              </blockquote>
            )}

            <p className="mt-6 max-w-2xl text-[15px] leading-[1.78] text-[#2B252B]">
              {profile.bioIntro}
            </p>

            {/* Clean tabular model stats */}
            <dl className="mt-10 grid grid-cols-1 gap-x-10 border-t border-[#141216]/15 pt-4 sm:grid-cols-2">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#141216]/12 py-3 text-[13px]"
                >
                  <dt className="text-[#5C535A]">{item.label}</dt>
                  <dd className="text-right font-medium text-[#141216] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Fields list as quiet editorial prose with slash separators (zero pills) */}
            {profile.fields && profile.fields.length > 0 && (
              <div className="mt-8">
                <p className="text-xs tracking-[0.18em] text-[#5C535A]">
                  Lĩnh vực hoạt động
                </p>
                <p className="mt-2.5 text-sm leading-loose text-[#141216]">
                  {profile.fields.map((field, idx) => (
                    <span key={field}>
                      <span>{field}</span>
                      {idx < profile.fields!.length - 1 && (
                        <span aria-hidden="true" className="mx-2.5 text-[#8C1830]">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <MagneticButton
                onClick={onBook}
                className="cursor-pointer bg-[#143092] px-7 py-3.5 text-xs font-medium tracking-wide text-[#F4F1EC] whitespace-nowrap shrink-0 transition-colors hover:bg-[#8C1830]"
              >
                Liên hệ hợp tác
              </MagneticButton>
              <a
                href="./Tera-Tran-CV-Comp-Card.pdf"
                download="Tera-Tran-CV-Comp-Card.pdf"
                className="inline-flex items-center gap-2 border border-[#141216]/30 px-6 py-3.5 text-xs font-medium tracking-wide text-[#141216] whitespace-nowrap shrink-0 transition-colors hover:border-[#8C1830] hover:text-[#8C1830]"
              >
                Tải CV / Comp Card (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
