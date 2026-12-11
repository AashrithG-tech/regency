import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/events';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealImage } from '@/components/animations/RevealImage';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';

/**
 * Unified Homepage Gallery Section — continuous editorial photo collection with Lightbox
 * and zero category filter tabs.
 */
export function GallerySection() {
  const previewItems = GALLERY_ITEMS.slice(0, 6);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section className="bg-[#FBF6EF] py-14 sm:py-20 border-b border-[#E5D9C8]">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Campus Visuals"
            lines={['Gallery']}
            subtitle="Moments from classrooms, laboratories, athletics, cultural traditions, and educational visits."
          />

          <Link
            to="/gallery/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#702C3B] hover:text-[#963F50] transition-colors shrink-0"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {previewItems.map((item, idx) => {
            const aspect =
              item.aspectVariant === 'tall'
                ? 'aspect-[4/5]'
                : item.aspectVariant === 'wide'
                  ? 'aspect-[3/2]'
                  : 'aspect-square';

            return (
              <article
                key={item.id}
                className="break-inside-avoid group relative border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="relative block w-full text-left cursor-pointer focus:outline-none"
                >
                  <RevealImage delay={(idx % 3) * 0.05}>
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ImagePlaceholder imageId={item.imageId} aspectClass={aspect} variant="light" />
                    </div>
                  </RevealImage>
                  <span className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center bg-[#38282B]/80 text-[#FBF6EF] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <div className="p-4 sm:p-5">
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#38282B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#594549]">{item.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={previewItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
