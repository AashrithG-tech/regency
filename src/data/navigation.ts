import type { NavGroup } from '@/types';

export const PRIMARY_NAVIGATION: NavGroup[] = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'About Us',
    children: [
      { label: 'About Regency', path: '/about-regency/', description: 'Trust heritage since 2002 & PU College legacy' },
      { label: 'Management', path: '/management/', description: 'S.V. Educational Trust & Governing Council' },
      { label: 'Vision & Mission', path: '/vision-and-mission/', description: 'Liberating, enriching & value-rooted education' },
      { label: "Principal's Message", path: '/principals-message/', description: 'Address by Principal Ms. Rama Kartik' },
      { label: 'Faculty', path: '/faculty/', description: 'Dedicated lecturers across Science, Commerce & Languages' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'Courses Offered', path: '/course-offered/', description: 'Two-year Karnataka PUC Board curriculum overview' },
      { label: 'Science (PCMB & PCMC)', path: '/science/', description: 'Physics, Chemistry, Mathematics, Biology / Computer Science' },
      { label: 'Commerce (CEBA)', path: '/commerce/', description: 'Computer Science, Economics, Business Studies, Accountancy' },
      { label: 'PUC + CET Coaching', path: '/puc-cet-coaching/', description: 'Integrated Karnataka CET preparation' },
      { label: 'NEET Program', path: '/neet-program/', description: 'Medical entrance coaching alongside Science PUC' },
      { label: 'JEE Program', path: '/jee-program/', description: 'Specialised national engineering entrance coaching' },
      { label: 'Tally Certification', path: '/tally-certification/', description: 'Supplementary accounting, GST & TDS training' },
    ],
  },
  {
    label: 'Admissions',
    children: [
      { label: 'Admission Process', path: '/admission-process/', description: 'Eligibility, steps & documentation norms' },
      { label: 'Apply Online', path: '/apply-online/', description: 'Submit student admission enquiry for 2027–2028' },
      { label: 'Rules & Regulations', path: '/rules-and-regulations/', description: 'Code of conduct, attendance & fee guidelines' },
    ],
  },
  {
    label: 'Campus Life',
    children: [
      { label: 'Infrastructure & Facilities', path: '/facilities/', description: 'Labs, library, classrooms, workshops & transport' },
      { label: 'Campus Life', path: '/campus-life/', description: 'Clubs, cultural traditions & educational visits' },
      { label: 'Sports & Athletics', path: '/sports/', description: 'Playgrounds, indoor games & intercollegiate meets' },
      { label: 'Parent Counsel', path: '/parent-counsel/', description: 'In-house student & parent counselling support' },
      { label: 'Careers at Regency', path: '/career/', description: 'Join our teaching & academic support team' },
    ],
  },
  {
    label: 'Achievements',
    children: [
      { label: 'Academic Achievements', path: '/achievements/', description: 'Board honours, Pratibha Puraskar & K-CET merit' },
      { label: 'Toppers', path: '/toppers/', description: 'Science & Commerce toppers showcase' },
      { label: 'Community Stories', path: '/community-stories/', description: 'Reflections from parents, students & educators' },
      { label: 'Events & Updates', path: '/events/', description: 'Campus announcements, workshops & archived highlights' },
      { label: 'Gallery', path: '/gallery/', description: 'Categorised campus & student life gallery' },
    ],
  },
  {
    label: 'Contact Us',
    path: '/contact-us/',
  },
];

export const FOOTER_COLUMNS = {
  about: [
    { label: 'About Regency', path: '/about-regency/' },
    { label: 'Management & Trust', path: '/management/' },
    { label: 'Vision & Mission', path: '/vision-and-mission/' },
    { label: "Principal's Message", path: '/principals-message/' },
    { label: 'Faculty Directory', path: '/faculty/' },
  ],
  academics: [
    { label: 'Courses Offered', path: '/course-offered/' },
    { label: 'Science (PCMB & PCMC)', path: '/science/' },
    { label: 'Commerce (CEBA)', path: '/commerce/' },
    { label: 'PUC + CET Coaching', path: '/puc-cet-coaching/' },
    { label: 'NEET & JEE Programs', path: '/neet-program/' },
    { label: 'Tally Certification', path: '/tally-certification/' },
  ],
  admissionsAndCampus: [
    { label: 'Admission Process', path: '/admission-process/' },
    { label: 'Apply Online', path: '/apply-online/' },
    { label: 'Rules & Regulations', path: '/rules-and-regulations/' },
    { label: 'Facilities & Transport', path: '/facilities/' },
    { label: 'Achievements & Toppers', path: '/achievements/' },
    { label: 'Community Stories', path: '/community-stories/' },
    { label: 'Gallery & Events', path: '/gallery/' },
    { label: 'Contact Us', path: '/contact-us/' },
  ],
};
