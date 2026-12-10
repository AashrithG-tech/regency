import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { ACADEMIC_OVERVIEW, CORE_PROGRAMMES, SUPPLEMENTARY_AND_COACHING } from '@/data/academics';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function CommercePage() {
  useDocumentMeta({
    title: 'Commerce Stream (CEBA) | The Regency PU College',
    description:
      'Commerce PU College in Vidyaranyapura, Bengaluru offering CEBA (Computer Science, Economics, Business Studies, Accountancy) plus supplementary Tally certification.',
    canonicalPath: '/commerce/',
  });

  const ceba = CORE_PROGRAMMES.find((p) => p.id === 'ceba')!;
  const tally = SUPPLEMENTARY_AND_COACHING.find((p) => p.id === 'tally')!;

  return (
    <>
      <PageHero
        eyebrow="Commerce Stream · Karnataka PUC Board"
        titleLines={['Commerce Programme', 'CEBA & Financial Studies']}
        subtitle="Building analytical fluency in Accountancy, Business Studies, Economics, and Computer Science for future professionals and entrepreneurs."
        breadcrumbs={[
          { label: 'Academics', path: '/course-offered/' },
          { label: 'Commerce' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Combination CEBA"
                lines={[ceba.fullTitle]}
              />
              <RevealText>
                <p className="text-base leading-relaxed text-[#594549]">{ceba.description}</p>
              </RevealText>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]">
                    Core &amp; Language Subjects
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#38282B]">
                    {ceba.subjects.map((sub) => (
                      <li key={sub} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]">
                    Career &amp; Degree Pathways
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#594549]">
                    {ceba.careerPathways.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#702C3B]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#594549] pt-2">
                Duration: {ACADEMIC_OVERVIEW.duration} · Eligibility: {ceba.eligibility}
              </p>

              <div className="pt-2">
                <Link
                  to="/apply-online/"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Apply for Commerce (CEBA)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealImage>
                <ImagePlaceholder imageId="commerceClassroom" aspectClass="aspect-[4/3]" />
              </RevealImage>
            </div>
          </div>
        </div>
      </section>

      {/* Supplementary Tally Callout */}
      <section className="bg-[#F3ECE1]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border border-[#E5D9C8] bg-[#FBF6EF] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                <Award className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
                <span>Supplementary Certification (Optional Add-On)</span>
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#38282B]">
                {tally.title}
              </h2>
              <p className="text-base leading-relaxed text-[#594549]">{tally.description}</p>
              <Link
                to="/tally-certification/"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50]"
              >
                <span>Explore Tally Certification</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <ImagePlaceholder imageId="tallyTraining" aspectClass="aspect-[3/2]" />
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
