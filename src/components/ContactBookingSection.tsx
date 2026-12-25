import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { COLLABORATION_TYPES } from '../data/portfolioData';
import type { BookingInquiry, ModelProfile } from '../types/portfolio';
import { saveInquiry } from '../utils/storage';
import { MagneticButton } from './MagneticButton';
import {
  BlossomFlower,
  CircularStampText,
  HandDrawnSwirl,
  SparkleCluster,
  TornPaperDivider,
  WashiTape,
  WaxSeal,
} from './ScrapbookOrnaments';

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
      className="dark-grain relative overflow-hidden bg-[#5A0F24] pt-20 text-[#FFF8EC] sm:pt-24 lg:pt-28"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 55% at 12% 20%, rgba(198,40,73,0.45), transparent 65%), radial-gradient(ellipse 55% 55% at 88% 75%, rgba(122,63,168,0.42), transparent 68%), linear-gradient(150deg, #5A0F24 0%, #3A1030 58%, #22102B 100%)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial booking column */}
          <div className="relative flex flex-col justify-between lg:col-span-5">
            <div>
              <SparkleCluster
                color="#FAEBC0"
                className="pointer-events-none absolute -top-7 -left-6 hidden h-12 w-12 sm:block"
              />
              <p className="font-script text-2xl text-[#F4B6C7] sm:text-3xl">
                Thư mời hợp tác &amp; Đặt lịch
              </p>
              <h2 className="font-display mt-1 text-[clamp(2.8rem,5.6vw,4.6rem)] leading-[0.98] font-semibold">
                <span>Cùng viết tiếp </span>
                <span className="italic font-normal text-[#FAEBC0]">
                  câu chuyện mới
                </span>
              </h2>
              <HandDrawnSwirl color="#F4B6C7" className="mt-2 h-6 w-48" />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#FCEEF2]/85">
                Nhận lời mời chụp ảnh lookbook, editorial, chân dung nghệ thuật,
                Việt phục, quảng cáo thương mại và các dự án sáng tạo tại Hà Nội
                hoặc di chuyển theo lịch trình.
              </p>

              <div className="mt-9 divide-y divide-dashed divide-[#FAEBC0]/25 border-y border-dashed border-[#FAEBC0]/25 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#FAEBC0]"
                      strokeWidth={1.7}
                    />
                    <span className="truncate text-[#FFF8EC]">{profile.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#FAEBC0] transition-colors hover:text-white shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#FAEBC0]"
                    strokeWidth={1.7}
                  />
                  <span className="tabular-nums text-[#FFF8EC]">
                    {profile.phone}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-xs">
                  <a
                    href="https://github.com/teratran2908-cyber/portfolio"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#FAEBC0]/65 pb-0.5 text-[#FFF8EC] transition-colors hover:border-white"
                  >
                    GitHub Repository
                  </a>
                  <a
                    href="https://teratran2908-cyber.github.io/portfolio/"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#FAEBC0]/65 pb-0.5 text-[#FFF8EC] transition-colors hover:border-white"
                  >
                    Portfolio trực tuyến
                  </a>
                  <a
                    href="./Tera-Tran-CV-Comp-Card.pdf"
                    download="Tera-Tran-CV-Comp-Card.pdf"
                    className="border-b border-[#FAEBC0]/65 pb-0.5 text-[#FAEBC0] transition-colors hover:text-white"
                  >
                    Tải CV (PDF)
                  </a>
                </div>
              </div>

              {/* Social links — honest labels */}
              <div className="mt-8">
                <p className="font-script text-xl text-[#F4B6C7]">Kênh kết nối</p>
                <div className="mt-2 divide-y divide-dashed divide-white/15">
                  {profile.socialLinks.map((social) => (
                    <div
                      key={social.label}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <span className="text-[#FFF8EC]/90">{social.label}</span>
                      {social.url ? (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-[#FAEBC0]/60 pb-0.5 text-xs text-[#FAEBC0] hover:border-white"
                        >
                          Mở liên kết
                        </a>
                      ) : (
                        <span className="text-xs text-[#FCEEF2]/60">
                          {social.statusLabel ?? 'Đang cập nhật liên kết'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <blockquote className="font-editorial mt-10 text-2xl leading-snug italic text-[#FAEBC0] sm:text-3xl">
              “{profile.closingQuote}”
            </blockquote>
          </div>

          {/* Right column: Romantic wax-sealed airmail postcard form */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 0.8 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0.5 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="paper-texture relative bg-[#FFFAF2] p-6 text-[#2A1522] shadow-[0_28px_60px_-18px_rgba(0,0,0,0.55)] sm:p-9 lg:col-span-7 lg:p-11"
            style={{
              outline: '2px dashed rgba(161, 24, 47, 0.35)',
              outlineOffset: '-10px',
            }}
          >
            {/* Washi tape, postage stamp & wax seal decorations */}
            <WashiTape
              color="rgba(244, 182, 199, 0.85)"
              pattern="stripe"
              rotate={-6}
              className="absolute -top-3 left-10 z-20"
            />
            <WaxSeal
              label="TT"
              color="#8C1830"
              textColor="#FAEBC0"
              className="absolute -top-7 right-6 z-20 h-16 w-16 sm:h-20 sm:w-20"
            />
            <CircularStampText
              id="postcard-stamp"
              text="HÀ NỘI • AIRMAIL • BOOKING • "
              color="#1D3FA8"
              className="pointer-events-none absolute -right-5 -bottom-6 hidden h-24 w-24 opacity-65 sm:block"
            />
            <BlossomFlower
              petalColor="#F9DFE6"
              centerColor="#E3C28A"
              className="pointer-events-none absolute -bottom-5 -left-5 h-12 w-12"
            />

            <div className="pr-14 sm:pr-20">
              <p className="font-script text-2xl text-[#A1182F]">Bưu thiếp đặt lịch</p>
              <h3 className="font-display text-3xl font-semibold italic text-[#2A1522]">
                Gửi lời mời chụp ảnh
              </h3>
              <p className="mt-1 text-xs text-[#7A5161]">
                Chia sẻ vài thông tin để Tera Trần phản hồi sớm nhất.
              </p>
            </div>

            {submitted && (
              <div className="mt-6 border border-dashed border-[#A1182F]/50 bg-[#F9DFE6]/55 p-5 text-sm">
                <p className="font-semibold text-[#5C1024]">
                  Đã ghi nhận lời mời hợp tác từ {submitted.contactName}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C1024]/85">
                  Yêu cầu đã được lưu vào trình duyệt. Bạn có thể mở ứng dụng
                  email để gửi trực tiếp nội dung này.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#A1182F] px-5 py-2 text-xs font-medium text-[#FFF8EC] hover:bg-[#1D3FA8]"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span>Gửi qua email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="cursor-pointer border-b border-[#5C1024]/60 pb-0.5 text-xs text-[#5C1024] hover:opacity-75"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="relative z-10 mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                    Tên người liên hệ *
                  </span>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full border-b-2 border-[#A1182F]/30 bg-white/70 px-3.5 py-2.5 text-sm text-[#2A1522] placeholder:text-[#9A7482] focus:border-[#A1182F] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                    Thương hiệu / đơn vị
                  </span>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Tên thương hiệu, studio hoặc tạp chí"
                    className="w-full border-b-2 border-[#A1182F]/30 bg-white/70 px-3.5 py-2.5 text-sm text-[#2A1522] placeholder:text-[#9A7482] focus:border-[#A1182F] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                    Email hoặc số điện thoại *
                  </span>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="email@example.com hoặc 09xx..."
                    className="w-full border-b-2 border-[#A1182F]/30 bg-white/70 px-3.5 py-2.5 text-sm text-[#2A1522] placeholder:text-[#9A7482] focus:border-[#A1182F] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                    Ngày dự kiến thực hiện
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border-b-2 border-[#A1182F]/30 bg-white/70 px-3.5 py-2.5 text-sm text-[#2A1522] tabular-nums focus:border-[#A1182F] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                  Loại hình hợp tác
                </span>
                <select
                  value={collaborationType}
                  onChange={(e) => setCollaborationType(e.target.value)}
                  className="w-full border-b-2 border-[#A1182F]/30 bg-white/85 px-3.5 py-2.5 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                >
                  {COLLABORATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-[#5C1024]">
                  Mô tả dự án *
                </span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Chia sẻ ngắn gọn về concept, địa điểm, thời lượng buổi chụp và yêu cầu hình ảnh..."
                  className="w-full resize-none border-b-2 border-[#A1182F]/30 bg-white/70 px-3.5 py-2.5 text-sm text-[#2A1522] placeholder:text-[#9A7482] focus:border-[#A1182F] focus:outline-none"
                />
              </label>

              {error && (
                <p className="text-xs font-medium text-[#A1182F]" role="alert">
                  {error}
                </p>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A1182F] to-[#1D3FA8] px-7 py-3.5 text-sm font-medium text-[#FFF8EC] shadow-[0_12px_28px_rgba(161,24,47,0.3)] transition-all hover:brightness-110 sm:w-auto sm:min-w-[230px]"
              >
                <Send className="h-4 w-4" strokeWidth={1.7} />
                <span>Gửi bưu thiếp hợp tác</span>
              </MagneticButton>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-7 border-t border-dashed border-[#A1182F]/25 pt-4">
                <p className="text-xs text-[#7A5161] tabular-nums">
                  Đã lưu {inquiries.length} yêu cầu gần đây trên thiết bị này
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Torn paper transition into warm pastel footer */}
      <TornPaperDivider fill="#FBF1F0" className="-mb-px" />
    </section>
  );
}
