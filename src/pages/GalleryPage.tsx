import { useState } from 'react';
import { Expand, Video } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/events';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHero } from '@/components/ui/PageHero';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { AdmissionCTA } from '@/components/sections/AdmissionCTA';

/**
 * Unified Gallery experience — all photographs displayed together with zero category filter tabs.
 */
export function GalleryPage() {
  useDocumentMeta({
    title: 'Gallery | The Regency PU College, Vidyaranyapura',
    description:
      'Unified campus photography gallery of The Regency PU College — classrooms, laboratories, library, sports, cultural celebrations, achievements, and educational visits.',
    canonicalPath: '/gallery/',
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        titleLines={['Gallery']}
        subtitle="A continuous visual collection showcasing campus spaces, laboratories, athletics, cultural celebrations, and educational excursions."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-[#FBF6EF] py-14 sm:py-20">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          {/* Unified Responsive Editorial Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const aspect =
                item.aspectVariant === 'tall'
                  ? 'aspect-[4/5]'
                  : item.aspectVariant === 'wide'
                    ? 'aspect-[3/2]'
                    : 'aspect-square';
              return (
                <article
                  key={item.id}
                  className="break-inside-avoid group border border-[#E5D9C8] bg-[#FBF6EF] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="relative block w-full text-left cursor-pointer focus:outline-none"
                  >
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ImagePlaceholder imageId={item.imageId} aspectClass={aspect} />
                    </div>
                    <span className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center bg-[#38282B]/80 text-[#FBF6EF] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F602A]">
                      {item.yearLabel}
                    </span>
                    <h2 className="mt-1 font-editorial text-xl font-semibold text-[#38282B]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#594549]">{item.caption}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Optional Video Showcase Slot */}
          <div className="mt-14 border border-[#E5D9C8] bg-[#F3ECE1]/60 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#702C3B] text-[#C7A66A]">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7F602A]">
                  Campus Video Highlights (Ready for Official Media)
                </span>
                <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#38282B]">
                  Campus Tour &amp; Annual Event Reels
                </h3>
                <p className="mt-1 text-sm text-[#594549]">
                  Official campus walkthroughs, Kalarava cultural highlights, and Graduation Day
                  videos will be embedded here once provided by college administration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <AdmissionCTA />
    </>
  );
}
