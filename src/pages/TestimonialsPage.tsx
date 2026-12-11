import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function TestimonialsPage() {
  useDocumentMeta({
    title: 'Community Stories | The Regency PU College, Vidyaranyapura',
    description:
      'Community Stories featuring reflections from parents, students, and educators at The Regency PU College, Vidyaranyapura, Bengaluru.',
    canonicalPath: '/community-stories/',
  });

  return (
    <>
      <PageHero
        eyebrow="Voices Across Campus"
        titleLines={['Community Stories']}
        subtitle="Reflections from parents, students, and educators who shape The Regency PU College."
        breadcrumbs={[
          { label: 'Achievements', path: '/achievements/' },
          { label: 'Community Stories' },
        ]}
      />

      <TestimonialsSection showExploreLink={false} />

      <AdmissionCTA />
    </>
  );
}
