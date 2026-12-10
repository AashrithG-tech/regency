import { Link } from 'react-router-dom';
import { ArrowRight, Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/achievements';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function AchievementsSection() {
  const highlights = ACHIEVEMENTS.slice(0, 4);

  return (
    <section className="bg-[#38282B] text-[#FBF6EF] py-20 sm:py-28">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Academic & Co-Curricular Honours"
            lines={['Celebrating Merit,', 'Perseverance & Distinction']}
            theme="dark"
            subtitle="Highlighting verified recognitions from college records alongside dedicated Science, Commerce, and K-CET achiever categories awaiting approved topper rosters."
          />
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/achievements/"
              className="group inline-flex min-h-[44px] items-center gap-2 border border-[#C7A66A]/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66A] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
            >
              <span>All Achievements</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/toppers/"
              className="inline-flex min-h-[44px] items-center bg-[#702C3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
            >
              Toppers Roll
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <RevealText key={item.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col border border-[#C7A66A]/30 bg-[#2D1F22]">
                <RevealImage delay={idx * 0.06}>
                  <ImagePlaceholder
                    imageId={item.imageId}
                    aspectClass="aspect-[4/5]"
                    variant="dark"
                  />
                </RevealImage>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A66A]">
                      <span className="inline-flex items-center gap-1.5">
                        {item.category === 'Sports' ? (
                          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {item.category}
                      </span>
                      <span>{item.yearLabel}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-subheading font-semibold text-[#FBF6EF]">
                      {item.title}
                    </h3>
                    {item.studentName && (
                      <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#C7A66A]">
                        {item.studentName}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#FBF6EF]/80">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C7A66A]/20 text-[11px] text-[#C7A66A]/90">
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
