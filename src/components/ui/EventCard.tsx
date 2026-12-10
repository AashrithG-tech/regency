import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import type { EventItem } from '@/types';
import { RevealImage } from '@/components/animations/RevealImage';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

interface EventCardProps {
  event: EventItem;
  index?: number;
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  return (
    <article className="group flex flex-col border border-[#E5D9C8] bg-[#FBF6EF] transition-all duration-400 hover:border-[#702C3B]/45 hover:shadow-[0_14px_38px_rgba(56,40,43,0.08)]">
      <RevealImage delay={(index % 3) * 0.07}>
        <div className="overflow-hidden">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ImagePlaceholder imageId={event.imageId} aspectClass="aspect-[3/2]" variant="light" />
          </div>
        </div>
      </RevealImage>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-block border border-[#702C3B]/20 bg-[#F3ECE1] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#702C3B]">
              {event.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#594549]">
              <Calendar className="h-3.5 w-3.5 text-[#7F602A]" aria-hidden="true" />
              <span>{event.dateLabel}</span>
            </span>
          </div>

          <h3 className="mt-4 font-editorial text-subheading font-semibold leading-snug text-[#38282B] group-hover:text-[#702C3B] transition-colors">
            <Link to={`/events/${event.slug}/`}>{event.title}</Link>
          </h3>

          <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#594549]">{event.summary}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E5D9C8]">
          <Link
            to={`/events/${event.slug}/`}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] group-hover:text-[#963F50] transition-colors"
          >
            <span>Read More</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
