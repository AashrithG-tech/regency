import { Trophy } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const SPORTS_DISCIPLINES = [
  {
    title: 'Basketball Courts',
    description:
      'Outdoor basketball play encouraging teamwork, agility, and intercollegiate match preparation.',
    imageId: 'sportsBasketball',
  },
  {
    title: 'Football & Cricket Grounds',
    description:
      'Spacious playgrounds supporting football, cricket, and outdoor athletic conditioning.',
    imageId: 'sportsFootball',
  },
  {
    title: 'Volleyball & Inter-College Meets',
    description:
      'Active volleyball squads competing in district and intercollegiate tournaments.',
    imageId: 'sportsVolleyball',
  },
  {
    title: 'Badminton, Soft Tennis & Indoor Games',
    description:
      'Shuttle badminton, indoor recreation, and specialised encouragement for standout athletes such as Soft Tennis achiever M. Yuvaraj Reddy.',
    imageId: 'sportsBadminton',
  },
];

export function SportsPage() {
  useDocumentMeta({
    title: 'Sports & Athletics | The Regency PU College, Vidyaranyapura',
    description:
      'Campus playgrounds and indoor games at The Regency PU College — basketball, football, volleyball, cricket, shuttle badminton, and intercollegiate meets.',
    canonicalPath: '/sports/',
  });

  return (
    <>
      <PageHero
        eyebrow="Athletics & Physical Education"
        titleLines={['Sports, Fitness', '& Team Spirit']}
        subtitle="Guided by Physical Education faculty, students balance academic focus with daily outdoor and indoor sports."
        breadcrumbs={[
          { label: 'Campus Life', path: '/campus-life/' },
          { label: 'Sports & Athletics' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Active Campus Culture"
              lines={['Playgrounds &', 'Indoor Athletics']}
              subtitle="Every student is encouraged to participate in outdoor or indoor games to cultivate physical fitness, teamwork, and sportsmanship."
            />

            <div className="inline-flex items-center gap-2.5 border border-[#C7A66A]/50 bg-[#F3ECE1] px-4 py-3 text-xs font-medium text-[#38282B] shrink-0">
              <Trophy className="h-4 w-4 text-[#702C3B]" />
              <span>PE Mentor: Mr. Prasad (B.A., B.P.Ed., 14 Yrs Exp)</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {SPORTS_DISCIPLINES.map((sport, idx) => (
              <RevealText key={sport.title} delay={idx * 0.08}>
                <article className="border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden">
                  <RevealImage delay={idx * 0.05}>
                    <ImagePlaceholder imageId={sport.imageId} aspectClass="aspect-[4/3]" />
                  </RevealImage>
                  <div className="p-6 sm:p-8">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                      {sport.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#594549]">
                      {sport.description}
                    </p>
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
