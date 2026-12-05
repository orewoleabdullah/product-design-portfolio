export type ProjectCategory =
  | 'All'
  | 'Frontend Development'
  | 'Fintech'
  | 'E-Commerce'
  | 'Productivity';

export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagline: string;
  highlights: string[];
  deliverable: string;
  metadataLine?: string;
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

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: 'Leadership' | 'Award' | 'Volunteering' | 'Education';
  detail?: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const PERSONAL_INFO = {
  brand: 'abdullah.',
  greetingPrefix: 'Hey I am',
  firstName: 'Abdullah',
  fullName: 'Abdullah Maruf Orewole',
  roleHeadline: 'Product Designer & Frontend Developer',
  subheadline:
    'I design intuitive digital products using Figma and build responsive web experiences to bring them to life.',
  achievementQuote:
    'Winner of the FATEMSA OAU Engineering Challenge (July 2026) — building user-centered solutions for campus and fintech ecosystems.',
  educationBadge: 'B.Sc. Computer Science & Mathematics, OAU',
  location: 'Ile-Ife, Osun State, Nigeria',
  email: 'orewoleabdullah@gmail.com',
  phone: '+234 916 837 9458',
  phoneHref: 'tel:+2349168379458',
  linkedinUrl: 'https://www.linkedin.com/in/abdullahorewole',
  linkedinLabel: 'linkedin.com/in/abdullahorewole',
  githubUrl: 'https://github.com/orewoleabdullah',
  githubLabel: 'github.com/orewoleabdullah',
  resumeUrl: '/assets/aistudio/Abdullah_Orewole_CV_f49e29d2.pdf',
  heroAvatarUrl: '/assets/aistudio/image_c725513c.png',
  badgePortraitUrl: '/assets/aistudio/image_c725513c.png',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'connect', label: 'Connect', href: '#connect' },
] as const;

export const MARQUEE_TOP_ROW_NAMES = [
  'Java',
  'Git',
  'Vercel',
  'Figma',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Python',
  'Kotlin',
] as const;

export const MARQUEE_BOTTOM_ROW_NAMES = [
  'Figma',
  'React',
  'Tailwind CSS',
  'TypeScript',
  'GitHub',
  'Canva',
  'Vercel',
  'Python',
  'JavaScript',
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core-disciplines',
    title: 'Core Disciplines',
    subtitle: 'Product thinking & interface engineering',
    items: [
      { name: 'Front-End Development', detail: 'Responsive, accessible web interfaces' },
      { name: 'Product & UI/UX Design', detail: 'End-to-end user journeys & wireframes' },
      { name: 'Web Development', detail: 'Semantic markup & interactive layouts' },
      { name: 'AI/ML Enthusiast', detail: 'Exploring intelligent product workflows' },
    ],
  },
  {
    id: 'design-prototyping',
    title: 'Design & Prototyping',
    subtitle: 'Visual craft & systems thinking',
    items: [
      {
        name: 'Figma',
        detail: 'Design Systems, Interactive Prototyping, User Flows',
      },
      { name: 'Canva', detail: 'Editorial layouts & visual assets' },
    ],
  },
  {
    id: 'languages-development',
    title: 'Languages & Development',
    subtitle: 'Implementation stack & version control',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Tailwind CSS' },
      { name: 'Python' },
      { name: 'Kotlin' },
      { name: 'Java' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel' },
    ],
  },
  {
    id: 'spoken-languages',
    title: 'Spoken Languages',
    subtitle: 'Cross-cultural communication',
    items: [
      { name: 'English', detail: 'Fluent' },
      { name: 'Yoruba', detail: 'Fluent' },
      { name: 'Arabic', detail: 'Conversational' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gradepoint',
    title: 'Gradepoint',
    date: '2026',
    category: 'Frontend Development',
    tagline:
      'Free GPA & CGPA calculator built for university students on a 5.0 grading scale.',
    highlights: [
      'A zero-sign-up calculator for semester GPA, cumulative CGPA, and target grade goals.',
      'Responsive interfaces designed for students and everyday use.',
      'Instant grade-point calculations with dynamic progress feedback.',
    ],
    deliverable: 'Web Application',
    metadataLine: 'Frontend Development · HTML · CSS · JavaScript',
    primaryUrl: 'https://gradepoint-nine.vercel.app/',
    primaryLabel: 'Live Demo',
    secondaryUrl: 'https://github.com/orewoleabdullah/gradepoint',
    secondaryLabel: 'GitHub Repo',
    imageUrl: '/assets/aistudio/GPA_Calculator_Free_42ffb770.png',
    imageFitClass: 'object-contain bg-[#0C1226]',
    designTokens: 'HTML · CSS · JavaScript · 5.0 Grading Scale',
  },
  {
    id: 'kopo',
    title: 'Kopo',
    date: 'May 2026',
    category: 'Fintech',
    tagline:
      "Fintech app for Nigerian university students' group savings & spending tracking.",
    highlights: [
      'Created a visual system with an Ultramarine Blue palette and OAU campus imagery.',
      'Paired Sora and DM Sans typography across the product direction.',
      'Designed a landing page and refined feature-section concepts.',
    ],
    deliverable: 'Figma File',
    primaryUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
    primaryLabel: 'View Prototype',
    figmaUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
    imageUrl: '/src/assets/images/project_kopo_showcase_1796400559812.jpg',
    designTokens: 'Ultramarine Blue · Sora + DM Sans · OAU Campus Imagery',
  },
  {
    id: 'shopee',
    title: 'SHOPEE',
    date: 'April 2026',
    category: 'E-Commerce',
    tagline: 'Nigerian e-commerce seller app.',
    highlights: [
      'Created a multi-screen interactive prototype for a Nigerian seller app.',
      'Designed a mobile seller dashboard interface.',
      'Mapped core seller and buyer journeys with e-commerce user flows.',
    ],
    deliverable: 'Figma File',
    primaryUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    primaryLabel: 'View Prototype',
    figmaUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    imageUrl: '/src/assets/images/project_shopee_showcase_1796400558621.jpg',
    imageCropClass: 'scale-[1.32] object-[42%_48%]',
    maskCornerWatermark: true,
    designTokens: 'Seller Dashboard UI · Multi-Screen Prototype · User Flows',
  },
  {
    id: 'smart-trackboard',
    title: 'Smart Trackboard',
    date: 'June 2026',
    category: 'Productivity',
    tagline: 'Campus companion app for students.',
    highlights: [
      'Developed a Figma UI guide for a campus companion app.',
      'Built a multi-screen interactive prototype for student productivity.',
      'Shaped the experience around practical campus workflows.',
    ],
    deliverable: 'Figma File',
    primaryUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
    primaryLabel: 'View Prototype',
    figmaUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
    imageUrl: '/src/assets/images/project_trackboard_showcase_1796400560986.jpg',
    designTokens: 'Figma UI Guide · Interactive Prototype · Campus Workflows',
  },
];

export const CAMPUS_LEADERSHIP: ExperienceItem[] = [
  {
    id: 'techcrush',
    role: 'Techcrush Campus Innovator',
    organization: 'Obafemi Awolowo University (OAU)',
    period: 'Apr 2026 – Present',
    category: 'Leadership',
  },
  {
    id: 'cowrywise',
    role: 'Cowrywise Ambassador',
    organization: 'Obafemi Awolowo University (OAU)',
    period: 'Dec 2025 – Present',
    category: 'Leadership',
  },
];

export const AWARDS_VOLUNTEERING: ExperienceItem[] = [
  {
    id: 'fatemsa-award',
    role: 'Winner, FATEMSA OAU Engineering Challenge (Team)',
    organization: 'FATEMSA OAU',
    period: 'July 2026',
    category: 'Award',
    detail: 'Recognized for building user-centered solutions for campus and fintech ecosystems.',
  },
  {
    id: 'gdg-oau',
    role: 'Volunteer, GDG OAU "Build with AI 2026"',
    organization: 'Google Developer Groups OAU',
    period: 'July 2026',
    category: 'Volunteering',
  },
  {
    id: 'great-ife-health',
    role: 'Volunteer, Great Ife Health Conference',
    organization: "Office of the Welfare, Great Ife Students' Union",
    period: 'May 2026',
    category: 'Volunteering',
  },
];

export const EDUCATION_CERTS: ExperienceItem[] = [
  {
    id: 'oau-bsc',
    role: 'B.Sc. Computer Science & Mathematics',
    organization: 'Obafemi Awolowo University (OAU), Ile-Ife, Osun State',
    period: 'In Progress',
    category: 'Education',
  },
  {
    id: 'freecodecamp',
    role: 'Certification in HTML & CSS',
    organization: 'freeCodeCamp',
    period: '2022',
    category: 'Education',
    linkUrl:
      'https://www.freecodecamp.org/certification/abdullah-maruf-orewole-01/responsive-web-design',
    linkLabel: 'View Certificate',
  },
  {
    id: 'precious-sprouts',
    role: 'Junior & Secondary Education',
    organization: 'Precious Sprouts Al-Islamiyyah',
    period: '2019–2025',
    category: 'Education',
  },
];
