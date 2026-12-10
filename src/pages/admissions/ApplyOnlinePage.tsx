import { useState, type FormEvent } from 'react';
import { AlertTriangle, Loader2, Mail, Phone, ShieldCheck } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';

interface ApplicationFormState {
  term: 'I PUC' | 'II PUC';
  stream: 'Science' | 'Commerce';
  course: string;
  boardOfStudy: string;
  schoolName: string;
  percentageScored: string;
  studentFirstName: string;
  studentLastName: string;
  gender: 'Female' | 'Male';
  dateOfBirth: string;
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  address: string;
  consent: boolean;
}

const STREAM_COURSES: Record<'Science' | 'Commerce', string[]> = {
  Science: ['PCMB (Physics, Chemistry, Mathematics, Biology)', 'PCMC (Physics, Chemistry, Mathematics, Computer Science)'],
  Commerce: ['CEBA (Computer Science, Economics, Business Studies, Accountancy)'],
};

export function ApplyOnlinePage() {
  useDocumentMeta({
    title: `Apply Online (${INSTITUTION.academicYear}) | The Regency PU College`,
    description: `Submit an admission enquiry for ${INSTITUTION.academicYear} Science (PCMB, PCMC) and Commerce (CEBA) programmes at The Regency PU College, Vidyaranyapura.`,
    canonicalPath: '/apply-online/',
  });

  const [form, setForm] = useState<ApplicationFormState>({
    term: 'I PUC',
    stream: 'Science',
    course: STREAM_COURSES.Science[0],
    boardOfStudy: 'Karnataka SSLC',
    schoolName: '',
    percentageScored: '',
    studentFirstName: '',
    studentLastName: '',
    gender: 'Female',
    dateOfBirth: '',
    fatherName: '',
    motherName: '',
    mobile: '',
    email: '',
    address: '',
    consent: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationFormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'pending-backend'>('idle');

  const handleStreamChange = (stream: 'Science' | 'Commerce') => {
    setForm((prev) => ({
      ...prev,
      stream,
      course: STREAM_COURSES[stream][0],
    }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof ApplicationFormState, string>> = {};
    if (!form.schoolName.trim()) next.schoolName = 'Please enter the previous school name.';
    if (!form.percentageScored.trim()) next.percentageScored = 'Enter Class X percentage or expected score.';
    if (!form.studentFirstName.trim()) next.studentFirstName = 'Student first name is required.';
    if (!form.studentLastName.trim()) next.studentLastName = 'Student last name is required.';
    if (!form.dateOfBirth) next.dateOfBirth = 'Date of birth is required.';
    if (!form.fatherName.trim() && !form.motherName.trim()) {
      next.fatherName = "Please enter at least one parent/guardian's name.";
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.mobile.trim())) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.address.trim()) next.address = 'Residential address is required.';
    if (!form.consent) next.consent = 'Please confirm consent for admission counselling contact.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    // No backend endpoint is wired in this standalone frontend build; do not store student PII in localStorage
    // and never falsely indicate a saved backend submission.
    setStatus('pending-backend');
  };

  const mailtoBody = encodeURIComponent(
    [
      `Admission Application Enquiry (${INSTITUTION.academicYear})`,
      `Term: ${form.term}`,
      `Stream: ${form.stream}`,
      `Course Combination: ${form.course}`,
      `Board of Study (X Std): ${form.boardOfStudy}`,
      `Previous School: ${form.schoolName}`,
      `Percentage Scored: ${form.percentageScored}`,
      `Student Name: ${form.studentFirstName} ${form.studentLastName}`,
      `Gender: ${form.gender}`,
      `Date of Birth: ${form.dateOfBirth}`,
      `Father's Name: ${form.fatherName}`,
      `Mother's Name: ${form.motherName}`,
      `Mobile: ${form.mobile}`,
      `Email: ${form.email}`,
      `Address: ${form.address}`,
    ].join('\n'),
  );

  return (
    <>
      <PageHero
        eyebrow={`Admissions Open ${INSTITUTION.academicYear}`}
        titleLines={['Apply Online for', 'Admission Enquiry']}
        subtitle="Complete the structured student application enquiry below. Our admissions office will review your details and guide you through the campus interaction schedule."
        breadcrumbs={[
          { label: 'Admissions', path: '/admission-process/' },
          { label: 'Apply Online' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-10 border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-10 shadow-[0_20px_50px_rgba(56,40,43,0.06)]"
          >
            {/* Group 1: Academic Details */}
            <div>
              <div className="border-b border-[#E5D9C8] pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Section 01
                </span>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                  Academic Details
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="app-term" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Select Term <span className="text-[#963F50]">*</span>
                  </label>
                  <select
                    id="app-term"
                    value={form.term}
                    onChange={(e) => setForm({ ...form, term: e.target.value as 'I PUC' | 'II PUC' })}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  >
                    <option value="I PUC">I PUC</option>
                    <option value="II PUC">II PUC</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="app-stream" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Select Stream <span className="text-[#963F50]">*</span>
                  </label>
                  <select
                    id="app-stream"
                    value={form.stream}
                    onChange={(e) => handleStreamChange(e.target.value as 'Science' | 'Commerce')}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  >
                    <option value="Science">Science</option>
                    <option value="Commerce">Commerce</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="app-course" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Course Combination <span className="text-[#963F50]">*</span>
                  </label>
                  <select
                    id="app-course"
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  >
                    {STREAM_COURSES[form.stream].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="app-board" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Board of Study (X Std) <span className="text-[#963F50]">*</span>
                  </label>
                  <select
                    id="app-board"
                    value={form.boardOfStudy}
                    onChange={(e) => setForm({ ...form, boardOfStudy: e.target.value })}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  >
                    <option value="Karnataka SSLC">Karnataka SSLC</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="Other State / Equivalent Board">Other State / Equivalent Board</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="app-pct" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Percentage Scored (or Expected) <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-pct"
                    type="text"
                    value={form.percentageScored}
                    onChange={(e) => setForm({ ...form, percentageScored: e.target.value })}
                    placeholder="e.g., 88% or Awaiting Results"
                    aria-invalid={Boolean(errors.percentageScored)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.percentageScored && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.percentageScored}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="app-school" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Previous School Name <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-school"
                    type="text"
                    value={form.schoolName}
                    onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                    placeholder="Full name of Class X school"
                    aria-invalid={Boolean(errors.schoolName)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.schoolName && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.schoolName}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Group 2: Student Details */}
            <div>
              <div className="border-b border-[#E5D9C8] pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Section 02
                </span>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                  Student Details
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="app-fname" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Student First Name <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-fname"
                    type="text"
                    value={form.studentFirstName}
                    onChange={(e) => setForm({ ...form, studentFirstName: e.target.value })}
                    aria-invalid={Boolean(errors.studentFirstName)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.studentFirstName && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.studentFirstName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-lname" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Student Last Name <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-lname"
                    type="text"
                    value={form.studentLastName}
                    onChange={(e) => setForm({ ...form, studentLastName: e.target.value })}
                    aria-invalid={Boolean(errors.studentLastName)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.studentLastName && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.studentLastName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-gender" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Gender <span className="text-[#963F50]">*</span>
                  </label>
                  <select
                    id="app-gender"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value as 'Female' | 'Male' })}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="app-dob" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Date of Birth <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-dob"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                    aria-invalid={Boolean(errors.dateOfBirth)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.dateOfBirth && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.dateOfBirth}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Group 3: Parent & Contact Details */}
            <div>
              <div className="border-b border-[#E5D9C8] pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Section 03
                </span>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                  Parent &amp; Contact Details
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="app-father" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Father&apos;s / Guardian&apos;s Name <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-father"
                    type="text"
                    value={form.fatherName}
                    onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                    aria-invalid={Boolean(errors.fatherName)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.fatherName && (
                    <p className="mt-1 text-xs text-[#963F50]">{errors.fatherName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-mother" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Mother&apos;s Name
                  </label>
                  <input
                    id="app-mother"
                    type="text"
                    value={form.motherName}
                    onChange={(e) => setForm({ ...form, motherName: e.target.value })}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="app-mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Mobile Number <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.mobile)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.mobile && <p className="mt-1 text-xs text-[#963F50]">{errors.mobile}</p>}
                </div>

                <div>
                  <label htmlFor="app-email" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Email Address <span className="text-[#963F50]">*</span>
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#963F50]">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="app-address" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
                    Residential Address <span className="text-[#963F50]">*</span>
                  </label>
                  <textarea
                    id="app-address"
                    rows={3}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    aria-invalid={Boolean(errors.address)}
                    className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm focus:border-[#702C3B] focus:outline-none"
                  />
                  {errors.address && <p className="mt-1 text-xs text-[#963F50]">{errors.address}</p>}
                </div>
              </div>
            </div>

            {/* Privacy Notice & Consent */}
            <div className="border border-[#E5D9C8] bg-[#F3ECE1]/65 p-5 space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-[#594549]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#702C3B]" />
                <p>
                  <strong>Privacy Notice:</strong> Information provided here is used solely for
                  admission counselling by The Regency PU College office. Sensitive student details
                  are never stored in browser local storage.
                </p>
              </div>
              <label className="flex items-start gap-3 text-xs text-[#38282B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-[#702C3B]"
                />
                <span>
                  I confirm that the above details are accurate and authorise The Regency PU College
                  admissions counsellor to contact us regarding {INSTITUTION.academicYear}{' '}
                  admissions. <span className="text-[#963F50]">*</span>
                </span>
              </label>
              {errors.consent && <p className="text-xs text-[#963F50]">{errors.consent}</p>}
            </div>

            {status === 'pending-backend' && (
              <div role="alert" className="border border-[#C7A66A] bg-[#F3ECE1] p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#702C3B]" />
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-sm text-[#702C3B]">
                        Application Submission Backend Pending Connection
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#594549]">
                        All form fields have been validated, however automated server submission is
                        pending backend API integration from the college&apos;s WordPress/SMTP
                        server. Please transmit your validated enquiry directly using email or visit
                        our Vidyaranyapura office:
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={`mailto:${INSTITUTION.contact.email}?subject=${encodeURIComponent(
                          `Admission Application ${INSTITUTION.academicYear} — ${form.studentFirstName} ${form.studentLastName}`,
                        )}&body=${mailtoBody}`}
                        className="inline-flex items-center gap-2 bg-[#702C3B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email Client</span>
                      </a>
                      <a
                        href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                        className="inline-flex items-center gap-2 border border-[#702C3B]/35 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Call {INSTITUTION.contact.primaryMobile}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#594549]">
                Campus Office: {INSTITUTION.address.full}
              </p>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#702C3B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Validating Application...</span>
                  </>
                ) : (
                  <span>Submit Application Enquiry</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
