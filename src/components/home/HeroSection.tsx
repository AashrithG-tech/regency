import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  videoSrc?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({ ready, videoSrc }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !mediaWrapRef.current) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaWrapRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const animateState = ready ? { opacity: 1, y: '0%' } : { opacity: 0, y: '35%' };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[80vh] sm:min-h-[86vh] items-end overflow-hidden bg-[#38282B] text-[#FBF6EF] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Background Media Layer (supports future high-res image or optional video) */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        aria-hidden="true"
      >
        {videoSrc ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-55"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <motion.div
            initial={reducedMotion ? undefined : { scale: 1.06 }}
            animate={ready && !reducedMotion ? { scale: 1 } : undefined}
            transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
            className="h-full w-full"
          >
            <ImagePlaceholder
              imageId="campusHero"
              aspectClass="h-full w-full"
              variant="burgundy"
              priority
              decorativeBackground
              imgClassName="object-[60%_38%] sm:object-[center_42%]"
              className="border-0"
            />
          </motion.div>
        )}
      </div>

      {/* Controlled Burgundy & Dark Plum Gradient Scrim — preserves building visibility while ensuring WCAG contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A181C]/90 via-[#59212F]/48 to-[#2A181C]/42"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2A181C]/82 via-[#59212F]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(199,166,106,0.12)_0%,transparent_55%)]"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {/* Location Eyebrow */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A66A]">
                {INSTITUTION.locationShort}
              </span>
            </motion.div>

            {/* Primary Headline with Line-by-Line Mask Reveal */}
            <h1 className="mt-5 font-editorial font-semibold text-hero text-[#FBF6EF]">
              {['Welcome to', 'Regency PU College'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={reducedMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '35%' }}
                    animate={reducedMotion ? { opacity: 1, y: '0%' } : animateState}
                    transition={{
                      duration: 0.55,
                      delay: 0.06 + i * 0.08,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Motto */}
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#C7A66A]"
            >
              {INSTITUTION.motto}
            </motion.p>

            {/* Supporting Content */}
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-3.5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#FBF6EF]/88"
            >
              Discover an education that combines academic excellence, holistic development and
              strong values, preparing students for their next chapter.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.52, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/apply-online/"
                className="group inline-flex min-h-[44px] items-center gap-2.5 bg-[#FBF6EF] px-5 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#702C3B] hover:bg-[#C7A66A] hover:text-[#38282B] transition-colors"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/course-offered/"
                className="group inline-flex min-h-[44px] items-center gap-2.5 border border-[#C7A66A]/65 bg-[#38282B]/40 px-5 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FBF6EF] hover:border-[#FBF6EF] hover:bg-[#702C3B]/80 transition-colors"
              >
                <Compass className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
                <span>Explore Our Programmes</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Editorial Info Card */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 lg:justify-self-end w-full max-w-sm"
          >
            <div className="border border-[#C7A66A]/35 bg-[#38282B]/75 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                  Admissions Open {INSTITUTION.academicYear}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#C7A66A]" aria-hidden="true" />
              </div>
              <p className="mt-3 font-editorial text-2xl font-medium text-[#FBF6EF]">
                Science & Commerce Streams
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#FBF6EF]/75">
                Affiliated to Karnataka PUC Board (Code: {INSTITUTION.collegeCode}) · Integrated
                KCET, NEET, JEE & Tally Certification.
              </p>
              <div className="mt-5 pt-4 border-t border-[#C7A66A]/20 flex items-center justify-between text-xs">
                <span className="text-[#FBF6EF]/75">PCMB · PCMC · CEBA</span>
                <a
                  href="#discover-regency"
                  className="inline-flex items-center gap-1.5 text-[#C7A66A] hover:text-[#FBF6EF] transition-colors"
                >
                  <span>Scroll</span>
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
