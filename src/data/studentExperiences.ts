export type StudentVoiceCategory =
  | 'Academic Experiences'
  | 'Science Programmes'
  | 'Commerce Programmes'
  | 'Faculty Support'
  | 'Campus Life'
  | 'Laboratory Experiences'
  | 'Competitive Exam Preparation'
  | 'Extracurricular Activities'
  | 'Personal Development'
  | 'Future Aspirations';

export interface StudentExperienceVideo {
  id: string;
  slotLabel: string;
  studentName: string;
  streamOrCourse?: string;
  academicYear?: string;
  interviewTitle: string;
  category: StudentVoiceCategory;
  orientation: 'portrait' | 'landscape';
  duration?: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoSrc?: string;
  externalVideoUrl?: string;
  transcript?: string;
  captionsSrc?: string;
  consentApproved: boolean;
}

export const STUDENT_VOICE_CATEGORIES: StudentVoiceCategory[] = [
  'Academic Experiences',
  'Science Programmes',
  'Commerce Programmes',
  'Faculty Support',
  'Campus Life',
  'Laboratory Experiences',
  'Competitive Exam Preparation',
  'Extracurricular Activities',
  'Personal Development',
  'Future Aspirations',
];

/**
 * Six configurable student interview placeholders.
 * No fictional student names, quotes, or video files are fabricated.
 * Supply real `videoSrc` (under `/videos/testimonials/students/...`) or `externalVideoUrl`
 * along with verified student consent to activate playback.
 */
export const STUDENT_EXPERIENCES: StudentExperienceVideo[] = [
  {
    id: 'student-voice-01',
    slotLabel: 'Student Interview 01',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'Science — PCMB / PCMC',
    academicYear: 'Batch TBD',
    interviewTitle: 'Transitioning to PU Science & Laboratory Learning',
    category: 'Science Programmes',
    orientation: 'portrait',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-01.webp',
    thumbnailAlt: 'Student interview 01 vertical video placeholder — Science programmes',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
  {
    id: 'student-voice-02',
    slotLabel: 'Student Interview 02',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'Commerce — CEBA',
    academicYear: 'Batch TBD',
    interviewTitle: 'Commerce Studies, Accountancy & Tally Readiness',
    category: 'Commerce Programmes',
    orientation: 'landscape',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-02.webp',
    thumbnailAlt: 'Student interview 02 horizontal video placeholder — Commerce programmes',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
  {
    id: 'student-voice-03',
    slotLabel: 'Student Interview 03',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'PUC + CET / NEET Track',
    academicYear: 'Batch TBD',
    interviewTitle: 'Balancing Board Preparation & Entrance Coaching',
    category: 'Competitive Exam Preparation',
    orientation: 'portrait',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-03.webp',
    thumbnailAlt: 'Student interview 03 vertical video placeholder — Competitive exams',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
  {
    id: 'student-voice-04',
    slotLabel: 'Student Interview 04',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'I / II PUC',
    academicYear: 'Batch TBD',
    interviewTitle: 'Individual Attention & Approachable Faculty',
    category: 'Faculty Support',
    orientation: 'landscape',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-04.webp',
    thumbnailAlt: 'Student interview 04 horizontal video placeholder — Faculty support',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
  {
    id: 'student-voice-05',
    slotLabel: 'Student Interview 05',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'Science Laboratories',
    academicYear: 'Batch TBD',
    interviewTitle: 'Hands-On Practicals in Physics, Chemistry & Biology',
    category: 'Laboratory Experiences',
    orientation: 'portrait',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-05.webp',
    thumbnailAlt: 'Student interview 05 vertical video placeholder — Laboratory experiences',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
  {
    id: 'student-voice-06',
    slotLabel: 'Student Interview 06',
    studentName: 'Student Name (Pending Consent)',
    streamOrCourse: 'Campus Clubs & Sports',
    academicYear: 'Batch TBD',
    interviewTitle: 'Kalarava, Sports Meets & Personal Confidence',
    category: 'Campus Life',
    orientation: 'landscape',
    duration: 'Duration TBD',
    thumbnailSrc: '/images/students/student-video-thumbnail-06.webp',
    thumbnailAlt: 'Student interview 06 horizontal video placeholder — Campus life',
    transcript: 'Transcript and closed captions will appear here once the approved student interview video is uploaded.',
    consentApproved: false,
  },
];
