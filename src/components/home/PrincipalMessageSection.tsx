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
    <section className="bg-[#FBF6EF] py-20 sm:py-28 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <SectionHeader
              eyebrow="Academic Leadership"
              lines={["Principal's Message"]}
            />

            <RevealText delay={0.12}>
              <div className="mt-6 border-l-2 border-[#C7A66A] pl-6">
                <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[#38282B]">
                  {principal.shortSummary}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.2}>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#594549]">
                {principal.messageParagraphs[0]}
              </p>
            </RevealText>

            <RevealText delay={0.28}>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#E5D9C8] pt-6">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#702C3B]">
                    {principal.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#594549]">
                    {principal.role}
                  </p>
                </div>

                <Link
                  to="/principals-message/"
                  className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
                >
                  <span>Read Principal&apos;s Message</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealText>
          </div>

          {/* Portrait Framing */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="pointer-events-none absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 h-24 w-24 sm:h-32 sm:w-32 border-b-2 border-r-2 border-[#C7A66A]"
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
