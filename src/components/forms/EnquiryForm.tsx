import { useState, type FormEvent } from 'react';
import { AlertTriangle, Loader2, Mail, Phone, Send } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';

interface EnquiryFormState {
  name: string;
  phone: string;
  email: string;
  programme: string;
  message: string;
}

const INITIAL_STATE: EnquiryFormState = {
  name: '',
  phone: '',
  email: '',
  programme: 'Science — PCMB',
  message: '',
};

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'pending-backend'>('idle');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief enquiry message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    await new Promise((resolve) => window.setTimeout(resolve, 650));

    // No active backend SMTP/WordPress CF7 endpoint is connected in this static frontend build.
    // Rather than falsely reporting an email as delivered, display an explicit pending-integration notice
    // and offer one-click mailto / phone contact with pre-filled details.
    setStatus('pending-backend');
  };

  const mailtoSubject = encodeURIComponent(
    `Admission / General Enquiry (${form.programme}) — ${form.name}`,
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProgramme of Interest: ${form.programme}\n\nMessage:\n${form.message}`,
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E5D9C8] bg-[#FBF6EF] p-6 sm:p-10 shadow-[0_16px_40px_rgba(56,40,43,0.05)]"
    >
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
          Send a Message
        </span>
        <h3 className="mt-2 font-editorial text-3xl font-semibold text-[#38282B]">
          College & Admission Enquiry
        </h3>
        <p className="mt-2 text-sm text-[#594549]">
          Have a question regarding admissions, subject combinations, or campus visits? Fill in the
          enquiry details below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
            Full Name <span className="text-[#963F50]">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Student or Parent Name"
            aria-invalid={Boolean(errors.name)}
            className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none transition-colors"
          />
          {errors.name && <p className="mt-1.5 text-xs text-[#963F50]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
            Contact Number <span className="text-[#963F50]">*</span>
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none transition-colors"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-[#963F50]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
            Email Address <span className="text-[#963F50]">*</span>
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="parent@example.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none transition-colors"
          />
          {errors.email && <p className="mt-1.5 text-xs text-[#963F50]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enq-programme" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
            Programme of Interest <span className="text-[#963F50]">*</span>
          </label>
          <select
            id="enq-programme"
            value={form.programme}
            onChange={(e) => setForm({ ...form, programme: e.target.value })}
            className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none transition-colors"
          >
            <option value="Science — PCMB">Science — PCMB</option>
            <option value="Science — PCMC">Science — PCMC</option>
            <option value="Commerce — CEBA">Commerce — CEBA</option>
            <option value="PUC + CET / NEET / JEE Coaching">PUC + CET / NEET / JEE Coaching</option>
            <option value="Tally Certification (Supplementary)">Tally Certification (Supplementary)</option>
            <option value="General / Campus Visit Enquiry">General / Campus Visit Enquiry</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="block text-xs font-semibold uppercase tracking-wider text-[#38282B]">
            Your Message <span className="text-[#963F50]">*</span>
          </label>
          <textarea
            id="enq-message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share your query regarding admissions, eligibility, transport, or campus timings..."
            aria-invalid={Boolean(errors.message)}
            className="mt-2 w-full border border-[#E5D9C8] bg-white px-4 py-3 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none transition-colors"
          />
          {errors.message && <p className="mt-1.5 text-xs text-[#963F50]">{errors.message}</p>}
        </div>
      </div>

      {status === 'pending-backend' && (
        <div
          role="alert"
          className="mt-6 border border-[#C7A66A] bg-[#F3ECE1] p-5 text-sm text-[#38282B]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#702C3B]" />
            <div>
              <p className="font-semibold text-[#702C3B]">
                Online Form Endpoint Pending Backend Integration
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#594549]">
                Your enquiry details are validated, but this preview does not transmit emails
                automatically yet until the college&apos;s form API / SMTP relay is connected. You
                can send this exact enquiry immediately via your email client or call the office:
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${INSTITUTION.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center gap-2 bg-[#702C3B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                </a>
                <a
                  href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                  className="inline-flex items-center gap-2 border border-[#702C3B]/35 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {INSTITUTION.contact.primaryMobile}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#594549]">
          No personal information is stored in browser storage.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#702C3B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Validating Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
