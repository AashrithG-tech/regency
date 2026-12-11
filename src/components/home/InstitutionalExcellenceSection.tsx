import { useEffect, useRef, useState } from 'react';
import { INSTITUTION, INSTITUTIONAL_STATS } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function CountUpStat({
  numericValue,
  suffix = '',
  active,
}: {
  numericValue?: number;
  suffix?: string;
  active: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (numericValue === undefined) return;
    if (reducedMotion || !active) {
      if (active) setDisplayValue(numericValue);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * numericValue));
      if (progress < 1) rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [numericValue, active, reducedMotion]);

  if (numericValue === undefined) return null;
  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export function InstitutionalExcellenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#702C3B] text-[#FBF6EF] py-14 sm:py-20"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C7A66A]/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C7A66A]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Institutional Footprint"
            lines={['Rooted in Discipline,', 'Driven by Consistency']}
            theme="dark"
            subtitle="Since 2010, The Regency PU College has fostered steady academic focus in North Bengaluru under the stewardship of S.V. Educational Trust (established 2002)."
          />
          <div className="lg:text-right">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C7A66A]">
              Karnataka PUC Board Affiliation
            </p>
            <p className="mt-1 text-sm text-[#FBF6EF]/80">College Code: {INSTITUTION.collegeCode}</p>
          </div>
        </div>

        {/* Stat Grid with Thin Antique Gold Dividers */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#C7A66A]/35 divide-y sm:divide-y-0 sm:divide-x divide-[#C7A66A]/35">
          {INSTITUTIONAL_STATS.map((stat, idx) => {
            const isVerified = stat.verificationStatus === 'verified';
            return (
              <RevealText key={stat.id} delay={idx * 0.08} className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                    {isVerified ? stat.reportingPeriod : 'Legacy Site Highlight'}
                  </span>

                  <div className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#FBF6EF] tracking-tight">
                    {isVerified ? (
                      <CountUpStat
                        numericValue={stat.numericValue}
                        suffix={stat.suffix}
                        active={inView}
                      />
                    ) : (
                      <span>{stat.value}</span>
                    )}
                  </div>

                  <p className="mt-2.5 text-base font-medium text-[#FBF6EF]">{stat.label}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#FBF6EF]/10">
                  <p className="text-xs text-[#FBF6EF]/75">{stat.qualitativeFallback}</p>
                  {!isVerified && import.meta.env.DEV && (
                    <p className="mt-1 text-[11px] text-[#C7A66A]/90">
                      Legacy website figure · pending management verification
                    </p>
                  )}
                </div>
              </RevealText>
            );
          })}
        </div>
      </div>
    </section>
  );
}
