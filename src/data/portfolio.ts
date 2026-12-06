export {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './projects';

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
  whatsappUrl: 'https://wa.link/e1yayv',
  whatsappLabel: 'WhatsApp',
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
    'Deep Learning & Computer Vision',
    'Big Data ML (Apache Spark) & MLOps',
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



export const MORE_EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'aiml-practical-systems',
    title: 'AI/ML Exploration — Practical AI & Intelligent Systems',
    description:
      'Hands-on AI & Machine Learning engineering through the DTA AI/ML Scholarship—building conversational AI workflows, computer vision systems, scalable Apache Spark ML pipelines, deep learning models, and cloud MLOps workflows.',
    metadata: 'Artificial Intelligence · Machine Learning',
    tags: [
      'AI Chatbots',
      'Computer Vision',
      'Big Data ML (Apache Spark)',
      'Deep Learning',
      'MLOps',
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
    title:
      'Top 10 Finalist — NCDMB Annual National Undergraduate Essay Competition (10th Edition, 2026)',
    date: 'October 2026',
    meta: '10th Edition · National Finalist',
    summary:
      'Selected nationwide among the Top 10 finalists with my essay titled "Promoting Manufacturing for Sustainable Local Content Development in Nigeria."',
  },
  {
    id: 'fatemsa-chargevault',
    title: 'Fatemsa Engineering Challenge — Team Winner (ChargeVault)',
    date: 'July 2026',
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
      'Selected for the Federal Ministry of Education & NESRI DTA AI/ML Scholarship—completing certified tracks in AI-Powered Chatbots and Computer Vision & Image Processing, actively studying Scalable Machine Learning on Big Data with Apache Spark, and progressing through a comprehensive specialization covering Python for Data Science, Deep Learning (TensorFlow, Keras, PyTorch), Cloud ML (AWS, Azure, Google Cloud), Model Serving, and MLOps.',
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
    role: 'TechCrush Campus Innovator',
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
