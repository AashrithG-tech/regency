import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Award } from 'lucide-react';
import {
  ACADEMIC_OVERVIEW,
  CORE_PROGRAMMES,
  SUPPLEMENTARY_AND_COACHING,
} from '@/data/academics';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProgrammeCard } from '@/components/ui/ProgrammeCard';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function AcademicProgrammesSection() {
  const tally = SUPPLEMENTARY_AND_COACHING.find((item) => item.id === 'tally');
  const coachingTracks = SUPPLEMENTARY_AND_COACHING.filter((item) => item.stream === 'Coaching');

  return (
    <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Academic Programmes"
            lines={['Two-Year Pre-University', 'Streams & Pathways']}
            subtitle="Affiliated to the Karnataka PUC Board, our two-year Pre-University programmes build the academic bridge between Class X and professional university degrees."
          />
          <Link
            to="/course-offered/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50] transition-colors shrink-0"
          >
            <span>Full Curriculum Overview</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Board, Eligibility & Language Bar */}
        <RevealText delay={0.12}>
          <div className="mt-10 grid grid-cols-1 gap-4 border border-[#E5D9C8] bg-[#F3ECE1]/70 p-6 sm:grid-cols-3">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                Duration & Board
              </span>
              <p className="mt-1.5 text-sm font-semibold text-[#38282B]">
                {ACADEMIC_OVERVIEW.duration}
              </p>
              <p className="mt-0.5 text-xs text-[#594549]">{ACADEMIC_OVERVIEW.affiliation}</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                Language Options (Part I)
              </span>
              <p className="mt-1.5 text-sm font-semibold text-[#38282B]">
                1st Language: {ACADEMIC_OVERVIEW.languages.firstLanguage}
              </p>
              <p className="mt-0.5 text-xs text-[#594549]">
                2nd Language: {ACADEMIC_OVERVIEW.languages.secondLanguages.join(' / ')}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                Eligibility
              </span>
              <p className="mt-1.5 text-sm font-semibold text-[#38282B]">
                SSLC / Class X Pass
              </p>
              <p className="mt-0.5 text-xs text-[#594549]">
                Karnataka SSLC, CBSE, ICSE or equivalent recognised board
              </p>
            </div>
          </div>
        </RevealText>

        {/* Core PUC Streams: PCMB, PCMC, CEBA */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CORE_PROGRAMMES.map((prog, index) => (
            <ProgrammeCard key={prog.id} programme={prog} index={index} />
          ))}
        </div>

        {/* Supplementary Tally Certification & Competitive Coaching Row */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tally Supplementary Certification */}
          {tally && (
            <RevealText className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                      <Award className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
                      <span>Supplementary Skill Certification</span>
                    </span>
                    <span className="border border-[#702C3B]/25 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#702C3B]">
                      Value-Added Track
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-semibold text-[#38282B]">
                    {tally.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#594549]">
                    {tally.description}
                  </p>

                  <div className="mt-5">
                    <ImagePlaceholder
                      imageId={tally.imageId}
                      aspectClass="aspect-[16/9]"
                      variant="light"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5D9C8] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#594549]">
                    Covers Inventory, GST, TDS & Financial Reporting
                  </span>
                  <Link
                    to={tally.path}
                    className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50]"
                  >
                    <span>Tally Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </RevealText>
          )}

          {/* Competitive Examination Coaching Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-between">
            {coachingTracks.map((track, idx) => (
              <RevealText key={track.id} delay={idx * 0.08}>
                <div className="group border border-[#E5D9C8] bg-[#FBF6EF] p-6 transition-all duration-300 hover:border-[#702C3B]/50 hover:shadow-[0_12px_32px_rgba(56,40,43,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                        <BookOpenCheck className="h-3.5 w-3.5 text-[#702C3B]" aria-hidden="true" />
                        <span>Integrated Competitive Coaching</span>
                      </span>
                      <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
                        {track.title}
                      </h3>
                    </div>
                    <span className="bg-[#702C3B] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FBF6EF]">
                      {track.code}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#594549]">{track.description}</p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E5D9C8]/80">
                    <span className="text-xs text-[#594549]">{track.eligibility}</span>
                    <Link
                      to={track.path}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] group-hover:text-[#963F50]"
                    >
                      <span>View Track</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
