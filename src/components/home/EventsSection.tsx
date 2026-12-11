import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { EVENTS } from '@/data/events';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

/**
 * Announcements & Campus Archive — Warm Parchment (#F0E5D8) Editorial Campus Journal layout,
 * distinguishing current announcements from dated historical archive entries without a repetitive grid.
 */
export function EventsSection() {
  const currentNotice = EVENTS.find((e) => !e.isArchived) ?? EVENTS[0];
  const archivedEntries = EVENTS.filter((e) => e.id !== currentNotice.id).slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[#F0E5D8] py-14 sm:py-20 border-b border-[#C7A66A]/35">
      {/* Subtle architectural linework & low-opacity campus backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true">
        <ImagePlaceholder
          imageId="assemblyArea"
          aspectClass="h-full w-full"
          variant="light"
          decorativeBackground
          className="border-0"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Campus Journal"
            lines={['Announcements & Campus Archive']}
            subtitle="Current academic notices alongside dated records of Regency workshops, celebrations, and excursions."
          />

          <Link
            to="/events/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] transition-colors shrink-0"
          >
            <span>Explore Full Archive</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Editorial Split Journal: Featured Current Announcement + Dated Archive Flexbox List */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Featured Current Notice */}
          <div className="lg:col-span-5">
            <RevealText>
              <article className="border border-[#C7A66A]/50 bg-[#FBF6EF] p-5 sm:p-6 shadow-[0_14px_38px_rgba(56,40,43,0.06)]">
                <RevealImage>
                  <ImagePlaceholder
                    imageId={currentNotice.imageId}
                    aspectClass="aspect-[3/2]"
                    variant="light"
                  />
                </RevealImage>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-[#702C3B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBF6EF]">
                      Current Announcement
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7F602A]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {currentNotice.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-subheading font-semibold text-[#38282B]">
                    <Link to={`/events/${currentNotice.slug}/`} className="hover:text-[#702C3B] transition-colors">
                      {currentNotice.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#594549]">
                    {currentNotice.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E5D9C8]">
                    <Link
                      to={`/events/${currentNotice.slug}/`}
                      className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealText>
          </div>

          {/* Dated Archive Timeline / Flexbox Journal Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#C7A66A]/45 border-y border-[#C7A66A]/45">
            {archivedEntries.map((entry, idx) => (
              <RevealText key={entry.id} delay={idx * 0.06} yOffset={14}>
                <article className="group flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 sm:py-6">
                  <div className="w-full sm:w-40 shrink-0">
                    <ImagePlaceholder
                      imageId={entry.imageId}
                      aspectClass="aspect-[3/2]"
                      variant="light"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-semibold uppercase tracking-[0.14em] text-[#7F602A]">
                          {entry.dateLabel}
                        </span>
                        <span className="text-[#C7A66A]" aria-hidden="true">·</span>
                        <span className="text-[#594549]">{entry.category}</span>
                      </div>

                      <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
                        <Link to={`/events/${entry.slug}/`}>{entry.title}</Link>
                      </h3>

                      <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#594549]">
                        {entry.summary}
                      </p>
                    </div>

                    <div className="mt-3">
                      <Link
                        to={`/events/${entry.slug}/`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
