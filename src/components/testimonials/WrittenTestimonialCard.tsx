import { useState } from 'react';
import { Quote, User } from 'lucide-react';
import type { WrittenTestimonial } from '@/data/testimonials';

interface WrittenTestimonialCardProps {
  testimonial: WrittenTestimonial;
}

export function WrittenTestimonialCard({ testimonial }: WrittenTestimonialCardProps) {
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(!testimonial.portraitSrc);

  return (
    <blockquote className="flex h-full flex-col justify-between border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-8 shadow-[0_12px_36px_rgba(56,40,43,0.05)]">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <Quote className="h-8 w-8 text-[#C7A66A]" aria-hidden="true" />
          {testimonial.historicalContext && (
            <span className="text-[11px] font-medium text-[#7F602A] text-right">
              {testimonial.historicalContext}
            </span>
          )}
        </div>

        <p className="font-editorial text-xl sm:text-2xl leading-relaxed text-[#38282B]">
          “{testimonial.quote}”
        </p>
      </div>

      <footer className="mt-7 pt-5 border-t border-[#E5D9C8] flex items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#C7A66A]/60 bg-[#F3ECE1] flex items-center justify-center">
          {!portraitFailed && testimonial.portraitSrc && (
            <img
              src={testimonial.portraitSrc}
              alt={testimonial.portraitAlt ?? `${testimonial.author} portrait`}
              loading="lazy"
              onLoad={() => setPortraitLoaded(true)}
              onError={() => setPortraitFailed(true)}
              className={`h-full w-full object-cover ${portraitLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          {(portraitFailed || !portraitLoaded) && (
            <User className="h-6 w-6 text-[#702C3B]/70" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0">
          <cite className="not-italic block font-editorial text-xl sm:text-2xl font-semibold text-[#702C3B]">
            {testimonial.author}
          </cite>
          <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#594549]">
            {testimonial.relationship}
            {testimonial.batchOrYear ? ` · ${testimonial.batchOrYear}` : ''}
          </span>
        </div>
      </footer>
    </blockquote>
  );
}
