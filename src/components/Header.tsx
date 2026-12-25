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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
            ? 'border-b border-[#A1182F]/15 bg-[#FFF8F2]/92 text-[#2A1522] shadow-sm backdrop-blur-md'
            : 'border-b border-[#A1182F]/10 bg-[#FBF1F0]/75 text-[#2A1522] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('trang-chu')}
            className="font-display cursor-pointer text-2xl font-bold italic tracking-tight text-[#5C1024] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
          >
            Tera Trần
          </button>

          {/* Zone 2: 4 clean single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-8 text-[13px] font-medium md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="group relative cursor-pointer py-1 text-[#2A1522]/85 whitespace-nowrap shrink-0 transition-colors hover:text-[#A1182F]"
              >
                {item.label}
                <span className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#A1182F] via-[#BFA2E8] to-[#1D3FA8] transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('lien-he')}
              className="hidden cursor-pointer border border-[#5C1024]/25 bg-[#A1182F] px-5 py-2 text-xs font-medium tracking-wide text-[#FFF8EC] whitespace-nowrap shrink-0 shadow-sm transition-colors duration-200 hover:bg-[#1D3FA8] sm:inline-flex"
            >
              Đặt lịch
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#5C1024] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.7} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>

        {/* Pastel-cherry-cobalt scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[3px] w-full origin-left bg-gradient-to-r from-[#F1A8BE] via-[#A1182F] to-[#1D3FA8]"
        />
      </header>

      {/* Mobile full-screen scrapbook menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="journal-dots fixed inset-0 z-40 flex flex-col justify-between bg-[#FBEAF0] px-6 pt-24 pb-10 text-[#2A1522] md:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#A1182F]/15">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  onClick={() => handleLinkClick(item.id)}
                  className="font-display flex cursor-pointer items-baseline justify-between py-5 text-left text-4xl font-semibold italic text-[#5C1024]"
                >
                  <span>{item.label}</span>
                  <span className="font-script text-2xl not-italic text-[#A1182F]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleLinkClick('lien-he')}
                className="w-full cursor-pointer bg-[#A1182F] px-6 py-3.5 text-sm font-medium text-[#FFF8EC]"
              >
                Đặt lịch hợp tác
              </button>
              <p className="font-script text-center text-xl text-[#5C1024]/75">
                Hà Nội · Thế giới ảnh Tera Trần
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
