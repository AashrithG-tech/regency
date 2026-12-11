import { Link } from 'react-router-dom';
import { ArrowRight, Bus } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

const HOMEPAGE_INFRASTRUCTURE_HIGHLIGHTS = [
  {
    id: 'classrooms',
    title: 'Modern Classrooms',
    oneLine: 'Bright, dedicated classrooms supporting attentive Science and Commerce instruction.',
    imageId: 'classrooms',
    link: '/facilities/',
  },
  {
    id: 'biology-lab',
    title: 'Biology Laboratory',
    oneLine: 'Practical life sciences instruction with anatomical models, specimens, and projected lessons.',
    imageId: 'biologyLab',
    link: '/facilities/',
  },
  {
    id: 'computer-lab',
    title: 'Computer Laboratories',
    oneLine: '25–30 modern Windows workstations supporting PCMC, CEBA, and Tally training.',
    imageId: 'computerLab',
    link: '/facilities/',
  },
  {
    id: 'library',
    title: 'Library',
    oneLine: 'Exhaustive reference books, academic journals, competitive guides, and newspapers.',
    imageId: 'library',
    link: '/facilities/',
  },
  {
    id: 'sports',
    title: 'Sports Facilities',
    oneLine: 'Campus playgrounds and indoor games for basketball, football, volleyball, and badminton.',
    imageId: 'sportsBasketball',
    link: '/sports/',
  },
  {
    id: 'transport',
    title: 'Transport Facilities',
    oneLine: 'Optional college bus service with trained drivers and onboard supervision.',
    imageId: 'transport',
    link: '/facilities/#transport',
  },
];

export function CampusFacilitiesSection() {
  return (
    <section className="bg-[#F3ECE1]/50 py-14 sm:py-20 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Campus Infrastructure"
            lines={['Infrastructure & Facilities']}
            subtitle="Safe, well-equipped learning, laboratory, sporting, and transport spaces in Vidyaranyapura."
          />

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/facilities/#transport"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#702C3B]/30 bg-[#FBF6EF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#702C3B] hover:border-[#702C3B] transition-colors"
            >
              <Bus className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
              <span>Transport Info</span>
            </Link>
            <Link
              to="/facilities/"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#702C3B] px-5 py-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
            >
              <span>Explore Our Infrastructure</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Compact Campus Exterior Visual Strip */}
        <Link
          to="/facilities/"
          className="mt-8 group grid grid-cols-1 lg:grid-cols-12 border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden transition-colors hover:border-[#702C3B]/45"
        >
          <div className="lg:col-span-5 overflow-hidden">
            <RevealImage>
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <ImagePlaceholder
                  imageId="campusHero"
                  aspectClass="aspect-[16/9] lg:h-full lg:aspect-[16/10]"
                  imgClassName="object-[center_42%]"
                  variant="light"
                />
              </div>
            </RevealImage>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center p-5 sm:p-7">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7F602A]">
              Vidyaranyapura Campus · Academic Block
            </span>
            <h3 className="mt-1.5 font-editorial text-subheading font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
              Dedicated Multi-Storey Learning Environment
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#594549]">
              Thoughtfully organised academic block housing discipline-specific classrooms, Science
              and Computer laboratories, an exhaustive library, and parent-friendly campus grounds.
            </p>
          </div>
        </Link>

        {/* Concise Image-Led Grid (Headings + 1 Short Supporting Sentence Each) */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOMEPAGE_INFRASTRUCTURE_HIGHLIGHTS.map((item, idx) => (
            <Link
              key={item.id}
              to={item.link}
              className="group flex flex-col border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden transition-colors hover:border-[#702C3B]/45"
            >
              <RevealImage delay={(idx % 3) * 0.05}>
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <ImagePlaceholder imageId={item.imageId} aspectClass="aspect-[16/10]" variant="light" />
                </div>
              </RevealImage>

              <div className="p-5">
                <h3 className="font-editorial text-subheading font-semibold text-[#38282B] group-hover:text-[#702C3B] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#594549]">{item.oneLine}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
