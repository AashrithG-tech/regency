import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_HOMEPAGE_PROGRAMMES } from '@/data/academics';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 220,
  damping: 28,
  mass: 0.9,
};

function getSignedCircularOffset(index: number, activeIndex: number, length: number): number {
  let diff = index - activeIndex;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

/**
 * Streams & Pathways — Bright Warm Ivory & Burgundy Tabloid-Style Coverflow Carousel
 * with subtle campus photography backdrop and concise academic programme previews.
 */
export function AcademicProgrammesSection() {
  const reducedMotion = useReducedMotion();
  const programmes = ALL_HOMEPAGE_PROGRAMMES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  );

  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const stepNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % programmes.length);
  }, [programmes.length]);

  const stepPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + programmes.length) % programmes.length);
  }, [programmes.length]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didDragRef.current = true;
      if (dx < 0) stepNext();
      else stepPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    }
  };

  // Distinct brighter editorial proportions compared to portrait Community Stories
  const isDesktop = viewportWidth >= 1024;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  const isVeryNarrow = viewportWidth < 360;

  const cardWidth = isDesktop
    ? 390
    : isTablet
      ? 330
      : Math.min(300, Math.max(220, Math.round(viewportWidth * 0.64)));
  const cardHeight = isDesktop ? 420 : isTablet ? 405 : 375;

  const step1X = isDesktop ? 255 : isTablet ? 205 : Math.round(cardWidth * 0.44);
  const step2X = isDesktop ? 430 : isTablet ? 335 : Math.round(cardWidth * 0.72);
  const showOuterTwo = viewportWidth >= 960;
  const showNeighbours = !isVeryNarrow;

  return (
    <section className="relative overflow-hidden bg-[#FBF6EF] py-14 sm:py-20 border-b border-[#E5D9C8]">
      {/* Subtle Campus Architectural Photograph Backdrop (8–10% visual presence) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        aria-hidden="true"
      >
        <ImagePlaceholder
          imageId="campusHero"
          aspectClass="h-full w-full"
          variant="light"
          decorativeBackground
          imgClassName="object-[center_42%]"
          className="border-0"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FBF6EF] via-[#FBF6EF]/82 to-[#FBF6EF]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[84rem] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Academic Pathways"
            lines={['Streams & Pathways']}
            subtitle="Explore our Science and Commerce streams alongside integrated competitive coaching and supplementary skill certifications."
          />

          <Link
            to="/course-offered/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] transition-colors shrink-0"
          >
            <span>View Full Curriculum</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Tabloid-Style Layered Coverflow Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Academic Streams and Pathways"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="mx-auto mt-10 sm:mt-12 w-full max-w-[1160px] focus:outline-none"
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            style={{ height: `${cardHeight + 24}px`, perspective: '1200px' }}
            className="relative flex w-full items-center justify-center overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            {/* Left Side Vertically Centred Arrow */}
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous academic programme"
              className="absolute left-1 sm:left-3 lg:left-4 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#702C3B]/30 bg-[#FBF6EF]/95 text-[#702C3B] shadow-md hover:border-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right Side Vertically Centred Arrow */}
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next academic programme"
              className="absolute right-1 sm:right-3 lg:right-4 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#702C3B]/30 bg-[#FBF6EF]/95 text-[#702C3B] shadow-md hover:border-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {programmes.map((prog, index) => {
              const offset = getSignedCircularOffset(index, activeIndex, programmes.length);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              const isVisible =
                absOffset === 0 ||
                (absOffset === 1 && showNeighbours) ||
                (absOffset === 2 && showOuterTwo);

              let x = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;
              let z = 0;

              if (absOffset === 1) {
                x = offset * step1X;
                scale = 0.85;
                opacity = isDesktop || isTablet ? 0.65 : 0.45;
                zIndex = 20;
                z = -60;
              } else if (absOffset === 2) {
                x = (offset > 0 ? 1 : -1) * step2X;
                scale = 0.7;
                opacity = 0.3;
                zIndex = 10;
                z = -120;
              } else if (absOffset > 2) {
                x = (offset > 0 ? 1 : -1) * (step2X + 100);
                scale = 0.56;
                opacity = 0;
                zIndex = 0;
                z = -180;
              }

              return (
                <motion.div
                  key={prog.id}
                  aria-hidden={!isActive}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    zIndex,
                    position: 'absolute',
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  initial={false}
                  animate={{
                    x,
                    z,
                    scale,
                    opacity: isVisible ? opacity : 0,
                  }}
                  transition={reducedMotion ? { duration: 0.01 } : SPRING_TRANSITION}
                  onClick={() => {
                    if (didDragRef.current) return;
                    if (!isActive) setActiveIndex(index);
                  }}
                  className={`origin-center will-change-transform ${!isActive ? 'cursor-pointer' : ''}`}
                >
                  <article
                    className={`flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-[#FBF6EF] transition-shadow duration-500 ${
                      isActive
                        ? 'border-[#702C3B]/35 shadow-[0_24px_60px_rgba(56,40,43,0.16)]'
                        : 'border-[#E5D9C8] shadow-[0_12px_30px_rgba(56,40,43,0.08)]'
                    }`}
                  >
                    {/* Programme Photograph Band */}
                    <div className="relative h-44 sm:h-48 shrink-0 overflow-hidden bg-[#F3ECE1]">
                      <ImagePlaceholder
                        imageId={prog.imageId}
                        aspectClass="h-full w-full"
                        imgClassName="object-[center_40%]"
                        variant="light"
                        className="border-0"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#38282B]/28 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 left-3 z-20 rounded-full border border-[#C7A66A]/60 bg-[#702C3B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FBF6EF]">
                        {prog.stream} · {prog.code}
                      </span>
                    </div>

                    {/* Concise Editorial Body */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="font-editorial text-subheading font-semibold text-[#38282B]">
                          {prog.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#702C3B]">
                          {prog.fullTitle}
                        </p>
                        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#594549] line-clamp-3">
                          {prog.shortSummary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5D9C8]">
                        <Link
                          to={prog.path}
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className={`group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] transition-colors ${
                            !isActive ? 'pointer-events-none opacity-60' : ''
                          }`}
                        >
                          <span>Explore Programme</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>

          {/* Minimal Pagination Indicators */}
          <div className="mt-5 flex items-center justify-center gap-1.5" role="tablist" aria-label="Select academic programme">
            {programmes.map((prog, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={prog.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${prog.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="flex h-11 min-w-[20px] items-center justify-center px-1 cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active ? 'w-7 bg-[#702C3B]' : 'w-1.5 bg-[#702C3B]/25 hover:bg-[#702C3B]/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
