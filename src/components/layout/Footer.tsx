import { Link } from 'react-router-dom';
import { ArrowUp, Clock, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandCrest } from '@/components/ui/BrandCrest';
import { INSTITUTION } from '@/data/institution';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

export function Footer() {
  const { lenis } = useSmoothScroll();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#38282B] text-[#FBF6EF] border-t border-[#C7A66A]/25">
      {/* Top Institutional Band */}
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <BrandCrest size="md" />
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#FBF6EF] leading-none">
                  {INSTITUTION.name}
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C7A66A]">
                  {INSTITUTION.trustName} · Est. 2010
                </p>
              </div>
            </Link>

            <p className="font-editorial italic text-xl text-[#C7A66A]">
              “{INSTITUTION.motto}”
            </p>

            <p className="text-sm leading-relaxed text-[#FBF6EF]/80 max-w-sm">
              Affiliated to the Department of Pre-University Education, Government of Karnataka
              (Code: {INSTITUTION.collegeCode}). Offering Science and Commerce education in
              Vidyaranyapura, Bengaluru.
            </p>

            {/* Verified Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={INSTITUTION.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Regency PU College on Facebook"
                className="flex h-10 w-10 items-center justify-center border border-[#C7A66A]/35 text-[#FBF6EF] hover:bg-[#702C3B] hover:border-[#C7A66A] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={INSTITUTION.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Regency PU College on Instagram"
                className="flex h-10 w-10 items-center justify-center border border-[#C7A66A]/35 text-[#FBF6EF] hover:bg-[#702C3B] hover:border-[#C7A66A] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                Institution
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.about.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-[#FBF6EF]/80 hover:text-[#C7A66A] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                Academics
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.academics.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-[#FBF6EF]/80 hover:text-[#C7A66A] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                Admissions
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.admissionsAndCampus.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-[#FBF6EF]/80 hover:text-[#C7A66A] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              Campus & Hours
            </h3>

            <div className="space-y-3 text-sm text-[#FBF6EF]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{INSTITUTION.address.full}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                    className="block hover:text-[#C7A66A]"
                  >
                    {INSTITUTION.contact.primaryMobile}
                  </a>
                  <span className="block text-xs text-[#FBF6EF]/70">
                    Office: {INSTITUTION.contact.landlineHeaderAndContact}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <a
                  href={`mailto:${INSTITUTION.contact.email}`}
                  className="hover:text-[#C7A66A] break-all"
                >
                  {INSTITUTION.contact.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <div className="text-xs space-y-1 text-[#FBF6EF]/75">
                  <p>{INSTITUTION.workingHours.weekdays}</p>
                  <p>{INSTITUTION.workingHours.saturday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Back to Top Bar */}
      <div className="border-t border-[#FBF6EF]/10 bg-[#2D1F22]">
        <div className="mx-auto flex max-w-[84rem] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-5 pb-20 md:pb-5 text-xs text-[#FBF6EF]/75">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <span>{INSTITUTION.copyright}</span>
            <Link to="/privacy-policy/" className="hover:text-[#C7A66A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/rules-and-regulations/" className="hover:text-[#C7A66A] transition-colors">
              Rules & Regulations
            </Link>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 border border-[#C7A66A]/35 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C7A66A] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
