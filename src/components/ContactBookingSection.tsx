import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { COLLABORATION_TYPES } from '../data/portfolioData';
import type { BookingInquiry, ModelProfile } from '../types/portfolio';
import { saveInquiry } from '../utils/storage';
import { MagneticButton } from './MagneticButton';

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
      className="film-grain relative overflow-hidden bg-[#3B0B17] py-24 text-[#FBF4F2] sm:py-28 lg:py-32"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 65% 55% at 15% 22%, rgba(140, 24, 48, 0.65), transparent 65%), radial-gradient(ellipse 55% 55% at 88% 78%, rgba(52, 24, 70, 0.65), transparent 65%), linear-gradient(150deg, #3D0B17 0%, #240A18 60%, #110912 100%)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial booking column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#EBBFCF]">
                Liên hệ &amp; Booking
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.8rem,5.8vw,4.8rem)] leading-[0.98] font-semibold">
                <span className="text-[#FBF4F2]">Cùng tạo nên </span>
                <span className="text-chrome italic font-normal">
                  dấu ấn mới
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#EED7DC]/85">
                Nhận lời mời chụp ảnh lookbook, editorial, chân dung nghệ thuật,
                quảng cáo thương mại và các dự án sáng tạo tại Hà Nội hoặc di
                chuyển theo lịch trình.
              </p>

              <div className="mt-10 divide-y divide-white/15 border-y border-white/15 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#EBBFCF]"
                      strokeWidth={1.6}
                    />
                    <span className="truncate text-white">{profile.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#EBBFCF] transition-colors hover:text-white shrink-0"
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
                    className="h-4 w-4 shrink-0 text-[#EBBFCF]"
                    strokeWidth={1.6}
                  />
                  <span className="tabular-nums text-white">
                    {profile.phone}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-xs">
                  <a
                    href="https://github.com/teratran2908-cyber/portfolio"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#EBBFCF]/60 pb-0.5 text-white transition-colors hover:border-white"
                  >
                    GitHub Repository
                  </a>
                  <a
                    href="https://teratran2908-cyber.github.io/portfolio/"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#EBBFCF]/60 pb-0.5 text-white transition-colors hover:border-white"
                  >
                    Portfolio trực tuyến
                  </a>
                  <a
                    href="./Tera-Tran-CV-Comp-Card.pdf"
                    download="Tera-Tran-CV-Comp-Card.pdf"
                    className="border-b border-[#EBBFCF]/60 pb-0.5 text-[#EBBFCF] transition-colors hover:text-white"
                  >
                    Tải CV (PDF)
                  </a>
                </div>
              </div>

              {/* Social links — honest labels */}
              <div className="mt-8">
                <p className="text-xs text-[#EBBFCF]/80">Mạng xã hội</p>
                <div className="mt-3 divide-y divide-white/12">
                  {profile.socialLinks.map((social) => (
                    <div
                      key={social.label}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <span className="text-white/90">{social.label}</span>
                      {social.url ? (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-[#EBBFCF]/60 pb-0.5 text-xs text-white hover:border-white"
                        >
                          Mở liên kết
                        </a>
                      ) : (
                        <span className="text-xs text-[#EED7DC]/55">
                          {social.statusLabel ?? 'Đang cập nhật liên kết'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <blockquote className="font-display mt-12 text-2xl leading-snug italic text-[#F7E7EC] sm:text-3xl">
              “{profile.closingQuote}”
            </blockquote>
          </div>

          {/* Right column: Elevated glass booking studio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="border border-white/20 bg-[#140B14]/70 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7 lg:p-10"
          >
            <h3 className="font-display text-3xl font-normal italic text-white">
              Gửi yêu cầu đặt lịch chụp
            </h3>
            <p className="mt-1.5 text-xs text-[#EED7DC]/70">
              Vui lòng điền thông tin cơ bản để Tera Trần phản hồi nhanh nhất.
            </p>

            {submitted && (
              <div className="mt-6 border border-[#EBBFCF]/50 bg-[#8C1830]/35 p-5 text-sm">
                <p className="font-medium text-white">
                  Đã ghi nhận lời mời hợp tác từ {submitted.contactName}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5E6EA]/85">
                  Yêu cầu đã được lưu vào trình duyệt. Bạn cũng có thể mở email
                  để gửi trực tiếp nội dung này.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 bg-[#F4F1EC] px-4 py-2 text-xs font-medium text-[#3B0B17] hover:bg-[#EBBFCF]"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Gửi qua email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="cursor-pointer border-b border-white/50 pb-0.5 text-xs text-white/85 hover:text-white"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs text-[#EED7DC]/80">
                    Tên người liên hệ *
                  </span>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full border border-white/18 bg-[#0E0810]/70 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EBBFCF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs text-[#EED7DC]/80">
                    Thương hiệu / đơn vị
                  </span>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Tên thương hiệu, studio hoặc tạp chí"
                    className="w-full border border-white/18 bg-[#0E0810]/70 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EBBFCF] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs text-[#EED7DC]/80">
                    Email hoặc số điện thoại *
                  </span>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="email@example.com hoặc 09xx..."
                    className="w-full border border-white/18 bg-[#0E0810]/70 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EBBFCF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs text-[#EED7DC]/80">
                    Ngày dự kiến thực hiện
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-white/18 bg-[#0E0810]/70 px-4 py-3 text-sm text-white tabular-nums focus:border-[#EBBFCF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs text-[#EED7DC]/80">
                  Loại hình hợp tác
                </span>
                <select
                  value={collaborationType}
                  onChange={(e) => setCollaborationType(e.target.value)}
                  className="w-full border border-white/18 bg-[#0E0810]/90 px-4 py-3 text-sm text-white focus:border-[#EBBFCF] focus:outline-none"
                >
                  {COLLABORATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs text-[#EED7DC]/80">
                  Mô tả dự án *
                </span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Chia sẻ ngắn gọn về concept, địa điểm, thời lượng buổi chụp và yêu cầu hình ảnh..."
                  className="w-full resize-none border border-white/18 bg-[#0E0810]/70 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EBBFCF] focus:outline-none"
                />
              </label>

              {error && (
                <p className="text-xs text-[#F5C6D1]" role="alert">
                  {error}
                </p>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-gradient-to-r from-[#8C1830] to-[#1638A8] px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(140,24,48,0.35)] transition-all hover:brightness-115 sm:w-auto sm:min-w-[230px]"
              >
                <Send className="h-4 w-4" strokeWidth={1.6} />
                <span>Gửi yêu cầu hợp tác</span>
              </MagneticButton>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-8 border-t border-white/12 pt-5">
                <p className="text-xs text-[#EED7DC]/60 tabular-nums">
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
