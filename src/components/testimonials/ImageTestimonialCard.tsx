import { Expand } from 'lucide-react';
import type { ImageTestimonial } from '@/data/testimonials';
import { ResponsiveMediaPlaceholder } from '@/components/ui/ResponsiveMediaPlaceholder';

interface ImageTestimonialCardProps {
  item: ImageTestimonial;
  onSelect: () => void;
}

export function ImageTestimonialCard({ item, onSelect }: ImageTestimonialCardProps) {
  const aspectRatio =
    item.orientation === 'portrait'
      ? '4:5'
      : item.orientation === 'square'
        ? '1:1'
        : '4:3';

  return (
    <article className="group flex h-full flex-col border border-[#E5D9C8] bg-[#FBF6EF] transition-colors hover:border-[#702C3B]/45">
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Open ${item.title} in full readable view`}
        className="relative block w-full text-left cursor-pointer focus:outline-none"
      >
        {/* object-contain prevents cropping embedded parent testimonial text */}
        <ResponsiveMediaPlaceholder
          src={item.imageSrc}
          alt={item.alt}
          title={item.label}
          subtitle="Tap to open full-size readable card"
          recommendedDimensions={item.recommendedDimensions}
          aspectRatio={aspectRatio}
          fit="contain"
          variant="light"
          overlay={
            <span className="absolute bottom-3 right-3 z-20 inline-flex h-11 min-w-[44px] items-center gap-1.5 bg-[#38282B]/85 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#FBF6EF] shadow-sm group-hover:bg-[#702C3B] transition-colors">
              <Expand className="h-3.5 w-3.5 text-[#C7A66A]" aria-hidden="true" />
              <span>View</span>
            </span>
          }
        />
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F602A]">
            {item.relationship ?? 'Parent Feedback Poster'}
          </span>
          <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-semibold text-[#38282B]">
            {item.title}
          </h3>
        </div>
        {item.parentName && (
          <p className="mt-2 text-sm font-medium text-[#702C3B]">{item.parentName}</p>
        )}
      </div>
    </article>
  );
}
