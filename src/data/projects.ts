export type ProjectCategory =
  | 'All'
  | 'Web & Full-Stack'
  | 'Mobile Apps'
  | 'UI/UX Design'
  | 'Graphic & Brand Design';

export interface ProjectItem {
  /** Unique slug identifier used for keys, test selectors, and modal state */
  id: string;
  /** Display title rendered on project cards and inside the detail modal */
  title: string;
  /** Archive category used by the /projects filter bar */
  category: Exclude<ProjectCategory, 'All'>;
  /** Set true on the 4 flagship projects displayed in the homepage 2x2 grid */
  featured: boolean;
  /** Primary card thumbnail path (supports /public paths or /src/assets paths) */
  coverImage: string;
  /**
   * Ordered list of slides shown in the interactive multi-image viewer.
   * Add 2 to 7+ image paths here (e.g. "/graphics/my-project/slide-1.png")
   * to automatically enable the slide counter badge, snap-scroll carousel,
   * arrow navigation, and thumbnail filmstrip.
   */
  images: string[];
  /** Tools, languages, or design disciplines shown on the card & modal */
  tools: string[];
  /** Concise 1-2 line overview rendered on gallery cards */
  summary: string;
  /** Extended design brief or technical overview rendered inside the modal */
  details: string;
  /** Optional metadata fields for software & UI case studies */
  date?: string;
  deliverable?: string;
  metadataLine?: string;
  highlights?: string[];
  /** Optional external links (rendered conditionally in the detail modal & cards) */
  primaryUrl?: string;
  primaryLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  figmaUrl?: string;
  /** Optional visual framing overrides for specific thumbnails */
  imageFitClass?: string;
  imageCropClass?: string;
  maskCornerWatermark?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & Full-Stack',
  'Mobile Apps',
  'UI/UX Design',
  'Graphic & Brand Design',
];

/**
 * Centralized Project Archive
 * -----------------------------------------------------------------------------
 * To add a new Graphic & Brand Design project (or any multi-slide showcase):
 * 1. Drop your images inside `public/graphics/<project-folder>/` (e.g. slide-1.png ... slide-7.png).
 * 2. Append an object below with `coverImage` and `images: [...]` listing all 2-7+ slides.
 * 3. Save — the /projects gallery grid, slide badge, and swipeable modal update automatically.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'gradepoint',
    title: 'GradePoint — GPA & CGPA Calculator',
    category: 'Web & Full-Stack',
    featured: true,
    coverImage: '/assets/aistudio/GPA_Calculator_Free_42ffb770.png',
    images: ['/assets/aistudio/GPA_Calculator_Free_42ffb770.png'],
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    summary:
      'Web-based GPA & CGPA calculator helping university students calculate, track, and understand their academic standing.',
    details:
      'Built for Nigerian and international university grading scales with zero-sign-up friction, instant GPA breakdowns, and responsive mobile-first layouts deployed on Vercel.',
    date: '2026',
    deliverable: 'Web Application',
    metadataLine: 'Live Project · Web Application',
    highlights: [
      'Zero-sign-up semester GPA and cumulative CGPA calculation built for university grading scales.',
      'Responsive, fast interface designed for everyday student workflows on desktop and mobile.',
      'Clear grade breakdowns and instant academic standing feedback deployed on Vercel.',
    ],
    primaryUrl: 'https://gradepoint-ten.vercel.app',
    primaryLabel: 'Live Demo',
    secondaryUrl: 'https://github.com/orewoleabdullah/gradepoint',
    secondaryLabel: 'GitHub',
    imageFitClass: 'object-contain bg-[#0C1226]',
  },
  {
    id: 'dhikr-counter',
    title: 'Dhikr Counter — Ad-Free Android App',
    category: 'Mobile Apps',
    featured: true,
    coverImage: '/src/assets/images/project_dhikr_showcase_1796497884483.jpg',
    images: ['/src/assets/images/project_dhikr_showcase_1796497884483.jpg'],
    tools: ['Kotlin', 'Jetpack Compose', 'Android'],
    summary:
      'Distraction-free, offline-first Android dhikr counter featuring custom targets, haptic feedback, undo last tap, presets, daily stats, and dark/light themes.',
    details:
      'Engineered natively in Kotlin and Jetpack Compose with local persistence, tactile haptics, Material 3 dynamic dark/light themes, and zero advertisements.',
    date: '2026',
    deliverable: 'Android App',
    metadataLine: 'Mobile Development · Android',
    highlights: [
      'Offline-first Jetpack Compose experience with zero ads and distraction-free daily presets.',
      'Tactile haptic feedback, custom cycle targets, undo-last-tap safety, and local daily tracking.',
      'Polished Material 3 dark and light themes crafted with Kotlin.',
    ],
    primaryUrl: 'https://github.com/orewoleabdullah/Dhikr',
    primaryLabel: 'GitHub Repository',
    secondaryUrl: 'https://github.com/orewoleabdullah/Dhikr',
    secondaryLabel: 'Source Code',
  },
  {
    id: 'campuspath',
    title: 'CampusPath — CS50 Final Project',
    category: 'Web & Full-Stack',
    featured: true,
    coverImage: '/src/assets/images/project_campuspath_showcase_1796497882721.jpg',
    images: ['/src/assets/images/project_campuspath_showcase_1796497882721.jpg'],
    tools: ['Python', 'Flask', 'SQLite', 'HTML/CSS'],
    summary:
      'Opportunity discovery platform enabling students to register, search, filter, and save verified academic and career opportunities with admin management.',
    details:
      'Shipped as my Harvard CS50x final project, pairing server-rendered Flask routes and relational SQLite modeling with authenticated bookmarking and admin moderation.',
    date: '2026',
    deliverable: 'Full-Stack Web App',
    metadataLine: 'Full-Stack · CS50 Final Project',
    highlights: [
      'Authenticated student accounts to search, filter, and bookmark verified academic & career listings.',
      'Full-stack Flask and SQLite architecture with structured role-based admin moderation.',
      'Built and shipped as my Harvard CS50 final project with full video walkthrough.',
    ],
    primaryUrl: 'https://youtu.be/692w0QzLad4?si=ZieVbSG0JNPHzGTw',
    primaryLabel: 'Video Walkthrough',
    secondaryUrl: 'https://github.com/orewoleabdullah/CampusPath',
    secondaryLabel: 'GitHub',
  },
  {
    id: 'kopo',
    title: 'Kopo — Student Finance Landing Page',
    category: 'Web & Full-Stack',
    featured: true,
    coverImage: '/src/assets/images/project_kopo_showcase_1796400559812.jpg',
    images: ['/src/assets/images/project_kopo_showcase_1796400559812.jpg'],
    tools: ['Figma', 'HTML5', 'CSS3', 'GitHub Pages'],
    summary:
      "Responsive product landing page tailored to Nigerian students' financial challenges, translated from Figma into clean production HTML/CSS with waitlist CTA.",
    details:
      'Designed an Ultramarine Blue brand language in Figma and hand-coded the production landing page with responsive layout grids and focused waitlist conversion storytelling.',
    date: 'May 2026',
    deliverable: 'Product Design & Frontend',
    metadataLine: 'Web & Full-Stack · Frontend Build',
    highlights: [
      'Designed an Ultramarine Blue visual system grounded in Nigerian university campus realities.',
      'Translated high-fidelity Figma screens directly into clean, responsive HTML5 & CSS3.',
      'Structured storytelling sections leading to a focused student waitlist conversion flow.',
    ],
    primaryUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
    primaryLabel: 'View Prototype',
    figmaUrl:
      'https://www.figma.com/design/y6zMd0K2FrVZKXRf7UlyC3/Abdullah---NACOS-Bootcamp?node-id=0-1&t=bdd5giMYGOveStvD-1',
  },
  {
    id: 'konect',
    title: 'Konect — Campus & Developer Community Hub',
    category: 'Web & Full-Stack',
    featured: false,
    coverImage: '/src/assets/images/project_konect_showcase_1796547326135.jpg',
    images: ['/src/assets/images/project_konect_showcase_1796547326135.jpg'],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    summary:
      'Collaborative campus networking platform connecting student developers, study groups, and technical event organizers in one unified hub.',
    details:
      'Explores modular feed cards, topic-based group filtering, event RSVP flows, and dark-mode dashboard architecture designed for university tech communities.',
    date: '2026',
    deliverable: 'Web Application Concept',
    metadataLine: 'Web & Full-Stack · Community Platform',
    highlights: [
      'Multi-column workspace layout pairing real-time activity streams with active campus tech groups.',
      'Designed dark-surface hierarchy and high-contrast interactive states for extended study sessions.',
      'Structured component architecture ready for REST API and real-time event integrations.',
    ],
  },
  {
    id: 'shopee',
    title: 'SHOPEE — E-Commerce Platform UI/UX',
    category: 'UI/UX Design',
    featured: false,
    coverImage: '/src/assets/images/project_shopee_showcase_1796400558621.jpg',
    images: ['/src/assets/images/project_shopee_showcase_1796400558621.jpg'],
    tools: ['Figma', 'UI/UX', 'Mobile Flows'],
    summary:
      'End-to-end mobile commerce user experience featuring streamlined product discovery, cart flows, and checkout screens.',
    details:
      'Comprehensive Figma product design case study covering onboarding, category discovery, seller views, cart state handling, and streamlined mobile checkout.',
    date: 'April 2026',
    deliverable: 'Figma Prototype',
    metadataLine: 'UI/UX Design · Figma Case Study',
    highlights: [
      'Crafted an end-to-end mobile commerce experience with clear browsing and search hierarchy.',
      'Designed seamless cart management, seller dashboard views, and multi-step checkout screens.',
      'Linked interactive prototype flows in Figma for end-to-end usability walkthroughs.',
    ],
    primaryUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    primaryLabel: 'View Figma Prototype',
    figmaUrl:
      'https://www.figma.com/design/TxvSw6rjH8ndz1IidKZVoH/Abdullah---NextGEN?m=auto&t=lsATDflTg2kIeqg9-6',
    imageCropClass: 'scale-[1.32] object-[42%_48%]',
    maskCornerWatermark: true,
  },
  {
    id: 'smart-trackboard',
    title: 'Smart Trackboard — Academic & Productivity Dashboard',
    category: 'UI/UX Design',
    featured: false,
    coverImage: '/src/assets/images/project_trackboard_showcase_1796400560986.jpg',
    images: ['/src/assets/images/project_trackboard_showcase_1796400560986.jpg'],
    tools: ['Figma', 'Design System', 'Dashboard UI'],
    summary:
      'Clean modular dashboard interface designed for tracking coursework, deadlines, and daily student workflows.',
    details:
      'Component-driven Figma design system organizing course load, upcoming assessment milestones, and weekly focus blocks into calm, readable modular cards.',
    date: 'June 2026',
    deliverable: 'Figma Design System',
    metadataLine: 'UI/UX Design · Design System',
    highlights: [
      'Built a cohesive Figma design system and component guide tailored to academic scheduling.',
      'Organized coursework progress, upcoming deadlines, and focus blocks into clean modular cards.',
      'Validated intuitive navigation across multi-screen interactive prototype states.',
    ],
    primaryUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
    primaryLabel: 'View Figma Prototype',
    figmaUrl:
      'https://www.figma.com/design/s50mwKNe3HzZ4hx3VMbEQG/Smart-Trackboard?node-id=0-1&t=lQyrljb7MYottYPH-1',
  },
  {
    id: 'ile',
    title: 'Ilé — Student Hostel & Housing Discovery UI/UX',
    category: 'UI/UX Design',
    featured: false,
    coverImage: '/src/assets/images/project_ile_showcase_1796547327514.jpg',
    images: ['/src/assets/images/project_ile_showcase_1796547327514.jpg'],
    tools: ['Figma', 'UI/UX', 'Design System', 'Mobile & Web'],
    summary:
      'Verified campus accommodation discovery experience pairing map-first hostel filtering with transparent pricing and responsive booking screens.',
    details:
      'Crafted across desktop and mobile viewports in Figma to simplify student hostel hunting around university towns with clear amenity tags, price sliders, and verified listings.',
    date: '2026',
    deliverable: 'UI/UX Product Concept',
    metadataLine: 'UI/UX Design · Product Concept',
    highlights: [
      'Unified map-filter sidebar and scannable property cards tailored for off-campus student housing.',
      'Consistent mobile and desktop component tokens designed for rapid developer handoff.',
      'Clear amenity breakdowns, transparent annual pricing, and verified inspection status cues.',
    ],
  },
  {
    id: 'orion-brand-identity',
    title: 'Orion Brand Identity & Visual System',
    category: 'Graphic & Brand Design',
    featured: false,
    coverImage: '/graphics/orion/slide-1.png',
    images: [
      '/graphics/orion/slide-1.png',
      '/graphics/orion/slide-2.png',
      '/graphics/orion/slide-3.png',
      '/graphics/orion/slide-4.png',
    ],
    tools: ['Figma', 'Brand Identity', 'Typography'],
    summary:
      'Complete geometric logo mark, typography system, and brand guidelines.',
    details:
      'Full visual exploration covering primary logo construction, monochrome variants, stationery applications, and social media poster templates.',
    date: '2026',
    deliverable: '4-Slide Brand System',
    metadataLine: 'Graphic & Brand Design · Identity Suite',
  },
];
