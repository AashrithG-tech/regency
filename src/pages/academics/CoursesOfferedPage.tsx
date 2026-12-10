import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ACADEMIC_OVERVIEW,
  CORE_PROGRAMMES,
  SUPPLEMENTARY_AND_COACHING,
} from '@/data/academics';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProgrammeCard } from '@/components/ui/ProgrammeCard';
import { RevealText } from '@/components/animations/RevealText';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function CoursesOfferedPage() {
  useDocumentMeta({
    title: 'Courses Offered | The Regency PU College, Vidyaranyapura',
    description:
      'Two-year Karnataka PUC Board courses in Science (PCMB, PCMC) and Commerce (CEBA), plus KCET, NEET, JEE coaching and Tally certification.',
    canonicalPath: '/course-offered/',
  });

  return (
    <>
      <PageHero
        eyebrow="Academics & Curriculum"
        titleLines={['Courses Offered', '& Academic Structure']}
        subtitle="Two-year Pre-University courses affiliated to the Department of Pre-University Education, Government of Karnataka."
        breadcrumbs={[{ label: 'Academics' }, { label: 'Courses Offered' }]}
      />

      {/* Part 1 & Part 2 Structure */}
      <section className="bg-[#FBF6EF] py-20 sm:py-24 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealText className="lg:col-span-5">
              <div className="h-full border border-[#E5D9C8] bg-[#F3ECE1]/60 p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Part I · Languages
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  Compulsory Language Pair
                </h2>
                <ul className="mt-6 space-y-4 text-sm text-[#38282B]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                    <div>
                      <span className="font-semibold">First Language:</span>{' '}
                      {ACADEMIC_OVERVIEW.languages.firstLanguage}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                    <div>
                      <span className="font-semibold">Second Language (Choose One):</span>{' '}
                      {ACADEMIC_OVERVIEW.languages.secondLanguages.join(', ')}
                    </div>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-[#E5D9C8] space-y-2 text-xs text-[#594549]">
                  <p>
                    <strong className="text-[#38282B]">Duration:</strong> {ACADEMIC_OVERVIEW.duration}
                  </p>
                  <p>
                    <strong className="text-[#38282B]">Eligibility:</strong>{' '}
                    {ACADEMIC_OVERVIEW.eligibility}
                  </p>
                </div>
              </div>
            </RevealText>

            <RevealText delay={0.1} className="lg:col-span-7">
              <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Part II · Core Stream Combinations
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
                  Science &amp; Commerce Combinations
                </h2>
                <p className="mt-2 text-sm text-[#594549]">
                  Each combination comprises four core subjects taught by experienced subject
                  lecturers and supported by laboratory and computer practicals.
                </p>

                <div className="mt-6 divide-y divide-[#E5D9C8]">
                  {CORE_PROGRAMMES.map((prog) => (
                    <div
                      key={prog.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                          {prog.stream}
                        </span>
                        <h3 className="font-editorial text-2xl font-semibold text-[#38282B]">
                          {prog.code} — {prog.fullTitle}
                        </h3>
                      </div>
                      <Link
                        to={prog.path}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] shrink-0"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </RevealText>
          </div>
        </div>
      </section>

      {/* Core Programmes Cards */}
      <section className="bg-[#F3ECE1]/50 py-20 sm:py-24 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Stream Details"
            lines={['Core Pre-University', 'Combinations']}
          />
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {CORE_PROGRAMMES.map((prog, idx) => (
              <ProgrammeCard key={prog.id} programme={prog} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Coaching & Tally Supplementary Track */}
      <section className="bg-[#FBF6EF] py-20 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Competitive Readiness & Certifications"
            lines={['Integrated Coaching &', 'Supplementary Skill Tracks']}
            subtitle="Alongside board preparation, Regency offers integrated competitive entrance coaching for Science students and supplementary Tally certification for accounting mastery."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {SUPPLEMENTARY_AND_COACHING.map((track, idx) => (
              <ProgrammeCard key={track.id} programme={track} index={idx} layout="compact" />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
