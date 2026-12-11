import { useRef, useState } from 'react';
import { BookOpen, Expand, Play, Quote } from 'lucide-react';
import type { UnifiedTestimonial } from '@/data/testimonials';

export interface CardOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface TestimonialCardProps {
  item: UnifiedTestimonial;
  isActive: boolean;
  onSelectMedia: (item: UnifiedTestimonial, originRect?: CardOriginRect) => void;
}

/**
 * Portrait-oriented Coverflow card supporting Video, Image-based, and Written testimonials
 * with consistent Regency Burgundy / Dark Plum / Antique Gold visual harmony.
 */
export function TestimonialCard({ item, isActive, onSelectMedia }: TestimonialCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'fallback'>(
    item.imageSrc && !item.isPlaceholder ? 'loading' : 'fallback',
  );

  const isWritten = item.mediaType === 'written';
  const isImage = item.mediaType === 'image';
  const isVideo = item.mediaType === 'video';

  const triggerSelect = () => {
    const rect = cardRef.current?.getBoundingClientRect();
    onSelectMedia(
      item,
      rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : undefined,
    );
  };

  return (
    <article
      ref={cardRef}
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border transition-shadow duration-500 select-none ${
        isActive
          ? 'border-[#C7A66A]/55 shadow-[0_28px_70px_rgba(8,3,5,0.72)]'
          : 'border-[#FBF6EF]/15 shadow-[0_14px_35px_rgba(8,3,5,0.45)]'
      } ${isWritten ? 'bg-gradient-to-b from-[#702C3B] via-[#58202D] to-[#38282B]' : 'bg-[#38282B]'}`}
    >
      {/* Background / Media Area */}
      {!isWritten && (
        <div className="relative flex-1 overflow-hidden bg-[#29171D]">
          {item.imageSrc && imgState !== 'fallback' && (
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgState('loaded')}
              onError={() => setImgState('fallback')}
              className={`h-full w-full transition-opacity duration-500 ${
                isImage ? 'object-contain bg-[#FBF6EF] p-3' : 'object-cover'
              } ${imgState === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
            />
          )}

          {imgState === 'fallback' && (
            <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 bg-architectural-grid bg-gradient-to-br from-[#702C3B]/45 via-[#38282B] to-[#211619]">
              <div
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#C7A66A]/25"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#C7A66A]/40 bg-[#29171D]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
                  {item.role}
                </span>
                {item.duration && (
                  <span className="text-[11px] font-medium text-[#FBF6EF]/75">{item.duration}</span>
                )}
              </div>

              <div className="relative z-10 my-auto text-center px-2">
                {isImage && (
                  <p className="text-xs leading-relaxed text-[#FBF6EF]/80">
                    Approved parent feedback card ({item.orientation}) — full uncropped view
                  </p>
                )}
              </div>

              <div className="relative z-10 h-16" aria-hidden="true" />
            </div>
          )}

          {/* Soft bottom gradient for text legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1D1014] via-[#1D1014]/80 to-transparent"
            aria-hidden="true"
          />

          {/* Centered Play Button for Video Testimonials */}
          {isVideo && (
            <div
              className={`absolute inset-0 z-20 flex items-center justify-center ${
                isActive ? '' : 'pointer-events-none'
              }`}
            >
              <button
                type="button"
                tabIndex={isActive ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isActive) triggerSelect();
                }}
                aria-label={`Watch testimonial video from ${item.name}`}
                className={`flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FBF6EF]/85 bg-[#702C3B]/90 text-[#FBF6EF] shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition-all duration-300 ${
                  isActive
                    ? 'hover:scale-108 hover:bg-[#C7A66A] hover:text-[#29171D] hover:border-[#C7A66A] cursor-pointer'
                    : 'opacity-70'
                }`}
              >
                <Play className="h-6 w-6 ml-0.5 fill-current" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Expand Button for Image-Based Testimonials */}
          {isImage && isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerSelect();
              }}
              aria-label={`Open full readable view of ${item.name}`}
              className="absolute top-4 right-4 z-20 inline-flex h-11 min-w-[44px] items-center gap-1.5 rounded-full border border-[#C7A66A]/55 bg-[#29171D]/90 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#FBF6EF] hover:bg-[#702C3B] transition-colors cursor-pointer"
            >
              <Expand className="h-3.5 w-3.5 text-[#C7A66A]" aria-hidden="true" />
              <span>Read</span>
            </button>
          )}
        </div>
      )}

      {/* Written Testimonial Card Body */}
      {isWritten && (
        <div className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden p-5 sm:p-6">
          <div
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#C7A66A]/20"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
            <Quote className="h-6 w-6 sm:h-7 sm:w-7 text-[#C7A66A]" aria-hidden="true" />
            <span className="rounded-full border border-[#C7A66A]/40 bg-[#29171D]/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
              {item.role}
            </span>
          </div>

          <p className="relative z-10 my-auto py-1 font-editorial text-base sm:text-[20px] leading-snug sm:leading-relaxed text-[#FBF6EF] line-clamp-4 sm:line-clamp-5">
            “{item.quote}”
          </p>

          <div className="relative z-10 shrink-0 h-1" aria-hidden="true" />
        </div>
      )}

      {/* Card Footer */}
      <div
        className={`relative z-20 shrink-0 px-4 sm:px-6 pb-4 pt-3 ${
          isWritten ? 'border-t border-[#FBF6EF]/12 bg-[#29171D]/55' : 'absolute inset-x-0 bottom-0'
        }`}
      >
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              {item.role}
            </span>
            <h3 className="mt-0.5 truncate font-editorial text-lg sm:text-2xl font-semibold text-[#FBF6EF]">
              {item.name}
            </h3>
            {item.designationOrCourse && (
              <p className="mt-0.5 truncate text-xs text-[#FBF6EF]/75">
                {item.designationOrCourse}
              </p>
            )}
          </div>

          {isWritten && isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerSelect();
              }}
              aria-label={`Read full testimonial from ${item.name}`}
              title="Read full testimonial"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7A66A]/45 bg-[#702C3B]/80 text-[#FBF6EF] hover:bg-[#C7A66A] hover:text-[#29171D] transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
