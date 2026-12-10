import { INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | The Regency PU College, Vidyaranyapura',
    description:
      'Student and parent data privacy policy for admission enquiries and communications at The Regency PU College.',
    canonicalPath: '/privacy-policy/',
  });

  return (
    <>
      <PageHero
        eyebrow="Institutional Governance"
        titleLines={['Privacy Policy']}
        subtitle="How The Regency PU College handles student, parent, and visitor information submitted through this website."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#594549]">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
              1. Purpose of Information Collection
            </h2>
            <p className="mt-3">
              Information voluntarily entered in admission enquiry or general contact forms (such as
              student name, previous board, parent contact details, and email address) is used
              strictly for admission counselling, academic guidance, and institutional communication
              by {INSTITUTION.name}.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
              2. Browser Storage &amp; Data Security
            </h2>
            <p className="mt-3">
              This website does not store sensitive student or parent personal data in browser local
              storage. Student photographs and academic honours are published only with institutional
              and parental approval.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
              3. Contact for Privacy Queries
            </h2>
            <p className="mt-3">
              For corrections, removal requests, or official queries regarding institutional records,
              please contact the College Office at{' '}
              <a href={`mailto:${INSTITUTION.contact.email}`} className="text-[#702C3B] underline">
                {INSTITUTION.contact.email}
              </a>{' '}
              or {INSTITUTION.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
