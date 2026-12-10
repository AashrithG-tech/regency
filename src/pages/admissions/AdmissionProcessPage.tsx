import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { ADMISSION_PROCEDURE, INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function AdmissionProcessPage() {
  useDocumentMeta({
    title: 'Admission Process | The Regency PU College, Vidyaranyapura',
    description:
      'Step-by-step Pre-University admission procedure, eligibility criteria, and transfer certificate norms at The Regency PU College, Bengaluru.',
    canonicalPath: '/admission-process/',
  });

  return (
    <>
      <PageHero
        eyebrow={`Admissions ${INSTITUTION.academicYear}`}
        titleLines={['Admission Process', '& Eligibility Norms']}
        subtitle="Clear, parent-friendly admission steps for I PUC and II PUC admissions across Science and Commerce streams."
        breadcrumbs={[
          { label: 'Admissions' },
          { label: 'Admission Process' },
        ]}
      />

      {/* 4-Step Procedure */}
      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Step-by-Step Procedure"
            lines={['How to Apply', 'to Regency PU College']}
            subtitle="Admissions open at the beginning of the academic year following the schedule notified by the college office."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_PROCEDURE.steps.map((item, idx) => (
              <RevealText key={item.step} delay={idx * 0.08}>
                <div className="h-full border border-[#E5D9C8] bg-[#F3ECE1]/50 p-7">
                  <span className="font-editorial text-4xl font-bold text-[#702C3B]">
                    {item.step}
                  </span>
                  <div className="my-4 h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#38282B]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#594549]">{item.description}</p>
                </div>
              </RevealText>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/apply-online/"
              className="group inline-flex min-h-[48px] items-center gap-2 bg-[#702C3B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
            >
              <span>Proceed to Online Enquiry Form</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/rules-and-regulations/"
              className="inline-flex min-h-[48px] items-center border border-[#702C3B]/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
            >
              Read Rules &amp; Regulations
            </Link>
          </div>
        </div>
      </section>

      {/* Eligibility & Norms */}
      <section className="bg-[#F3ECE1]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <RevealText>
              <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-8 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Academic Criteria
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  Eligibility Requirements
                </h2>
                <ul className="mt-6 space-y-4">
                  {ADMISSION_PROCEDURE.eligibility.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#594549]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#702C3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>

            <RevealText delay={0.1}>
              <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-8 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Mandatory Documentation
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  Transfer &amp; Migration Norms
                </h2>
                <ul className="mt-6 space-y-4">
                  {ADMISSION_PROCEDURE.norms.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#594549]">
                      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#C7A66A]" />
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
