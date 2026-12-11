import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { AnimatedHeading } from '@/components/animations/AnimatedHeading';
import { RevealText } from '@/components/animations/RevealText';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeroProps {
  eyebrow: string;
  titleLines: string[];
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ eyebrow, titleLines, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#702C3B] text-[#FBF6EF] pt-24 pb-12 sm:pt-28 sm:pb-16">
      {/* Subtle architectural linework */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(199,166,106,0.16)_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C7A66A]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs tracking-wide text-[#FBF6EF]/75">
            <li>
              <Link to="/" className="hover:text-[#C7A66A] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#C7A66A]/70" aria-hidden="true" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-[#C7A66A] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#C7A66A] font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <RevealText immediate yOffset={12}>
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#C7A66A]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
              {eyebrow}
            </span>
          </div>
        </RevealText>

        <AnimatedHeading
          as="h1"
          lines={titleLines}
          immediate
          delay={0.05}
          className="mt-3 font-editorial font-semibold text-section-title sm:text-[clamp(2.25rem,3.6vw,3.35rem)] text-[#FBF6EF]"
        />

        <RevealText immediate delay={0.18} yOffset={14}>
          <p className="mt-3.5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#FBF6EF]/85">
            {subtitle}
          </p>
        </RevealText>
      </div>
    </section>
  );
}
