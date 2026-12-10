import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialCarouselProps {
  items: ReactNode[];
  ariaLabel: string;
  desktopColumns?: 2 | 3;
}

/**
 * Desktop/Tablet: Clean 2- or 3-column grid.
 * Mobile (<768px): Native touch-swipeable CSS scroll-snap carousel with pagination dots
 * and zero webpage horizontal overflow. Never auto-advances while reading or watching.
 */
export function TestimonialCarousel({
  items,
  ariaLabel,
  desktopColumns = 2,
}: TestimonialCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const updateActiveDot = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.children.length === 0) return;
    const scrollLeft = el.scrollLeft;
    const firstChild = el.children[0] as HTMLElement;
    const step = firstChild.offsetWidth + 16;
    if (step > 0) {
      setActiveDot(Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / step))));
    }
  }, [items.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActiveDot, { passive: true });
    return () => el.removeEventListener('scroll', updateActiveDot);
  }, [updateActiveDot]);

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    const child = el.children[idx] as HTMLElement;
    el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
  };

  const gridCols =
    desktopColumns === 3
      ? 'md:grid md:grid-cols-2 lg:grid-cols-3'
      : 'md:grid md:grid-cols-2';

  return (
    <div role="region" aria-label={ariaLabel} className="w-full">
      {/* Mobile swipeable scroll-snap track; Tablet/Desktop responsive grid */}
      <div
        ref={trackRef}
        className={`flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 md:overflow-visible ${gridCols} md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        {items.map((node, idx) => (
          <div
            key={idx}
            className="w-[88%] max-w-[380px] md:max-w-none md:w-auto shrink-0 snap-start"
          >
            {node}
          </div>
        ))}
      </div>

      {/* Mobile Pagination & Manual Controls */}
      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`View item ${idx + 1} of ${items.length}`}
                aria-current={activeDot === idx ? 'true' : undefined}
                className="flex h-11 min-w-[24px] items-center justify-center px-1 cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    activeDot === idx ? 'w-6 bg-[#702C3B]' : 'w-2 bg-[#C7A66A]/55'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToIndex(Math.max(0, activeDot - 1))}
              disabled={activeDot === 0}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#702C3B]/30 bg-[#FBF6EF] text-[#702C3B] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(Math.min(items.length - 1, activeDot + 1))}
              disabled={activeDot === items.length - 1}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#702C3B]/30 bg-[#FBF6EF] text-[#702C3B] disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
