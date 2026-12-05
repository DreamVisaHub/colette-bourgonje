export type CareerCategory = 'Teaching' | 'Student Support' | 'Operations & Care';

export interface CareerOpening {
  id: string;
  number: string;
  title: string;
  category: CareerCategory;
  employmentType: string;
  location: string;
  closingNote: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
}

export const CAREER_BENEFITS: ReadonlyArray<{
  number: string;
  title: string;
  detail: string;
}> = [
  {
    number: '01.',
    title: 'Collaborative Teaching Teams',
    detail:
      'Co-plan literacy, numeracy, and inquiry units alongside supportive grade-level partners and dedicated resource educators.',
  },
  {
    number: '02.',
    title: 'Inclusive & Relational Culture',
    detail:
      'Grounded in Colette Bourgonje’s legacy, every classroom champions dignity, accessibility, and authentic belonging for K–8 learners.',
  },
  {
    number: '03.',
    title: 'Saskatoon Public Schools Growth',
    detail:
      'Access division-wide mentorship, Treaty 6 & Métis land-based professional learning, and comprehensive health and pension benefits.',
  },
  {
    number: '04.',
    title: 'Sunlit Rosewood Campus',
    detail:
      'Work in a modern architectural building connected directly to Rosewood parks, wetlands, and vibrant neighbourhood families.',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'elementary-teacher-gr3-5',
    number: '01',
    title: 'Elementary Classroom Teacher (Grades 3–5)',
    category: 'Teaching',
    employmentType: 'Full-Time · Temporary / Continuing',
    location: 'Rosewood Campus · Grades 3–5 Wing',
    closingNote: 'Open for 2026–2027 Staffing',
    summary:
      'Lead an engaging, inquiry-driven intermediate classroom focused on strong literacy, hands-on numeracy, and warm student relationships.',
    responsibilities: [
      'Design differentiated Saskatchewan curriculum units across ELA, Mathematics, Science, and Social Studies.',
      'Collaborate weekly with Student Services, EAL, and grade-team teachers to support diverse learners.',
      'Build trusting communication with families via Edsby, conferences, and celebration of learning evenings.',
    ],
    qualifications: [
      'Valid Saskatchewan Professional A Teaching Certificate (or eligibility through SPTRB).',
      'Demonstrated experience with balanced literacy, math manipulatives, and restorative classroom community.',
      'Commitment to Treaty education, Truth & Reconciliation, and inclusive pedagogy.',
    ],
  },
  {
    id: 'educational-assistant-inclusive',
    number: '02',
    title: 'Educational Assistant — Inclusive Learning',
    category: 'Student Support',
    employmentType: 'Full-Time · School-Year Schedule',
    location: 'Rosewood Campus · K–8 Learning Studios',
    closingNote: 'Applications Reviewed Weekly',
    summary:
      'Partner directly with classroom and resource teachers to nurture confidence, regulation, and daily participation for students with diverse learning needs.',
    responsibilities: [
      'Support individual and small-group literacy, sensory, and mobility routines across K–8 classrooms.',
      'Implement Inclusion & Intervention Plan (IIP) strategies with patience, warmth, and consistency.',
      'Assist during morning arrival, recess transitions, and collaborative project blocks.',
    ],
    qualifications: [
      'Educational Assistant certificate or related human-services / child development diploma.',
      'Current Criminal Record Check with Vulnerable Sector Check.',
      'Calm, encouraging communication style and comfort supporting adaptive learning tools.',
    ],
  },
  {
    id: 'early-years-kindergarten-educator',
    number: '03',
    title: 'Kindergarten & Early Years Educator',
    category: 'Teaching',
    employmentType: 'Part-Time (0.5 FTE) / Full-Time Combined',
    location: 'Rosewood Campus · Sunlit Kindergarten Studio',
    closingNote: 'Open Until Filled',
    summary:
      'Guide our youngest Trailblazers through play-based inquiry, early phonological awareness, outdoor prairie discovery, and gentle school transitions.',
    responsibilities: [
      'Create inviting provocation centres blending storytelling, loose parts, music, and early numeracy.',
      'Partner closely with families during September gradual entry and ongoing developmental check-ins.',
      'Coordinate shared outdoor learning walks along Rosewood neighbourhood pathways.',
    ],
    qualifications: [
      'Bachelor of Education with specialization or strong background in Early Childhood Education.',
      'Deep understanding of play-based learning and social-emotional development.',
    ],
  },
  {
    id: 'before-after-program-leader',
    number: '04',
    title: 'Before & After School Care Program Leader',
    category: 'Operations & Care',
    employmentType: 'Part-Time · Split Shift (7:30–9:00 a.m. & 3:30–6:00 p.m.)',
    location: 'Colette Bourgonje On-Site Care Wing',
    closingNote: 'Immediate Start Available',
    summary:
      'Facilitate safe, joyful before- and after-school recreation, snack routines, arts, and gym games for Kindergarten to Grade 6 students.',
    responsibilities: [
      'Lead welcoming morning arrivals and structured afternoon games, crafts, and homework quiet time.',
      'Maintain accurate daily attendance and warm handoffs with families at pick-up.',
      'Uphold Saskatchewan child care safety, First Aid, and allergy-aware standards.',
    ],
    qualifications: [
      'Early Childhood Educator (ECE Level I–III) or experience in school-age youth recreation.',
      'Current Standard First Aid & CPR-C and Vulnerable Sector Check.',
    ],
  },
  {
    id: 'learning-commons-technician',
    number: '05',
    title: 'Learning Commons & Library Technician',
    category: 'Student Support',
    employmentType: 'Part-Time · 20 hrs/week',
    location: 'Rosewood Campus · Central Learning Commons',
    closingNote: 'Open Until Filled',
    summary:
      'Curate an inclusive, inviting K–8 book collection and assist students and staff with reading discovery, digital literacy, and makerspace materials.',
    responsibilities: [
      'Manage catalogue circulation, seasonal book displays, and Indigenous & multilingual literature curation.',
      'Support classes visiting the Learning Commons for research, buddy reading, and STEM kits.',
      'Coordinate annual Scholastic Book Fair and SCC literacy night displays.',
    ],
    qualifications: [
      'Library Technician diploma or demonstrated school library / literacy programming experience.',
      'Warmth with K–8 students and strong organizational fluency with digital cataloguing tools.',
    ],
  },
];
