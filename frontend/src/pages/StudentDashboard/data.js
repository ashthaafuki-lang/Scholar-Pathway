// All sample data in one place. The names come from your Scholar Pathway pages.
// Later you can replace these arrays with data loaded from your API.


export const OL_SUBJECTS = [
  ['language', 'First language (Sinhala / Tamil)'],
  ['religion', 'Religion'],
  ['english', 'English'],
  ['maths', 'Mathematics'],
  ['science', 'Science'],
  ['history', 'History'],
];

export const OL_BASKETS = {
  b1: {
    label: 'Basket 1',
    subjects: [
      'Geography',
      'Civic Education',
      'Business & Accounting Studies',
      'Entrepreneurship Studies',
      'Second Language (Sinhala / Tamil)',
    ],
  },

  b2: {
    label: 'Basket 2',
    subjects: [
      'Art',
      'Music (Oriental / Western / Carnatic)',
      'Dancing (Oriental / Bharatha)',
      'Drama & Theatre',
    ],
  },

  b3: {
    label: 'Basket 3',
    subjects: [
      'Information & Communication Technology (ICT)',
      'Agriculture & Food Technology',
      'Home Economics',
      'Health & Physical Education',
      'Design & Technology',
      'Communication & Media Studies',
    ],
  },
};

export const OL_GRADES = ['A', 'B', 'C', 'S', 'W'];
export const AL_GRADES = ['A', 'B', 'C', 'S', 'F'];


export const STREAMS = {
  'Physical Science': ['Combined Mathematics', 'Physics', 'Chemistry', 'ICT'],
  'Biological Science': ['Biology', 'Chemistry', 'Physics', 'Agricultural Science'],
  Commerce: ['Accounting', 'Business Studies', 'Economics', 'ICT'],
  Arts: ['Geography', 'History', 'Logic and Scientific Method', 'Political Science', 'Economics', 'English Literature'],
  Technology: ['Engineering Technology', 'Science for Technology', 'ICT', 'Bio-systems Technology'],
};
  
export const UNIVERSITIES = [
  // Main Government Universities
  {
    name: 'University of Colombo',
    type: 'Government',
    place: 'Colombo',
    faculties: ['Science', 'Law', 'Arts'],
  },
  {
    name: 'University of Peradeniya',
    type: 'Government',
    place: 'Peradeniya',
    faculties: ['Medicine', 'Engineering', 'Agriculture'],
  },
  {
    name: 'University of Sri Jayewardenepura',
    type: 'Government',
    place: 'Nugegoda',
    faculties: ['Management', 'Applied Sciences'],
  },
  {
    name: 'University of Kelaniya',
    type: 'Government',
    place: 'Kelaniya',
    faculties: [],
  },
  {
    name: 'University of Jaffna',
    type: 'Government',
    place: 'Jaffna',
    faculties: [],
  },
  {
    name: 'University of Ruhuna',
    type: 'Government',
    place: 'Matara',
    faculties: [],
  },
  {
    name: 'University of Moratuwa',
    type: 'Government',
    place: 'Moratuwa',
    faculties: ['Engineering', 'IT', 'Architecture'],
  },
  {
    name: 'Eastern University, Sri Lanka',
    type: 'Government',
    place: 'Chenkalady',
    faculties: [],
  },
  {
    name: 'South Eastern University of Sri Lanka',
    type: 'Government',
    place: 'Oluvil',
    faculties: [],
  },
  {
    name: 'Rajarata University of Sri Lanka',
    type: 'Government',
    place: 'Mihintale',
    faculties: [],
  },
  {
    name: 'Sabaragamuwa University of Sri Lanka',
    type: 'Government',
    place: 'Belihuloya',
    faculties: [],
  },
  {
    name: 'Wayamba University of Sri Lanka',
    type: 'Government',
    place: 'Kuliyapitiya',
    faculties: [],
  },
  {
    name: 'Gampaha Wickramarachchi University of Indigenous Medicine',
    type: 'Government',
    place: 'Yakkala',
    faculties: [],
  },
  {
    name: 'University of Vavuniya',
    type: 'Government',
    place: 'Vavuniya',
    faculties: [],
  },
  {
    name: 'Uva Wellassa University of Sri Lanka',
    type: 'Government',
    place: 'Badulla',
    faculties: [],
  },
  {
    name: 'University of the Visual and Performing Arts',
    type: 'Government',
    place: 'Colombo',
    faculties: [],
  },

  // University Campuses and Institutes
  {
    name: 'Sripalee Campus, University of Colombo',
    type: 'Government',
    place: 'Horana',
    faculties: [],
  },
  {
    name: 'University of Colombo School of Computing (UCSC)',
    type: 'Government',
    place: 'Colombo',
    faculties: ['Computing'],
  },
  {
    name: 'Trincomalee Campus, Eastern University',
    type: 'Government',
    place: 'Trincomalee',
    faculties: [],
  },
  {
    name: 'Ramanathan Academy of Fine Arts, University of Jaffna',
    type: 'Government',
    place: 'Maruthanarmadam, Jaffna',
    faculties: [],
  },
  {
    name: 'Swamy Vipulananda Institute of Aesthetic Studies',
    type: 'Government',
    place: 'Kallady, Batticaloa',
    faculties: [],
  },

  // Private Universities and Institutions
  {
    name: 'SLIIT',
    type: 'Private',
    place: 'Malabe',
    faculties: ['IT', 'Business', 'Engineering'],
  },
  {
    name: 'NSBM Green University',
    type: 'Private',
    place: 'Homagama',
    faculties: ['Computing', 'Business'],
  },
  {
    name: 'IIT',
    type: 'Private',
    place: 'Colombo',
    faculties: ['Computing', 'Business'],
  },
];

// which A/L streams usually lead to which faculty (indicative only)
export const FACULTY_STREAMS = {
  Science: ['Physical Science', 'Biological Science'],
  Law: ['Any'],
  Arts: ['Arts', 'Commerce'],
  Engineering: ['Physical Science'],
  IT: ['Physical Science'],
  Architecture: ['Physical Science'],
  Medicine: ['Biological Science'],
  Agriculture: ['Biological Science'],
  Management: ['Commerce', 'Arts'],
  'Applied Sciences': ['Physical Science', 'Biological Science'],
  Business: ['Any'],
  Computing: ['Any'],
};


export const COURSES = [
  // Existing Courses
  {
    id: 'it-sliit',
    title: 'BSc (Hons) in Information Technology',
    level: 'Degree',
    institution: 'SLIIT',
    duration: '3–4 years',
    sector: 'Private',
    faculty: 'Computing',
  },
  {
    id: 'eng-uom',
    title: 'BSc Engineering (Hons)',
    level: 'Degree',
    institution: 'University of Moratuwa',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Engineering',
  },
  {
    id: 'cs-ucsc',
    title: 'BSc in Computer Science',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3–4 years',
    sector: 'Government',
    faculty: 'Computing',
  },
  {
    id: 'hnd-it',
    title: 'Higher National Diploma in IT',
    level: 'Diploma',
    institution: 'SLIATE',
    duration: '2 years',
    sector: 'Government',
    faculty: 'Computing',
  },
  {
    id: 'nvq4',
    title: 'NVQ Level 4 in Software Development',
    level: 'NVQ',
    institution: 'VTA institutes',
    duration: '1 year',
    sector: 'Vocational',
    faculty: 'IT',
  },
  {
    id: 'bba',
    title: 'BBA (Hons) in Business Management',
    level: 'Degree',
    institution: 'NSBM Green University',
    duration: '3–4 years',
    sector: 'Private',
    faculty: 'Business',
  },

  // University of Colombo - Faculty of Science
  {
    id: 'uc-medical-imaging',
    title: 'Medical Imaging Technology',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Science',
    degreeType: 'Special',
  },
  {
    id: 'uc-biochemistry',
    title: 'Biochemistry & Molecular Biology',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3 years',
    sector: 'Government',
    faculty: 'Faculty of Science',
    degreeType: 'General',
  },
  {
    id: 'uc-biological-science',
    title: 'Biological Science',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3 years',
    sector: 'Government',
    faculty: 'Faculty of Science',
    degreeType: 'General',
  },
  {
    id: 'uc-industrial-statistics',
    title: 'Industrial Statistics & Mathematical Finance',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3 years',
    sector: 'Government',
    faculty: 'Faculty of Science',
    degreeType: 'General',
  },
  {
    id: 'uc-physical-science',
    title: 'Physical Science',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3 years',
    sector: 'Government',
    faculty: 'Faculty of Science',
    degreeType: 'General',
  },

  // Faculty of Arts
  {
    id: 'uc-arts',
    title: 'Arts',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '3 years',
    sector: 'Government',
    faculty: 'Faculty of Arts',
    degreeType: 'General',
  },

  // Faculty of Education
  {
    id: 'uc-primary-education',
    title: 'Primary Education',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Education',
    degreeType: 'Special',
  },

  // Faculty of Indigenous Medicine
  {
    id: 'uc-ayurveda',
    title: 'Ayurveda Medicine and Surgery',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '6 years',
    sector: 'Government',
    faculty: 'Faculty of Indigenous Medicine',
    degreeType: 'Special',
  },
  {
    id: 'uc-unani',
    title: 'Unani Medicine and Surgery',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '6 years',
    sector: 'Government',
    faculty: 'Faculty of Indigenous Medicine',
    degreeType: 'Special',
  },

  // Faculty of Law
  {
    id: 'uc-law',
    title: 'Law',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Law',
    degreeType: 'Special',
  },

  // Faculty of Management & Finance
  {
    id: 'uc-management',
    title: 'Management',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Management & Finance',
    degreeType: 'Special',
  },

  // Faculty of Medicine
  {
    id: 'uc-medicine',
    title: 'Medicine',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '5 years',
    sector: 'Government',
    faculty: 'Faculty of Medicine',
    degreeType: 'General',
  },
  {
    id: 'uc-physiotherapy',
    title: 'Physiotherapy',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Medicine',
    degreeType: 'Special',
  },

  // Faculty of Nursing
  {
    id: 'uc-nursing',
    title: 'Nursing',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Nursing',
    degreeType: 'Special',
  },

  // Faculty of Technology
  {
    id: 'uc-biosystems-technology',
    title: 'Biosystems Technology (BST)',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Technology',
    degreeType: 'Special',
  },
  {
    id: 'uc-engineering-technology',
    title: 'Engineering Technology (ET)',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Technology',
    degreeType: 'Special',
  },
  {
    id: 'uc-ict',
    title: 'Information Communication Technology (ICT)',
    level: 'Degree',
    institution: 'University of Colombo',
    duration: '4 years',
    sector: 'Government',
    faculty: 'Faculty of Technology',
    degreeType: 'Special',
  },
];

export const SCHOLARSHIPS = [
  { name: 'Mahapola Higher Education Scholarship', group: 'Local', funding: 'Need-based', where: 'Sri Lanka · Government', when: 'After admission to a government university' },
  { name: 'University Bursary', group: 'Local', funding: 'Need-based', where: 'Sri Lanka · Government', when: 'After admission to a government university' },
  { name: 'Commonwealth Scholarships', group: 'International', funding: 'Fully funded', where: 'United Kingdom · International', when: 'Usually for postgraduate study, so plan for later' },
  { name: 'Chevening Scholarships', group: 'International', funding: 'Fully funded', where: 'United Kingdom · International', when: 'Usually for postgraduate study, so plan for later' },
  { name: 'MEXT Scholarship', group: 'International', funding: 'Fully funded', where: 'Japan · International', when: 'Some programmes are open after A/L. Check the official site' },
  { name: 'DAAD Scholarships', group: 'International', funding: 'Partially funded', where: 'Germany · International', when: 'Depends on the programme level. Check the official site' },
];