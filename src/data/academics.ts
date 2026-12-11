import type { AcademicProgramme } from '@/types';

export const ACADEMIC_OVERVIEW = {
  duration: '2 Years (I PUC & II PUC)',
  affiliation: 'Department of Pre-University Education, Government of Karnataka (Karnataka PUC Board)',
  eligibility: 'Pass in Karnataka SSLC or equivalent Class X examination (CBSE / ICSE / recognised state boards)',
  languages: {
    firstLanguage: 'English',
    secondLanguages: ['Kannada', 'Hindi', 'Sanskrit'],
  },
};

export const CORE_PROGRAMMES: AcademicProgramme[] = [
  {
    id: 'pcmb',
    slug: 'science-pcmb',
    path: '/science/',
    stream: 'Science',
    code: 'PCMB',
    title: 'Science — PCMB',
    fullTitle: 'Physics, Chemistry, Mathematics & Biology',
    tagline: 'Gateway to Medicine, Life Sciences, Research & Engineering',
    shortSummary:
      'Prepares students for medical sciences, biotechnology, life sciences, and engineering through classroom rigour and hands-on laboratory sessions.',
    description:
      'Designed for students aspiring toward medical sciences, biotechnology, life sciences, pure research, and engineering. Combines rigorous classroom theory with spacious hands-on Physics, Chemistry, and Biology laboratory training.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English (1st Language)', 'Kannada / Hindi / Sanskrit (2nd Language)'],
    careerPathways: ['MBBS, BDS & Allied Health Sciences', 'Biotechnology & Genetics', 'Engineering & Pure Sciences', 'Pharmaceutical & Clinical Research'],
    eligibility: 'Pass in SSLC / Class X or equivalent board examination',
    duration: '2-Year Karnataka PU Course',
    imageId: 'pcmbLab',
  },
  {
    id: 'pcmc',
    slug: 'science-pcmc',
    path: '/science/',
    stream: 'Science',
    code: 'PCMC',
    title: 'Science — PCMC',
    fullTitle: 'Physics, Chemistry, Mathematics & Computer Science',
    tagline: 'Built for Engineering, Computing, Data Science & Technology',
    shortSummary:
      'Ideal for future engineers and technologists, pairing Physics, Chemistry, and Mathematics with practical computing.',
    description:
      'Ideal for students aiming for careers in engineering, software architecture, artificial intelligence, and applied sciences. Integrates foundational mathematical and physical sciences with structured programming in our 25–30 system Computer Centre.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science', 'English (1st Language)', 'Kannada / Hindi / Sanskrit (2nd Language)'],
    careerPathways: ['B.E. / B.Tech Engineering', 'Computer Science & AI', 'Architecture & Applied Sciences', 'B.Sc. / BCA & Technology Research'],
    eligibility: 'Pass in SSLC / Class X or equivalent board examination',
    duration: '2-Year Karnataka PU Course',
    imageId: 'pcmcLab',
  },
  {
    id: 'ceba',
    slug: 'commerce-ceba',
    path: '/commerce/',
    stream: 'Commerce',
    code: 'CEBA',
    title: 'Commerce — CEBA',
    fullTitle: 'Computer Science, Economics, Business Studies & Accountancy',
    tagline: 'Structured Foundation for Finance, Management & Entrepreneurship',
    shortSummary:
      'Equips future accountants, analysts, and entrepreneurs with analytical command over finance, economics, business, and computing.',
    description:
      'Equips commerce students with analytical command over financial accounting, micro and macro economics, business organisation, and modern computing—preparing future chartered accountants, analysts, and entrepreneurs.',
    subjects: ['Computer Science', 'Economics', 'Business Studies', 'Accountancy', 'English (1st Language)', 'Kannada / Hindi / Sanskrit (2nd Language)'],
    careerPathways: ['Chartered Accountancy (CA) & CS', 'B.Com / BBA & Financial Management', 'Corporate Analytics & FinTech', 'Entrepreneurship & Business Leadership'],
    eligibility: 'Pass in SSLC / Class X or equivalent board examination',
    duration: '2-Year Karnataka PU Course',
    imageId: 'commerceClassroom',
  },
];

export const SUPPLEMENTARY_AND_COACHING: AcademicProgramme[] = [
  {
    id: 'puc-cet',
    slug: 'puc-cet-coaching',
    path: '/puc-cet-coaching/',
    stream: 'Coaching',
    code: 'KCET',
    title: 'PUC + CET Coaching',
    fullTitle: 'Integrated Karnataka CET Preparation',
    tagline: 'Synchronised Board Mastery & Engineering Entrance Readiness',
    shortSummary:
      'Integrated Karnataka CET preparation building speed, accuracy, and problem-solving alongside Physics, Chemistry, and Mathematics.',
    description:
      'Dedicated KCET preparation aligned with I & II PUC Physics, Chemistry, and Mathematics syllabi—strengthening speed, accuracy, and conceptual problem-solving for top Karnataka engineering and professional merit seats.',
    subjects: ['Physics (CET)', 'Chemistry (CET)', 'Mathematics (CET)', 'Mock Tests & Time Management'],
    careerPathways: ['Karnataka Engineering Merit Seats', 'B.Pharm & Agricultural Sciences', 'Architecture & Technical Universities'],
    eligibility: 'Enrolled Science PUC Students (PCMB / PCMC)',
    duration: 'Integrated with 2-Year PUC',
    imageId: 'competitiveCoaching',
    isSupplementary: true,
  },
  {
    id: 'neet',
    slug: 'neet-program',
    path: '/neet-program/',
    stream: 'Coaching',
    code: 'NEET',
    title: 'NEET Program',
    fullTitle: 'Integrated Medical Entrance Coaching',
    tagline: 'Focused NCERT Mastery for Aspiring Medical Professionals',
    shortSummary:
      'Structured medical entrance mentoring focused on NCERT mastery, regular testing, and conceptual clarity in Biology, Physics, and Chemistry.',
    description:
      'Structured preparation for the National Eligibility cum Entrance Test (NTA NEET), emphasizing NCERT conceptual mastery, past-paper analysis, and regular practice evaluations in Physics, Chemistry, and Biology.',
    subjects: ['Biology (Botany & Zoology)', 'Physics (NEET)', 'Chemistry (Organic, Inorganic & Physical)', 'Past Paper & Mock Testing'],
    careerPathways: ['MBBS & Dental (BDS)', 'AYUSH Medical Disciplines', 'National Medical Institutions'],
    eligibility: 'Enrolled Science PUC Students (PCMB)',
    duration: 'Integrated with 2-Year PUC',
    imageId: 'pcmbLab',
    isSupplementary: true,
  },
  {
    id: 'jee',
    slug: 'jee-program',
    path: '/jee-program/',
    stream: 'Coaching',
    code: 'JEE',
    title: 'JEE Program',
    fullTitle: 'Specialised JEE Main Coaching',
    tagline: 'Analytical Depth for National Engineering Institutions',
    shortSummary:
      'Specialised mentoring in higher-order Physics, Chemistry, and Mathematics problem-solving for national engineering entrance examinations.',
    description:
      'Preserved from the original academic portfolio: focused mentoring in higher-order Physics, Chemistry, and Mathematics problem-solving to build confidence for national engineering entrance examinations.',
    subjects: ['Analytical Physics', 'Physical & Organic Chemistry', 'Higher Mathematics', 'Problem-Solving Workshops'],
    careerPathways: ['NITs, IIITs & National Institutes', 'Premier Engineering Colleges'],
    eligibility: 'Enrolled Science PUC Students (PCMB / PCMC)',
    duration: 'Integrated Coaching Track',
    imageId: 'competitiveCoaching',
    isSupplementary: true,
  },
  {
    id: 'tally',
    slug: 'tally-certification',
    path: '/tally-certification/',
    stream: 'Certification',
    code: 'TALLY',
    title: 'Tally Certification',
    fullTitle: 'Supplementary Tally Accounting Software Certification',
    tagline: 'Industry-Relevant Practical Training in GST, TDS & Inventory',
    shortSummary:
      'Value-added supplementary certification training students in accounting software, inventory management, GST, and TDS workflows.',
    description:
      'Offered as a value-added supplementary certification (not a separate PUC stream). Trains students practically in Tally accounting workflows, inventory management, GST compliance, TDS computation, financial reporting, and company administration.',
    subjects: ['Accounting Software Fundamentals', 'Inventory Management', 'GST & TDS Calculation', 'Modifying Company Details & Financial Reporting'],
    careerPathways: ['Practical Commerce Readiness', 'Accounting & Tax Operations', 'Corporate Finance Internships'],
    eligibility: 'Recommended for Commerce (CEBA) & Interested PU Students',
    duration: 'Supplementary Value-Added Certification',
    imageId: 'tallyTraining',
    isSupplementary: true,
  },
];

export const ALL_HOMEPAGE_PROGRAMMES: AcademicProgramme[] = [
  ...CORE_PROGRAMMES,
  ...SUPPLEMENTARY_AND_COACHING,
];
