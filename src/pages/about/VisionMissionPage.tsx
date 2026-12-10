import { INSTITUTION, VISION_MISSION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function VisionMissionPage() {
  useDocumentMeta({
    title: 'Vision & Mission | The Regency PU College, Vidyaranyapura',
    description:
      'Mission, educational philosophy, and core values of The Regency PU College — providing liberating, enriching education rooted in Indian values.',
    canonicalPath: '/vision-and-mission/',
  });

  return (
    <>
      <PageHero
        eyebrow="Purpose & Philosophy"
        titleLines={['Vision, Mission', '& Core Values']}
        subtitle={INSTITUTION.visionTagline}
        breadcrumbs={[
          { label: 'About Us', path: '/about-regency/' },
          { label: 'Vision & Mission' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Institutional Mission"
                lines={['Inclusive, Enriching', '& Value-Driven']}
                subtitle="A co-educational institution committed to welcoming students irrespective of caste, creed, or religion."
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {VISION_MISSION.mission.map((item, idx) => (
                <RevealText key={idx} delay={idx * 0.08}>
                  <div className="flex gap-5 border border-[#E5D9C8] bg-[#F3ECE1]/55 p-6 sm:p-8">
                    <span className="font-editorial text-3xl font-bold text-[#702C3B] shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-base leading-relaxed text-[#38282B]">{item}</p>
                  </div>
                </RevealText>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3ECE1]/60 py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Educational Philosophy"
            lines={['Three Pillars That', 'Define Regency']}
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {VISION_MISSION.philosophyPillars.map((pillar, idx) => (
              <RevealText key={pillar.title} delay={idx * 0.1}>
                <div className="h-full border border-[#E5D9C8] bg-[#FBF6EF] p-8 text-center">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                    Pillar 0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-editorial text-3xl font-semibold text-[#702C3B]">
                    {pillar.title}
                  </h3>
                  <div className="mx-auto my-4 h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-[#594549]">{pillar.description}</p>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
