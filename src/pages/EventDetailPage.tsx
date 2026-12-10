import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { EVENTS } from '@/data/events';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0];

  useDocumentMeta({
    title: `${event.title} | The Regency PU College`,
    description: event.summary,
    canonicalPath: `/events/${event.slug}/`,
  });

  return (
    <>
      <PageHero
        eyebrow={`${event.category} · ${event.dateLabel}`}
        titleLines={[event.title]}
        subtitle={event.summary}
        breadcrumbs={[
          { label: 'Events & Updates', path: '/events/' },
          { label: event.title },
        ]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5D9C8] pb-4 text-xs text-[#594549]">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-[#702C3B]">
              <Calendar className="h-4 w-4 text-[#C7A66A]" />
              {event.dateLabel}
            </span>
            <Link
              to="/events/"
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#702C3B] hover:text-[#963F50]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Events</span>
            </Link>
          </div>

          <ImagePlaceholder imageId={event.imageId} aspectClass="aspect-[16/10]" />

          <div className="space-y-5 text-base leading-relaxed text-[#38282B]/90">
            {event.fullDescription.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {event.highlights && (
            <div className="border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#702C3B]">
                Event Highlights
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-[#38282B]">
                {event.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
