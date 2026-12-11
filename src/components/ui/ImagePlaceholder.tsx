import { useState } from 'react';
import { Camera } from 'lucide-react';
import { IMAGE_MANIFEST } from '@/data/images';

interface ImagePlaceholderProps {
  imageId: keyof typeof IMAGE_MANIFEST | string;
  className?: string;
  aspectClass?: string;
  variant?: 'light' | 'dark' | 'burgundy';
  priority?: boolean;
  showCaptionBadge?: boolean;
  objectPosition?: string;
  imgClassName?: string;
  decorativeBackground?: boolean;
}

/**
 * Editorial Image Placeholder & Asset Loader.
 * Attempts to render the real photograph configured in `IMAGE_MANIFEST[imageId]`.
 * If the campus photograph has not yet been placed in `public/images/...`,
 * renders an intentional architectural Regency-palette frame without broken-image icons.
 */
export function ImagePlaceholder({
  imageId,
  className = '',
  aspectClass,
  variant = 'light',
  priority = false,
  showCaptionBadge = false,
  objectPosition = 'center',
  imgClassName = '',
  decorativeBackground = false,
}: ImagePlaceholderProps) {
  const meta = IMAGE_MANIFEST[imageId] ?? {
    id: imageId,
    src: '',
    alt: 'The Regency PU College campus media placeholder',
    placeholderTitle: 'Campus Photograph Placeholder',
    placeholderNote: 'Approved high-resolution photograph will be placed here',
    orientation: 'landscape' as const,
    recommendedDimensions: '1200 × 900 px',
    aspectRatioClass: 'aspect-[4/3]',
    section: 'Campus',
    isRealAsset: false,
  };

  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'fallback'>(
    meta.src ? 'loading' : 'fallback',
  );

  const isDev = import.meta.env.DEV;
  const resolvedAspect = aspectClass ?? meta.aspectRatioClass;

  const surfaceClasses =
    variant === 'burgundy'
      ? 'bg-[#58202D] border-[#C7A66A]/30 text-[#FBF6EF]'
      : variant === 'dark'
        ? 'bg-[#38282B] border-[#C7A66A]/25 text-[#FBF6EF]'
        : 'bg-[#F3ECE1] border-[#702C3B]/15 text-[#38282B]';

  return (
    <div
      className={`relative overflow-hidden border ${resolvedAspect} ${surfaceClasses} ${className}`}
      aria-label={meta.alt}
    >
      {/* Loading skeleton while verifying image file */}
      {loadState === 'loading' && (
        <div className="absolute inset-0 skeleton-ivory" aria-hidden="true" />
      )}

      {/* Real image attempt — falls back gracefully if asset is not yet added */}
      {meta.src && loadState !== 'fallback' && (
        <img
          src={meta.src}
          alt={meta.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          style={{ objectPosition }}
          onLoad={() => setLoadState('loaded')}
          onError={() => setLoadState('fallback')}
          className={`h-full w-full object-cover transition-all duration-700 ${
            loadState === 'loaded' ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imgClassName}`}
        />
      )}

      {/* Architectural Regency Fallback Frame (when photograph is pending) */}
      {loadState === 'fallback' && (
        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 bg-architectural-grid">
          {/* Subtle decorative corner rules */}
          <div className="pointer-events-none absolute inset-3 border border-[#C7A66A]/25" aria-hidden="true" />
          <div
            className={`pointer-events-none absolute inset-0 ${
              variant === 'light'
                ? 'bg-gradient-to-br from-[#FBF6EF]/60 via-transparent to-[#702C3B]/10'
                : 'bg-gradient-to-br from-[#702C3B]/35 via-transparent to-[#38282B]/65'
            }`}
            aria-hidden="true"
          />

          {!decorativeBackground && (
            <>
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] border ${
                    variant === 'light'
                      ? 'border-[#702C3B]/20 bg-[#FBF6EF]/90 text-[#702C3B]'
                      : 'border-[#C7A66A]/35 bg-[#38282B]/80 text-[#C7A66A]'
                  }`}
                >
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  <span>{meta.section}</span>
                </span>

                {isDev && (
                  <span
                    className={`hidden sm:inline-block px-2 py-0.5 text-[10px] tracking-wider uppercase ${
                      variant === 'light'
                        ? 'bg-[#38282B]/10 text-[#594549]'
                        : 'bg-[#FBF6EF]/10 text-[#FBF6EF]/75'
                    }`}
                  >
                    {meta.recommendedDimensions}
                  </span>
                )}
              </div>

              <div className="relative z-10 my-auto py-3 text-center max-w-md mx-auto">
                <div className="mx-auto mb-2.5 h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
                <p
                  className={`font-editorial text-lg sm:text-xl font-semibold tracking-tight ${
                    variant === 'light' ? 'text-[#702C3B]' : 'text-[#FBF6EF]'
                  }`}
                >
                  {meta.placeholderTitle}
                </p>
                {isDev ? (
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      variant === 'light' ? 'text-[#594549]' : 'text-[#FBF6EF]/75'
                    }`}
                  >
                    {meta.placeholderNote}
                  </p>
                ) : (
                  <p
                    className={`mt-1 text-xs ${
                      variant === 'light' ? 'text-[#594549]' : 'text-[#FBF6EF]/75'
                    }`}
                  >
                    Official Regency PU College Photograph
                  </p>
                )}
              </div>

              <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase opacity-75">
                <span>The Regency PU College</span>
                {isDev && <span className="truncate max-w-[55%] font-mono lowercase">{meta.src}</span>}
              </div>
            </>
          )}
        </div>
      )}

      {showCaptionBadge && loadState === 'loaded' && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#38282B]/80 via-[#38282B]/25 to-transparent p-4">
          <p className="text-xs font-medium tracking-wide text-[#FBF6EF]">{meta.placeholderTitle}</p>
        </div>
      )}
    </div>
  );
}
