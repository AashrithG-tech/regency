import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HISTORY_TIMELINE, INSTITUTION } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function DiscoverRegencySection() {
  return (
    <section id="discover-regency" className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Left Portrait Architectural Image */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="pointer-events-none absolute -top-2 -left-2 sm:-top-4 sm:-left-4 h-20 w-20 sm:h-24 sm:w-24 border-t-2 border-l-2 border-[#C7A66A]"
                aria-hidden="true"
              />
              <RevealImage>
                <ImagePlaceholder
                  imageId="collegeBuilding"
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
              </RevealImage>
              <div className="mt-4 flex items-center justify-between text-xs text-[#594549]">
                <span className="uppercase tracking-[0.16em] font-semibold text-[#702C3B]">
                  {INSTITUTION.trustName}
                </span>
                <span>Karnataka PUC Board · Code {INSTITUTION.collegeCode}</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative + Animated Timeline */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Discover Regency"
              lines={['An Education That Goes', 'Beyond the Classroom']}
              subtitle="Located in the heart of Vidyaranyapura, Bengaluru, The Regency PU College delivers Karnataka Pre-University education in Science and Commerce with equal emphasis on conceptual mastery, personal discipline, and higher-education readiness."
            />

            {/* Animated Institutional Timeline */}
            <div className="mt-10 space-y-6 border-l border-[#C7A66A]/60 pl-6 sm:pl-8">
              {HISTORY_TIMELINE.map((item, idx) => (
                <RevealText key={item.year} delay={idx * 0.1} yOffset={16}>
                  <div className="relative">
                    <span
                      className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FBF6EF] ring-2 ring-[#702C3B]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C7A66A]" />
                    </span>

                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-editorial text-3xl font-bold text-[#702C3B]">
                        {item.year}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7F602A]">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#594549]">
                      {item.description}
                    </p>
                  </div>
                </RevealText>
              ))}
            </div>

            <RevealText delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/about-regency/"
                  className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Learn More About Regency</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/management/"
                  className="inline-flex min-h-[46px] items-center border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
                >
                  Trust & Management
                </Link>
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
}
