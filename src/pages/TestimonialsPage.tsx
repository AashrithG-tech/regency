import { useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { ParentTestimonialsSection } from '@/components/sections/ParentTestimonialsSection';
import { StudentVoicesSection } from '@/components/sections/StudentVoicesSection';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

type TestimonialTab = 'all' | 'parents-written' | 'parents-image' | 'parents-video' | 'students';

export function TestimonialsPage() {
  useDocumentMeta({
    title: 'Testimonials & Student Voices | The Regency PU College',
    description:
      'Read verified parent testimonials, browse parent feedback cards and video reflections, and watch student experience interviews at The Regency PU College, Vidyaranyapura.',
    canonicalPath: '/testimonials/',
  });

  const [tab, setTab] = useState<TestimonialTab>('all');

  const tabs: Array<{ id: TestimonialTab; label: string }> = [
    { id: 'all', label: 'All Voices' },
    { id: 'parents-written', label: 'Written Testimonials' },
    { id: 'parents-image', label: 'Testimonial Posters' },
    { id: 'parents-video', label: 'Parent Videos' },
    { id: 'students', label: 'Student Voices' },
  ];

  const showParents = tab !== 'students';
  const parentFilter =
    tab === 'parents-written'
      ? 'written'
      : tab === 'parents-image'
        ? 'image'
        : tab === 'parents-video'
          ? 'video'
          : 'all';
  const showStudents = tab === 'all' || tab === 'students';

  return (
    <>
      <PageHero
        eyebrow="Community Voices"
        titleLines={['Parent Testimonials', '& Student Experiences']}
        subtitle="Clear, separate showcases for parent feedback—across written reflections, feedback posters, and recorded interviews—and student perspectives from campus."
        breadcrumbs={[
          { label: 'Achievements', path: '/achievements/' },
          { label: 'Testimonials' },
        ]}
      />

      {/* Filter Bar */}
      <div className="bg-[#FBF6EF] border-b border-[#E5D9C8]">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 py-5">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter testimonials and student voices"
          >
            {tabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#702C3B] bg-[#702C3B] text-[#FBF6EF]'
                      : 'border-[#E5D9C8] bg-[#F3ECE1]/55 text-[#38282B] hover:border-[#702C3B]/45'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showParents && (
        <ParentTestimonialsSection
          showViewAllLink={false}
          filterType={parentFilter}
        />
      )}

      {showStudents && (
        <StudentVoicesSection
          showAll
          showCategoryFilter
          showViewAllLink={false}
        />
      )}

      <AdmissionCTA />
    </>
  );
}
