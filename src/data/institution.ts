import type { InstitutionalStat, TestimonialItem, TimelineMilestone } from '@/types';

export const INSTITUTION = {
  name: 'The Regency PU College',
  shortName: 'Regency PU College',
  trustName: 'S.V. Educational Trust',
  sisterInstitution: 'The Regency Public School',
  collegeCode: 'AN 625',
  boardAffiliation: 'Department of Pre-University Education, Government of Karnataka (Karnataka PUC Board)',
  motto: 'Here Success Is Not A Matter Of Chance',
  visionTagline: 'Providing Education that is Liberating, Enriching & Rooted in Indian Values',
  domain: 'https://regencypucollege.com',
  academicYear: '2027–2028',
  admissionBanner: 'Admissions Open 2027–2028 | Science & Commerce',
  locationShort: 'Vidyaranyapura · Bengaluru',
  address: {
    line1: 'No. 5/1, AMS Extension',
    line2: 'Vidyaranyapura, Bengaluru – 560 097',
    state: 'Karnataka, India',
    full: 'No. 5/1, AMS Extension, Vidyaranyapura, Bengaluru – 560 097, Karnataka, India',
    /** Map coordinates pending exact survey pin confirmation from campus administration */
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Regency+PU+College+AMS+Extension+Vidyaranyapura+Bengaluru+560097',
  },
  contact: {
    email: 'regencypucollege@gmail.com',
    primaryMobile: '+91 7348878883',
    primaryMobileRaw: '+917348878883',
    additionalMobiles: ['+91 9606913385', '+91 9606913386', '+91 9606913387'],
    /** Discrepancy noted: Original site header & Contact Us show 080-29533670, while footer shows 080-2953 3770 */
    landlineHeaderAndContact: '080-29533670',
    landlineFooterLegacy: '080-2953 3770',
    landlineVerificationNote:
      'Original website header and Contact page list 080-29533670, whereas the legacy footer lists 080-2953 3770. Confirm the active office landline prior to production release.',
  },
  workingHours: {
    weekdays: 'Monday – Friday: 8:30 AM – 4:00 PM',
    saturday: 'Saturday: 8:30 AM – 12:30 PM',
    verificationNote:
      'Homepage & footer state Mon–Fri 8:30 AM – 4:00 PM (Sat 8:30 AM – 12:30 PM); Contact Us body text notes 8:30 AM – 4:30 PM and Rules & Regulations notes 8:30 AM – 3:30 PM (6 days). Confirm official office vs. instructional hours.',
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100063762385307',
    instagram: 'https://www.instagram.com/theregencypucollege/',
  },
  copyright: '© 2026 The Regency PU College · S.V. Educational Trust. All rights reserved.',
};

export const HISTORY_TIMELINE: TimelineMilestone[] = [
  {
    year: '2002',
    title: 'S.V. Educational Trust',
    subtitle: 'Founding of the Parent Trust',
    description:
      'Established in 2002 by Managing Trustee Smt. M. Navaneetha, B.A., with a mission to deliver accessible, value-based quality education to students in Bengaluru.',
  },
  {
    year: '2004',
    title: 'The Regency Public School',
    subtitle: 'Foundation of School Education',
    description:
      'Inaugurated at Vidyaranyapura, Bengaluru, with modern academic infrastructure and professionally trained faculty to nurture foundational learning.',
  },
  {
    year: '2010',
    title: 'The Regency Pre-University College',
    subtitle: 'Pre-University Excellence in North Bengaluru',
    description:
      'Established in 2010 at Vidyaranyapura (Bengaluru – 560 097) to guide post-SSLC students across Science and Commerce streams with discipline and personal mentorship.',
  },
];

/**
 * Legacy website statistics are separated cleanly from confirmed institutional metrics.
 * Set `verificationStatus: 'verified'` once confirmed by college management.
 */
export const INSTITUTIONAL_STATS: InstitutionalStat[] = [
  {
    id: 'students',
    value: '850+',
    numericValue: 850,
    suffix: '+',
    label: 'Enrolled Students',
    qualitativeFallback: 'Vibrant Student Community',
    reportingPeriod: 'Legacy Website Claim (Unverified)',
    verificationStatus: 'pending-confirmation',
    verificationNote: 'Displayed on original homepage; confirm current academic-year total enrolment.',
  },
  {
    id: 'faculty',
    value: '30+',
    numericValue: 30,
    suffix: '+',
    label: 'Experienced Faculty',
    qualitativeFallback: 'Dedicated Teaching Faculty',
    reportingPeriod: 'Legacy Website Claim (Unverified)',
    verificationStatus: 'pending-confirmation',
    verificationNote: 'Original Faculty page lists 16 named lecturers while homepage states 30+. Confirm combined staff count.',
  },
  {
    id: 'courses',
    value: '8+',
    numericValue: 8,
    suffix: '+',
    label: 'Certified & Integrated Tracks',
    qualitativeFallback: 'Science, Commerce & Coaching',
    reportingPeriod: 'Legacy Website Claim (Unverified)',
    verificationStatus: 'pending-confirmation',
    verificationNote: 'Covers PCMB, PCMC, CEBA, language electives, Tally certification & competitive tracks.',
  },
  {
    id: 'pass-percentage',
    value: '98%',
    numericValue: 98,
    suffix: '%',
    label: 'Board Result Percentage',
    qualitativeFallback: 'Consistent Academic Results',
    reportingPeriod: 'Legacy Website ("Last Year Percentage")',
    verificationStatus: 'pending-confirmation',
    verificationNote: 'Requires exact examination year specification and board result verification.',
  },
];

export const LEADERSHIP = {
  managingTrustee: {
    name: 'Smt. M. Navaneetha, B.A.',
    role: 'Managing Trustee & Director, S.V. Educational Trust',
    quote:
      'Educating the mind without educating the heart is no education at all. Success is not a matter of chance; it is a matter of choice and disciplined preparation.',
    messageParagraphs: [
      'The S.V. Educational Trust was established in 2002 to build a strong educational foundation for students in North Bengaluru, culminating in The Regency Public School in 2004 and The Regency Pre-University College in 2010.',
      'The Trustees and Governing Council assure parents and students that no effort is spared in maintaining a focused, supportive academic environment. Inspired by Aristotle’s timeless principle—that educating the mind without educating the heart is no education at all—we guide young minds to think independently, build character, and face future challenges with courage.',
      'Our educators share a deep passion for teaching, fostering personal and interpersonal growth alongside rigorous academic instruction. As the knowledge landscape evolves rapidly, our institution continuously adapts modern instructional practices while working in close partnership with parents.',
    ],
    verificationNote:
      'Original About page text referenced "17 years of our school and college operation" (written earlier); updated to factual founding milestones (2002 / 2004 / 2010).',
  },
  principal: {
    name: 'Ms. Rama Kartik, M.A., M.Ed.',
    role: 'Principal, The Regency PU College',
    shortSummary:
      'At The Regency PU College, we believe in providing a holistic education that fosters critical thinking, creativity, and problem-solving skills while preparing students for the 21st century within a welcoming and supportive community.',
    messageParagraphs: [
      'Greetings from The Regency PU College. Our institutional motto, "Here Success Is Not A Matter Of Chance," reflects our conviction that destiny is shaped through deliberate choices, disciplined effort, and timely guidance.',
      'We are committed to providing a holistic education that fosters critical thinking, creativity, and problem-solving skills. Our dedicated faculty delivers a dynamic Science and Commerce curriculum designed to inspire intellectual curiosity and prepare students for university and professional life.',
      'Alongside rigorous academics, students are encouraged to explore co-curricular, literary, cultural, and sporting avenues that build confidence and character. Whether a student is entering I PUC or preparing for II PUC board and competitive milestones, our campus remains a supportive community where every learner is guided toward their full potential.',
    ],
    historicalHighlight:
      'In December 2021, the institution was placed tenth among schools in North Bangalore in the Times of India Survey (2020–2021 context).',
    verificationNote: 'Confirm current Principal incumbency and qualifications before final production deployment.',
  },
};

export const VISION_MISSION = {
  mission: [
    'Provide quality pre-university education across Science and Commerce that is liberating, enriching, and firmly rooted in Indian cultural values.',
    'Nurture holistic growth and cultural pluralism, sensitizing students to the needs of the wider community and empowering them with skills, courage, and conviction.',
    'Ensure equal access to education for all sections of society irrespective of caste, creed, or religion, while evolving continuously with changing educational horizons.',
  ],
  philosophyPillars: [
    {
      title: 'Academic Excellence',
      description:
        'Structured Karnataka PU Board preparation reinforced by conceptual depth, practical laboratory mastery, and competitive readiness.',
    },
    {
      title: 'Holistic Development',
      description:
        'Balanced participation across academics, sports, literary forums, cultural events, workshops, and experiential educational visits.',
    },
    {
      title: 'Character Building',
      description:
        'Cultivating integrity, punctuality, civic empathy, and self-reliance rooted in enduring cultural and ethical values.',
    },
  ],
};

export const WHY_CHOOSE_REGENCY = [
  {
    title: 'Individual Attention',
    description:
      'Focused classroom mentorship that identifies each learner’s academic strengths early.',
  },
  {
    title: 'Dedicated Attendance Monitoring',
    description:
      'Daily attendance tracking with timely parent communication to uphold continuity.',
  },
  {
    title: 'In-House Counselling Support',
    description:
      'Structured guidance supporting student wellbeing, study habits, and career clarity.',
  },
  {
    title: 'Experienced Faculty',
    description:
      'Subject lecturers bringing 5 to 20 years of Karnataka PU Board expertise.',
  },
  {
    title: 'Academic Excellence & Holistic Development',
    description:
      'Rigorous board and entrance preparation balanced with clubs, sports, and cultural life.',
  },
  {
    title: 'Character Building & Disciplined Learning',
    description:
      'A calm, student-centric campus culture grounded in decorum, respect, and responsibility.',
  },
];

export const HOMEPAGE_DISCIPLINE_PRINCIPLES = [
  {
    label: 'Regular Attendance',
    note: 'Consistent classroom presence and punctual arrival every academic day.',
  },
  {
    label: 'Responsible Behaviour',
    note: 'Courteous conduct, neat uniform standards, and care for campus spaces.',
  },
  {
    label: 'Academic Commitment',
    note: 'Focused preparation for classroom assessments and PU Board examinations.',
  },
  {
    label: 'Respect & Integrity',
    note: 'Honesty in scholarship and mutual respect across students and faculty.',
  },
  {
    label: 'Student Accountability',
    note: 'Ownership of learning habits alongside active parent-college partnership.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sandhya-jain',
    quote:
      'Top ten ranked college in Bangalore. College has a very good infrastructure with a good playground. The teaching and non-teaching staff are very efficient and easily approachable.',
    author: 'Sandhya Jain',
    role: 'Parent',
    historicalContext: 'Published testimonial from original institution website',
  },
  {
    id: 'aishwariya',
    quote:
      'We are the proud parents of The Regency PU College, Vidyaranyapura. Regency is among the top ten ranked institutions in Bangalore, rated as per the Times School Survey 2020–2021.',
    author: 'Aishwariya',
    role: 'Parent',
    historicalContext: 'Refers to Times School Survey 2020–2021',
  },
];

export const RULES_AND_REGULATIONS = {
  conduct: [
    'Students are expected to maintain the highest standards of discipline, decorum, punctuality, neatness, and responsible conduct both inside the classroom and during co-curricular activities.',
    'Students are answerable to College authorities for their conduct both on and off campus; irresponsible behaviour in public spaces or transport may invite disciplinary action.',
    'Every student must attend college in the prescribed uniform.',
    'Students must refrain from any activity that disrupts the orderly functioning of the college. Breaches of discipline may entail suspension or dismissal.',
    'Students are responsible for their personal belongings and are advised not to bring valuables, jewellery, or expensive watches to campus. The college is not liable for loss of personal property.',
    'Any damage caused to college property or laboratory equipment must be compensated by the student responsible.',
    'Students moving along corridors and staircases must maintain silence.',
    'Students must keep the campus clean, avoid littering, and use designated waste bins.',
    'All students are expected to attend on the re-opening day following every vacation. Unexplained absence attracts a fine unless justified in writing and signed by a parent or guardian.',
    'Absence for more than a month without sanctioned leave renders a student liable to have their name struck off the rolls.',
    'Irregular attendance, habitual idleness, insubordination, misbehaviour, obscenity in any form, or dishonesty constitute sufficient grounds for termination.',
    'Absence from any examination is permitted only on genuine medical grounds supported by a certificate from a registered medical practitioner.',
    'Leave is granted only upon a written application submitted at least one day in advance.',
    'Parents or visitors wishing to meet a lecturer must obtain prior permission from the Head of the Institution.',
  ],
  fees: [
    'Students with pending fee arrears will not be permitted to appear for college or board examinations.',
    'Admission fees once paid are non-refundable and non-transferable.',
    'Fee concessions are considered on merit based on Class X (SSLC / ICSE / CBSE) percentage.',
  ],
  workingHoursPolicy: [
    'Instructional college hours noted in legacy rules: 8:30 AM to 3:30 PM (six days a week). Office hours listed on homepage: Mon–Fri 8:30 AM – 4:00 PM, Sat 8:30 AM – 12:30 PM.',
    'Late arrival to class is not permitted.',
  ],
};

export const ADMISSION_PROCEDURE = {
  eligibility: [
    'Boys and girls who have passed the Karnataka SSLC examination or any other equivalent examination recognised by the Department of Pre-University Education, Government of Karnataka.',
    'Students who have passed ICSE or CBSE Class X examinations or recognised equivalent boards are also eligible.',
  ],
  steps: [
    {
      step: '01',
      title: 'Obtain Application Form',
      description:
        'Collect the official admission application form from the college campus office at Vidyaranyapura or initiate an online admission enquiry.',
    },
    {
      step: '02',
      title: 'Complete & Submit Before Deadline',
      description:
        'Fill in academic, student, and parent details accurately and submit the application to the college office within the notified schedule.',
    },
    {
      step: '03',
      title: 'Student & Parent Interaction',
      description:
        'Attend the scheduled interaction session with the Principal / admissions team along with the student and parents.',
    },
    {
      step: '04',
      title: 'Document Verification & Enrolment',
      description:
        'Complete admission formalities and submit original marks cards, Transfer Certificate (TC), and migration records where applicable.',
    },
  ],
  norms: [
    'No student will be admitted without submitting the original Transfer Certificate (TC) from the school last attended.',
    'Students from other states seeking admission must submit a Migration Certificate and Transfer Certificate duly countersigned by the Assistant Education Officer / Block Education Officer in Bengaluru.',
    'Admissions are conducted at the commencement of the academic year.',
  ],
};
