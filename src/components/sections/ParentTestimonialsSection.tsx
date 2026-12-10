import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  IMAGE_TESTIMONIALS,
  PARENT_VIDEO_TESTIMONIALS,
  WRITTEN_TESTIMONIALS,
} from '@/data/testimonials';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { WrittenTestimonialCard } from '@/components/testimonials/WrittenTestimonialCard';
import { ImageTestimonialCard } from '@/components/testimonials/ImageTestimonialCard';
import {
  VideoTestimonialCard,
  type VideoCardData,
} from '@/components/testimonials/VideoTestimonialCard';
import { TestimonialCarousel } from '@/components/testimonials/TestimonialCarousel';
import { ImageLightbox, type LightboxSlide } from '@/components/ui/ImageLightbox';
import { VideoPlayerModal, type PlayableVideoItem } from '@/components/ui/VideoPlayerModal';

interface ParentTestimonialsSectionProps {
  showViewAllLink?: boolean;
  filterType?: 'all' | 'written' | 'image' | 'video';
}

export function ParentTestimonialsSection({
  showViewAllLink = true,
  filterType = 'all',
}: ParentTestimonialsSectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<PlayableVideoItem | null>(null);

  const imageSlides: LightboxSlide[] = useMemo(
    () =>
      IMAGE_TESTIMONIALS.map((item) => ({
        id: item.id,
        title: item.title,
        category: 'Parent Testimonial Poster',
        metaLabel: item.relationship,
        caption: item.parentName ? `${item.parentName} · ${item.relationship ?? ''}` : item.relationship,
        transcript: item.transcript,
        src: item.imageSrc,
        alt: item.alt,
        orientation: item.orientation,
        recommendedDimensions: item.recommendedDimensions,
      })),
    [],
  );

  const showWritten = filterType === 'all' || filterType === 'written';
  const showImages = filterType === 'all' || filterType === 'image';
  const showVideos = filterType === 'all' || filterType === 'video';

  const writtenNodes = WRITTEN_TESTIMONIALS.map((item) => (
    <WrittenTestimonialCard key={item.id} testimonial={item} />
  ));

  const imageNodes = IMAGE_TESTIMONIALS.map((item, idx) => (
    <ImageTestimonialCard key={item.id} item={item} onSelect={() => setLightboxIdx(idx)} />
  ));

  const videoNodes = PARENT_VIDEO_TESTIMONIALS.map((item) => {
    const cardData: VideoCardData = {
      id: item.id,
      eyebrow: 'Parent Video Testimonial',
      title: item.title,
      speakerName: item.parentName,
      speakerMeta: item.relationship,
      orientation: item.orientation,
      duration: item.duration,
      thumbnailSrc: item.thumbnailSrc,
      thumbnailAlt: item.thumbnailAlt,
      videoSrc: item.videoSrc,
      externalVideoUrl: item.externalVideoUrl,
      transcript: item.transcript,
      slotLabel: item.title,
    };

    return (
      <VideoTestimonialCard
        key={item.id}
        item={cardData}
        variant="light"
        onPlay={() =>
          setActiveVideo({
            id: item.id,
            title: item.title,
            speakerName: item.parentName,
            speakerMeta: item.relationship,
            orientation: item.orientation,
            duration: item.duration,
            videoSrc: item.videoSrc,
            externalVideoUrl: item.externalVideoUrl,
            thumbnailSrc: item.thumbnailSrc,
            captionsSrc: item.captionsSrc,
            transcript: item.transcript,
          })
        }
      />
    );
  });

  return (
    <section
      id="parent-testimonials"
      className="bg-[#FBF6EF] py-16 sm:py-24 border-b border-[#E5D9C8]"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="PARENT TESTIMONIALS"
            lines={['Trusted by Parents.', 'Chosen for the Future.']}
            subtitle="Discover the experiences of parents who have entrusted Regency PU College with their children's academic journey and personal growth."
          />

          {showViewAllLink && (
            <Link
              to="/testimonials/"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#702C3B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>View All Testimonials</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* A. Written Parent Testimonials */}
        {showWritten && WRITTEN_TESTIMONIALS.length > 0 && (
          <div>
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#E5D9C8] pb-3">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#702C3B]">
                Written Parent Reflections
              </h3>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#7F602A]">
                Verified Records
              </span>
            </div>
            <TestimonialCarousel
              items={writtenNodes}
              ariaLabel="Written parent testimonials"
              desktopColumns={2}
            />
          </div>
        )}

        {/* B. Image-Based Parent Testimonials */}
        {showImages && IMAGE_TESTIMONIALS.length > 0 && (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D9C8] pb-3">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#702C3B]">
                Parent Feedback Cards &amp; Notes
              </h3>
              <span className="text-xs font-medium text-[#594549]">
                Tap any card to read full size
              </span>
            </div>
            <TestimonialCarousel
              items={imageNodes}
              ariaLabel="Image-based parent testimonials"
              desktopColumns={2}
            />
          </div>
        )}

        {/* C. Parent Video Testimonials */}
        {showVideos && PARENT_VIDEO_TESTIMONIALS.length > 0 && (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D9C8] pb-3">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#702C3B]">
                Parent Video Testimonials
              </h3>
              <span className="text-xs font-medium text-[#594549]">
                Portrait &amp; landscape recordings
              </span>
            </div>
            <TestimonialCarousel
              items={videoNodes}
              ariaLabel="Parent video testimonials"
              desktopColumns={2}
            />
          </div>
        )}
      </div>

      <ImageLightbox
        slides={imageSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
