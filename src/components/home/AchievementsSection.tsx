import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS, FEATURED_HONOR_IDS } from '@/data/achievements';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

/**
 * Academic & Co-Curricular Honor — Exactly three configurable featured cards
 * on the homepage with a "View All Achievements" link to the unified collection.
 */
export function AchievementsSection() {
  const featuredThree = ACHIEVEMENTS.filter((item) =>
    FEATURED_HONOR_IDS.includes(item.id),
  ).slice(0, 3);

  return (
    <section className="bg-[#38282B] text-[#FBF6EF] py-14 sm:py-20">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Institutional Pride"
            lines={['Academic & Co-Curricular Honor']}
            theme="dark"
            subtitle="Selected recognitions celebrating board merit, competitive entrance success, and athletic distinction."
          />

          <Link
            to="/achievements/"
            className="group inline-flex min-h-[44px] items-center gap-2 border border-[#C7A66A]/60 px-5 py-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#C7A66A] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>View All Achievements</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredThree.map((item, idx) => (
            <RevealText key={item.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col border border-[#C7A66A]/30 bg-[#2D1F22] transition-colors hover:border-[#C7A66A]/60">
                <RevealImage delay={idx * 0.06}>
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ImagePlaceholder
                      imageId={item.imageId}
                      aspectClass="aspect-[4/5]"
                      variant="dark"
                    />
                  </div>
                </RevealImage>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
                      {item.yearLabel}
                    </span>

                    <h3 className="mt-2 font-editorial text-subheading font-semibold text-[#FBF6EF]">
                      {item.title}
                    </h3>

                    {item.studentName && (
                      <p className="mt-1 text-sm font-medium text-[#C7A66A]">
                        {item.studentName}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#FBF6EF]/80">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#C7A66A]/20 text-xs text-[#C7A66A]/90">
                    {item.scoreOrRankPlaceholder}
                  </div>
                </div>
              </article>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
