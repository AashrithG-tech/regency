import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSTITUTION, LEADERSHIP } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function PrincipalsMessagePage() {
  useDocumentMeta({
    title: "Principal's Message | The Regency PU College",
    description:
      'Read the official welcome and academic vision from Principal Ms. Rama Kartik, M.A., M.Ed., at The Regency PU College, Vidyaranyapura.',
    canonicalPath: '/principals-message/',
  });

  const { principal } = LEADERSHIP;

  return (
    <>
      <PageHero
        eyebrow="Academic Leadership"
        titleLines={["Principal's Message"]}
        subtitle={`Guidance and welcome from ${principal.name}, ${principal.role}.`}
        breadcrumbs={[
          { label: 'About Us', path: '/about-regency/' },
          { label: "Principal's Message" },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <RevealImage>
                <ImagePlaceholder
                  imageId="principalPortrait"
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
              </RevealImage>
              <div className="mt-5 border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6">
                <p className="font-editorial text-2xl font-semibold text-[#702C3B]">
                  {principal.name}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#594549]">
                  {principal.role}
                </p>
                <p className="mt-3 text-xs text-[#7F602A]">{principal.verificationNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <RevealText>
                <div className="border-l-2 border-[#C7A66A] pl-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                    Institutional Motto
                  </p>
                  <p className="mt-2 font-editorial italic text-3xl text-[#702C3B]">
                    “{INSTITUTION.motto}”
                  </p>
                </div>
              </RevealText>

              {principal.messageParagraphs.map((paragraph, idx) => (
                <RevealText key={idx} delay={idx * 0.08}>
                  <p className="text-base sm:text-lg leading-relaxed text-[#38282B]/90">
                    {paragraph}
                  </p>
                </RevealText>
              ))}

              <RevealText delay={0.28}>
                <div className="border border-[#E5D9C8] bg-[#F3ECE1]/65 p-6 text-sm text-[#594549]">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#702C3B]">
                    Historical Recognition Context
                  </span>
                  <p className="mt-2">{principal.historicalHighlight}</p>
                </div>
              </RevealText>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/course-offered/"
                  className="group inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Explore Academic Programmes</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact-us/"
                  className="inline-flex min-h-[46px] items-center border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
                >
                  Schedule a Campus Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
