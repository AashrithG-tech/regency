import { useState, type FormEvent } from 'react';
import { AlertTriangle, Briefcase, Loader2, Mail } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function CareerPage() {
  useDocumentMeta({
    title: 'Careers at Regency | The Regency PU College, Vidyaranyapura',
    description:
      'Teaching and academic support career opportunities at The Regency PU College, Vidyaranyapura, Bengaluru.',
    canonicalPath: '/career/',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subjectExpertise, setSubjectExpertise] = useState('');
  const [qualification, setQualification] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'pending-backend'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subjectExpertise.trim()) {
      setError('Please complete your name, email address, and subject / area of expertise.');
      return;
    }
    setError('');
    setStatus('submitting');
    await new Promise((r) => window.setTimeout(r, 600));
    setStatus('pending-backend');
  };

  return (
    <>
      <PageHero
        eyebrow="Join Our Academic Team"
        titleLines={['Careers at', 'Regency PU College']}
        subtitle="We welcome passionate educators, subject lecturers, and academic mentors committed to student-centric Pre-University teaching."
        breadcrumbs={[
          { label: 'Campus Life', path: '/campus-life/' },
          { label: 'Careers' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                eyebrow="Academic Culture"
                lines={['Inspire Young', 'Pre-University Scholars']}
              />
              <p className="text-base leading-relaxed text-[#594549]">
                Our faculty brings together seasoned lecturers across Physics, Chemistry,
                Mathematics, Biology, Computer Science, Commerce, Languages, and Physical
                Education. Please highlight your subject expertise and teaching qualifications
                carefully.
              </p>
              <div className="border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6 space-y-2 text-sm text-[#38282B]">
                <div className="flex items-center gap-2 font-semibold text-[#702C3B]">
                  <Briefcase className="h-4 w-4 text-[#C7A66A]" />
                  <span>Direct HR / Principal Office Contact</span>
                </div>
                <p className="text-xs text-[#594549]">
                  Email CV directly to{' '}
                  <a
                    href={`mailto:${INSTITUTION.contact.email}?subject=Faculty%20Career%20Application`}
                    className="font-semibold text-[#702C3B] underline"
                  >
                    {INSTITUTION.contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-10 space-y-5"
              >
                <h2 className="font-editorial text-3xl font-semibold text-[#38282B]">
                  Submit Your Resume / Profile
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-name" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Full Name *
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="car-email" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Email Address *
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="car-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Contact Number
                    </label>
                    <input
                      id="car-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="car-qual" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Highest Qualification
                    </label>
                    <input
                      id="car-qual"
                      type="text"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder="e.g., M.Sc., B.Ed. / M.Com., B.Ed."
                      className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="car-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Key Subject / Expertise *
                    </label>
                    <input
                      id="car-subject"
                      type="text"
                      value={subjectExpertise}
                      onChange={(e) => setSubjectExpertise(e.target.value)}
                      placeholder="e.g., Physics Lecturer, Commerce / Accountancy, Lab Assistant"
                      className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="car-cv" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                      Attach CV (PDF / DOCX)
                    </label>
                    <input
                      id="car-cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setCvFileName(e.target.files?.[0]?.name ?? '')}
                      className="mt-2 w-full border border-dashed border-[#C7A66A] bg-[#F3ECE1]/40 px-4 py-3 text-xs text-[#38282B]"
                    />
                    {cvFileName && (
                      <p className="mt-1 text-xs text-[#702C3B]">Selected file: {cvFileName}</p>
                    )}
                  </div>
                </div>

                {error && <p className="text-xs text-[#963F50]">{error}</p>}

                {status === 'pending-backend' && (
                  <div role="alert" className="border border-[#C7A66A] bg-[#F3ECE1] p-4 text-xs text-[#38282B]">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                      <div>
                        <p className="font-semibold text-[#702C3B]">
                          Resume Upload Backend Pending Integration
                        </p>
                        <p className="mt-1 text-[#594549]">
                          Please email your CV directly to{' '}
                          <a
                            href={`mailto:${INSTITUTION.contact.email}?subject=${encodeURIComponent(
                              `Faculty Application — ${name} (${subjectExpertise})`,
                            )}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#702C3B] underline"
                          >
                            <Mail className="h-3 w-3" />
                            {INSTITUTION.contact.email}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors cursor-pointer"
                >
                  {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Submit Career Profile</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
