import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEADERSHIP } from '@/data/institution';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { RevealText } from '@/components/animations/RevealText';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export function PrincipalMessageSection() {
  const { principal } = LEADERSHIP;

  return (
    <section className="bg-[#FBF6EF] py-14 sm:py-20 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* Refined Editorial Copy (scaled down ~12–15% per client review) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <SectionHeader
              eyebrow="Academic Leadership"
              lines={["Principal's Message"]}
            />

            <RevealText delay={0.1}>
              <div className="mt-5 border-l-2 border-[#C7A66A] pl-5 max-w-xl">
                <p className="font-editorial text-lg sm:text-[22px] leading-relaxed text-[#38282B]">
                  {principal.shortSummary}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.16}>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#594549]">
                {principal.messageParagraphs[0]}
              </p>
            </RevealText>

            <RevealText delay={0.22}>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5D9C8] pt-5">
                <div>
                  <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#702C3B]">
                    {principal.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#594549]">
                    {principal.role}
                  </p>
                </div>

                <Link
                  to="/principals-message/"
                  className="group inline-flex min-h-[44px] items-center gap-2 bg-[#702C3B] px-5 py-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealText>
          </div>

          {/* Portrait Framing */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative mx-auto max-w-xs sm:max-w-sm lg:max-w-none">
              <div
                className="pointer-events-none absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 h-20 w-20 sm:h-28 sm:w-28 border-b-2 border-r-2 border-[#C7A66A]"
                aria-hidden="true"
              />
              <RevealImage>
                <ImagePlaceholder
                  imageId="principalPortrait"
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
              </RevealImage>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
