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
    damping: 28,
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
            ? 'border-b border-[#F2EDE4]/14 bg-[#070709]/92 text-[#F2EDE4] backdrop-blur-xl'
            : 'border-b border-[#F2EDE4]/10 bg-[#070709]/55 text-[#F2EDE4] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-14">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('trang-chu')}
            className="font-display cursor-pointer text-[1.45rem] font-medium italic tracking-tight text-[#F2EDE4] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
          >
            Tera Trần
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-8 text-[13px] font-normal tracking-[0.04em] md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="group relative cursor-pointer py-1 text-[#C9CDD6] whitespace-nowrap shrink-0 transition-colors hover:text-[#F2EDE4]"
              >
                {item.label}
                <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#D4BE98] transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('lien-he')}
              className="hidden cursor-pointer border border-[#D4BE98]/65 bg-transparent px-5 py-2 text-xs font-medium tracking-[0.08em] text-[#F2EDE4] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F2EDE4] hover:text-[#070709] sm:inline-flex"
            >
              Đặt lịch
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#F2EDE4] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Hairline champagne-chrome reading progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-px w-full origin-left bg-gradient-to-r from-[#5A0D1F] via-[#D4BE98] to-[#C9CDD6]"
        />
      </header>

      {/* Full-screen obsidian editorial mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="film-grain fixed inset-0 z-40 flex flex-col justify-between bg-[#070709] px-6 pt-24 pb-10 text-[#F2EDE4] md:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#F2EDE4]/12 border-y border-[#F2EDE4]/12">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  onClick={() => handleLinkClick(item.id)}
                  className="font-display flex cursor-pointer items-baseline justify-between py-5 text-left text-4xl font-normal italic text-[#F2EDE4]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs font-medium tracking-[0.2em] not-italic text-[#D4BE98] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleLinkClick('lien-he')}
                className="w-full cursor-pointer border border-[#D4BE98] bg-[#F2EDE4] px-6 py-3.5 text-xs font-medium tracking-[0.1em] text-[#070709]"
              >
                Đặt lịch hợp tác
              </button>
              <p className="text-center text-xs tracking-[0.18em] text-[#C9CDD6]/60">
                Hà Nội · Ấn phẩm ảnh Tera Trần
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
