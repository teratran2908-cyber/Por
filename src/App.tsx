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
import { BlossomFlower, FloatingPetalsLayer } from './components/ScrapbookOrnaments';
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
      <div className="min-h-screen bg-[#FBF1F0] text-[#2A1522]">
        <IntroCurtain />
        <FloatingPetalsLayer />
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
          />

          <ContactBookingSection
            profile={profile}
            inquiries={inquiries}
            onInquiriesChange={setInquiries}
          />
        </main>

        {/* Warm pastel scrapbook footer */}
        <footer className="paper-texture relative bg-[#FBF1F0] px-5 py-10 text-[#5C1024] sm:px-8 lg:px-14">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 border-t border-dashed border-[#A1182F]/25 pt-8 text-xs sm:flex-row">
            <div className="flex items-center gap-2.5">
              <BlossomFlower
                petalColor="#DF9CB0"
                centerColor="#E3C28A"
                className="h-7 w-7"
              />
              <p className="font-display text-2xl italic text-[#A1182F]">
                {profile.stageName}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
              <button
                type="button"
                onClick={() => handleNavigate('trang-chu')}
                className="cursor-pointer transition-colors hover:text-[#1D3FA8]"
              >
                Trang chủ
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('bo-anh')}
                className="cursor-pointer transition-colors hover:text-[#1D3FA8]"
              >
                Bộ ảnh
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('ve-toi')}
                className="cursor-pointer transition-colors hover:text-[#1D3FA8]"
              >
                Về tôi
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('lien-he')}
                className="cursor-pointer transition-colors hover:text-[#1D3FA8]"
              >
                Liên hệ
              </button>
            </div>
            <p className="text-[#7A5161] tabular-nums">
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
