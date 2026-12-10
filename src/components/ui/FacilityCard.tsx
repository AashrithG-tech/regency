import type { FacilityItem } from '@/types';
import { RevealImage } from '@/components/animations/RevealImage';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

interface FacilityCardProps {
  facility: FacilityItem;
  index?: number;
  aspectClass?: string;
}

export function FacilityCard({
  facility,
  index = 0,
  aspectClass = 'aspect-[4/3]',
}: FacilityCardProps) {
  return (
    <article className="group flex flex-col border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden transition-all duration-500 hover:border-[#702C3B]/40 hover:shadow-[0_16px_40px_rgba(56,40,43,0.08)]">
      <RevealImage delay={(index % 3) * 0.07}>
        <div className="relative overflow-hidden">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ImagePlaceholder imageId={facility.imageId} aspectClass={aspectClass} variant="light" />
          </div>
          <div className="pointer-events-none absolute top-3 left-3 z-20 bg-[#38282B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
            {facility.category}
          </div>
        </div>
      </RevealImage>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-editorial text-subheading font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
          {facility.title}
        </h3>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#594549]">{facility.summary}</p>
        <ul className="mt-4 pt-4 border-t border-[#E5D9C8]/80 space-y-1.5 text-sm text-[#38282B]/85">
          {facility.details.map((detail) => (
            <li key={detail} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C7A66A]" aria-hidden="true" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
