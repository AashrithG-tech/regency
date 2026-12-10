import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Phone, Users } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const COUNSELLING_PILLARS = [
  {
    title: 'In-House Student Counselling',
    description:
      'Supportive one-on-one guidance helping I and II PUC students transition smoothly from high school, manage exam stress, and build structured study routines.',
  },
  {
    title: 'Dedicated Attendance & Academic Tracking',
    description:
      'Proactive attendance monitoring and regular parent updates so challenges are addressed early through collaborative mentorship.',
  },
  {
    title: 'Parent-Faculty Partnership',
    description:
      'Open, transparent parent interactions aligned with the Managing Trustee’s emphasis on seamless coordination between home and college.',
  },
  {
    title: 'Higher Education & Career Orientation',
    description:
      'Guidance on Science (KCET, NEET, JEE, research) and Commerce (CA, CS, B.Com, BBA, Tally) progression pathways.',
  },
];

export function ParentCounselPage() {
  useDocumentMeta({
    title: 'Parent Counsel & Student Support | The Regency PU College',
    description:
      'In-house student counselling, attendance monitoring, and parent-college partnership programmes at The Regency PU College, Vidyaranyapura.',
    canonicalPath: '/parent-counsel/',
  });

  return (
    <>
      <PageHero
        eyebrow="Student Wellbeing & Parent Partnership"
        titleLines={['Parent Counsel &', 'In-House Mentorship']}
        subtitle="Supporting academic focus, emotional resilience, and timely communication between families and faculty."
        breadcrumbs={[
          { label: 'Campus Life', path: '/campus-life/' },
          { label: 'Parent Counsel' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Collaborative Care"
                lines={['Supporting Every Learner', 'Alongside Their Family']}
              />
              <p className="text-base leading-relaxed text-[#594549]">
                Pre-University years mark a pivotal transition toward adulthood and competitive
                examinations. At The Regency PU College, our in-house counselling support and
                Parent Counsel initiatives ensure that no student navigates these years alone.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {COUNSELLING_PILLARS.map((item, idx) => (
                  <RevealText key={item.title} delay={idx * 0.08}>
                    <div className="h-full border border-[#E5D9C8] bg-[#F3ECE1]/50 p-5">
                      <HeartHandshake className="h-5 w-5 text-[#702C3B]" aria-hidden="true" />
                      <h2 className="mt-3 font-editorial text-xl font-semibold text-[#38282B]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#594549]">
                        {item.description}
                      </p>
                    </div>
                  </RevealText>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/contact-us/"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Request Parent Interaction</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{INSTITUTION.contact.primaryMobile}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImagePlaceholder imageId="whyRegencyCampus" aspectClass="aspect-[4/5]" />
              <div className="mt-4 flex items-center gap-2 text-xs text-[#594549]">
                <Users className="h-4 w-4 text-[#702C3B]" />
                <span>Prior appointment with Head of Institution for parent-lecturer meetings</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
