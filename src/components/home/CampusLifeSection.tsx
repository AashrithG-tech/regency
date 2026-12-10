import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CAMPUS_LIFE_ACTIVITIES } from '@/data/facilities';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function CampusLifeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;
    if (window.innerWidth < 1024) return;

    // Gentle non-pinned horizontal scroll-linked drift: never traps or hijacks scrolling
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { x: 0 },
        {
          x: -140,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Student Experience"
            lines={['Learning. Exploring.', 'Growing Together.']}
            subtitle="Beyond classroom rigour, Regency nurtures confident expression through sports, Kalarava cultural traditions, student clubs, academic workshops, and educational visits."
          />

          <Link
            to="/campus-life/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50] shrink-0"
          >
            <span>Explore Campus Life</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Desktop horizontal scroll-linked editorial strip; clean vertical grid on mobile/reduced-motion */}
        <div
          ref={trackRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:w-[calc(100%+160px)] lg:gap-6 will-change-transform"
        >
          {CAMPUS_LIFE_ACTIVITIES.map((activity, idx) => (
            <article
              key={activity.id}
              className={`group flex flex-col border border-[#E5D9C8] bg-[#FBF6EF] lg:w-[23rem] lg:shrink-0 ${
                idx % 2 === 1 ? 'lg:mt-6' : ''
              }`}
            >
              <div className="overflow-hidden">
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <ImagePlaceholder
                    imageId={activity.imageId}
                    aspectClass={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[5/4]'}
                    variant="light"
                  />
                </div>
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F602A]">
                  {activity.subtitle}
                </span>
                <h3 className="mt-2 font-editorial text-subheading font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
                  {activity.title}
                </h3>
                <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#594549]">
                  {activity.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
