import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { MediaKind } from '../types/portfolio';

interface SafeMediaProps {
  src: string;
  alt: string;
  type?: MediaKind;
  poster?: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  autoPlayVideo?: boolean;
  controlsVideo?: boolean;
}

export function SafeMedia({
  src,
  alt,
  type = 'image',
  poster,
  className = '',
  objectPosition = '50% 25%',
  loading = 'lazy',
  autoPlayVideo = true,
  controlsVideo = false,
}: SafeMediaProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#EAE4DC] p-6 text-center text-[#5B5752] ${className}`}
      >
        <ImageOff className="mb-2 h-6 w-6 opacity-60" strokeWidth={1.5} />
        <p className="max-w-[200px] text-xs leading-relaxed">{alt}</p>
      </div>
    );
  }

  if (type === 'video') {
    return (
      <video
        src={src}
        poster={poster}
        muted={!controlsVideo}
        loop={!controlsVideo}
        autoPlay={autoPlayVideo}
        controls={controlsVideo}
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
        style={{ objectPosition }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={{ objectPosition }}
    />
  );
}
