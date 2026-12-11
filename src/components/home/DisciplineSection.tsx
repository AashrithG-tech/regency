import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOMEPAGE_DISCIPLINE_PRINCIPLES } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';

/**
 * Concise homepage Discipline & Values summary (detailed rules reside on /rules-and-regulations/).
 */
export function DisciplineSection() {
  return (
    <section className="bg-[#FBF6EF] py-12 sm:py-16 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Values & Accountability"
            lines={['Discipline at Regency']}
            subtitle="A respectful, punctual campus culture that prepares students for higher education and civic responsibility."
          />

          <Link
            to="/rules-and-regulations/"
            className="group inline-flex min-h-[44px] items-center gap-2 border border-[#702C3B]/35 px-5 py-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOMEPAGE_DISCIPLINE_PRINCIPLES.map((item, idx) => (
            <RevealText key={item.label} delay={idx * 0.05} yOffset={12}>
              <div className="h-full border-t-2 border-[#C7A66A] bg-[#F3ECE1]/45 p-5">
                <h3 className="font-editorial text-xl font-semibold text-[#702C3B]">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#594549]">{item.note}</p>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
