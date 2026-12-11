import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';
import { AnimatedHeading } from '@/components/animations/AnimatedHeading';
import { RevealText } from '@/components/animations/RevealText';

export function AdmissionCTA() {
  return (
    <section className="relative overflow-hidden bg-[#702C3B] text-[#FBF6EF] py-14 sm:py-20">
      <div
        className="pointer-events-none absolute inset-6 border border-[#C7A66A]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(199,166,106,0.16)_0%,transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <RevealText yOffset={12}>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C7A66A]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
                  Admissions Open {INSTITUTION.academicYear}
                </span>
              </div>
            </RevealText>

            <AnimatedHeading
              lines={['Your Next Chapter', 'Begins Here']}
              className="mt-4 font-editorial font-semibold text-section-title text-[#FBF6EF]"
              delay={0.05}
            />

            <RevealText delay={0.18}>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#FBF6EF]/85">
                Explore our Science (PCMB, PCMC) and Commerce (CEBA) programmes and take the next
                confident step in your academic journey at Vidyaranyapura, Bengaluru.
              </p>
            </RevealText>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
            <Link
              to="/apply-online/"
              className="group inline-flex w-full sm:w-auto lg:w-72 items-center justify-between bg-[#FBF6EF] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:bg-[#C7A66A] hover:text-[#38282B] transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/admission-process/"
              className="group inline-flex w-full sm:w-auto lg:w-72 items-center justify-between border border-[#C7A66A]/60 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#58202D] transition-colors"
            >
              <span>Enquire About Admissions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact-us/"
              className="group inline-flex w-full sm:w-auto lg:w-72 items-center justify-between border border-[#FBF6EF]/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF]/90 hover:border-[#C7A66A] hover:text-[#C7A66A] transition-colors"
            >
              <span>Contact the College</span>
              <Phone className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
