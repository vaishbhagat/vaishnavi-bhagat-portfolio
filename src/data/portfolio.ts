/**
 * Central portfolio data, taken from Vaishnavi's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing should be added here unless it is true and on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/** Files in public/assets. Relative, so the site works from any folder or host. */
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const profile = {
  fullName: 'Vaishnavi Bhagat',
  displayName: 'Vaishnavi Bhagat',
  firstName: 'VAISHNAVI',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A BHAGAT ORIGINAL',
  role: 'Full Stack Web Developer',
  tagline: ['Full Stack Web Developer', 'React & Node.js', 'AI / ML'],
  intro:
    'I build full-stack products with React, Node.js and SQL or MongoDB, and I like giving them something clever to do: read a resume, watch a junction, predict demand.',
  about:
    'Computer Science and Engineering graduate from IIIT Pune, now a Full Stack Web Developer at Codify Software Solutions. My work runs from REST APIs and reusable UI to computer vision and machine learning.',
  location: 'Pune, Maharashtra',
  country: 'India',
  email: 'vaishnavibhagatwork@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/vaishnavi-bhagat-877878271/',
    github: 'https://github.com/vaishbhagat',
  },
  resume: {
    pdf: asset('Vaishnavi_Bhagat_Resume.pdf'),
    preview: asset('resume-preview.webp'),
    fileName: 'Vaishnavi_Bhagat_Resume.pdf',
  },
  portrait: {
    src: asset('portrait-720.webp'),
    small: asset('portrait-420.webp'),
    srcSet: `${asset('portrait-420.webp')} 420w, ${asset('portrait-720.webp')} 720w`,
    alt: 'Vaishnavi Bhagat smiling, wearing black-framed glasses and a red floral top',
  },
  focus: ['Full-stack web apps', 'REST APIs', 'Generative AI', 'Computer vision', 'Machine learning'],
};

/** Small facts around the portrait and under the name in the hero. */
export const hero = {
  badge: 'FULL STACK',
  meta: ['IIIT Pune', 'B.Tech CSE', '3 Originals', '2× Hackathon finalist'],
  chips: [
    { text: '450+ DSA problems', sub: 'Solved' },
    { text: 'Odoo Hackathon', sub: 'Finalist 2026' },
    { text: 'React · Node.js · MySQL', sub: 'At work' },
  ],
};

export const education = [
  {
    school: 'Indian Institute of Information Technology, Pune',
    short: 'IIIT Pune',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Nov 2022 – May 2026',
  },
];

export type Metric = { value: string; label: string };

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  points: string[];
  accent: string;
};

export const experience: Experience[] = [
  {
    company: 'Codify Software Solutions',
    role: 'Full Stack Web Developer',
    place: 'Remote',
    period: 'Jan 2026 – Present',
    summary: 'Building and shipping a full-stack website end to end, from the component library to the database.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    metrics: [
      { value: '25+', label: 'pages developed and deployed' },
      { value: '20+', label: 'reusable UI components' },
      { value: '15+', label: 'RESTful API endpoints' },
      { value: '30%', label: 'better data consistency and accuracy' },
    ],
    points: [
      'Developed and deployed a 25+ page full-stack website with React.js and Node.js, implementing 20+ reusable UI components.',
      'Improved data consistency and accuracy by 30% through optimized backend integration and MySQL database operations.',
      'Developed and integrated 15+ RESTful API endpoints with Node.js and Express.js.',
      'Debugged and API-tested across 25+ pages, resolving functional issues and improving reliability.',
    ],
    accent: '#ff3d5a',
  },
  {
    company: 'Bluestock Fintech',
    role: 'Software Development Engineer',
    place: 'Remote',
    period: 'May 2025 – Jul 2025',
    summary: 'Put IPO data on one responsive dashboard, behind secure sign-in.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Authentication'],
    metrics: [
      { value: '30+', label: 'IPO entries on the dashboard' },
      { value: '99%', label: 'accuracy on return calculations' },
    ],
    points: [
      'Built a responsive IPO Dashboard with HTML, CSS and JavaScript, displaying 30+ IPO entries.',
      'Developed secure user authentication workflows for protected company data access.',
      'Implemented Listing Gain and Current Return calculations with 99% accuracy.',
    ],
    accent: '#ffb547',
  },
];

export type Project = {
  id: string;
  title: string;
  year: string;
  date: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when a repository isn't public: the GitHub button is hidden. */
  github?: string;
  palette: Palette;
  motif: 'resume' | 'traffic' | 'demand';
};

export const projects: Project[] = [
  {
    id: 'job-preparation-platform',
    title: 'AI Job Preparation Platform',
    year: '2026',
    date: 'Jan 2026',
    genre: 'MERN • Generative AI',
    logline: 'Reads your resume, finds the gaps in your skills, then writes an ATS-ready version as a PDF.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Gemini API', 'JWT'],
    build: [
      'Developed a full-stack AI-powered platform with secure JWT authentication and token blacklisting for session management.',
      'Integrated the Gemini API for resume parsing, skill extraction and AI-based skill-gap analysis.',
      'Built an ATS-optimized resume generation pipeline with dynamic PDF creation and structured MongoDB schemas.',
    ],
    features: ['Resume parsing and skill extraction', 'AI-based skill-gap analysis', 'ATS-optimized resume PDFs', 'JWT sessions with token blacklisting'],
    metrics: [
      { value: 'Gemini', label: 'parses resumes and extracts skills' },
      { value: 'ATS', label: 'optimized resumes, generated as PDF' },
      { value: 'JWT', label: 'auth with token blacklisting' },
    ],
    github: 'https://github.com/vaishbhagat/AI-Powered-Job-Preparation-Platform',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'resume',
  },
  {
    id: 'smart-traffic-control',
    title: 'Smart Traffic Light Control',
    year: '2025',
    date: 'Jul 2025',
    genre: 'Computer Vision • Real time',
    logline: 'Counts the traffic at a junction in real time, so the signal can adapt to the road.',
    stack: ['YOLOv8', 'OpenCV', 'Computer Vision'],
    build: [
      'Engineered a real-time traffic density detection system achieving 92% accuracy at 30 FPS, improving detection efficiency by 20%.',
      'Simulated 4-way intersections with multi-lane traffic scenarios to enable adaptive traffic signal optimization.',
    ],
    features: ['Real-time traffic density detection', '4-way intersection simulation', 'Multi-lane traffic scenarios', 'Adaptive signal optimization'],
    metrics: [
      { value: '92%', label: 'detection accuracy' },
      { value: '30 FPS', label: 'real-time processing' },
      { value: '20%', label: 'better detection efficiency' },
      { value: '4-way', label: 'intersections simulated' },
    ],
    github: 'https://github.com/vaishbhagat/AI-Powered-Smart-Control-Traffic-Light',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'traffic',
  },
  {
    id: 'ev-charging-demand',
    title: 'EV Charging Demand Prediction',
    year: '2025',
    date: 'Apr 2025',
    genre: 'Machine Learning • Forecasting',
    logline: 'Learns from tens of thousands of charging sessions to predict what the next one will need.',
    stack: ['Python', 'Random Forest', 'XGBoost', 'Pandas'],
    build: [
      'Trained ML models on 59,265+ EV charging sessions with 25+ engineered features from the ACN dataset.',
      'Achieved the best results with Random Forest (RMSE 0.7153, R² 0.753), an 86% improvement over baseline.',
    ],
    features: ['Feature engineering on the ACN dataset', 'Random Forest and XGBoost models', 'Evaluated with RMSE and R²'],
    metrics: [
      { value: '59,265+', label: 'charging sessions' },
      { value: '86%', label: 'improvement over baseline' },
      { value: '0.753', label: 'R² (Random Forest)' },
      { value: '25+', label: 'engineered features' },
    ],
    github: 'https://github.com/vaishbhagat/AI-Based-EV-Charging-Prediction-System',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'demand',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };

export const achievements: Achievement[] = [
  {
    id: 'odoo',
    title: 'Finalist, out of 20,000+ teams',
    org: 'Odoo Hackathon 2026',
    detail: 'Advanced to the final round among more than 20,000 teams.',
    laurel: 'Finalist',
  },
  {
    id: 'women-who-master',
    title: 'Top 3,000 of 90,000+',
    org: 'Women Who Master Hackathon 2026',
    detail: 'Finalist, ranked among the top 3,000 participants from a field of more than 90,000.',
    laurel: 'Finalist',
  },
  {
    id: 'dsa',
    title: '450+ problems solved',
    org: 'LeetCode • Striver’s A2Z',
    detail: 'Data structures and algorithms practice across LeetCode and Striver’s A2Z DSA Sheet.',
    laurel: 'DSA',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** The resume lists no certifications. Add some here and the "Certified" row appears on its own. */
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'web',
    title: 'Web',
    subtitle: 'Interfaces, servers and APIs',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Four of them',
    skills: [
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Python', mono: 'Py' },
      { name: 'C++', mono: 'C+' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & ML',
    subtitle: 'Models, vision and prompts',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Computer Vision', mono: 'Cv' },
      { name: 'YOLOv8', mono: 'Yo' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'XGBoost', mono: 'Xg' },
      { name: 'LLMs', mono: 'Ll' },
      { name: 'Prompt Engineering', mono: 'Pe' },
      { name: 'Gemini API', mono: 'Ge' },
    ],
  },
  {
    id: 'data',
    title: 'Data',
    subtitle: 'From raw to readable',
    skills: [
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'EDA', mono: 'Ed' },
      { name: 'Feature Engineering', mono: 'Fe' },
      { name: 'Data Visualization', mono: 'Dv' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Tools',
    subtitle: 'Storage, versioning, testing',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Core',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'SDLC', mono: 'Sd' },
    ],
  },
];

/** Where each skill appears on the resume. Skills without an entry simply show no note. */
export const skillEvidence: Record<string, string[]> = {
  'React.js': ['Codify Software Solutions', 'AI Job Preparation Platform'],
  'Node.js': ['Codify Software Solutions', 'AI Job Preparation Platform'],
  'Express.js': ['Codify Software Solutions', 'AI Job Preparation Platform'],
  'REST APIs': ['15+ endpoints at Codify'],
  'JWT Authentication': ['AI Job Preparation Platform'],
  HTML5: ['IPO Dashboard, Bluestock'],
  CSS3: ['IPO Dashboard, Bluestock'],
  JavaScript: ['IPO Dashboard, Bluestock'],
  'Machine Learning': ['EV Charging Demand Prediction'],
  'Computer Vision': ['Smart Traffic Light Control'],
  YOLOv8: ['Smart Traffic Light Control'],
  XGBoost: ['EV Charging Demand Prediction'],
  LLMs: ['AI Job Preparation Platform'],
  'Gemini API': ['AI Job Preparation Platform'],
  Pandas: ['EV Charging Demand Prediction'],
  'Feature Engineering': ['25+ features for EV demand'],
  MongoDB: ['AI Job Preparation Platform'],
  MySQL: ['Codify Software Solutions'],
  DSA: ['450+ problems solved'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'From 2022',
    synopsis: 'Computer Science and Engineering at IIIT Pune, with 450+ coding problems solved along the way.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Student',
        description: 'B.Tech in Computer Science and Engineering at the Indian Institute of Information Technology, Pune.',
        tags: ['B.Tech CSE', 'IIIT Pune'],
        runtime: 'Nov 2022 – May 2026',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Problem Solver',
        description: 'More than 450 coding problems solved across LeetCode and Striver’s A2Z DSA Sheet.',
        tags: ['DSA', 'LeetCode', 'Striver’s A2Z'],
        runtime: '450+ problems',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'First Credits',
    period: '2025',
    synopsis: 'Four months, three productions: a machine learning model, a fintech dashboard and a system that watches traffic.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Forecast',
        description: 'Trained models on 59,265+ EV charging sessions. Random Forest came out best, 86% better than baseline.',
        tags: ['Random Forest', 'XGBoost', 'Pandas'],
        runtime: 'Apr 2025',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'The Market',
        description: 'Joined Bluestock Fintech as a Software Development Engineer and built a responsive IPO Dashboard.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        runtime: 'May – Jul 2025',
        palette: jade,
      },
      {
        code: 'S02 E03',
        title: 'The Junction',
        description: 'Real-time traffic density detection at 92% accuracy and 30 FPS, tested on simulated 4-way intersections.',
        tags: ['YOLOv8', 'OpenCV'],
        runtime: 'Jul 2025',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Going Full Stack',
    period: '2026',
    synopsis: 'A full-stack role at Codify Software Solutions, and an AI platform built on the MERN stack.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Developer',
        description: 'Started as a Full Stack Web Developer at Codify, shipping a 25+ page website with 20+ reusable components.',
        tags: ['React.js', 'Node.js'],
        runtime: 'Jan 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'The Backend',
        description: 'Built 15+ RESTful endpoints and tightened MySQL operations, improving data consistency and accuracy by 30%.',
        tags: ['Express.js', 'MySQL', 'REST APIs'],
        runtime: 'Codify',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'The Career Coach',
        description: 'Created an AI platform that parses resumes, finds skill gaps and generates ATS-optimized PDFs.',
        tags: ['MERN', 'Gemini API', 'JWT'],
        runtime: 'Jan 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'The Finals',
    period: '2026',
    synopsis: 'Two very large fields. Two finalist spots.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'One of 20,000',
        description: 'Advanced to the final round of the Odoo Hackathon 2026 among more than 20,000 teams.',
        tags: ['Odoo Hackathon', 'Finalist'],
        runtime: '20,000+ teams',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'Women Who Master',
        description: 'Hackathon finalist, ranked in the top 3,000 from more than 90,000 participants.',
        tags: ['Finalist', 'Top 3,000'],
        runtime: '90,000+ participants',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'The AI Original', title: 'Job Prep Platform', detail: 'MERN • Gemini API', palette: crimson },
  { label: 'Now shipping', title: '25+ pages', detail: 'Full-stack website at Codify', palette: ocean },
  { label: 'Biggest final', title: 'Odoo Hackathon', detail: 'Finalist among 20,000+ teams', palette: amber },
  { label: 'Sharpest eye', title: '92% accuracy', detail: 'Traffic detection at 30 FPS', palette: violet },
  { label: 'Largest field', title: 'Women Who Master', detail: 'Top 3,000 of 90,000+', palette: jade },
  { label: 'Best score', title: '86% better', detail: 'EV demand model over baseline', palette: ocean },
  { label: 'Longest run', title: '450+ problems', detail: 'LeetCode • Striver’s A2Z', palette: crimson },
  { label: 'Behind the scenes', title: '15+ APIs', detail: 'Node.js • Express.js', palette: jade },
  { label: 'Origin story', title: 'IIIT Pune', detail: 'B.Tech in Computer Science', palette: violet },
  { label: 'Fintech pick', title: 'IPO Dashboard', detail: '30+ entries at Bluestock', palette: amber },
];

/** Slides for the "Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'IIIT Pune', lines: ['B.Tech in Computer Science and Engineering', 'Nov 2022 – May 2026'] },
  {
    kicker: 'Now',
    title: 'Full stack at Codify',
    lines: ['25+ pages and 20+ reusable components', '15+ REST endpoints, 30% better data consistency and accuracy'],
    chips: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
  },
  { kicker: 'Before that', title: 'Bluestock Fintech', lines: ['A responsive IPO Dashboard with 30+ entries', 'Return calculations with 99% accuracy'] },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['AI Job Preparation Platform: MERN and Gemini', 'Smart Traffic Light Control: 92% accuracy at 30 FPS', 'EV Charging Demand: 86% better than baseline'],
  },
  { kicker: 'Achievements', title: 'Two finals', lines: ['Odoo Hackathon 2026, among 20,000+ teams', 'Women Who Master 2026, top 3,000 of 90,000+'], chips: ['450+ DSA problems'] },
];

export type ProfileId = 'vaishnavi' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'experience' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

/** The profile chosen when a visitor skips the selector. */
export const mainProfile: ProfileId = 'vaishnavi';

export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  {
    id: 'vaishnavi',
    name: 'Vaishnavi',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'experience', 'originals', 'journey', 'skills', 'moments', 'picks', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience and results first',
    color: '#4cc9ff',
    order: ['story', 'experience', 'moments', 'originals', 'skills', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack and GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'experience', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story and highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'about', 'moments', 'experience', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; glyph: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The pilot', glyph: 'V', palette: violet },
  experience: { nav: 'Experience', card: 'My Experience', meta: experience.map((e) => e.company.split(' ')[0]).join(' • '), glyph: '25+', palette: ocean },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, glyph: 'S01', palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Originals`, glyph: String(projects.length), palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} from the resume`, glyph: String(topPicks.length), palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Genres`, glyph: '{ }', palette: ocean },
  moments: { nav: 'Awards', card: 'My Achievements', meta: `${achievements.length} Top moments`, glyph: '★', palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'View and download', glyph: 'CV', palette: violet },
};
