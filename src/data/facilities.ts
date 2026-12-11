import type { FacilityItem } from '@/types';

export const FACILITIES: FacilityItem[] = [
  {
    id: 'campus-building',
    title: 'Regency PU College Campus',
    category: 'Campus & Transport',
    summary:
      'Multi-storey academic campus in AMS Extension, Vidyaranyapura, housing dedicated Science and Commerce blocks, laboratories, library, and student courtyards.',
    details: [
      'Disciplined, accessible campus situated in North Bengaluru',
      'Dedicated academic floors with ventilated lecture halls and laboratories',
      'Parent reception, admissions desk, and landscaped courtyard spaces',
    ],
    imageId: 'campusHero',
  },
  {
    id: 'classrooms',
    title: 'Well-Designed Classrooms',
    category: 'Academic Spaces',
    summary:
      'Spacious, well-ventilated, discipline-specific classrooms tailored for attentive instruction across Science and Commerce streams.',
    details: [
      'Dedicated classrooms assigned for each stream and section',
      'Natural daylighting, ergonomic seating, and clear sightlines',
      'Calm, disciplined environment conducive to focused learning',
    ],
    imageId: 'classrooms',
  },
  {
    id: 'physics-lab',
    title: 'Physics Laboratory',
    category: 'Laboratories',
    summary:
      'Well-equipped Physics laboratory enabling PU students to test optics, mechanics, electricity, and modern physics concepts hands-on.',
    details: [
      'Apparatus aligned with Karnataka PU Board practical curriculum',
      'Individual demonstration and experiment stations',
      'Guided practical mentoring by Physics lecturers',
    ],
    imageId: 'physicsLab',
  },
  {
    id: 'chemistry-lab',
    title: 'Chemistry Laboratory',
    category: 'Laboratories',
    summary:
      'Ventilated and safety-conscious Chemistry laboratory supporting qualitative analysis, volumetric titrations, and organic preparations.',
    details: [
      'Individual reagent racks and titration workstations',
      'Safe chemical storage and supervised lab protocols',
      'Structured practical preparation for II PUC Board exams',
    ],
    imageId: 'chemistryLab',
  },
  {
    id: 'biology-lab',
    title: 'Biology Laboratory',
    category: 'Laboratories',
    summary:
      'Dedicated life sciences laboratory stocked with compound microscopes, preserved specimens, slides, and anatomical models for PCMB learners.',
    details: [
      'Botany and Zoology specimen collections and slide libraries',
      'Hands-on microscopy and physiological observation sessions',
      'Foundation for NEET and allied biological sciences',
    ],
    imageId: 'biologyLab',
  },
  {
    id: 'computer-lab',
    title: 'Computer Science Centre',
    category: 'Laboratories',
    summary:
      'Well-equipped computer laboratory featuring 25 to 30 modern Windows workstations supporting PCMC, CEBA, and Tally certification.',
    details: [
      '25–30 modern Windows systems with updated educational software',
      'Guided instruction from foundational computing to programming',
      'Practical workshops for Tally accounting, GST, and TDS modules',
    ],
    imageId: 'computerLab',
  },
  {
    id: 'library',
    title: 'Exhaustive Library',
    category: 'Library & Learning',
    summary:
      'A rich academic library providing reference volumes, national and international journals, competitive exam guides, and five daily newspapers.',
    details: [
      'Comprehensive PU textbook and reference book collection',
      'National and international journals, periodicals, and magazines',
      'Competitive examination resources (KCET, NEET, JEE) & 5 daily newspapers',
    ],
    imageId: 'library',
  },
  {
    id: 'vocational-workshops',
    title: 'Vocational Workshops',
    category: 'Academic Spaces',
    summary:
      'Dedicated workshop space supporting vocational subjects, experiential demonstrations, and applied skill-building.',
    details: [
      'Hands-on project and model preparation',
      'Structured practical skill development beyond textbooks',
      'Supports exhibitions, science fairs, and applied learning',
    ],
    imageId: 'vocationalWorkshop',
  },
  {
    id: 'assembly-staff',
    title: 'Assembly Area, Office & Staff Rooms',
    category: 'Campus & Transport',
    summary:
      'Dedicated administrative reception, faculty staff rooms, and a central assembly area fostering school community and parent coordination.',
    details: [
      'Parent-friendly administrative and admissions office',
      'Dedicated faculty preparation and counselling spaces',
      'Central assembly area for morning briefings and campus gatherings',
    ],
    imageId: 'assemblyArea',
  },
  {
    id: 'sports-grounds',
    title: 'Playgrounds & Outdoor Sports',
    category: 'Sports & Athletics',
    summary:
      'Expansive campus playgrounds supporting basketball, football, volleyball, cricket, shuttle, and athletics under physical education supervision.',
    details: [
      'Facilities for basketball, football, volleyball, and cricket',
      'Guided coaching by qualified Physical Education faculty',
      'Regular participation in intercollegiate sports tournaments',
    ],
    imageId: 'sportsBasketball',
  },
  {
    id: 'indoor-games',
    title: 'Indoor Games & Shuttle Badminton',
    category: 'Sports & Athletics',
    summary:
      'Encouraging year-round fitness and mental agility through shuttle badminton, soft tennis, and structured indoor games.',
    details: [
      'Shuttle badminton and indoor sports amenities',
      'Promotes physical fitness, teamwork, and stress balance',
      'Supports talented athletes competing at district and state levels',
    ],
    imageId: 'sportsBadminton',
  },
  {
    id: 'transport',
    title: 'College Transport Facility',
    category: 'Campus & Transport',
    summary:
      'Optional college-operated bus fleet providing supervised pick-up and drop-off across feasible Vidyaranyapura and North Bengaluru routes.',
    details: [
      'Optional service operated by the college with a separate transport fee',
      'Owned fleet of college buses with trained drivers and onboard attendants',
      'Staff trained in first aid and emergency response; routes confirmed before academic year based on student viability',
    ],
    imageId: 'transport',
  },
];

export const CAMPUS_LIFE_ACTIVITIES = [
  {
    id: 'classroom-learning',
    title: 'Focused Classroom Learning',
    subtitle: 'Interactive Lectures, Digital Aids & Academic Discipline',
    description:
      'Well-lit, structured classrooms bring Science and Commerce cohorts together for attentive faculty-led instruction, visual presentations, and regular mentoring.',
    imageId: 'classrooms',
  },
  {
    id: 'sports',
    title: 'Athletics & Team Sports',
    subtitle: 'Basketball, Football, Volleyball, Cricket & Badminton',
    description:
      'Physical vitality stands alongside academic rigour. Students train on campus courts and grounds and represent Regency at intercollegiate meets.',
    imageId: 'sportsVolleyball',
  },
  {
    id: 'cultural',
    title: 'Cultural Expressions & Kalarava',
    subtitle: 'Bharatanatyam, Music, Theatre & Annual Celebrations',
    description:
      'Through Kalarava and Independence Day celebrations, students honour Indian cultural traditions while showcasing classical and contemporary artistry.',
    imageId: 'eventKalarava',
  },
  {
    id: 'literary',
    title: 'Literary Club & Student Forums',
    subtitle: 'Debates, Elocution & Freedom of Expression',
    description:
      'Our Literary Club provides an active platform for critical articulation, public speaking, essay writing, and thoughtful dialogue.',
    imageId: 'eventWorkshop',
  },
  {
    id: 'visits',
    title: 'Educational & Institutional Visits',
    subtitle: 'ISRO, Visvesvaraya Museum, GKVK & SBI Visits',
    description:
      'Experiential visits to premier scientific, agricultural, and financial institutions connect classroom theory with real-world discovery.',
    imageId: 'eventScienceVisit',
  },
  {
    id: 'workshops',
    title: 'Academic Workshops & STEM Fairs',
    subtitle: 'Dhiksoochi Seminars & KSTA Science Exhibitions',
    description:
      'Students engage in career-orientation workshops like Dhiksoochi and state-level STEM fairs organised with eminent scientists.',
    imageId: 'eventFreshers',
  },
  {
    id: 'celebrations',
    title: 'Campus Traditions & Carnivals',
    subtitle: "Navonnati Freshers' Day, R-Splash & Graduation Day",
    description:
      'From welcoming I PUC cohorts at Navonnati to community carnivals like R-Splash and Graduation Day, campus life builds lifelong camaraderie.',
    imageId: 'eventGraduation',
  },
];
