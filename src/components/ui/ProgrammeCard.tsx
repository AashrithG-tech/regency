import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { AcademicProgramme } from '@/types';
import { RevealImage } from '@/components/animations/RevealImage';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

interface ProgrammeCardProps {
  programme: AcademicProgramme;
  index?: number;
  layout?: 'featured' | 'compact';
}

export function ProgrammeCard({ programme, index = 0, layout = 'featured' }: ProgrammeCardProps) {
  return (
    <article className="group flex flex-col border border-[#E5D9C8] bg-[#FBF6EF] transition-all duration-500 hover:border-[#702C3B]/45 hover:shadow-[0_18px_45px_rgba(56,40,43,0.08)]">
      <RevealImage delay={index * 0.08}>
        <div className="overflow-hidden">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ImagePlaceholder
              imageId={programme.imageId}
              aspectClass={layout === 'featured' ? 'aspect-[16/10]' : 'aspect-[4/3]'}
              variant="light"
            />
          </div>
        </div>
      </RevealImage>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
              {programme.stream} · {programme.code}
            </span>
            <span className="text-[11px] text-[#594549]">{programme.duration}</span>
          </div>

          <h3 className="mt-3 font-editorial text-subheading font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
            {programme.title}
          </h3>
          <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#702C3B]">{programme.fullTitle}</p>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#594549]">{programme.description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {programme.subjects.slice(0, 4).map((subject) => (
              <span
                key={subject}
                className="border border-[#E5D9C8] bg-[#F3ECE1]/70 px-2.5 py-1 text-[11px] font-medium text-[#38282B]"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E5D9C8] flex items-center justify-between">
          <Link
            to={programme.path}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] group-hover:text-[#963F50] transition-colors"
          >
            <span>Explore Programme</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
