import { useMemo, useState } from 'react';
import { EVENTS } from '@/data/events';
import type { EventItem } from '@/types';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { EventCard } from '@/components/ui/EventCard';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const EVENT_CATEGORIES: Array<'All' | EventItem['category']> = [
  'All',
  'College Announcements',
  'Academic Events',
  'Workshops',
  'Cultural Activities',
  'Sports Events',
  'Educational Visits',
];

export function EventsPage() {
  useDocumentMeta({
    title: 'Events, Announcements & Archive | The Regency PU College',
    description:
      'Admission announcements, Graduation Day, Kalarava cultural fests, Dhiksoochi workshops, KSTA STEM Fair, and educational visits at The Regency PU College.',
    canonicalPath: '/events/',
  });

  const [category, setCategory] = useState<'All' | EventItem['category']>('All');

  const filteredEvents = useMemo(
    () => (category === 'All' ? EVENTS : EVENTS.filter((e) => e.category === category)),
    [category],
  );

  return (
    <>
      <PageHero
        eyebrow="Campus News & Archive"
        titleLines={['Events, Announcements', '& Updates']}
        subtitle="Current 2027–2028 admission notices and accurately dated historical archives of Regency seminars, cultural celebrations, and field visits."
        breadcrumbs={[{ label: 'Events & Updates' }]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 border-b border-[#E5D9C8] pb-8" role="tablist">
            {EVENT_CATEGORIES.map((cat) => {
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
            {filteredEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
