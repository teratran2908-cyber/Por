import type { Album, BookingInquiry, ModelProfile } from '../types/portfolio';
import { INITIAL_ALBUMS, INITIAL_PROFILE } from '../data/portfolioData';

const ALBUMS_KEY = 'tera_tran_albums_v5';
const PROFILE_KEY = 'tera_tran_profile_v4';
const INQUIRIES_KEY = 'tera_tran_inquiries_v1';

export function loadAlbums(): Album[] {
  try {
    const raw = localStorage.getItem(ALBUMS_KEY);
    if (!raw) return INITIAL_ALBUMS;
    const parsed = JSON.parse(raw) as Album[];
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_ALBUMS;
    return parsed
      .map((item, idx) => {
        const fallback =
          INITIAL_ALBUMS.find((a) => a.id === item.id) ??
          INITIAL_ALBUMS[idx % INITIAL_ALBUMS.length];
        return {
          ...fallback,
          ...item,
          chapter: item.chapter ?? fallback.chapter,
          category: item.category ?? fallback.category,
          palette: item.palette ?? fallback.palette,
          galleryStyle: item.galleryStyle ?? fallback.galleryStyle,
        };
      })
      .sort((a, b) => a.order - b.order);
  } catch {
    return INITIAL_ALBUMS;
  }
}

export function saveAlbums(albums: Album[]): void {
  try {
    localStorage.setItem(ALBUMS_KEY, JSON.stringify(albums));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetAlbumsStorage(): Album[] {
  try {
    localStorage.removeItem(ALBUMS_KEY);
  } catch {
    // noop
  }
  return INITIAL_ALBUMS;
}

export function loadProfile(): ModelProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return INITIAL_PROFILE;
    return { ...INITIAL_PROFILE, ...(JSON.parse(raw) as Partial<ModelProfile>) };
  } catch {
    return INITIAL_PROFILE;
  }
}

export function saveProfile(profile: ModelProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // noop
  }
}

export function loadInquiries(): BookingInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BookingInquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(inquiry: BookingInquiry): BookingInquiry[] {
  const existing = loadInquiries();
  const updated = [inquiry, ...existing].slice(0, 20);
  try {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
  } catch {
    // noop
  }
  return updated;
}

export function exportPortfolioJson(albums: Album[], profile: ModelProfile): void {
  const blob = new Blob([JSON.stringify({ profile, albums }, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tera-tran-portfolio-data.json';
  a.click();
  URL.revokeObjectURL(url);
}
