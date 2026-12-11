import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bus, CheckCircle2 } from 'lucide-react';
import { FACILITIES } from '@/data/facilities';
import type { FacilityItem } from '@/types';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { FacilityCard } from '@/components/ui/FacilityCard';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const OTHER_FACILITY_CATEGORIES: Array<'All' | Exclude<FacilityItem['category'], 'Campus & Transport'> | 'Campus & Transport'> = [
  'All',
  'Academic Spaces',
  'Laboratories',
  'Library & Learning',
  'Sports & Athletics',
  'Campus & Transport',
];

export function FacilitiesPage() {
  useDocumentMeta({
    title: 'Infrastructure & Facilities | The Regency PU College',
    description:
      'Explore Transport Facilities, modern classrooms, Physics/Chemistry/Biology/Computer labs, exhaustive library, vocational workshops, playgrounds, and indoor games at The Regency PU College.',
    canonicalPath: '/facilities/',
  });

  const [category, setCategory] = useState<'All' | FacilityItem['category']>('All');

  const transportFacility = FACILITIES.find((item) => item.id === 'transport');
  const otherFacilities = FACILITIES.filter((item) => item.id !== 'transport');

  const filtered = useMemo(() => {
    return category === 'All'
      ? otherFacilities
      : otherFacilities.filter((item) => item.category === category);
  }, [category, otherFacilities]);

  return (
    <>
      <PageHero
        eyebrow="Campus Infrastructure"
        titleLines={['Infrastructure', '& Campus Facilities']}
        subtitle="Safe college transport, modern classrooms, spacious laboratories, an exhaustive library, and playgrounds supporting holistic Pre-University learning."
        breadcrumbs={[
          { label: 'Campus Life', path: '/campus-life/' },
          { label: 'Infrastructure & Facilities' },
        ]}
      />

      {/* FEATURED FIRST SECTION: Transport Facilities */}
      {transportFacility && (
        <section
          id="transport"
          className="scroll-mt-20 bg-[#F3ECE1]/70 py-14 sm:py-20 border-b border-[#C7A66A]/40"
        >
          <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border border-[#C7A66A]/55 bg-[#FBF6EF] p-6 sm:p-10 shadow-[0_18px_48px_rgba(56,40,43,0.08)]">
              {/* Large Transport Photograph Placeholders */}
              <div className="lg:col-span-6 space-y-4">
                <RevealImage>
                  <ImagePlaceholder
                    imageId="transport"
                    aspectClass="aspect-[16/10]"
                    variant="light"
                  />
                </RevealImage>
                <p className="text-xs text-[#594549]">
                  Dedicated placeholder for official Regency PU College buses and campus arrival bay photographs.
                </p>
              </div>

              {/* Editorial Transport Information */}
              <div className="lg:col-span-6 space-y-5">
                <RevealText>
                  <div className="inline-flex items-center gap-2.5">
                    <Bus className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                      Featured Campus Service · Connecting Students to Campus
                    </span>
                  </div>

                  <h2 className="mt-3 font-editorial text-section-title font-semibold text-[#702C3B]">
                    Transport Facilities
                  </h2>

                  <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#38282B]">
                    {transportFacility.summary}
                  </p>
                </RevealText>

                <RevealText delay={0.1}>
                  <ul className="space-y-2.5 border-t border-[#E5D9C8] pt-4 text-sm text-[#594549]">
                    {transportFacility.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </RevealText>

                <RevealText delay={0.16}>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      to="/contact-us/"
                      className="group inline-flex min-h-[44px] items-center gap-2 bg-[#702C3B] px-5 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                    >
                      <span>Enquire About Bus Routes</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <span className="text-xs text-[#7F602A]">
                      Routes &amp; availability confirmed with college office before academic start
                    </span>
                  </div>
                </RevealText>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Remaining Campus Facilities Organised by Category */}
      <section className="bg-[#FBF6EF] py-14 sm:py-20">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2 border-b border-[#E5D9C8] pb-6"
            role="tablist"
            aria-label="Filter facilities by category"
          >
            {OTHER_FACILITY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#702C3B] bg-[#702C3B] text-[#FBF6EF]'
                      : 'border-[#E5D9C8] bg-[#F3ECE1]/50 text-[#38282B] hover:border-[#702C3B]/45'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((facility, idx) => (
              <FacilityCard key={facility.id} facility={facility} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
