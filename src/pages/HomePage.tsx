import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { HeroSection } from '@/components/home/HeroSection';
import { DiscoverRegencySection } from '@/components/home/DiscoverRegencySection';
import { InstitutionalExcellenceSection } from '@/components/home/InstitutionalExcellenceSection';
import { AcademicProgrammesSection } from '@/components/home/AcademicProgrammesSection';
import { WhyRegencySection } from '@/components/home/WhyRegencySection';
import { PrincipalMessageSection } from '@/components/home/PrincipalMessageSection';
import { CampusFacilitiesSection } from '@/components/home/CampusFacilitiesSection';
import { CampusLifeSection } from '@/components/home/CampusLifeSection';
import { AchievementsSection } from '@/components/home/AchievementsSection';
import { StudentVoicesSection } from '@/components/sections/StudentVoicesSection';
import { ParentTestimonialsSection } from '@/components/sections/ParentTestimonialsSection';
import { EventsSection } from '@/components/home/EventsSection';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

interface HomePageProps {
  preloaderDone: boolean;
}

export function HomePage({ preloaderDone }: HomePageProps) {
  useDocumentMeta({
    title: 'The Regency PU College | PU College in Vidyaranyapura, Bengaluru',
    description:
      'The Regency PU College, Vidyaranyapura, Bengaluru — affiliated to the Karnataka PUC Board. Science (PCMB, PCMC) and Commerce (CEBA) with KCET, NEET, JEE coaching & Tally certification.',
    canonicalPath: '/',
  });

  return (
    <>
      <HeroSection ready={preloaderDone} />
      <DiscoverRegencySection />
      <InstitutionalExcellenceSection />
      <AcademicProgrammesSection />
      <WhyRegencySection />
      <PrincipalMessageSection />
      <CampusFacilitiesSection />
      <CampusLifeSection />
      <AchievementsSection />
      <StudentVoicesSection />
      <ParentTestimonialsSection />
      <EventsSection />
      <AdmissionCTA />
    </>
  );
}
