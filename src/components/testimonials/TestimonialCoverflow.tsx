import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { UnifiedTestimonial } from '@/data/testimonials';
import {
  TestimonialCard,
  type CardOriginRect,
} from '@/components/testimonials/TestimonialCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TestimonialCoverflowProps {
  items: UnifiedTestimonial[];
  onSelectMedia: (item: UnifiedTestimonial, originRect?: CardOriginRect) => void;
  isModalOpen: boolean;
  isVideoZoomOpen?: boolean;
}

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

export function TestimonialCoverflow({
  items,
  onSelectMedia,
  isModalOpen,
  isVideoZoomOpen = false,
}: TestimonialCoverflowProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  );
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isAutoPausedByUser, setIsAutoPausedByUser] = useState(false);

  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stepNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const stepPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const shouldAutoPlay =
    !reducedMotion &&
    !isAutoPausedByUser &&
    !isHovered &&
    !isFocusWithin &&
    !isModalOpen &&
    isInView &&
    items.length > 1;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setInterval(stepNext, 5500);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay, stepNext]);

  const isDesktop = viewportWidth >= 1024;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  const isVeryNarrow = viewportWidth < 375;

  const cardWidth = isDesktop
    ? 296
    : isTablet
      ? 268
      : viewportWidth < 360
        ? 198
        : Math.min(264, Math.round(viewportWidth * 0.62));
  const cardHeight = Math.round(cardWidth * 1.48);

  const step1X = isDesktop ? 194 : isTablet ? 158 : Math.round(cardWidth * 0.44);
  const step2X = isDesktop ? 340 : isTablet ? 266 : Math.round(cardWidth * 0.72);
  const showOuterTwo = viewportWidth >= 900;
  const showNeighbours = !isVeryNarrow;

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
    if (isModalOpen) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    }
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Community Stories"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsFocusWithin(false);
        }
      }}
      className="mx-auto w-full max-w-[1140px] focus:outline-none"
    >
      {/* 3D Coverflow Stage with Vertically Centred Side Arrows */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ height: `${cardHeight + 24}px`, perspective: '1200px' }}
        className="relative flex w-full items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <button
          type="button"
          onClick={stepPrev}
          aria-label="Previous story"
          className={`absolute left-0 sm:left-3 lg:left-5 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A66A]/55 bg-[#29171D]/90 text-[#FBF6EF] shadow-lg hover:border-[#C7A66A] hover:bg-[#702C3B] transition-all duration-300 cursor-pointer ${
            isVideoZoomOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={stepNext}
          aria-label="Next story"
          className={`absolute right-0 sm:right-3 lg:right-5 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A66A]/55 bg-[#29171D]/90 text-[#FBF6EF] shadow-lg hover:border-[#C7A66A] hover:bg-[#702C3B] transition-all duration-300 cursor-pointer ${
            isVideoZoomOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {items.map((item, index) => {
          const offset = getSignedCircularOffset(index, activeIndex, items.length);
          const absOffset = Math.abs(offset);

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
            opacity = isDesktop || isTablet ? 0.62 : 0.48;
            zIndex = 20;
            z = -60;
          } else if (absOffset === 2) {
            x = (offset > 0 ? 1 : -1) * step2X;
            scale = 0.7;
            opacity = 0.28;
            zIndex = 10;
            z = -120;
          } else if (absOffset > 2) {
            x = (offset > 0 ? 1 : -1) * (step2X + 90);
            scale = 0.56;
            opacity = 0;
            zIndex = 0;
            z = -180;
          }

          // Fade neighbouring cards smoothly out while the center Reel zooms open
          const resolvedOpacity =
            !isInView && !reducedMotion
              ? absOffset === 0
                ? 0.4
                : 0
              : isVideoZoomOpen
                ? 0
                : isVisible
                  ? opacity
                  : 0;

          const entranceX = !isInView && !reducedMotion ? 0 : x;
          const entranceScale = !isInView && !reducedMotion ? (absOffset === 0 ? 0.92 : 0.7) : scale;

          return (
            <motion.div
              key={item.id}
              aria-hidden={offset !== 0}
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                zIndex,
                position: 'absolute',
                pointerEvents: isVisible && !isVideoZoomOpen ? 'auto' : 'none',
              }}
              initial={false}
              animate={{
                x: entranceX,
                z: entranceScale === scale ? z : -80,
                scale: entranceScale,
                opacity: resolvedOpacity,
              }}
              transition={reducedMotion ? { duration: 0.01 } : SPRING_TRANSITION}
              onClick={() => {
                if (didDragRef.current || isVideoZoomOpen) return;
                if (offset !== 0) {
                  setActiveIndex(index);
                }
              }}
              className={`origin-center will-change-transform ${
                offset !== 0 ? 'cursor-pointer' : ''
              }`}
            >
              <TestimonialCard
                item={item}
                isActive={offset === 0}
                onSelectMedia={onSelectMedia}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Minimal Pagination Indicators & Auto-Advance Toggle */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select community story">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View community story ${idx + 1}: ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className="flex h-11 min-w-[20px] items-center justify-center px-1 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[#C7A66A]' : 'w-1.5 bg-[#FBF6EF]/30 hover:bg-[#FBF6EF]/55'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {!reducedMotion && items.length > 1 && (
          <button
            type="button"
            onClick={() => setIsAutoPausedByUser((p) => !p)}
            aria-label={isAutoPausedByUser ? 'Resume automatic carousel' : 'Pause automatic carousel'}
            aria-pressed={isAutoPausedByUser}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FBF6EF]/20 text-[#FBF6EF]/75 hover:border-[#C7A66A] hover:text-[#C7A66A] transition-colors cursor-pointer"
          >
            {isAutoPausedByUser ? <Play className="h-4 w-4 ml-0.5" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
