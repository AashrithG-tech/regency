import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_REGENCY } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

/**
 * The Regency Difference — Asymmetric Flexbox Editorial Composition
 * (distinct from card grids: large supporting portrait photo + divider-separated editorial rows).
 */
export function WhyRegencySection() {
  return (
    <section className="bg-[#F3ECE1]/60 py-14 sm:py-20 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-14">
          {/* Left Editorial Intro + Supporting Campus Photograph */}
          <div className="w-full lg:w-[42%] lg:sticky lg:top-24 shrink-0">
            <SectionHeader
              eyebrow="The Regency Difference"
              lines={["Built Around Every", "Student's Potential"]}
              subtitle="Student-centric education built on personal mentorship, steady attendance, and strong values."
            />

            <RevealImage className="mt-6">
              <ImagePlaceholder
                imageId="classrooms"
                aspectClass="aspect-[3/2]"
                imgClassName="object-[40%_center]"
                variant="light"
              />
            </RevealImage>

            <div className="mt-5">
              <Link
                to="/parent-counsel/"
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] transition-colors"
              >
                <span>In-House Counselling Support</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Vertically Stacked Flexbox Rows with Thin Hairline Dividers */}
          <div className="w-full lg:w-[58%] flex flex-col divide-y divide-[#C7A66A]/45 border-y border-[#C7A66A]/45">
            {WHY_CHOOSE_REGENCY.map((pillar, idx) => {
              const isAlternated = idx % 2 === 1;
              return (
                <RevealText key={pillar.title} delay={idx * 0.06} yOffset={14}>
                  <div
                    className={`flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6 py-5 sm:py-6 ${
                      isAlternated ? 'sm:pl-6' : ''
                    }`}
                  >
                    <span className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#7F602A] shrink-0 w-10">
                      0{idx + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-editorial text-subheading font-semibold text-[#38282B]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] sm:text-base leading-relaxed text-[#594549]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </RevealText>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
