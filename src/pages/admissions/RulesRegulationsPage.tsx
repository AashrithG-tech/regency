import { CheckCircle2, Clock, IndianRupee } from 'lucide-react';
import { RULES_AND_REGULATIONS } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function RulesRegulationsPage() {
  useDocumentMeta({
    title: 'Rules & Regulations | The Regency PU College, Vidyaranyapura',
    description:
      'Student code of conduct, uniform, attendance norms, examination rules, fee guidelines, and college working hours at The Regency PU College.',
    canonicalPath: '/rules-and-regulations/',
  });

  return (
    <>
      <PageHero
        eyebrow="Campus Code & Discipline"
        titleLines={['College Rules', '& Regulations']}
        subtitle="Clear standards of conduct, punctuality, attendance, and academic responsibility that preserve a focused learning environment."
        breadcrumbs={[
          { label: 'Admissions', path: '/admission-process/' },
          { label: 'Rules & Regulations' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeader
              eyebrow="Student Conduct & Attendance"
              lines={['Expectations of', 'Decorum & Responsibility']}
            />

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {RULES_AND_REGULATIONS.conduct.map((rule, idx) => (
                <RevealText key={idx} delay={(idx % 4) * 0.04}>
                  <div className="flex h-full items-start gap-3.5 border border-[#E5D9C8] bg-[#F3ECE1]/45 p-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                    <p className="text-sm leading-relaxed text-[#38282B]">{rule}</p>
                  </div>
                </RevealText>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <RevealText>
              <div className="h-full border border-[#E5D9C8] bg-[#F3ECE1]/60 p-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                  <IndianRupee className="h-4 w-4 text-[#C7A66A]" />
                  <span>Fee Policy</span>
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  Payment of Fees
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#594549]">
                  {RULES_AND_REGULATIONS.fees.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#702C3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>

            <RevealText delay={0.1}>
              <div className="h-full border border-[#E5D9C8] bg-[#F3ECE1]/60 p-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                  <Clock className="h-4 w-4 text-[#C7A66A]" />
                  <span>Schedule &amp; Timings</span>
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  College Working Hours
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#594549]">
                  {RULES_AND_REGULATIONS.workingHoursPolicy.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#702C3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
