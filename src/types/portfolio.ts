export type MediaKind = 'image' | 'video' | 'gif' | 'webp';

export interface MediaItem {
  id: string;
  src: string;
  type: MediaKind;
  caption?: string;
  width?: number;
  height?: number;
  poster?: string;
}

export type AlbumChapterId =
  | 'fashion-editorial'
  | 'vietnamese-heritage'
  | 'dark-asian-editorial'
  | 'dreamy-artistic-portrait'
  | 'seasonal-editorial';

export type AlbumCategory =
  | 'Tất cả'
  | 'Fashion Editorial'
  | 'Vietnamese Heritage'
  | 'Dark Asian Editorial'
  | 'Dreamy & Artistic Portrait'
  | 'Seasonal Editorial';

export interface AlbumChapterMeta {
  id: AlbumChapterId;
  chapterNumber: string;
  category: Exclude<AlbumCategory, 'Tất cả'>;
  title: string;
  vietnameseLabel: string;
  intro: string;
  moodNote: string;
  paletteSwatches: string[];
  accentColor: string;
  bgColor: string;
  textColor: string;
  lightSurface?: boolean;
}

export type AlbumLayout = 'magazine' | 'fullbleed' | 'horizontal' | 'asymmetric';

export type AlbumTheme =
  | 'dark-cinematic'
  | 'crimson-editorial'
  | 'warm-vintage'
  | 'airy-magazine';

export type GalleryStyle =
  | 'overlap-left'
  | 'vertical-spine'
  | 'cobalt-frame'
  | 'cinema-split'
  | 'pedestal'
  | 'poster-bold';

export interface AlbumPalette {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  glow: string;
  border: string;
}

export interface AlbumCredits {
  photographer: string;
  stylist: string;
  makeup: string;
  location: string;
  other?: string;
}

export interface Album {
  id: string;
  order: number;
  numberLabel: string;
  title: string;
  chapter: AlbumChapterId;
  category: Exclude<AlbumCategory, 'Tất cả'>;
  categoryDetail: string;
  year: string;
  shortDesc: string;
  story: string;
  concept: string;
  outcome?: string;
  coverImage: string;
  coverPosition?: string;
  previewVideoUrl?: string;
  layout: AlbumLayout;
  theme: AlbumTheme;
  galleryStyle: GalleryStyle;
  palette: AlbumPalette;
  credits: AlbumCredits;
  media: MediaItem[];
}

export interface SocialLinkItem {
  label: string;
  url: string;
  statusLabel?: string;
}

export interface ModelProfile {
  fullName: string;
  stageName: string;
  birthYear: string;
  height: string;
  weight: string;
  measurements: string;
  location: string;
  availability: string;
  tagline: string;
  bioIntro: string;
  bioStyle: string;
  bioExperience: string;
  email: string;
  phone: string;
  closingQuote: string;
  portraitImage: string;
  secondaryPortrait: string;
  manifestoQuote?: string;
  fields?: string[];
  socialLinks: SocialLinkItem[];
  strengths: Array<{
    index: string;
    title: string;
    description: string;
  }>;
}

export interface BookingInquiry {
  id: string;
  createdAt: string;
  contactName: string;
  brand: string;
  contactInfo: string;
  collaborationType: string;
  preferredDate: string;
  description: string;
}
