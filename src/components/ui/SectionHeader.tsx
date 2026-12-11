import { AnimatedHeading } from '@/components/animations/AnimatedHeading';
import { RevealText } from '@/components/animations/RevealText';

interface SectionHeaderProps {
  eyebrow: string;
  lines: string[];
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  lines,
  subtitle,
  align = 'left',
  theme = 'light',
  as = 'h2',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const eyebrowColor = theme === 'dark' ? 'text-[#C7A66A]' : 'text-[#7F602A]';
  const headingColor = theme === 'dark' ? 'text-[#FBF6EF]' : 'text-[#38282B]';
  const subtitleColor = theme === 'dark' ? 'text-[#FBF6EF]/80' : 'text-[#594549]';

  return (
    <div className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl'} ${className}`}>
      <RevealText yOffset={12}>
        <div className={`inline-flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
          <span className="h-[1px] w-7 bg-[#C7A66A]" aria-hidden="true" />
          <span className={`text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowColor}`}>
            {eyebrow}
          </span>
        </div>
      </RevealText>

      <AnimatedHeading
        as={as}
        lines={lines}
        className={`mt-3 font-editorial font-semibold text-section-title ${headingColor}`}
        delay={0.05}
      />

      {subtitle && (
        <RevealText delay={0.18} yOffset={16}>
          <p className={`mt-3.5 text-[15px] sm:text-base leading-relaxed ${subtitleColor}`}>{subtitle}</p>
        </RevealText>
      )}
    </div>
  );
}
