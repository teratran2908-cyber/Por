import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AlbumDetailModal } from './components/AlbumDetailModal';
import { AlbumGallery } from './components/AlbumGallery';
import { AmbientMusicControl } from './components/AmbientMusicControl';
import { ContactBookingSection } from './components/ContactBookingSection';
import { EditorialCursor } from './components/EditorialCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { LightboxModal } from './components/LightboxModal';
import { StudioManagerModal } from './components/StudioManagerModal';
import type { Album, BookingInquiry, ModelProfile } from './types/portfolio';
import {
  loadAlbums,
  loadInquiries,
  loadProfile,
  resetAlbumsStorage,
  saveAlbums,
} from './utils/storage';

export default function App() {
  const [albums, setAlbums] = useState<Album[]>(() => loadAlbums());
  const [profile] = useState<ModelProfile>(() => loadProfile());
  const [inquiries, setInquiries] = useState<BookingInquiry[]>(() =>
    loadInquiries()
  );

  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    album: Album;
    index: number;
  } | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const [cursorState, setCursorState] = useState<{
    label: string | null;
    color: string | null;
  }>({ label: null, color: null });

  const handleCursor = (label: string | null, color?: string | null) => {
    setCursorState({ label, color: color ?? null });
  };

  const handleUpdateAlbums = (next: Album[]) => {
    setAlbums(next);
    saveAlbums(next);
    if (selectedAlbum) {
      const refreshed = next.find((a) => a.id === selectedAlbum.id) ?? null;
      setSelectedAlbum(refreshed);
    }
  };

  const handleResetDefaults = () => {
    const fresh = resetAlbumsStorage();
    setAlbums(fresh);
  };

  const handleNavigate = (sectionId: string) => {
    setSelectedAlbum(null);
    setLightboxState(null);
    setManagerOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxState) {
        setLightboxState(null);
      } else if (managerOpen) {
        setManagerOpen(false);
      } else if (selectedAlbum) {
        setSelectedAlbum(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, managerOpen, selectedAlbum]);

  const sortedAlbums = [...albums].sort((a, b) => a.order - b.order);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070709] text-[#F2EDE4]">
        <IntroCurtain />
        <EditorialCursor label={cursorState.label} color={cursorState.color} />

        <Header onNavigate={handleNavigate} />

        <main>
          <HeroSection
            profile={profile}
            featuredAlbums={sortedAlbums}
            onExplore={() => handleNavigate('bo-anh')}
            onBook={() => handleNavigate('lien-he')}
            onOpenAlbum={(album) => {
              handleCursor(null);
              setSelectedAlbum(album);
            }}
            onCursorLabel={handleCursor}
          />

          <AlbumGallery
            albums={sortedAlbums}
            onSelectAlbum={(album) => {
              handleCursor(null);
              setSelectedAlbum(album);
            }}
            onOpenManager={() => setManagerOpen(true)}
            onCursorLabel={handleCursor}
          />

          <AboutSection
            profile={profile}
            onBook={() => handleNavigate('lien-he')}
            onOpenAlbumById={(albumId) => {
              const target = sortedAlbums.find((a) => a.id === albumId);
              if (target) {
                handleCursor(null);
                setSelectedAlbum(target);
              }
            }}
          />

          <ContactBookingSection
            profile={profile}
            inquiries={inquiries}
            onInquiriesChange={setInquiries}
          />
        </main>

        {/* Minimalist luxury editorial footer */}
        <footer className="border-t border-[#F2EDE4]/12 bg-[#070709] px-5 py-10 text-[#C9CDD6]/65 sm:px-8 lg:px-14">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 text-xs sm:flex-row">
            <p className="font-display text-xl italic text-[#F2EDE4]">
              {profile.stageName}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-7 tracking-[0.06em]">
              <button
                type="button"
                onClick={() => handleNavigate('trang-chu')}
                className="cursor-pointer transition-colors hover:text-[#D4BE98]"
              >
                Trang chủ
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('bo-anh')}
                className="cursor-pointer transition-colors hover:text-[#D4BE98]"
              >
                Bộ ảnh
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('ve-toi')}
                className="cursor-pointer transition-colors hover:text-[#D4BE98]"
              >
                Về tôi
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('lien-he')}
                className="cursor-pointer transition-colors hover:text-[#D4BE98]"
              >
                Liên hệ
              </button>
            </div>
            <p className="tabular-nums">
              © {new Date().getFullYear()} {profile.fullName}
            </p>
          </div>
        </footer>

        <AmbientMusicControl />

        <AlbumDetailModal
          album={selectedAlbum}
          allAlbums={sortedAlbums}
          onClose={() => {
            handleCursor(null);
            setSelectedAlbum(null);
          }}
          onSelectAlbum={(album) => {
            handleCursor(null);
            setSelectedAlbum(album);
          }}
          onOpenLightbox={(album, index) => {
            handleCursor(null);
            setLightboxState({ album, index });
          }}
          onCursorLabel={handleCursor}
        />

        <LightboxModal
          album={lightboxState?.album ?? null}
          index={lightboxState?.index ?? null}
          onChangeIndex={(nextIndex) => {
            if (lightboxState) {
              setLightboxState({ ...lightboxState, index: nextIndex });
            }
          }}
          onClose={() => setLightboxState(null)}
        />

        <StudioManagerModal
          open={managerOpen}
          albums={sortedAlbums}
          profile={profile}
          onClose={() => setManagerOpen(false)}
          onUpdateAlbums={handleUpdateAlbums}
          onResetDefaults={handleResetDefaults}
        />
      </div>
    </MotionConfig>
  );
}
