import { Link } from 'react-router-dom';
import { ArrowRight, Bus } from 'lucide-react';
import { FACILITIES } from '@/data/facilities';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function CampusFacilitiesSection() {
  const featured = FACILITIES.slice(0, 6);
  const transport = FACILITIES.find((f) => f.id === 'transport');

  return (
    <section className="bg-[#F3ECE1]/55 py-20 sm:py-28 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Infrastructure & Facilities"
            lines={['Spaces Designed for', 'Inquiry & Discipline']}
            subtitle="From spacious Physics, Chemistry, Biology, and Computer laboratories to an exhaustive library, vocational workshops, playgrounds, and optional college transport."
          />

          <Link
            to="/facilities/"
            className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors shrink-0"
          >
            <span>Explore Our Campus</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {featured.map((facility, idx) => {
            const spanClass =
              idx === 0 || idx === 5
                ? 'md:col-span-6'
                : idx === 1 || idx === 2
                  ? 'md:col-span-3'
                  : 'md:col-span-3';
            const aspect = idx === 0 || idx === 5 ? 'aspect-[16/10]' : 'aspect-[4/4]';

            return (
              <div
                key={facility.id}
                className={`${spanClass} group relative overflow-hidden border border-[#E5D9C8] bg-[#FBF6EF]`}
              >
                <RevealImage delay={idx * 0.05}>
                  <div className="relative overflow-hidden">
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <ImagePlaceholder
                        imageId={facility.imageId}
                        aspectClass={aspect}
                        variant="light"
                      />
                    </div>
                  </div>
                </RevealImage>

                <div className="p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                    {facility.category}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
                    {facility.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#594549] line-clamp-2">
                    {facility.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Remaining Facilities & Optional Transport Callout */}
        {transport && (
          <RevealText delay={0.15}>
            <div className="mt-8 grid grid-cols-1 gap-6 border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#702C3B]">
                  <Bus className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
                  <span>Also on Campus · Workshops, Assembly, Sports & Transport</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                  Safe & Supervised College Transport Facility
                </h3>
                <p className="text-sm leading-relaxed text-[#594549]">
                  {transport.summary} Routes and availability are confirmed before the start of each
                  academic year based on student numbers, with trained drivers and onboard first-aid
                  trained attendants.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <Link
                  to="/facilities/"
                  className="inline-flex min-h-[44px] items-center border border-[#702C3B]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
                >
                  All 11 Campus Facilities
                </Link>
                <Link
                  to="/sports/"
                  className="inline-flex min-h-[44px] items-center border border-[#E5D9C8] bg-[#F3ECE1] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#38282B] hover:border-[#702C3B] transition-colors"
                >
                  Sports & Athletics
                </Link>
              </div>
            </div>
          </RevealText>
        )}
      </div>
    </section>
  );
}
