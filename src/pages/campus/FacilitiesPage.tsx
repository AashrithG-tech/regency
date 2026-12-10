import { useMemo, useState } from 'react';
import { FACILITIES } from '@/data/facilities';
import type { FacilityItem } from '@/types';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { FacilityCard } from '@/components/ui/FacilityCard';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const CATEGORIES: Array<'All' | FacilityItem['category']> = [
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
      'Explore classrooms, Physics/Chemistry/Biology/Computer labs, exhaustive library, vocational workshops, playgrounds, indoor games, and optional college transport.',
    canonicalPath: '/facilities/',
  });

  const [category, setCategory] = useState<'All' | FacilityItem['category']>('All');

  const filtered = useMemo(() => {
    return category === 'All'
      ? FACILITIES
      : FACILITIES.filter((item) => item.category === category);
  }, [category]);

  return (
    <>
      <PageHero
        eyebrow="Campus Infrastructure"
        titleLines={['Infrastructure', '& Campus Facilities']}
        subtitle="A comfortable, safe, well-connected campus in Vidyaranyapura equipped with discipline-specific classrooms, laboratories, an exhaustive library, sports grounds, and optional college transport."
        breadcrumbs={[
          { label: 'Campus Life', path: '/campus-life/' },
          { label: 'Infrastructure & Facilities' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2 border-b border-[#E5D9C8] pb-8"
            role="tablist"
            aria-label="Filter facilities by category"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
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
