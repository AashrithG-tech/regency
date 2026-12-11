export type TestimonialRole = 'Parent' | 'Student' | 'Teacher';
export type TestimonialMediaType = 'video' | 'image' | 'written';

export interface UnifiedTestimonial {
  id: string;
  name: string;
  role: TestimonialRole;
  designationOrCourse?: string;
  mediaType: TestimonialMediaType;
  orientation: 'portrait' | 'landscape';
  imageSrc?: string;
  imageAlt: string;
  videoSrc?: string;
  externalVideoUrl?: string;
  duration?: string;
  quote?: string;
  transcript?: string;
  captionsSrc?: string;
  historicalContext?: string;
  /** Set true when real/approved asset or statement is ready for production */
  published: boolean;
  /** Marks development placeholder entries before real media is supplied */
  isPlaceholder?: boolean;
}

/**
 * Unified Testimonials Configuration (Parents, Students, and Teachers).
 * All media types coexist inside the single Coverflow carousel.
 * Replace placeholder `imageSrc` / `videoSrc` paths with real assets under:
 *   public/images/testimonials/...
 *   public/videos/testimonials/...
 */
export const UNIFIED_TESTIMONIALS: UnifiedTestimonial[] = [
  {
    id: 'parent-sandhya-jain',
    name: 'Sandhya Jain',
    role: 'Parent',
    designationOrCourse: 'Regency PU College Parent',
    mediaType: 'written',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/parent-01.webp',
    imageAlt: 'Written testimonial from parent Sandhya Jain',
    quote:
      'Top ten ranked college in Bangalore. College has a very good infrastructure with good playground. The teaching and non-teaching staff are very efficient and easily approachable.',
    historicalContext: 'Published on official college website',
    published: true,
    isPlaceholder: false,
  },
  {
    id: 'student-interview-01',
    name: 'Student Testimonial 01',
    role: 'Student',
    designationOrCourse: 'Science — PCMB / PCMC (Configurable)',
    mediaType: 'video',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/student-01.webp',
    imageAlt: 'Student video testimonial 01 portrait placeholder',
    videoSrc: '/videos/testimonials/student-01.mp4',
    duration: 'Duration TBD',
    transcript:
      'Student reflection on laboratory practicals, faculty mentorship, and Pre-University transition. Video recording pending institutional upload and student consent.',
    published: false,
    isPlaceholder: true,
  },
  {
    id: 'parent-video-01',
    name: 'Parent Video 01',
    role: 'Parent',
    designationOrCourse: 'Parent Reflection (Configurable)',
    mediaType: 'video',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/parent-02.webp',
    imageAlt: 'Parent video testimonial 01 portrait placeholder',
    videoSrc: '/videos/testimonials/parent-01.mp4',
    duration: 'Duration TBD',
    transcript:
      'Parent perspective on academic discipline, attendance monitoring, and supportive communication. Video recording pending upload.',
    published: false,
    isPlaceholder: true,
  },
  {
    id: 'parent-aishwariya',
    name: 'Aishwariya',
    role: 'Parent',
    designationOrCourse: 'Vidyaranyapura Campus',
    mediaType: 'written',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/parent-03.webp',
    imageAlt: 'Written testimonial from parent Aishwariya',
    quote:
      'We are the proud parents of The Regency Public College, Vidyaranyapura. Regency is among the top ten ranked college in Bangalore, rated as per Times School Survey 2020–2021.',
    historicalContext: 'Times School Survey 2020–2021',
    published: true,
    isPlaceholder: false,
  },
  {
    id: 'teacher-reflection-01',
    name: 'Faculty Testimonial 01',
    role: 'Teacher',
    designationOrCourse: 'Department Lecturer (Configurable)',
    mediaType: 'video',
    orientation: 'landscape',
    imageSrc: '/images/testimonials/teacher-01.webp',
    imageAlt: 'Teacher testimonial video 01 placeholder',
    videoSrc: '/videos/testimonials/teacher-01.mp4',
    duration: 'Duration TBD',
    transcript:
      'Faculty perspective on student-centric mentoring, holistic growth, and Karnataka PUC Board preparation. Video recording pending upload.',
    published: false,
    isPlaceholder: true,
  },
  {
    id: 'parent-feedback-poster-01',
    name: 'Parent Feedback Card 01',
    role: 'Parent',
    designationOrCourse: 'Approved Parent Note (Image)',
    mediaType: 'image',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/parent-feedback-01.webp',
    imageAlt: 'Parent feedback poster 01 placeholder — displayed without text cropping',
    transcript:
      'Full text transcript of the approved parent feedback card will appear here alongside the poster.',
    published: false,
    isPlaceholder: true,
  },
  {
    id: 'student-interview-02',
    name: 'Student Testimonial 02',
    role: 'Student',
    designationOrCourse: 'Commerce — CEBA / Tally (Configurable)',
    mediaType: 'video',
    orientation: 'portrait',
    imageSrc: '/images/testimonials/student-02.webp',
    imageAlt: 'Student video testimonial 02 portrait placeholder',
    videoSrc: '/videos/testimonials/student-02.mp4',
    duration: 'Duration TBD',
    transcript:
      'Student experience covering Commerce studies, Tally practicals, cultural events, and campus sports. Video recording pending upload and consent.',
    published: false,
    isPlaceholder: true,
  },
  {
    id: 'parent-feedback-poster-02',
    name: 'Parent Feedback Card 02',
    role: 'Parent',
    designationOrCourse: 'Approved Parent Note (Image)',
    mediaType: 'image',
    orientation: 'landscape',
    imageSrc: '/images/testimonials/parent-feedback-02.webp',
    imageAlt: 'Parent feedback poster 02 placeholder — landscape feedback card',
    transcript:
      'Full text transcript of the approved parent feedback card will appear here alongside the poster.',
    published: false,
    isPlaceholder: true,
  },
];

/**
 * In production, automatically hides unpublished placeholder entries once at least one
 * real media entry is published, or exposes all configurable slots in development/preview
 * when no real media videos/posters have been uploaded yet.
 */
export function getActiveTestimonials(): UnifiedTestimonial[] {
  const realMediaCount = UNIFIED_TESTIMONIALS.filter(
    (t) => t.published && (t.mediaType === 'video' || t.mediaType === 'image'),
  ).length;

  if (!import.meta.env.DEV && realMediaCount > 0) {
    return UNIFIED_TESTIMONIALS.filter((t) => t.published);
  }
  return UNIFIED_TESTIMONIALS;
}
