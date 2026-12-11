import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FlaskConical } from 'lucide-react';
import { ACADEMIC_OVERVIEW, CORE_PROGRAMMES } from '@/data/academics';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function SciencePage() {
  useDocumentMeta({
    title: 'Science Stream (PCMB & PCMC) | The Regency PU College',
    description:
      'Science PU courses (PCMB and PCMC) in Vidyaranyapura, Bengaluru with spacious Physics, Chemistry, Biology & Computer laboratories and CET/NEET/JEE coaching.',
    canonicalPath: '/science/',
  });

  const scienceProgrammes = CORE_PROGRAMMES.filter((p) => p.stream === 'Science');

  return (
    <>
      <PageHero
        eyebrow="Science Stream · Karnataka PUC Board"
        titleLines={['Science Programmes', 'PCMB & PCMC']}
        subtitle="Rigorous scientific inquiry, dedicated laboratories, and integrated preparation for Medicine, Engineering, Computing, and Research."
        breadcrumbs={[
          { label: 'Academics', path: '/course-offered/' },
          { label: 'Science' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Scientific Foundation"
                lines={['Concept Mastery &', 'Hands-On Laboratories']}
              />
              <RevealText>
                <p className="text-base leading-relaxed text-[#594549]">
                  Supported by qualified Science and Computer Science lecturers, state-of-the-art
                  laboratories, and structured board exam mentorship, The Regency PU College offers
                  a focused Science environment in North Bengaluru.
                </p>
              </RevealText>
              <RevealText delay={0.1}>
                <p className="text-base leading-relaxed text-[#594549]">
                  Our two-year Science curriculum pairs classroom instruction with practical
                  experimentation in Physics, Chemistry, Biology, and Computer Science—equipping
                  graduates for top medical, engineering, and pure-science institutions.
                </p>
              </RevealText>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-[#E5D9C8] bg-[#F3ECE1]/60 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                    1st &amp; 2nd Languages
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#38282B]">
                    English + Kannada / Hindi / Sanskrit
                  </p>
                </div>
                <div className="border border-[#E5D9C8] bg-[#F3ECE1]/60 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                    Integrated Coaching
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#38282B]">
                    KCET, NEET &amp; JEE Tracks
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <RevealImage>
                <ImagePlaceholder imageId="physicsLab" aspectClass="aspect-[3/2]" />
              </RevealImage>
              <RevealImage delay={0.08}>
                <ImagePlaceholder imageId="chemistryLab" aspectClass="aspect-[3/2]" />
              </RevealImage>
              <RevealImage delay={0.12}>
                <ImagePlaceholder
                  imageId="biologyLab"
                  aspectClass="aspect-[3/2]"
                  imgClassName="object-[46%_center]"
                />
              </RevealImage>
              <RevealImage delay={0.16}>
                <ImagePlaceholder imageId="computerLab" aspectClass="aspect-[3/2]" />
              </RevealImage>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed PCMB & PCMC Breakdown */}
      <section className="bg-[#F3ECE1]/55 py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 space-y-12">
          {scienceProgrammes.map((prog, idx) => (
            <RevealText key={prog.id} delay={idx * 0.08}>
              <div className="grid grid-cols-1 gap-8 border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <ImagePlaceholder
                    imageId={prog.imageId}
                    aspectClass={prog.id === 'pcmb' ? 'aspect-[16/10]' : 'aspect-[3/2]'}
                    imgClassName="object-[46%_center]"
                  />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                      <FlaskConical className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
                      <span>Combination {prog.code}</span>
                    </span>
                    <span className="text-xs text-[#594549]">{ACADEMIC_OVERVIEW.duration}</span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#38282B]">
                    {prog.fullTitle}
                  </h2>
                  <p className="text-base leading-relaxed text-[#594549]">{prog.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]">
                        Subjects Included
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#38282B]">
                        {prog.subjects.map((sub) => (
                          <li key={sub} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]">
                        Higher Education Pathways
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#594549]">
                        {prog.careerPathways.map((pathway) => (
                          <li key={pathway} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#702C3B]" />
                            <span>{pathway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-3">
                    <Link
                      to="/apply-online/"
                      className="inline-flex items-center gap-2 bg-[#702C3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                    >
                      <span>Apply for {prog.code}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={prog.code === 'PCMB' ? '/neet-program/' : '/puc-cet-coaching/'}
                      className="inline-flex items-center border border-[#702C3B]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
                    >
                      {prog.code === 'PCMB' ? 'NEET Coaching Track' : 'PUC + CET Coaching'}
                    </Link>
                  </div>
                </div>
              </div>
            </RevealText>
          ))}
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
