import { useMemo, useState } from 'react';
import { GraduationCap, Search } from 'lucide-react';
import { FACULTY_MEMBERS } from '@/data/faculty';
import type { FacultyMember } from '@/types';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { RevealText } from '@/components/animations/RevealText';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

const DEPARTMENTS: Array<'All' | FacultyMember['department']> = [
  'All',
  'Science',
  'Commerce',
  'Computer Science',
  'Languages',
  'Physical Education',
];

export function FacultyPage() {
  useDocumentMeta({
    title: 'Faculty Members | The Regency PU College, Vidyaranyapura',
    description:
      'Meet the experienced Science, Commerce, Computer Science, Language, and Physical Education faculty at The Regency PU College.',
    canonicalPath: '/faculty/',
  });

  const [selectedDept, setSelectedDept] = useState<'All' | FacultyMember['department']>('All');
  const [query, setQuery] = useState('');

  const filteredFaculty = useMemo(() => {
    return FACULTY_MEMBERS.filter((member) => {
      const deptMatch = selectedDept === 'All' || member.department === selectedDept;
      const q = query.trim().toLowerCase();
      const queryMatch =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.subject.toLowerCase().includes(q) ||
        member.qualification.toLowerCase().includes(q);
      return deptMatch && queryMatch;
    });
  }, [selectedDept, query]);

  return (
    <>
      <PageHero
        eyebrow="Academic Mentors"
        titleLines={['Dedicated & Experienced', 'Teaching Faculty']}
        subtitle="Lecturers combining 5 to 20 years of classroom experience, subject depth, and personal student mentorship across Science, Commerce, Languages, and Computing."
        breadcrumbs={[
          { label: 'About Us', path: '/about-regency/' },
          { label: 'Faculty' },
        ]}
      />

      <section className="bg-[#FBF6EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-[#E5D9C8] pb-8">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter faculty by department">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#702C3B] bg-[#702C3B] text-[#FBF6EF]'
                        : 'border-[#E5D9C8] bg-[#F3ECE1]/50 text-[#38282B] hover:border-[#702C3B]/45'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#594549]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or subject..."
                aria-label="Search faculty by name or subject"
                className="w-full border border-[#E5D9C8] bg-white pl-10 pr-4 py-2.5 text-sm text-[#38282B] focus:border-[#702C3B] focus:outline-none"
              />
            </div>
          </div>

          {/* Faculty Cards Grid */}
          {filteredFaculty.length === 0 ? (
            <div className="my-16 border border-[#E5D9C8] bg-[#F3ECE1]/50 p-10 text-center">
              <p className="font-editorial text-2xl text-[#38282B]">
                No faculty members match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept('All');
                  setQuery('');
                }}
                className="mt-4 border border-[#702C3B] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#702C3B]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFaculty.map((member, idx) => (
                <RevealText key={member.id} delay={(idx % 4) * 0.05}>
                  <article className="flex h-full flex-col justify-between border border-[#E5D9C8] bg-[#FBF6EF] p-6 transition-colors hover:border-[#702C3B]/45">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
                          {member.department}
                        </span>
                        <span className="border border-[#702C3B]/20 bg-[#F3ECE1] px-2.5 py-0.5 text-[11px] font-semibold text-[#702C3B]">
                          {member.experienceYears} Yrs Exp
                        </span>
                      </div>

                      <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#38282B]">
                        {member.name}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#702C3B]">{member.subject}</p>
                      <p className="mt-0.5 text-xs text-[#594549]">{member.designation}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5D9C8]">
                      <div className="flex items-center gap-2 text-xs text-[#38282B]">
                        <GraduationCap className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                        <span className="font-medium">{member.qualification}</span>
                      </div>
                      {member.verificationNote && (
                        <p className="mt-2 text-[11px] text-[#7F602A]">{member.verificationNote}</p>
                      )}
                    </div>
                  </article>
                </RevealText>
              ))}
            </div>
          )}
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
