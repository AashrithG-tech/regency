import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HISTORY_TIMELINE, INSTITUTION, LEADERSHIP } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function AboutRegencyPage() {
  useDocumentMeta({
    title: 'About Regency | The Regency PU College, Vidyaranyapura',
    description:
      'Discover the heritage of The Regency PU College in Vidyaranyapura, Bengaluru — established in 2010 under S.V. Educational Trust (est. 2002).',
    canonicalPath: '/about-regency/',
  });

  return (
    <>
      <PageHero
        eyebrow="About The Institution"
        titleLines={['Shaping Disciplined', 'Minds Since 2010']}
        subtitle="Founded under the aegis of S.V. Educational Trust (established 2002), The Regency PU College stands as a dedicated centre for Science and Commerce Pre-University education in Vidyaranyapura, Bengaluru."
        breadcrumbs={[{ label: 'About Us' }, { label: 'About Regency' }]}
      />

      {/* Institutional Introduction */}
      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Vidyaranyapura · North Bengaluru"
                lines={['A Focused Community', 'of Learning & Values']}
              />
              <RevealText delay={0.1}>
                <p className="text-base leading-relaxed text-[#594549]">
                  The Regency PU College is dedicated to delivering principled, high-standards
                  Pre-University education in the heart of Vidyaranyapura, North Bengaluru.
                  Affiliated to the {INSTITUTION.boardAffiliation} (College Code:{' '}
                  {INSTITUTION.collegeCode}), we guide students across two transformative years
                  between Class X and university or professional degree programmes.
                </p>
              </RevealText>
              <RevealText delay={0.16}>
                <p className="text-base leading-relaxed text-[#594549]">
                  With a calm, disciplined campus culture, dedicated attendance monitoring, in-house
                  counselling support, and experienced faculty, we combine rigorous Science (PCMB,
                  PCMC) and Commerce (CEBA) instruction with holistic co-curricular growth.
                </p>
              </RevealText>

              <RevealText delay={0.22}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    to="/vision-and-mission/"
                    className="group inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                  >
                    <span>Vision & Mission</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/faculty/"
                    className="inline-flex min-h-[46px] items-center border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
                  >
                    Meet Our Faculty
                  </Link>
                </div>
              </RevealText>
            </div>

            <div className="lg:col-span-6">
              <RevealImage>
                <ImagePlaceholder
                  imageId="campusHero"
                  aspectClass="aspect-[3/2]"
                  imgClassName="object-[center_42%]"
                  variant="light"
                />
              </RevealImage>
              <p className="mt-3 text-xs text-[#594549]">
                Campus Address: {INSTITUTION.address.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Milestones */}
      <section className="bg-[#F3ECE1]/65 py-20 sm:py-24 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Chronology"
            lines={['Trust & College Heritage']}
            subtitle="Distinct milestones marking the establishment of S.V. Educational Trust, Regency Public School, and The Regency Pre-University College."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HISTORY_TIMELINE.map((item, idx) => (
              <RevealText key={item.year} delay={idx * 0.1}>
                <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-8">
                  <span className="font-editorial text-5xl font-bold text-[#702C3B]">
                    {item.year}
                  </span>
                  <div className="my-4 h-[1px] w-12 bg-[#C7A66A]" aria-hidden="true" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#38282B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#594549]">{item.description}</p>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </section>

      {/* Managing Trustee Summary */}
      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <RevealImage>
                <ImagePlaceholder
                  imageId="managingTrustee"
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
              </RevealImage>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader
                eyebrow="Governing Leadership"
                lines={[LEADERSHIP.managingTrustee.name]}
                subtitle={LEADERSHIP.managingTrustee.role}
              />
              <blockquote className="border-l-2 border-[#C7A66A] pl-6 font-editorial italic text-2xl text-[#702C3B]">
                “{LEADERSHIP.managingTrustee.quote}”
              </blockquote>
              <p className="text-base leading-relaxed text-[#594549]">
                {LEADERSHIP.managingTrustee.messageParagraphs[1]}
              </p>
              <Link
                to="/management/"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50]"
              >
                <span>Read Full Director&apos;s Note</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
