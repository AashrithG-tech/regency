import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SUPPLEMENTARY_AND_COACHING } from '@/data/academics';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

interface CoachingProgramPageProps {
  programId: 'puc-cet' | 'neet' | 'jee' | 'tally';
}

export function CoachingProgramPage({ programId }: CoachingProgramPageProps) {
  const programme =
    SUPPLEMENTARY_AND_COACHING.find((p) => p.id === programId) ?? SUPPLEMENTARY_AND_COACHING[0];

  useDocumentMeta({
    title: `${programme.title} | The Regency PU College`,
    description: `${programme.fullTitle} at The Regency PU College, Vidyaranyapura, Bengaluru. ${programme.tagline}.`,
    canonicalPath: programme.path,
  });

  const otherPrograms = SUPPLEMENTARY_AND_COACHING.filter((p) => p.id !== programme.id);

  return (
    <>
      <PageHero
        eyebrow={`${programme.stream} · ${programme.code}`}
        titleLines={[programme.title]}
        subtitle={programme.tagline}
        breadcrumbs={[
          { label: 'Academics', path: '/course-offered/' },
          { label: programme.title },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow={programme.duration}
                lines={[programme.fullTitle]}
              />

              <RevealText>
                <p className="text-base leading-relaxed text-[#594549]">{programme.description}</p>
              </RevealText>

              {programme.id === 'tally' && (
                <RevealText delay={0.08}>
                  <div className="border-l-2 border-[#C7A66A] bg-[#F3ECE1]/60 p-4 text-sm text-[#38282B]">
                    Note: Tally Certification is offered as a value-added supplementary skill
                    certification alongside regular Karnataka PU Board streams, not as an independent
                    PUC stream.
                  </div>
                </RevealText>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                    Key Focus Areas
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#38282B]">
                    {programme.subjects.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                    Target Pathways
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#594549]">
                    {programme.careerPathways.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#702C3B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/apply-online/"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Enquire / Apply Online</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-xs text-[#594549]">
                  Eligibility: {programme.eligibility}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealImage>
                <ImagePlaceholder imageId={programme.imageId} aspectClass="aspect-[3/2]" />
              </RevealImage>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tracks */}
      <section className="bg-[#F3ECE1]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#38282B]">
            Explore Other Specialised Tracks
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherPrograms.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="group border border-[#E5D9C8] bg-[#FBF6EF] p-6 hover:border-[#702C3B]/50 transition-colors"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                  {item.stream}
                </span>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#38282B] group-hover:text-[#702C3B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#594549]">{item.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#702C3B]">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
