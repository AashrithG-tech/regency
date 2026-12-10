import { INSTITUTION, LEADERSHIP } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function ManagementPage() {
  useDocumentMeta({
    title: 'Management & S.V. Educational Trust | The Regency PU College',
    description:
      'Governance and Managing Trustee message from Smt. M. Navaneetha, B.A., S.V. Educational Trust, Vidyaranyapura, Bengaluru.',
    canonicalPath: '/management/',
  });

  const { managingTrustee } = LEADERSHIP;

  return (
    <>
      <PageHero
        eyebrow="Governance & Trust"
        titleLines={['S.V. Educational Trust', '& Management']}
        subtitle="Guided since 2002 by Managing Trustee Smt. M. Navaneetha, B.A., and the Governing Council with an unwavering commitment to accessible, principled education."
        breadcrumbs={[
          { label: 'About Us', path: '/about-regency/' },
          { label: 'Management' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <RevealImage>
                <ImagePlaceholder
                  imageId="managingTrustee"
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
              </RevealImage>
              <div className="mt-5 border border-[#E5D9C8] bg-[#F3ECE1]/60 p-5">
                <p className="font-editorial text-2xl font-semibold text-[#702C3B]">
                  {managingTrustee.name}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#594549]">
                  {managingTrustee.role}
                </p>
                <p className="mt-3 text-xs text-[#594549]">
                  Institutions: {INSTITUTION.sisterInstitution} (2004) &amp; {INSTITUTION.name}{' '}
                  (2010)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="Director's Message"
                lines={['Educating Both Mind', 'and Character']}
              />

              <RevealText>
                <blockquote className="border-l-2 border-[#C7A66A] pl-6 py-2 font-editorial italic text-2xl sm:text-3xl text-[#38282B]">
                  “{managingTrustee.quote}”
                </blockquote>
              </RevealText>

              {managingTrustee.messageParagraphs.map((paragraph, idx) => (
                <RevealText key={idx} delay={idx * 0.08}>
                  <p className="text-base leading-relaxed text-[#594549]">{paragraph}</p>
                </RevealText>
              ))}

              <RevealText delay={0.3}>
                <div className="mt-8 border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6 sm:p-8">
                  <h3 className="font-editorial text-2xl font-semibold text-[#702C3B]">
                    Partnership with Parents
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#594549]">
                    As the knowledge landscape evolves rapidly, our faculty continually adopt
                    effective instructional and technological practices—supported by seamless
                    coordination between educators, students, and parents to prepare young learners
                    for higher education and civic responsibility.
                  </p>
                </div>
              </RevealText>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
