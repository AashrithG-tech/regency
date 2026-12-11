import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getActiveTestimonials, type UnifiedTestimonial } from '@/data/testimonials';
import { AnimatedHeading } from '@/components/animations/AnimatedHeading';
import { RevealText } from '@/components/animations/RevealText';
import { TestimonialCoverflow } from '@/components/testimonials/TestimonialCoverflow';
import type { CardOriginRect } from '@/components/testimonials/TestimonialCard';
import { TestimonialVideoModal } from '@/components/testimonials/TestimonialVideoModal';
import { TestimonialImageLightbox } from '@/components/testimonials/TestimonialImageLightbox';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TestimonialsSectionProps {
  showExploreLink?: boolean;
}

/**
 * Unified Community Stories Section.
 * Gradually transitions the background into deep Dark Burgundy (#29171D) on scroll,
 * triggers the maroon navbar theme while active in viewport, and showcases Parents,
 * Students, and Teachers in a single 3D Coverflow carousel with 500ms FLIP Reel zoom.
 */
export function TestimonialsSection({ showExploreLink = true }: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const testimonials = getActiveTestimonials();

  const [activeVideoState, setActiveVideoState] = useState<{
    item: UnifiedTestimonial;
    originRect?: CardOriginRect;
  } | null>(null);
  const [activeLightboxItem, setActiveLightboxItem] = useState<UnifiedTestimonial | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    ['#FBF6EF', '#29171D', '#29171D', '#FBF6EF'],
  );

  const handleSelectMedia = (item: UnifiedTestimonial, originRect?: CardOriginRect) => {
    if (activeVideoState || activeLightboxItem) return;
    if (item.mediaType === 'video') {
      setActiveVideoState({ item, originRect });
    } else {
      setActiveLightboxItem(item);
    }
  };

  return (
    <motion.section
      ref={sectionRef}
      id="community-stories"
      data-community-stories="true"
      style={reducedMotion ? { backgroundColor: '#29171D' } : { backgroundColor }}
      className="relative overflow-hidden py-16 sm:py-24 text-[#FBF6EF]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.08)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[84rem] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <RevealText yOffset={12}>
            <div className="mx-auto mb-3.5 h-[1px] w-12 bg-[#C7A66A]" aria-hidden="true" />
          </RevealText>

          <AnimatedHeading
            as="h2"
            lines={['Community Stories']}
            className="font-editorial font-semibold text-section-title text-[#FBF6EF]"
          />

          <RevealText delay={0.14} yOffset={12}>
            <p className="mt-3.5 text-[15px] sm:text-base text-[#FBF6EF]/75 leading-relaxed">
              Reflections from parents, students, and educators of The Regency PU College.
            </p>
          </RevealText>
        </div>

        <TestimonialCoverflow
          items={testimonials}
          onSelectMedia={handleSelectMedia}
          isModalOpen={Boolean(activeVideoState || activeLightboxItem)}
          isVideoZoomOpen={Boolean(activeVideoState)}
        />

        {showExploreLink && (
          <div className="mt-8 text-center">
            <Link
              to="/community-stories/"
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C7A66A] hover:text-[#FBF6EF] transition-colors"
            >
              <span>Explore Community Stories</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      <TestimonialVideoModal
        item={activeVideoState?.item ?? null}
        originRect={activeVideoState?.originRect}
        onClose={() => setActiveVideoState(null)}
      />

      <TestimonialImageLightbox
        item={activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
      />
    </motion.section>
  );
}
