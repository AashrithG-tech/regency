import { Link } from 'react-router-dom';
import { AlertCircle, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us | The Regency PU College, Vidyaranyapura, Bengaluru',
    description:
      'Visit or contact The Regency PU College at No. 5/1, AMS Extension, Vidyaranyapura, Bengaluru – 560 097. Phone, email, working hours & admission enquiries.',
    canonicalPath: '/contact-us/',
  });

  return (
    <>
      <PageHero
        eyebrow="Campus Office & Admissions Desk"
        titleLines={['Contact The Regency', 'PU College']}
        subtitle="Visit our Vidyaranyapura campus for general and admission enquiries, or reach our office directly by phone and email."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#E5D9C8] bg-[#F3ECE1]/60 p-7 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#702C3B]" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                      Visit Us
                    </h2>
                    <p className="mt-1.5 text-base font-medium text-[#38282B]">
                      {INSTITUTION.address.full}
                    </p>
                    <a
                      href={INSTITUTION.address.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#702C3B] hover:text-[#963F50]"
                    >
                      <span>Open Directions on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E5D9C8] pt-6 flex items-start gap-3.5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#702C3B]" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                      Call Us
                    </h2>
                    <p className="mt-1.5 text-sm text-[#38282B]">
                      <strong>Office Landline:</strong> {INSTITUTION.contact.landlineHeaderAndContact}
                    </p>
                    <p className="mt-1 text-sm text-[#38282B]">
                      <strong>Primary Mobile:</strong>{' '}
                      <a
                        href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                        className="font-semibold text-[#702C3B] hover:underline"
                      >
                        {INSTITUTION.contact.primaryMobile}
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-[#594549]">
                      Additional lines: {INSTITUTION.contact.additionalMobiles.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#E5D9C8] pt-6 flex items-start gap-3.5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#702C3B]" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                      Email Us
                    </h2>
                    <a
                      href={`mailto:${INSTITUTION.contact.email}`}
                      className="mt-1.5 block text-base font-semibold text-[#702C3B] hover:underline break-all"
                    >
                      {INSTITUTION.contact.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E5D9C8] pt-6 flex items-start gap-3.5">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#702C3B]" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                      College Office Working Hours
                    </h2>
                    <p className="mt-1.5 text-sm text-[#38282B]">
                      {INSTITUTION.workingHours.weekdays}
                    </p>
                    <p className="mt-0.5 text-sm text-[#38282B]">
                      {INSTITUTION.workingHours.saturday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Management Verification Notice for Landline/Hours Discrepancy (dev-only) */}
              {import.meta.env.DEV && (
                <div className="border border-[#C7A66A]/60 bg-[#FBF6EF] p-5 text-xs text-[#594549] space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#702C3B]">
                    <AlertCircle className="h-4 w-4 text-[#C7A66A]" />
                    <span>Dev Verification Note</span>
                  </div>
                  <p>{INSTITUTION.contact.landlineVerificationNote}</p>
                  <p>{INSTITUTION.workingHours.verificationNote}</p>
                </div>
              )}

              <div className="border border-[#E5D9C8] bg-[#702C3B] p-6 text-[#FBF6EF]">
                <h2 className="font-editorial text-2xl font-semibold">
                  Applying for {INSTITUTION.academicYear}?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#FBF6EF]/80">
                  Submit student and parent details directly through our structured Admission
                  Enquiry form.
                </p>
                <Link
                  to="/apply-online/"
                  className="mt-4 inline-flex items-center bg-[#FBF6EF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:bg-[#C7A66A] transition-colors"
                >
                  Open Online Application Form
                </Link>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
