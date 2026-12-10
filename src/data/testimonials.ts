export interface WrittenTestimonial {
  id: string;
  author: string;
  relationship: string;
  batchOrYear?: string;
  quote: string;
  portraitSrc?: string;
  portraitAlt?: string;
  historicalContext?: string;
  approved: boolean;
}

export interface ImageTestimonial {
  id: string;
  label: string;
  title: string;
  parentName?: string;
  relationship?: string;
  imageSrc: string;
  alt: string;
  orientation: 'portrait' | 'landscape' | 'square';
  recommendedDimensions: string;
  transcript?: string;
  approved: boolean;
}

export interface ParentVideoTestimonial {
  id: string;
  title: string;
  parentName: string;
  relationship: string;
  duration?: string;
  orientation: 'portrait' | 'landscape';
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoSrc?: string;
  externalVideoUrl?: string;
  transcript?: string;
  captionsSrc?: string;
  approved: boolean;
}

/**
 * Genuine written testimonials preserved from the original Regency PU College website.
 * Add newly approved parent testimonials here without modifying layout components.
 */
export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: 'sandhya-jain',
    author: 'Sandhya Jain',
    relationship: 'Parent',
    quote:
      'Top ten ranked college in Bangalore. College has a very good infrastructure with good playground. The teaching and non-teaching staff are very efficient and easily approachable.',
    portraitSrc: '/images/testimonials/parents/parent-01.webp',
    portraitAlt: 'Parent testimonial portrait placeholder — Sandhya Jain',
    historicalContext: 'Published testimonial from original institution website',
    approved: true,
  },
  {
    id: 'aishwariya',
    author: 'Aishwariya',
    relationship: 'Parent',
    batchOrYear: 'Vidyaranyapura Campus',
    quote:
      'We are the proud parents of The Regency Public College, Vidyaranyapura. Regency is among the top ten ranked college in Bangalore, rated as per Times School Survey 2020–2021.',
    portraitSrc: '/images/testimonials/parents/parent-02.webp',
    portraitAlt: 'Parent testimonial portrait placeholder — Aishwariya',
    historicalContext: 'Refers to Times School Survey 2020–2021',
    approved: true,
  },
];

/**
 * Image-based parent testimonials (designed posters, handwritten notes, or feedback cards).
 * Rendered with object-fit: contain so embedded testimonial text is never cropped.
 */
export const IMAGE_TESTIMONIALS: ImageTestimonial[] = [
  {
    id: 'parent-img-01',
    label: 'Parent Testimonial Image 01',
    title: 'Parent Testimonial Image 01',
    relationship: 'Science / Commerce Parent Feedback',
    imageSrc: '/images/testimonials/parents/testimonial-image-01.webp',
    alt: 'Parent Testimonial Image 01 — Designed parent feedback card placeholder',
    orientation: 'portrait',
    recommendedDimensions: '1080 × 1350 px (4:5 Poster)',
    transcript: 'Transcript will accompany the approved parent testimonial poster once provided by college management.',
    approved: false,
  },
  {
    id: 'parent-img-02',
    label: 'Parent Testimonial Image 02',
    title: 'Parent Testimonial Image 02',
    relationship: 'Parent Feedback Card',
    imageSrc: '/images/testimonials/parents/testimonial-image-02.webp',
    alt: 'Parent Testimonial Image 02 — Landscape parent feedback card placeholder',
    orientation: 'landscape',
    recommendedDimensions: '1280 × 960 px (4:3 Poster)',
    transcript: 'Transcript will accompany the approved parent testimonial card once provided by college management.',
    approved: false,
  },
  {
    id: 'parent-img-03',
    label: 'Parent Testimonial Image 03',
    title: 'Parent Testimonial Image 03',
    relationship: 'Parent Appreciation Note',
    imageSrc: '/images/testimonials/parents/testimonial-image-03.webp',
    alt: 'Parent Testimonial Image 03 — Parent appreciation message placeholder',
    orientation: 'portrait',
    recommendedDimensions: '1080 × 1350 px (4:5 Poster)',
    transcript: 'Transcript will accompany the approved parent appreciation note once provided by college management.',
    approved: false,
  },
  {
    id: 'parent-img-04',
    label: 'Parent Testimonial Image 04',
    title: 'Parent Testimonial Image 04',
    relationship: 'Parent Review Visual',
    imageSrc: '/images/testimonials/parents/testimonial-image-04.webp',
    alt: 'Parent Testimonial Image 04 — Parent review visual placeholder',
    orientation: 'landscape',
    recommendedDimensions: '1280 × 960 px (4:3 Poster)',
    transcript: 'Transcript will accompany the approved parent review visual once provided by college management.',
    approved: false,
  },
];

/**
 * Recorded parent video testimonials.
 * Supports local MP4 paths under `public/videos/testimonials/parents/` or approved external video URLs.
 * Leave `videoSrc` and `externalVideoUrl` undefined until approved recordings are supplied.
 */
export const PARENT_VIDEO_TESTIMONIALS: ParentVideoTestimonial[] = [
  {
    id: 'parent-video-01',
    title: 'Parent Video Testimonial 01 — Academic Discipline & Mentorship',
    parentName: 'Parent Name (Pending Approval)',
    relationship: 'Science Stream Parent',
    duration: 'Duration TBD',
    orientation: 'landscape',
    thumbnailSrc: '/images/testimonials/parents/parent-video-thumbnail-01.webp',
    thumbnailAlt: 'Parent video testimonial 01 thumbnail placeholder',
    transcript: 'Video transcript and captions will be attached once the official parent video recording is supplied.',
    approved: false,
  },
  {
    id: 'parent-video-02',
    title: 'Parent Video Testimonial 02 — Supportive Campus Environment',
    parentName: 'Parent Name (Pending Approval)',
    relationship: 'Commerce Stream Parent',
    duration: 'Duration TBD',
    orientation: 'portrait',
    thumbnailSrc: '/images/testimonials/parents/parent-video-thumbnail-02.webp',
    thumbnailAlt: 'Parent video testimonial 02 portrait thumbnail placeholder',
    transcript: 'Video transcript and captions will be attached once the official parent video recording is supplied.',
    approved: false,
  },
];
