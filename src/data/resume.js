// All content sourced strictly from Lohith MB's uploaded resume PDF.
// Privacy: No phone number or street address is stored or rendered anywhere.

export const PROFILE = {
  firstName: 'Lohith',
  fullName: 'Lohith MB',
  wordmark: 'lohith',
  roleLines: ['Software', 'Developer'],
  location: 'Shivamogga, Karnataka, India',
  email: 'abhilohith74@gmail.com',
  githubUrl: 'https://github.com/Lohith152003',
  resumeUrl: './resume.html',
  quote: {
    prefix: 'Building software with ',
    accentOne: 'clean fundamentals',
    middle: ' and ',
    accentTwo: 'measurable craft',
    suffix: '.',
  },
};

export const WHY_DOOR = {
  kicker: 'Why me',
  title: 'Code that earns real results',
  sentence:
    'Computer science graduate combining core engineering fundamentals with practical web and machine learning systems.',
  hint: 'Scroll to open the door',
  counters: [
    { position: 'tl', target: 7.5, decimals: 1, suffix: '', label: 'BSc CGPA / 10.0' },
    { position: 'tr', target: 80, decimals: 0, suffix: 'h', label: 'Internship Hours' },
    { position: 'bl', target: 2, decimals: 0, suffix: '', label: 'Projects Shipped' },
    { position: 'br', target: 19, decimals: 0, suffix: '', label: 'Listed Skills' },
  ],
};

export const ABOUT = {
  label: 'About me',
  portraitCaption: 'SHIVAMOGGA, INDIA · MCA PURSUING',
  statementBefore: 'A computer science builder focused on ',
  statementAccent: 'thoughtful software and data-driven systems',
  statementAfter: '.',
  paragraph:
    'Motivated Computer Science graduate with a strong foundation in object-oriented programming, data structures, and software development principles. Hands-on experience across academic projects involving Java, C, SQL, Python, and modern web technologies.',
  facts: [
    { label: 'Based in', value: 'Shivamogga, India' },
    { label: 'Studying', value: 'MCA (Pursuing)' },
    { label: 'Batch', value: 'BSc 2021 – 2024' },
    { label: 'GPA', value: '7.5 / 10.0' },
    { label: 'Interned at', value: 'Seventh Sense' },
    { label: 'Focus', value: 'Web & ML Systems' },
  ],
};

export const WORK_FILMS = [
  {
    id: 'guard-portal',
    kind: 'FULL-STACK WEB APP',
    title: 'Guard Hiring Portal',
    description: 'User registration, guard profile management, and hiring request workflows.',
    videoDesktop: './media/work-01.mp4',
    videoMobile: './media/work-01-mobile.mp4',
    poster: './media/work-01.webp',
  },
  {
    id: 'guard-crud',
    kind: 'DATABASE ARCHITECTURE',
    title: 'MySQL CRUD & Dispatch',
    description: 'Relational schema design linking client job requests to verified guard profiles.',
    videoDesktop: './media/work-02.mp4',
    videoMobile: './media/work-02-mobile.mp4',
    poster: './media/work-02.webp',
  },
  {
    id: 'auto-ui',
    kind: 'MACHINE LEARNING UI',
    title: 'Vehicle Price Estimator',
    description: 'Interactive HTML, CSS, and JavaScript interface for real-time car valuation.',
    videoDesktop: './media/work-03.mp4',
    videoMobile: './media/work-03-mobile.mp4',
    poster: './media/work-03.webp',
  },
  {
    id: 'auto-pipeline',
    kind: 'DATA PREPROCESSING',
    title: 'Feature Engineering Flow',
    description: 'Cleaning and transforming real-world automotive datasets in Python.',
    videoDesktop: './media/work-04.mp4',
    videoMobile: './media/work-04-mobile.mp4',
    poster: './media/work-04.webp',
  },
  {
    id: 'ml-models',
    kind: 'MODEL EVALUATION',
    title: 'Regression & Tree Models',
    description: 'Comparing Linear Regression, Decision Tree, Logistic Regression, and KNN.',
    videoDesktop: './media/work-05.mp4',
    videoMobile: './media/work-05-mobile.mp4',
    poster: './media/work-05.webp',
  },
  {
    id: 'internship-ui',
    kind: 'INTERNSHIP · 80 HOURS',
    title: 'Responsive Web Interfaces',
    description: 'Structured frontend pages built during internship at Seventh Sense Talent Solutions.',
    videoDesktop: './media/work-06.mp4',
    videoMobile: './media/work-06-mobile.mp4',
    poster: './media/work-06.webp',
  },
  {
    id: 'bi-analytics',
    kind: 'DATA VISUALIZATION',
    title: 'Power BI & Tableau Views',
    description: 'Translating structured SQL and dataset tables into clear visual metrics.',
    videoDesktop: './media/work-07.mp4',
    videoMobile: './media/work-07-mobile.mp4',
    poster: './media/work-07.webp',
  },
  {
    id: 'cs-foundations',
    kind: 'CORE COMPUTER SCIENCE',
    title: 'OOP & DSA Foundations',
    description: 'Object-oriented architecture and algorithmic problem solving in Java, C, and Python.',
    videoDesktop: './media/work-08.mp4',
    videoMobile: './media/work-08-mobile.mp4',
    poster: './media/work-08.webp',
  },
];

export const CORE_PROJECTS = [
  {
    id: 'guard-hiring',
    tabLabel: 'Guard Hiring System',
    kind: 'WEB & DATABASE APPLICATION',
    title: 'Online Security Guard Hiring System',
    hook: 'Streamlining registration, guard profiles, and hiring requests end to end.',
    urlSlug: 'guard-hiring.local/portal',
    videoDesktop: './media/work-01.mp4',
    stack: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'CRUD'],
    beats: [
      {
        caption: 'The problem',
        text: 'Manual security guard hiring workflows rely on fragmented records, slowing down applicant registration, profile verification, and client job requests.',
      },
      {
        caption: 'What I built',
        text: 'A relational MySQL and JavaScript web application implementing user registration, guard profile management, and structured job request handling.',
      },
      {
        caption: 'The result',
        text: 'Simplified and automated the hiring pipeline while strengthening practical database design, CRUD operations, and full-stack application workflows.',
      },
    ],
  },
  {
    id: 'auto-price',
    tabLabel: 'Automotive Price Predictor',
    kind: 'PYTHON MACHINE LEARNING + WEB UI',
    title: 'Automotive Price Prediction System',
    hook: 'Data-driven vehicle price estimates powered by Python ML and a clean web UI.',
    urlSlug: 'auto-valuation.local/predict',
    videoDesktop: './media/work-03.mp4',
    stack: ['Python', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    beats: [
      {
        caption: 'The problem',
        text: 'Buyers, sellers, and automotive businesses often lack consistent, objective pricing benchmarks across varied real-world vehicle datasets.',
      },
      {
        caption: 'What I built',
        text: 'A Python machine learning pipeline covering data preprocessing, feature engineering, and model evaluation paired with an HTML, CSS, and JavaScript interface.',
      },
      {
        caption: 'The result',
        text: 'Delivers accurate, data-driven vehicle price predictions to support confident valuation decisions for buyers, sellers, and businesses.',
      },
    ],
  },
];

// Three tone families strictly matching the spec:
// 'black' (black ball, white text), 'blue' (blazer-blue ball, black text), 'white' (white ball, hairline edge)
export const SKILLS = [
  { name: 'Python', tone: 'black' },
  { name: 'JavaScript', tone: 'black' },
  { name: 'Java', tone: 'black' },
  { name: 'C', tone: 'black' },
  { name: 'SQL', tone: 'black' },
  { name: 'HTML5', tone: 'black' },
  { name: 'CSS', tone: 'black' },
  { name: 'MySQL', tone: 'black' },

  { name: 'OOP', tone: 'blue' },
  { name: 'DSA', tone: 'blue' },
  { name: 'Data Prep', tone: 'blue' },
  { name: 'Linear Reg', tone: 'blue' },
  { name: 'Logistic Reg', tone: 'blue' },
  { name: 'Decision Tree', tone: 'blue' },
  { name: 'KNN', tone: 'blue' },

  { name: 'Git', tone: 'white' },
  { name: 'GitHub', tone: 'white' },
  { name: 'Power BI', tone: 'white' },
  { name: 'Tableau', tone: 'white' },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2021',
    period: '2021 – 2024',
    title: 'BSc in Computer Science',
    place: 'PES Institute of Advanced Management Studies',
    summary: 'Built a strong foundation in programming, data structures, OOP, and databases with a 7.5 / 10.0 CGPA.',
    angleDeg: -135,
  },
  {
    year: '2024',
    period: 'JUNE 2024 – JULY 2024',
    title: 'Web Technology Intern',
    place: 'Seventh Sense Talent Solutions · Karnataka, India',
    summary: 'Completed an 80-hour internship building responsive, user-friendly web interfaces using HTML, CSS, and JavaScript.',
    angleDeg: -45,
  },
  {
    year: '2025',
    period: 'PURSUING',
    title: 'Master of Computer Applications (MCA)',
    place: 'Jawaharlal Nehru New College of Engineering',
    summary: 'Advancing software engineering, algorithms, database design, and applied machine learning projects.',
    angleDeg: 45,
  },
  {
    year: 'NEXT',
    period: "WHAT'S NEXT",
    title: 'Entry-Level Software Developer',
    place: 'Open to Software & Full-Stack Roles',
    summary: 'Ready to contribute clean fundamentals, quick learning, and problem-solving rigor to an engineering team.',
    angleDeg: 135,
  },
];

export const RECOGNITION_METRICS = [
  {
    value: 7.5,
    decimals: 1,
    prefix: '',
    suffix: '',
    caption: 'BSc Computer Science CGPA',
    sub: 'PES Institute of Advanced Management Studies · Scale of 10.0',
  },
  {
    value: 80,
    decimals: 0,
    prefix: '',
    suffix: 'h',
    caption: 'Web Technology Internship',
    sub: 'Seventh Sense Talent Solutions · June – July 2024',
  },
  {
    value: 2,
    decimals: 0,
    prefix: '0',
    suffix: '',
    caption: 'End-to-End Shipped Systems',
    sub: 'Online Security Guard Hiring & Automotive Price Prediction',
  },
  {
    value: 19,
    decimals: 0,
    prefix: '',
    suffix: '',
    caption: 'Technical Skills & Tools',
    sub: 'Languages, CS Fundamentals, Machine Learning & BI Stack',
  },
];

// Strictly verified academic & documented credentials from the resume (zero invented certs).
export const CREDENTIAL_ROWS = [
  {
    num: '01',
    name: 'Master of Computer Applications (Pursuing)',
    issuer: 'Jawaharlal Nehru New College of Engineering',
  },
  {
    num: '02',
    name: 'BSc in Computer Science · CGPA 7.5 / 10.0',
    issuer: 'PES Institute of Advanced Management Studies · 2021 – 2024',
  },
  {
    num: '03',
    name: '80-Hour Web Technology Internship',
    issuer: 'Seventh Sense Talent Solutions · Jun – Jul 2024',
  },
  {
    num: '04',
    name: 'Full-Stack & ML Academic Systems',
    issuer: 'Java, C, Python, JavaScript & MySQL',
  },
];
