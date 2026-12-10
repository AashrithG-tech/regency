import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CAMPUS_LIFE_ACTIVITIES } from '@/data/facilities';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function CampusLifePage() {
  useDocumentMeta({
    title: 'Campus Life & Student Experience | The Regency PU College',
    description:
      'Sports, Kalarava cultural fests, Literary Club, Dhiksoochi workshops, educational visits to ISRO/GKVK/VITM, and student life at Regency PU College.',
    canonicalPath: '/campus-life/',
  });

  return (
    <>
      <PageHero
        eyebrow="Student Experience"
        titleLines={['Learning. Exploring.', 'Growing Together.']}
        subtitle="Co-curricular clubs, cultural celebrations, educational excursions, and athletics that shape confident, empathetic young adults."
        breadcrumbs={[{ label: 'Campus Life' }]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Beyond Textbooks"
            lines={['Holistic Development', 'Across Campus']}
            subtitle="Every student is encouraged to participate in cultural forums, literary discussions, sports meets, and experiential institutional visits."
          />

          <div className="mt-14 space-y-14">
            {CAMPUS_LIFE_ACTIVITIES.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border border-[#E5D9C8] bg-[#F3ECE1]/45 p-6 sm:p-8"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <RevealImage>
                      <ImagePlaceholder imageId={item.imageId} aspectClass="aspect-[3/2]" />
                    </RevealImage>
                  </div>
                  <div className={`lg:col-span-6 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                    <RevealText>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                        {item.subtitle}
                      </span>
                      <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#38282B]">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#594549]">
                        {item.description}
                      </p>
                    </RevealText>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/gallery/"
              className="group inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
            >
              <span>Browse Photo Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/sports/"
              className="inline-flex min-h-[46px] items-center border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
            >
              Sports &amp; Athletics
            </Link>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
