export type ProjectCategory =
  | 'All'
  | 'Web & Full-Stack'
  | 'Android'
  | 'Product Design & UI/UX';

export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  tagline: string;
  highlights: string[];
  stack: string[];
  deliverable: string;
  metadataLine: string;
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  figmaUrl?: string;
  imageUrl: string;
  imageFitClass?: string;
  imageCropClass?: string;
  maskCornerWatermark?: boolean;
  designTokens: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  description: string;
  metadata: string;
  tags?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface AchievementHighlight {
  id: string;
  title: string;
  date: string;
  meta: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: 'Leadership' | 'Award' | 'Community' | 'Education';
  detail?: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const PERSONAL_INFO = {
  brand: 'abdullah.',
  studioName: 'OrionDev',
  philosophyTagline: 'Build. Learn. Create. Impact.',
  greetingPrefix: 'Hey I am',
  firstName: 'Abdullah',
  fullName: 'Abdullah Maruf Orewole',
  roleWhite: 'Product Designer',
  roleMuted: '& Frontend Developer',
  roleHeadline: 'Product Designer & Frontend Developer',
  subheadline:
    "I'm Abdullah Orewole (OrionDev), a 200-Level Computer Science with Mathematics student at Obafemi Awolowo University, Nigeria—turning real problems into functional digital products across UI/UX design, web development, Android, and AI/ML.",
  achievementQuote:
    'Top 10 Finalist in the 2026 NCDMB National Essay Competition & FATEMSA OAU Engineering Challenge Winner — building practical software across design systems, web, Android, and AI/ML.',
  educationBadge: 'B.Sc. Computer Science with Mathematics, OAU · 200 Level',
  location: 'Ile-Ife, Osun State, Nigeria',
  email: 'orewoleabdullah@gmail.com',
  phone: '+234 916 837 9458',
  phoneHref: 'tel:+2349168379458',
  linkedinUrl: 'https://www.linkedin.com/in/abdullahorewole/',
  linkedinLabel: 'linkedin.com/in/abdullahorewole',
  githubUrl: 'https://github.com/orewoleabdullah',
  githubLabel: 'github.com/orewoleabdullah',
  aboutMeUrl: 'https://about.me/abdullah.orewole',
  aboutMeLabel: 'about.me/abdullah.orewole',
  instagramUrl: 'https://www.instagram.com/abdullahmaruf0/',
  instagramLabel: '@abdullahmaruf0',
  resumeUrl: '/assets/aistudio/Abdullah_Orewole_CV_f49e29d2.pdf',
  heroAvatarUrl: '/assets/aistudio/image_c725513c.png',
  badgePortraitUrl: '/assets/aistudio/image_c725513c.png',
};

export const ABOUT_CONTENT = {
  storyTitle: 'My Story',
  storyParagraphs: [
    'As a 200-Level Computer Science with Mathematics student at Obafemi Awolowo University (OAU), I bridge thoughtful product design with disciplined software engineering.',
    'From wireframing user flows in Figma to shipping responsive web apps, offline-first Android tools in Kotlin, and full-stack CS50 systems under OrionDev, I build products grounded in everyday campus and real-world needs.',
  ],
  philosophyTitle: 'Working Philosophy',
  principles: [
    {
      number: '01.',
      text: 'Learn by building, not just tutorials',
    },
    {
      number: '02.',
      text: 'Solve real problems, not imaginary ones',
    },
    {
      number: '03.',
      text: 'Focus on continuous improvement',
    },
  ],
  currentlyExploring: [
    'AI/ML Fundamentals',
    'IBM AI Chatbot Development',
    'Android (Kotlin & Jetpack Compose)',
    'Full-Stack Systems',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'connect', label: 'Connect', href: '#connect' },
] as const;

export const MARQUEE_TOP_ROW_NAMES = [
  'Figma',
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Vercel',
] as const;

export const MARQUEE_BOTTOM_ROW_NAMES = [
  'Python',
  'C',
  'Kotlin',
  'Jetpack Compose',
  'Java',
  'Flask',
  'SQLite',
  'Git',
  'GitHub',
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'product-design-ux',
    title: 'Product Design & UX',
    subtitle: 'Visual systems, user journeys & interface architecture',
    items: [
      { name: 'Figma' },
      { name: 'Wireframing & Prototyping' },
      { name: 'Design Systems' },
      { name: 'Responsive Web Design' },
    ],
  },
  {
    id: 'frontend-frameworks',
    title: 'Frontend & Frameworks',
    subtitle: 'Modern web interfaces & responsive component architecture',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'programming-mobile',
    title: 'Programming & Mobile',
    subtitle: 'Core languages & native Android engineering',
    items: [
      { name: 'Python' },
      { name: 'C' },
      { name: 'Kotlin' },
      { name: 'Jetpack Compose' },
      { name: 'Java' },
    ],
  },
  {
    id: 'backend-tools-aiml',
    title: 'Backend, Tools & AI/ML',
    subtitle: 'Server logic, persistence, shipping & applied intelligence',
    items: [
      { name: 'Flask' },
      { name: 'SQLite' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel' },
      { name: 'AI/ML Fundamentals' },
      { name: 'AI Chatbot Dev' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gradepoint',
    title: 'GradePoint — GPA & CGPA Calculator',
    date: '2026',
    category: 'Web & Full-Stack',
    featured: true,
    tagline:
      'Web-based GPA & CGPA calculator helping university students calculate, track, and understand their academic standing.',
    highlights: [
      'Zero-sign-up semester GPA and cumulative CGPA calculation built for university grading scales.',
      'Responsive, fast interface designed for everyday student workflows on desktop and mobile.',
      'Clear grade breakdowns and instant academic standing feedback deployed on Vercel.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    deliverable: 'Web Application',
    metadataLine: 'Live Project · Web Application',
    primaryUrl: 'https://gradepoint-ten.vercel.app',
    primaryLabel: 'Live Demo',
    secondaryUrl: 'https://github.com/orewoleabdullah/gradepoint',
    secondaryLabel: 'GitHub',
    imageUrl: '/assets/aistudio/GPA_Calculator_Free_42ffb770.png',
    imageFitClass: 'object-contain bg-[#0C1226]',
    designTokens: 'HTML5 · CSS3 · JavaScript · Vercel',
  },
  {
    id: 'dhikr-counter',
    title: 'Dhikr Counter — Ad-Free Android App',
    date: '2026',
    category: 'Android',
    featured: true,
    tagline:
      'Distraction-free, offline-first Android dhikr counter featuring custom targets, haptic feedback, undo last tap, presets, daily stats, and dark/light themes.',
    highlights: [
      'Offline-first Jetpack Compose experience with zero ads and distraction-free daily presets.',
      'Tactile haptic feedback, custom cycle targets, undo-last-tap safety, and local daily tracking.',
      'Polished Material 3 dark and light themes crafted with Kotlin.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Android'],
    deliverable: 'Android App',
    metadataLine: 'Mobile Development · Android',
    primaryUrl: 'https://github.com/orewoleabdullah/Dhikr',
    primaryLabel: 'GitHub Repository',
    secondaryUrl: 'https://github.com/orewoleabdullah/Dhikr',
    secondaryLabel: 'Source Code',
    imageUrl: '/src/assets/images/project_dhikr_showcase_1796497884483.jpg',
    designTokens: 'Kotlin · Jetpack Compose · Android · Offline-First',
  },
  {
    id: 'campuspath',
    title: 'CampusPath — CS50 Final Project',
    date: '2026',
    category: 'Web & Full-Stack',
    featured: true,
    tagline:
      'Opportunity discovery platform enabling students to register, search, filter, and save verified academic and career opportunities with admin management.',
    highlights: [
      'Authenticated student accounts to search, filter, and bookmark verified academic & career listings.',
      'Full-stack Flask and SQLite architecture with structured role-based admin moderation.',
      'Built and shipped as my Harvard CS50 final project with full video walkthrough.',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'HTML/CSS'],
    deliverable: 'Full-Stack Web App',
    metadataLine: 'Full-Stack · CS50 Final Project',
    primaryUrl: 'https://youtu.be/692w0QzLad4?si=ZieVbSG0JNPHzGTw',
    primaryLabel: 'Video Walkthrough',
    secondaryUrl: 'https://github.com/orewoleabdullah/CampusPath',
    secondaryLabel: 'GitHub',
    imageUrl: '/src/assets/images/project_campuspath_showcase_1796497882721.jpg',
    designTokens: 'Python · Flask · SQLite · HTML/CSS',
  },
  {
    id: 'kopo',
    title: 'Kopo — Student Finance Landing Page',
    date: 'May 2026',
    category: 'Product Design & UI/UX',
    featured: true,
    tagline:
      "Responsive product landing page tailored to Nigerian students' financial challenges, translated from Figma into clean production HTML/CSS with waitlist CTA.",
    highlights: [
      'Designed an Ultramarine Blue visual system grounded in Nigerian university campus realities.',
      'Translated high-fidelity Figma screens directly into clean, responsive HTML5 & CSS3.',
      'Structured storytelling sections leading to a focused student waitlist conversion flow.',
    ],
    stack: ['Figma', 'HTML5', 'CSS3', 'GitHub Pages'],
    deliverable: 'Product Design & Frontend',
    metadataLine: 'Product Design & Frontend',
    primaryUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
    primaryLabel: 'View Prototype',
    figmaUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
    imageUrl: '/src/assets/images/project_kopo_showcase_1796400559812.jpg',
    designTokens: 'Figma · HTML5 · CSS3 · GitHub Pages',
  },
  {
    id: 'shopee',
    title: 'SHOPEE — E-Commerce Platform UI/UX',
    date: 'April 2026',
    category: 'Product Design & UI/UX',
    featured: false,
    tagline:
      'End-to-end mobile commerce user experience featuring streamlined product discovery, cart flows, and checkout screens.',
    highlights: [
      'Crafted an end-to-end mobile commerce experience with clear browsing and search hierarchy.',
      'Designed seamless cart management, seller dashboard views, and multi-step checkout screens.',
      'Linked interactive prototype flows in Figma for end-to-end usability walkthroughs.',
    ],
    stack: ['Figma', 'UI/UX', 'Mobile Flows'],
    deliverable: 'Figma Prototype',
    metadataLine: 'UI/UX Case Study · Figma',
    primaryUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    primaryLabel: 'View Figma Prototype',
    figmaUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    imageUrl: '/src/assets/images/project_shopee_showcase_1796400558621.jpg',
    imageCropClass: 'scale-[1.32] object-[42%_48%]',
    maskCornerWatermark: true,
    designTokens: 'Figma · E-Commerce Flows · Mobile Checkout UI',
  },
  {
    id: 'smart-trackboard',
    title: 'Smart Trackboard — Academic & Productivity Dashboard',
    date: 'June 2026',
    category: 'Product Design & UI/UX',
    featured: false,
    tagline:
      'Clean modular dashboard interface designed for tracking coursework, deadlines, and daily student workflows.',
    highlights: [
      'Built a cohesive Figma design system and component guide tailored to academic scheduling.',
      'Organized coursework progress, upcoming deadlines, and focus blocks into clean modular cards.',
      'Validated intuitive navigation across multi-screen interactive prototype states.',
    ],
    stack: ['Figma', 'Design System', 'Dashboard UI'],
    deliverable: 'Figma Design System',
    metadataLine: 'UI/UX Design System · Figma',
    primaryUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
    primaryLabel: 'View Figma Prototype',
    figmaUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
    imageUrl: '/src/assets/images/project_trackboard_showcase_1796400560986.jpg',
    designTokens: 'Figma · Modular Dashboard · Student Productivity',
  },
];

export const MORE_EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'aiml-practical-systems',
    title: 'AI/ML Exploration — Practical AI & Intelligent Systems',
    description:
      'Hands-on experimentation building conversational AI workflows, computer vision prototypes, and foundational machine learning models—applying practical AI tools to solve real-world problems.',
    metadata: 'Artificial Intelligence · Machine Learning',
    tags: [
      'AI Chatbots',
      'Computer Vision',
      'Machine Learning',
      'Python',
    ],
  },
  {
    id: 'mobile-android-experiences',
    title: 'Mobile Applications — Native Android Experiences',
    description:
      'Exploring modern native Android architecture, offline-first local storage, tactile haptic interactions, and clean declarative UI design for distraction-free everyday mobile utilities.',
    metadata: 'Mobile Development · Android',
    tags: [
      'Kotlin',
      'Jetpack Compose',
      'Android SDK',
      'Offline-First',
    ],
  },
  {
    id: 'fullstack-web-architecture',
    title: 'Full-Stack Systems — End-to-End Web Architecture',
    description:
      'Building complete server-to-client web applications featuring user authentication, relational database modeling, RESTful routing, and scalable deployment workflows.',
    metadata: 'Full-Stack · Backend & Databases',
    tags: [
      'Python',
      'Flask',
      'SQLite',
      'Next.js',
      'API Design',
    ],
  },
];

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: 'ncdmb-essay',
    title: 'Top 10 Finalist — NCDMB National Undergraduate Essay Competition',
    date: 'October 2026',
    meta: '2026 Edition · National Finalist',
    summary:
      'Selected nationwide among the Top 10 finalists in the 10th edition (Impact of 15 Years of Local Content Policy in Nigeria).',
  },
  {
    id: 'fatemsa-chargevault',
    title: 'Fatemsa Engineering Challenge — Team Winner',
    date: 'September 2026',
    meta: 'OAU Engineering · Winner',
    summary:
      'Collaborated on the winning team for ChargeVault (community solar charging station concept).',
  },
  {
    id: 'dta-aiml-scholarship',
    title: 'DTA AI/ML Scholarship (Federal Ministry of Education & NESRI)',
    date: 'November 2026',
    meta: 'AI/ML Scholar',
    summary:
      "Selected for the national AI/ML training initiative, completing IBM's AI-powered chatbot development track on Coursera.",
  },
];

export const COMMUNITY_LEADERSHIP: ExperienceItem[] = [
  {
    id: 'gdg-oau',
    role: 'Build With AI Volunteer (BWAI)',
    organization: 'GDG OAU',
    period: 'Community',
    category: 'Community',
  },
  {
    id: 'techcrush',
    role: 'Campus Innovators 14-Day Challenge Participant',
    organization: 'TechCrush · OAU',
    period: 'Community',
    category: 'Community',
  },
  {
    id: 'great-ife-health',
    role: 'Welfare Volunteer',
    organization: 'Great Ife International Health Conference',
    period: 'Community',
    category: 'Community',
  },
];

export const EDUCATION_TIMELINE: ExperienceItem[] = [
  {
    id: 'oau-bsc',
    role: 'B.Sc. Computer Science with Mathematics',
    organization: 'Obafemi Awolowo University (OAU), Ile-Ife',
    period: '200 Level · Current',
    category: 'Education',
  },
  {
    id: 'cs50-final',
    role: 'CS50x — CampusPath Final Project',
    organization: 'Harvard CS50',
    period: '2026',
    category: 'Education',
    linkUrl: 'https://github.com/orewoleabdullah/CampusPath',
    linkLabel: 'View Project Repo',
  },
  {
    id: 'freecodecamp',
    role: 'Certification in Responsive Web Design (HTML & CSS)',
    organization: 'freeCodeCamp',
    period: '2022',
    category: 'Education',
    linkUrl:
      'https://www.freecodecamp.org/certification/abdullah-maruf-orewole-01/responsive-web-design',
    linkLabel: 'View Certificate',
  },
];
