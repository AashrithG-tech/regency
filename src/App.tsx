import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from '@/components/animations/SmoothScrollProvider';
import { Preloader } from '@/components/layout/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { MobileStickyActionBar } from '@/components/navigation/MobileStickyActionBar';
import { PageTransition } from '@/components/layout/PageTransition';
import { Footer } from '@/components/layout/Footer';
import { RouteSkeleton } from '@/components/ui/RouteSkeleton';
import { PreviewSessionGuard } from '@/components/preview/PreviewSessionGuard';
import { HomePage } from '@/pages/HomePage';

const AboutRegencyPage = lazy(() =>
  import('@/pages/about/AboutRegencyPage').then((m) => ({ default: m.AboutRegencyPage })),
);
const ManagementPage = lazy(() =>
  import('@/pages/about/ManagementPage').then((m) => ({ default: m.ManagementPage })),
);
const VisionMissionPage = lazy(() =>
  import('@/pages/about/VisionMissionPage').then((m) => ({ default: m.VisionMissionPage })),
);
const PrincipalsMessagePage = lazy(() =>
  import('@/pages/about/PrincipalsMessagePage').then((m) => ({ default: m.PrincipalsMessagePage })),
);
const FacultyPage = lazy(() =>
  import('@/pages/about/FacultyPage').then((m) => ({ default: m.FacultyPage })),
);
const CoursesOfferedPage = lazy(() =>
  import('@/pages/academics/CoursesOfferedPage').then((m) => ({ default: m.CoursesOfferedPage })),
);
const SciencePage = lazy(() =>
  import('@/pages/academics/SciencePage').then((m) => ({ default: m.SciencePage })),
);
const CommercePage = lazy(() =>
  import('@/pages/academics/CommercePage').then((m) => ({ default: m.CommercePage })),
);
const CoachingProgramPage = lazy(() =>
  import('@/pages/academics/CoachingProgramPage').then((m) => ({ default: m.CoachingProgramPage })),
);
const AdmissionProcessPage = lazy(() =>
  import('@/pages/admissions/AdmissionProcessPage').then((m) => ({ default: m.AdmissionProcessPage })),
);
const ApplyOnlinePage = lazy(() =>
  import('@/pages/admissions/ApplyOnlinePage').then((m) => ({ default: m.ApplyOnlinePage })),
);
const RulesRegulationsPage = lazy(() =>
  import('@/pages/admissions/RulesRegulationsPage').then((m) => ({ default: m.RulesRegulationsPage })),
);
const FacilitiesPage = lazy(() =>
  import('@/pages/campus/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage })),
);
const CampusLifePage = lazy(() =>
  import('@/pages/campus/CampusLifePage').then((m) => ({ default: m.CampusLifePage })),
);
const SportsPage = lazy(() =>
  import('@/pages/campus/SportsPage').then((m) => ({ default: m.SportsPage })),
);
const ParentCounselPage = lazy(() =>
  import('@/pages/campus/ParentCounselPage').then((m) => ({ default: m.ParentCounselPage })),
);
const CareerPage = lazy(() =>
  import('@/pages/campus/CareerPage').then((m) => ({ default: m.CareerPage })),
);
const AchievementsPage = lazy(() =>
  import('@/pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage })),
);
const ToppersPage = lazy(() =>
  import('@/pages/ToppersPage').then((m) => ({ default: m.ToppersPage })),
);
const TestimonialsPage = lazy(() =>
  import('@/pages/TestimonialsPage').then((m) => ({ default: m.TestimonialsPage })),
);
const EventsPage = lazy(() =>
  import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const EventDetailPage = lazy(() =>
  import('@/pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage })),
);
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const handlePreloaderComplete = useCallback(() => setPreloaderDone(true), []);

  return (
    <BrowserRouter>
      <PreviewSessionGuard>
        <SmoothScrollProvider>
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Skip Link for WCAG Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-[#702C3B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FBF6EF]"
        >
          Skip to main content
        </a>

        <Navbar />

        <PageTransition>
          <Suspense fallback={<RouteSkeleton />}>
            <Routes>
              <Route path="/" element={<HomePage preloaderDone={preloaderDone} />} />

              {/* About */}
              <Route path="/about-regency/*" element={<AboutRegencyPage />} />
              <Route path="/management/*" element={<ManagementPage />} />
              <Route path="/vision-and-mission/*" element={<VisionMissionPage />} />
              <Route path="/principals-message/*" element={<PrincipalsMessagePage />} />
              <Route path="/faculty/*" element={<FacultyPage />} />

              {/* Academics */}
              <Route path="/course-offered/*" element={<CoursesOfferedPage />} />
              <Route path="/science/*" element={<SciencePage />} />
              <Route path="/commerce/*" element={<CommercePage />} />
              <Route
                path="/puc-cet-coaching/*"
                element={<CoachingProgramPage programId="puc-cet" />}
              />
              <Route
                path="/neet-program/*"
                element={<CoachingProgramPage programId="neet" />}
              />
              <Route
                path="/jee-program/*"
                element={<CoachingProgramPage programId="jee" />}
              />
              <Route
                path="/tally-certification/*"
                element={<CoachingProgramPage programId="tally" />}
              />

              {/* Admissions */}
              <Route path="/admission-process/*" element={<AdmissionProcessPage />} />
              <Route path="/apply-online/*" element={<ApplyOnlinePage />} />
              <Route path="/rules-and-regulations/*" element={<RulesRegulationsPage />} />

              {/* Campus Life & Facilities */}
              <Route path="/facilities/*" element={<FacilitiesPage />} />
              <Route path="/campus-life/*" element={<CampusLifePage />} />
              <Route path="/sports/*" element={<SportsPage />} />
              <Route path="/parent-counsel/*" element={<ParentCounselPage />} />
              <Route path="/career/*" element={<CareerPage />} />

              {/* Achievements, Community Stories, Events, Gallery, Contact */}
              <Route path="/achievements/*" element={<AchievementsPage />} />
              <Route path="/toppers/*" element={<ToppersPage />} />
              <Route path="/community-stories/*" element={<TestimonialsPage />} />
              <Route path="/testimonials/*" element={<Navigate to="/community-stories/" replace />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:slug/*" element={<EventDetailPage />} />
              <Route path="/gallery/*" element={<GalleryPage />} />
              <Route path="/contact-us/*" element={<ContactPage />} />
              <Route path="/privacy-policy/*" element={<PrivacyPolicyPage />} />

              {/* Friendly alias redirects for common paths */}
              <Route path="/contact/*" element={<Navigate to="/contact-us/" replace />} />
              <Route path="/about/*" element={<Navigate to="/about-regency/" replace />} />

              {/* 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </PageTransition>

        <Footer />
        <MobileStickyActionBar />
      </SmoothScrollProvider>
      </PreviewSessionGuard>
    </BrowserRouter>
  );
}

export default App;
