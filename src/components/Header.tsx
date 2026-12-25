import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'trang-chu', label: 'Trang chủ' },
  { id: 'bo-anh', label: 'Bộ ảnh' },
  { id: 've-toi', label: 'Về tôi' },
  { id: 'lien-he', label: 'Liên hệ' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/15 bg-[#0B0A0D]/85 text-[#F4F1EC] backdrop-blur-xl'
            : 'border-b border-white/10 bg-[#0B0A0D]/25 text-[#F4F1EC] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('trang-chu')}
            className="font-display cursor-pointer text-2xl font-semibold italic tracking-tight text-[#F4F1EC] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            Tera Trần
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-8 text-[13px] font-normal md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="group relative cursor-pointer py-1 text-[#F4F1EC]/85 whitespace-nowrap shrink-0 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#2852D6] via-[#D294A5] to-[#B81D35] transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('lien-he')}
              className="hidden cursor-pointer border border-[#D6DAE2]/50 bg-[#8C1830] px-5 py-2 text-xs font-medium tracking-wide text-[#F4F1EC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1638A8] sm:inline-flex"
            >
              Đặt lịch
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.6} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>

        {/* Live chromatic scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#1638A8] via-[#D294A5] to-[#B81D35]"
        />
      </header>

      {/* Mobile full-screen navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0A0D] px-6 pt-24 pb-10 text-[#F4F1EC] md:hidden"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 20%, rgba(22, 56, 168, 0.4), transparent 55%), radial-gradient(circle at 15% 85%, rgba(140, 24, 48, 0.45), transparent 55%)',
            }}
          >
            <nav className="flex flex-col divide-y divide-white/12">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                  onClick={() => handleLinkClick(item.id)}
                  className="font-display flex cursor-pointer items-baseline justify-between py-5 text-left text-4xl font-normal italic"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs not-italic text-[#D294A5] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleLinkClick('lien-he')}
                className="w-full cursor-pointer bg-[#8C1830] px-6 py-3.5 text-sm font-medium text-[#F4F1EC]"
              >
                Đặt lịch hợp tác
              </button>
              <p className="text-center text-xs text-white/55">
                Hà Nội, Việt Nam · Người mẫu ảnh tự do
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
