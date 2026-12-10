import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_REGENCY } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function WhyRegencySection() {
  return (
    <section className="bg-[#F3ECE1]/65 py-20 sm:py-28 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left Sticky Editorial Intro + Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="The Regency Difference"
              lines={["Built Around Every", "Student's Potential"]}
              subtitle="Disciplined, student-centric learning supported by continuous attendance monitoring, in-house counselling, and connected faculty mentorship."
            />

            <RevealImage className="mt-8">
              <ImagePlaceholder
                imageId="whyRegencyCampus"
                aspectClass="aspect-[4/5]"
                variant="light"
              />
            </RevealImage>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/parent-counsel/"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50]"
              >
                <span>In-House Counselling Support</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Staggered Differentiator Blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_REGENCY.map((pillar, idx) => (
              <RevealText key={pillar.title} delay={idx * 0.07} yOffset={18}>
                <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-7 transition-colors hover:border-[#702C3B]/40">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-2xl font-semibold text-[#C7A66A]">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#702C3B]/70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#38282B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#594549]">
                    {pillar.description}
                  </p>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
