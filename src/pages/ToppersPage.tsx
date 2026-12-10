import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/achievements';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function ToppersPage() {
  useDocumentMeta({
    title: 'Academic Toppers | The Regency PU College, Vidyaranyapura',
    description:
      'Science Toppers, Commerce Toppers, and Pre-University Board Pratibha Puraskar achievers at The Regency PU College.',
    canonicalPath: '/toppers/',
  });

  const academicToppers = ACHIEVEMENTS.filter((a) => a.category !== 'Sports');

  return (
    <>
      <PageHero
        eyebrow="Board Examination Distinction"
        titleLines={['Science & Commerce', 'Toppers Roll']}
        subtitle="Dedicated showcase for Science Toppers, Commerce Toppers, Pratibha Puraskar awardees, and K-CET Merit Seat holders."
        breadcrumbs={[
          { label: 'Achievements', path: '/achievements/' },
          { label: 'Toppers' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Centralised Topper Roster"
              lines={['Excellence in', 'II PUC & K-CET']}
              subtitle="Only verified names, approved student portraits, and management-confirmed percentages are published here."
            />
            <Link
              to="/achievements/"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]"
            >
              <span>Including Sports Achievements</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {academicToppers.map((item, idx) => (
              <RevealText key={item.id} delay={idx * 0.08}>
                <article className="grid grid-cols-1 sm:grid-cols-12 border border-[#E5D9C8] bg-[#F3ECE1]/45">
                  <div className="sm:col-span-5">
                    <RevealImage>
                      <ImagePlaceholder imageId={item.imageId} aspectClass="aspect-[4/5]" />
                    </RevealImage>
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                        <Award className="h-3.5 w-3.5 text-[#702C3B]" />
                        {item.category} · {item.yearLabel}
                      </span>
                      <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                        {item.title}
                      </h2>
                      {item.studentName && (
                        <p className="mt-1 text-sm font-semibold text-[#702C3B]">
                          {item.studentName}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-[#594549]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5D9C8] text-xs font-medium text-[#7F602A]">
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
