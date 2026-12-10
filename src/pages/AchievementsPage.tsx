import { useMemo, useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/achievements';
import type { AchievementItem } from '@/types';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const CATEGORIES: Array<'All' | AchievementItem['category']> = [
  'All',
  'State Honour',
  'Science Toppers',
  'Commerce Toppers',
  'K-CET Merit',
  'Sports',
];

export function AchievementsPage() {
  useDocumentMeta({
    title: 'Achievements & Academic Honours | The Regency PU College',
    description:
      'Academic toppers, Pratibha Puraskar honours, K-CET merit seat achievers, and state-level sports recognitions at The Regency PU College.',
    canonicalPath: '/achievements/',
  });

  const [filter, setFilter] = useState<'All' | AchievementItem['category']>('All');

  const items = useMemo(
    () => (filter === 'All' ? ACHIEVEMENTS : ACHIEVEMENTS.filter((i) => i.category === filter)),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="Honours & Recognition"
        titleLines={['Academic & Athletic', 'Achievements']}
        subtitle="Preserving verified board honours, K-CET merit seat milestones, and student sporting achievements without unverified claims."
        breadcrumbs={[
          { label: 'Achievements' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 border-b border-[#E5D9C8] pb-8" role="tablist">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#702C3B] bg-[#702C3B] text-[#FBF6EF]'
                      : 'border-[#E5D9C8] bg-[#F3ECE1]/50 text-[#38282B] hover:border-[#702C3B]/45'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <RevealText key={item.id} delay={(idx % 3) * 0.06}>
                <article className="flex h-full flex-col border border-[#E5D9C8] bg-[#FBF6EF]">
                  <RevealImage delay={(idx % 3) * 0.05}>
                    <ImagePlaceholder imageId={item.imageId} aspectClass="aspect-[4/5]" />
                  </RevealImage>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                        <span className="inline-flex items-center gap-1.5">
                          {item.category === 'Sports' ? (
                            <Trophy className="h-3.5 w-3.5 text-[#702C3B]" />
                          ) : (
                            <Award className="h-3.5 w-3.5 text-[#702C3B]" />
                          )}
                          {item.category}
                        </span>
                        <span>{item.yearLabel}</span>
                      </div>

                      <h2 className="mt-3 font-editorial text-2xl font-semibold text-[#38282B]">
                        {item.title}
                      </h2>
                      {item.studentName && (
                        <p className="mt-1 text-sm font-semibold text-[#702C3B]">
                          {item.studentName}
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-relaxed text-[#594549]">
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
