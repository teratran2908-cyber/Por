import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Album } from '../types/portfolio';

interface LightboxModalProps {
  album: Album | null;
  index: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  album,
  index,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setZoomed(false);
  }, [index]);

  useEffect(() => {
    if (!album || index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % album.media.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + album.media.length) % album.media.length);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [album, index, onChangeIndex, onClose]);

  if (!album || index === null || !album.media[index]) return null;

  const current = album.media[index];
  const total = album.media.length;

  const handlePrev = () => onChangeIndex((index - 1 + total) % total);
  const handleNext = () => onChangeIndex((index + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-[90] flex flex-col bg-[#0D0C0B]/97 text-[#FAF8F5]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between gap-4 border-b border-white/10 px-5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3 text-xs">
            <span className="font-editorial truncate text-lg text-[#FAF8F5]">
              {album.title}
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="text-white/65 tabular-nums whitespace-nowrap">
              {index + 1} / {total}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {current.type !== 'video' && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Thu nhỏ ảnh' : 'Phóng to ảnh'}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-white"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <ZoomIn className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem ảnh"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Main media viewport */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
          {total > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>
          )}

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              if (current.type !== 'video') setZoomed((z) => !z);
            }}
            className={`max-h-[76vh] max-w-[90vw] ${
              current.type !== 'video'
                ? zoomed
                  ? 'cursor-zoom-out'
                  : 'cursor-zoom-in'
                : ''
            }`}
          >
            {current.type === 'video' ? (
              <video
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[76vh] max-w-[90vw] object-contain"
              />
            ) : (
              <img
                src={current.src}
                alt={current.caption ?? `${album.title} - Ảnh ${index + 1}`}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] max-w-[90vw] object-contain select-none"
                draggable={false}
              />
            )}
          </motion.div>

          {total > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Ảnh tiếp theo"
              className="absolute top-1/2 right-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/15 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>
          )}
        </div>

        {/* Bottom caption bar */}
        <div className="border-t border-white/10 px-5 py-4 text-center sm:px-8">
          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-white/75">
            {current.caption ?? `${album.title} — Khung hình ${index + 1}`}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
