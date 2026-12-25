import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { COLLABORATION_TYPES } from '../data/portfolioData';
import type { BookingInquiry, ModelProfile } from '../types/portfolio';
import { saveInquiry } from '../utils/storage';
import { MagneticButton } from './MagneticButton';
import {
  ArchitecturalGridOverlay,
  CircularEditionSeal,
  EditorialCornerBrackets,
  EditorialRule,
  PointerDrift,
  RegistrationMark,
  SculpturalSphere3D,
} from './EditorialMotifs';

interface ContactBookingSectionProps {
  profile: ModelProfile;
  inquiries: BookingInquiry[];
  onInquiriesChange: (items: BookingInquiry[]) => void;
}

export function ContactBookingSection({
  profile,
  inquiries,
  onInquiriesChange,
}: ContactBookingSectionProps) {
  const [contactName, setContactName] = useState('');
  const [brand, setBrand] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [collaborationType, setCollaborationType] = useState(
    COLLABORATION_TYPES[0]
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<BookingInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactInfo.trim() || !description.trim()) {
      setError(
        'Vui lòng nhập đầy đủ Tên người liên hệ, Email hoặc số điện thoại, và Mô tả dự án.'
      );
      return;
    }

    setError(null);
    const inquiry: BookingInquiry = {
      id: `bk-${Date.now()}`,
      createdAt: new Date().toLocaleString('vi-VN'),
      contactName: contactName.trim(),
      brand: brand.trim() || 'Cá nhân',
      contactInfo: contactInfo.trim(),
      collaborationType,
      preferredDate: preferredDate || 'Chưa cố định',
      description: description.trim(),
    };

    const updated = saveInquiry(inquiry);
    onInquiriesChange(updated);
    setSubmitted(inquiry);
    setContactName('');
    setBrand('');
    setContactInfo('');
    setPreferredDate('');
    setDescription('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // noop
    }
  };

  const buildMailtoHref = (item: BookingInquiry) => {
    const subject = encodeURIComponent(
      `[Booking] ${item.collaborationType} — ${item.brand}`
    );
    const body = encodeURIComponent(
      `Người liên hệ: ${item.contactName}\nThương hiệu / Đơn vị: ${item.brand}\nEmail / SĐT: ${item.contactInfo}\nLoại hình hợp tác: ${item.collaborationType}\nNgày dự kiến: ${item.preferredDate}\n\nMô tả dự án:\n${item.description}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="lien-he"
      className="film-grain relative overflow-x-clip bg-[#070709] py-24 text-[#F2EDE4] sm:py-28 lg:py-32"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 56% 52% at 14% 24%, rgba(90, 13, 31, 0.46), transparent 66%), radial-gradient(ellipse 48% 50% at 88% 76%, rgba(14, 35, 104, 0.34), transparent 66%), linear-gradient(155deg, #1E070D 0%, #0A090D 56%, #070709 100%)',
      }}
    >
      <ArchitecturalGridOverlay tone="dark" />

      {/* Subtle sculptural orb strictly behind lower-left margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 z-0 hidden opacity-25 lg:block"
      >
        <PointerDrift strength={12}>
          <SculpturalSphere3D id="contact-orb" tone="burgundy" className="h-64 w-64" />
        </PointerDrift>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Clean Section Heading Band with Seal in its own dedicated slot */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#F2EDE4]/14 pb-8">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#D4BE98]">
              <RegistrationMark className="h-3.5 w-3.5" />
              <span>Liên hệ &amp; Booking</span>
            </div>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.98] font-medium">
              <span className="text-[#F2EDE4]">Cùng kiến tạo </span>
              <span className="text-chrome font-normal italic">dấu ấn mới</span>
            </h2>
          </div>
          <CircularEditionSeal
            id="booking-header-seal"
            text="BOOKING • HANOI • TERA TRẦN • "
            color="#D4BE98"
            className="hidden h-20 w-20 opacity-65 sm:block"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial contact column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="max-w-md text-sm leading-[1.8] text-[#C9CDD6]/82">
                Nhận lời mời chụp ảnh lookbook, editorial, chân dung nghệ thuật,
                Việt phục, quảng cáo thương mại và các chiến dịch sáng tạo tại
                Hà Nội hoặc di chuyển theo lịch trình.
              </p>

              <div className="mt-9 divide-y divide-[#F2EDE4]/14 border-y border-[#F2EDE4]/14 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#D4BE98]"
                      strokeWidth={1.6}
                    />
                    <span className="truncate text-[#F2EDE4]">{profile.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#D4BE98] transition-colors hover:text-[#F2EDE4] shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D4BE98]"
                    strokeWidth={1.6}
                  />
                  <span className="tabular-nums text-[#F2EDE4]">
                    {profile.phone}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-xs tracking-[0.04em]">
                  <a
                    href="https://github.com/teratran2908-cyber/portfolio"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#D4BE98]/55 pb-0.5 text-[#F2EDE4] transition-colors hover:border-[#F2EDE4]"
                  >
                    GitHub Repository
                  </a>
                  <a
                    href="https://teratran2908-cyber.github.io/portfolio/"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#D4BE98]/55 pb-0.5 text-[#F2EDE4] transition-colors hover:border-[#F2EDE4]"
                  >
                    Portfolio trực tuyến
                  </a>
                  <a
                    href="./Tera-Tran-CV-Comp-Card.pdf"
                    download="Tera-Tran-CV-Comp-Card.pdf"
                    className="border-b border-[#D4BE98]/55 pb-0.5 text-[#D4BE98] transition-colors hover:text-[#F2EDE4]"
                  >
                    Tải CV (PDF)
                  </a>
                </div>
              </div>

              <div className="mt-9">
                <p className="text-[11px] tracking-[0.2em] text-[#D4BE98]">
                  Mạng xã hội
                </p>
                <div className="mt-3 divide-y divide-[#F2EDE4]/10">
                  {profile.socialLinks.map((social) => (
                    <div
                      key={social.label}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <span className="text-[#F2EDE4]/90">{social.label}</span>
                      {social.url ? (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-[#D4BE98]/55 pb-0.5 text-xs text-[#D4BE98] hover:text-[#F2EDE4]"
                        >
                          Mở liên kết
                        </a>
                      ) : (
                        <span className="text-xs text-[#C9CDD6]/55">
                          {social.statusLabel ?? 'Đang cập nhật liên kết'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <EditorialRule color="rgba(212, 190, 152, 0.3)" className="my-8 max-w-xs" />
            <blockquote className="font-editorial text-2xl leading-snug italic text-[#D8CFC0]">
              “{profile.closingQuote}”
            </blockquote>
          </div>

          {/* Right column: Unobstructed Dark Glass Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="relative border border-[#F2EDE4]/16 bg-[#0E0D11]/88 p-6 backdrop-blur-xl sm:p-9 lg:col-span-7 lg:p-11"
          >
            <EditorialCornerBrackets color="rgba(212, 190, 152, 0.45)" />

            <h3 className="font-display text-3xl font-normal italic text-[#F2EDE4]">
              Gửi yêu cầu đặt lịch chụp
            </h3>
            <p className="mt-1.5 text-xs text-[#C9CDD6]/65">
              Vui lòng cung cấp thông tin cơ bản để Tera Trần phản hồi sớm nhất.
            </p>

            {submitted && (
              <div className="mt-6 border border-[#D4BE98]/45 bg-[#5A0D1F]/30 p-5 text-sm">
                <p className="font-medium text-[#F2EDE4]">
                  Đã ghi nhận lời mời hợp tác từ {submitted.contactName}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8CFC0]/85">
                  Yêu cầu đã được lưu vào trình duyệt. Bạn có thể mở email để
                  gửi trực tiếp nội dung này.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 bg-[#F2EDE4] px-4 py-2 text-xs font-medium text-[#070709] hover:bg-[#D4BE98]"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Gửi qua email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="cursor-pointer border-b border-[#F2EDE4]/50 pb-0.5 text-xs text-[#F2EDE4]/85 hover:text-[#F2EDE4]"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                    Tên người liên hệ *
                  </span>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full border border-[#F2EDE4]/16 bg-[#070709]/80 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#C9CDD6]/35 focus:border-[#D4BE98] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                    Thương hiệu / đơn vị
                  </span>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Tên thương hiệu, studio hoặc tạp chí"
                    className="w-full border border-[#F2EDE4]/16 bg-[#070709]/80 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#C9CDD6]/35 focus:border-[#D4BE98] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                    Email hoặc số điện thoại *
                  </span>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="email@example.com hoặc 09xx..."
                    className="w-full border border-[#F2EDE4]/16 bg-[#070709]/80 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#C9CDD6]/35 focus:border-[#D4BE98] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                    Ngày dự kiến thực hiện
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-[#F2EDE4]/16 bg-[#070709]/80 px-4 py-3 text-sm text-[#F2EDE4] tabular-nums focus:border-[#D4BE98] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                  Loại hình hợp tác
                </span>
                <select
                  value={collaborationType}
                  onChange={(e) => setCollaborationType(e.target.value)}
                  className="w-full border border-[#F2EDE4]/16 bg-[#070709] px-4 py-3 text-sm text-[#F2EDE4] focus:border-[#D4BE98] focus:outline-none"
                >
                  {COLLABORATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] tracking-[0.12em] text-[#C9CDD6]/80">
                  Mô tả dự án *
                </span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Chia sẻ ngắn gọn về concept, địa điểm, thời lượng buổi chụp và yêu cầu hình ảnh..."
                  className="w-full resize-none border border-[#F2EDE4]/16 bg-[#070709]/80 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#C9CDD6]/35 focus:border-[#D4BE98] focus:outline-none"
                />
              </label>

              {error && (
                <p className="text-xs text-[#D4BE98]" role="alert">
                  {error}
                </p>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 border border-[#F2EDE4] bg-[#F2EDE4] px-7 py-3.5 text-xs font-medium tracking-[0.1em] text-[#070709] transition-colors hover:border-[#D4BE98] hover:bg-[#D4BE98] sm:w-auto sm:min-w-[230px]"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Gửi yêu cầu hợp tác</span>
              </MagneticButton>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-8 border-t border-[#F2EDE4]/12 pt-5">
                <p className="text-xs text-[#C9CDD6]/60 tabular-nums">
                  Đã lưu {inquiries.length} yêu cầu gần đây trên thiết bị này
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
