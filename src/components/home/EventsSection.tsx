import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENTS } from '@/data/events';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EventCard } from '@/components/ui/EventCard';

export function EventsSection() {
  const featuredEvents = EVENTS.slice(0, 3);

  return (
    <section className="bg-[#F3ECE1]/50 py-16 sm:py-24 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Announcements & Campus Archive"
            lines={['Events, Seminars', '& Academic Updates']}
            subtitle="Current admissions notices alongside accurately dated archived highlights from campus life, workshops, and educational visits."
          />

          <Link
            to="/events/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50] shrink-0"
          >
            <span>View All Updates</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          {featuredEvents.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
