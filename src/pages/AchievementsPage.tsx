import { ACHIEVEMENTS } from '@/data/achievements';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

/**
 * Unified Academic & Athletic Achievers page (no category tabs or filter buttons).
 */
export function AchievementsPage() {
  useDocumentMeta({
    title: 'Academic & Athletic Achievers | The Regency PU College',
    description:
      'Unified collection of Academic Toppers, Pratibha Puraskar honours, K-CET merit seat achievers, and athletic achievements at The Regency PU College.',
    canonicalPath: '/achievements/',
  });

  return (
    <>
      <PageHero
        eyebrow="Honours & Recognition"
        titleLines={['Academic & Athletic', 'Achievers']}
        subtitle="Preserving verified board honours, K-CET merit seat milestones, and student sporting achievements in one unified institutional roll."
        breadcrumbs={[{ label: 'Academic & Athletic Achievers' }]}
      />

      <section className="bg-[#FBF6EF] py-14 sm:py-20">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <RevealText key={item.id} delay={(idx % 3) * 0.06}>
                <article className="flex h-full flex-col border border-[#E5D9C8] bg-[#FBF6EF] transition-colors hover:border-[#702C3B]/45">
                  <RevealImage delay={(idx % 3) * 0.05}>
                    <ImagePlaceholder imageId={item.imageId} aspectClass="aspect-[4/5]" />
                  </RevealImage>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                        {item.yearLabel}
                      </span>

                      <h2 className="mt-2 font-editorial text-subheading font-semibold text-[#38282B]">
                        {item.title}
                      </h2>
                      {item.studentName && (
                        <p className="mt-1 text-sm font-semibold text-[#702C3B]">
                          {item.studentName}
                        </p>
                      )}
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#594549]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5D9C8] text-xs text-[#7F602A]">
                      {item.scoreOrRankPlaceholder}
                    </div>
                  </div>
                </article>
              </RevealText>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
