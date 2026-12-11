export interface NavLinkItem {
  label: string;
  path: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  path?: string;
  children?: NavLinkItem[];
}

export interface ImageAssetMeta {
  id: string;
  src: string;
  alt: string;
  placeholderTitle: string;
  placeholderNote: string;
  orientation: 'landscape' | 'portrait' | 'square';
  recommendedDimensions: string;
  aspectRatioClass: string;
  section: string;
  isRealAsset?: boolean;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface InstitutionalStat {
  id: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  label: string;
  qualitativeFallback: string;
  reportingPeriod: string;
  verificationStatus: 'verified' | 'pending-confirmation';
  verificationNote: string;
}

export interface AcademicProgramme {
  id: string;
  slug: string;
  path: string;
  stream: 'Science' | 'Commerce' | 'Coaching' | 'Certification';
  code: string;
  title: string;
  fullTitle: string;
  tagline: string;
  shortSummary: string;
  description: string;
  subjects: string[];
  careerPathways: string[];
  eligibility: string;
  duration: string;
  imageId: string;
  isSupplementary?: boolean;
}

export interface FacultyMember {
  id: number;
  name: string;
  subject: string;
  department: 'Languages' | 'Science' | 'Commerce' | 'Computer Science' | 'Physical Education';
  designation: string;
  experienceYears: number;
  qualification: string;
  verificationNote?: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category:
    | 'Academic Spaces'
    | 'Laboratories'
    | 'Library & Learning'
    | 'Sports & Athletics'
    | 'Campus & Transport';
  summary: string;
  details: string[];
  imageId: string;
}

export interface AchievementItem {
  id: string;
  category: 'Science Toppers' | 'Commerce Toppers' | 'K-CET Merit' | 'State Honour' | 'Sports';
  yearLabel: string;
  title: string;
  studentName?: string;
  scoreOrRankPlaceholder: string;
  description: string;
  imageId: string;
  verificationStatus: 'verified-on-site' | 'awaiting-details';
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'College Announcements'
    | 'Academic Events'
    | 'Workshops'
    | 'Cultural Activities'
    | 'Sports Events'
    | 'Educational Visits';
  dateLabel: string;
  year: string;
  isArchived: boolean;
  summary: string;
  fullDescription: string[];
  highlights?: string[];
  imageId: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Campus'
    | 'Classrooms'
    | 'Laboratories'
    | 'Library'
    | 'Sports'
    | 'Events'
    | 'Cultural Activities'
    | 'Achievements'
    | 'Educational Visits';
  caption: string;
  yearLabel: string;
  imageId: string;
  aspectVariant: 'tall' | 'wide' | 'square';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  historicalContext?: string;
}
