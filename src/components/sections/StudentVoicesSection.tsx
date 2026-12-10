import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  STUDENT_EXPERIENCES,
  type StudentVoiceCategory,
} from '@/data/studentExperiences';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  VideoTestimonialCard,
  type VideoCardData,
} from '@/components/testimonials/VideoTestimonialCard';
import { TestimonialCarousel } from '@/components/testimonials/TestimonialCarousel';
import { VideoPlayerModal, type PlayableVideoItem } from '@/components/ui/VideoPlayerModal';

interface StudentVoicesSectionProps {
  showAll?: boolean;
  showCategoryFilter?: boolean;
  showViewAllLink?: boolean;
}

export function StudentVoicesSection({
  showAll = false,
  showCategoryFilter = false,
  showViewAllLink = true,
}: StudentVoicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | StudentVoiceCategory>('All');
  const [activeVideo, setActiveVideo] = useState<PlayableVideoItem | null>(null);

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(STUDENT_EXPERIENCES.map((item) => item.category)));
    return ['All' as const, ...unique];
  }, []);

  const displayedStudents = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? STUDENT_EXPERIENCES
        : STUDENT_EXPERIENCES.filter((s) => s.category === activeCategory);
    return showAll ? list : list.slice(0, 6);
  }, [activeCategory, showAll]);

  const cardNodes = displayedStudents.map((student) => {
    const cardData: VideoCardData = {
      id: student.id,
      eyebrow: student.category,
      title: student.interviewTitle,
      speakerName: student.studentName,
      speakerMeta: [student.streamOrCourse, student.academicYear].filter(Boolean).join(' · '),
      orientation: student.orientation,
      duration: student.duration,
      thumbnailSrc: student.thumbnailSrc,
      thumbnailAlt: student.thumbnailAlt,
      videoSrc: student.videoSrc,
      externalVideoUrl: student.externalVideoUrl,
      transcript: student.transcript,
      slotLabel: student.slotLabel,
    };

    return (
      <VideoTestimonialCard
        key={student.id}
        item={cardData}
        variant="light"
        onPlay={() =>
          setActiveVideo({
            id: student.id,
            title: student.interviewTitle,
            speakerName: student.studentName,
            speakerMeta: [student.category, student.streamOrCourse, student.academicYear]
              .filter(Boolean)
              .join(' · '),
            orientation: student.orientation,
            duration: student.duration,
            videoSrc: student.videoSrc,
            externalVideoUrl: student.externalVideoUrl,
            thumbnailSrc: student.thumbnailSrc,
            captionsSrc: student.captionsSrc,
            transcript: student.transcript,
          })
        }
      />
    );
  });

  return (
    <section
      id="student-voices"
      className="bg-[#F3ECE1]/70 py-16 sm:py-24 border-b border-[#E5D9C8]"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="STUDENT VOICES"
            lines={['Real Students.', 'Real Experiences.']}
            subtitle="Hear directly from our students as they share their experiences, academic journeys, campus life and aspirations at Regency PU College."
          />

          {showViewAllLink && (
            <Link
              to="/testimonials/#student-voices"
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:text-[#963F50] transition-colors shrink-0"
            >
              <span>View All Student Stories</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {showCategoryFilter && availableCategories.length > 2 && (
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter student experiences by topic"
          >
            {availableCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#702C3B] bg-[#702C3B] text-[#FBF6EF]'
                      : 'border-[#E5D9C8] bg-[#FBF6EF] text-[#38282B] hover:border-[#702C3B]/45'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-10 sm:mt-12">
          <TestimonialCarousel
            items={cardNodes}
            ariaLabel="Student experience video interviews"
            desktopColumns={3}
          />
        </div>

        <p className="mt-6 text-xs text-[#594549]">
          Student photographs, video recordings, and personal details are published only after
          institutional verification and explicit consent.
        </p>
      </div>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
