import type { AchievementItem } from '@/types';

/**
 * Select the 3 achievement IDs featured in the homepage "Academic & Co-Curricular Honor" section.
 * Remaining achievements remain published on the dedicated /achievements/ page.
 */
export const FEATURED_HONOR_IDS: string[] = [
  'sameeksha-pratibha-puraskar',
  'yuvaraj-soft-tennis',
  'kcet-merit-achievers',
];
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sameeksha-pratibha-puraskar',
    category: 'State Honour',
    yearLabel: '2024 Examination',
    title: 'Pratibha Puraskar — Pre-University Board Honour',
    studentName: 'Sameeksha S.',
    scoreOrRankPlaceholder: '2024 Exam Topper (Exact Score Pending Management Confirmation)',
    description:
      'Honoured with the prestigious Pratibha Puraskar by the Department of Pre-University Education in recognition of top academic distinction in the 2024 examination.',
    imageId: 'pratibhaPuraskar',
    verificationStatus: 'verified-on-site',
  },
  {
    id: 'yuvaraj-soft-tennis',
    category: 'Sports',
    yearLabel: '2024–2025',
    title: 'Rising Star in Soft Tennis',
    studentName: 'M. Yuvaraj Reddy',
    scoreOrRankPlaceholder: 'State / National Representation (Details Configurable)',
    description:
      'Recognised for outstanding athletic dedication and competitive achievement in Soft Tennis, embodying Regency’s commitment to balanced academics and sportsmanship.',
    imageId: 'softTennisStar',
    verificationStatus: 'verified-on-site',
  },
  {
    id: 'science-toppers-2025-26',
    category: 'Science Toppers',
    yearLabel: '2025–2026 Cohort',
    title: 'The Regency PU College Science Toppers',
    studentName: 'Verified Science Rank Holders (Configurable Roster)',
    scoreOrRankPlaceholder: 'Distinction & Subject Toppers — Publish Verified Marks Here',
    description:
      'Preserving the Science Toppers category from the official college records. Individual student names, photographs, and verified percentage scores will be published upon management sign-off.',
    imageId: 'scienceTopper',
    verificationStatus: 'awaiting-details',
  },
  {
    id: 'commerce-toppers-2025-26',
    category: 'Commerce Toppers',
    yearLabel: '2025–2026 Cohort',
    title: 'The Regency PU College Commerce Toppers',
    studentName: 'Verified Commerce Rank Holders (Configurable Roster)',
    scoreOrRankPlaceholder: 'Distinction & Subject Toppers — Publish Verified Marks Here',
    description:
      'Preserving the Commerce Toppers category from the official college records. Individual student names, photographs, and verified percentage scores will be published upon management sign-off.',
    imageId: 'commerceTopper',
    verificationStatus: 'awaiting-details',
  },
  {
    id: 'kcet-merit-achievers',
    category: 'K-CET Merit',
    yearLabel: '2023–2026 Cohorts',
    title: 'K-CET Achievers — Merit Seat Holders',
    studentName: 'Regency K-CET Merit Qualifiers',
    scoreOrRankPlaceholder: 'Engineering & Professional Merit Seats (Ranks Configurable)',
    description:
      'Celebrating Regency Science graduates who secured government-quota K-CET merit seats across leading engineering and professional colleges in Karnataka.',
    imageId: 'kcetAchievers',
    verificationStatus: 'verified-on-site',
  },
];
