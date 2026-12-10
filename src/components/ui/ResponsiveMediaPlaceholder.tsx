import { useState, type ReactNode } from 'react';
import { Camera, Film } from 'lucide-react';

interface ResponsiveMediaPlaceholderProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  recommendedDimensions?: string;
  aspectRatio?: '16:9' | '9:16' | '4:5' | '4:3' | '1:1';
  fit?: 'cover' | 'contain';
  mediaKind?: 'image' | 'video';
  hasPlayableVideo?: boolean;
  variant?: 'light' | 'dark' | 'burgundy';
  className?: string;
  overlay?: ReactNode;
}

const ASPECT_CLASSES: Record<NonNullable<ResponsiveMediaPlaceholderProps['aspectRatio']>, string> = {
  '16:9': 'aspect-video',
  '9:16': 'aspect-[9/16]',
  '4:5': 'aspect-[4/5]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
};

export function ResponsiveMediaPlaceholder({
  src,
  alt,
  title,
  subtitle,
  recommendedDimensions,
  aspectRatio = '4:3',
  fit = 'cover',
  mediaKind = 'image',
  hasPlayableVideo = false,
  variant = 'light',
  className = '',
  overlay,
}: ResponsiveMediaPlaceholderProps) {
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'fallback'>(
    src ? 'loading' : 'fallback',
  );

  const isDev = import.meta.env.DEV;
  const aspectClass = ASPECT_CLASSES[aspectRatio];

  const surface =
    variant === 'burgundy'
      ? 'bg-[#58202D] border-[#C7A66A]/35 text-[#FBF6EF]'
      : variant === 'dark'
        ? 'bg-[#38282B] border-[#C7A66A]/25 text-[#FBF6EF]'
        : 'bg-[#F3ECE1] border-[#702C3B]/15 text-[#38282B]';

  return (
    <div
      className={`relative w-full overflow-hidden border ${aspectClass} ${surface} ${className}`}
      aria-label={alt}
    >
      {loadState === 'loading' && (
        <div className="absolute inset-0 skeleton-ivory" aria-hidden="true" />
      )}

      {src && loadState !== 'fallback' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoadState('loaded')}
          onError={() => setLoadState('fallback')}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain p-2 bg-[#FBF6EF]' : 'object-cover'} transition-opacity duration-500 ${
            loadState === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {loadState === 'fallback' && (
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5 bg-architectural-grid">
          <div className="pointer-events-none absolute inset-2.5 border border-[#C7A66A]/25" aria-hidden="true" />
          <div
            className={`pointer-events-none absolute inset-0 ${
              variant === 'light'
                ? 'bg-gradient-to-br from-[#FBF6EF]/65 via-transparent to-[#702C3B]/10'
                : 'bg-gradient-to-br from-[#702C3B]/35 via-transparent to-[#38282B]/65'
            }`}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] border ${
                variant === 'light'
                  ? 'border-[#702C3B]/20 bg-[#FBF6EF]/90 text-[#702C3B]'
                  : 'border-[#C7A66A]/35 bg-[#38282B]/85 text-[#C7A66A]'
              }`}
            >
              {mediaKind === 'video' ? (
                <Film className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Camera className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{mediaKind === 'video' ? (hasPlayableVideo ? 'Video Ready' : 'Video Slot') : 'Media Slot'}</span>
            </span>

            {isDev && recommendedDimensions && (
              <span
                className={`px-2 py-0.5 text-[10px] tracking-wider ${
                  variant === 'light'
                    ? 'bg-[#38282B]/10 text-[#594549]'
                    : 'bg-[#FBF6EF]/10 text-[#FBF6EF]/80'
                }`}
              >
                {recommendedDimensions}
              </span>
            )}
          </div>

          <div className="relative z-10 my-auto py-2 text-center max-w-xs mx-auto">
            <div className="mx-auto mb-2 h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
            <p
              className={`font-editorial text-lg sm:text-xl font-semibold leading-snug ${
                variant === 'light' ? 'text-[#702C3B]' : 'text-[#FBF6EF]'
              }`}
            >
              {title}
            </p>
            {subtitle && (
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  variant === 'light' ? 'text-[#594549]' : 'text-[#FBF6EF]/80'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] opacity-75">
            <span>The Regency PU College</span>
            <span>{aspectRatio}</span>
          </div>
        </div>
      )}

      {overlay}
    </div>
  );
}
