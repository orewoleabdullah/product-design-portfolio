export interface StoryTocItem {
  number: string;
  id: string;
  tocLabel: string;
  title: string;
}

export interface StoryProjectMilestone {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  tools: string[];
  url: string;
  linkLabel: string;
}

export interface StoryBeliefPrinciple {
  number: string;
  title: string;
  description: string;
}

export const STORY_META = {
  pageTitle: 'Beyond the Pixels and Code — The Story of Abdullah Orewole | OrionDev',
  kicker: 'ORIONDEV · FULL BIOGRAPHY',
  headingWhite: 'Beyond the Pixels',
  headingMuted: 'and Code.',
  subtitle:
    'The Story of Abdullah Orewole — Computer Science with Mathematics Student, Product Designer & Frontend Developer.',
  metaStrip:
    'Obafemi Awolowo University, Ile-Ife · 200 Level · Build. Learn. Create. Impact.',
};

export const STORY_CHAPTERS: StoryTocItem[] = [
  {
    number: '01',
    id: 'chapter-introduction',
    tocLabel: '01. Introduction',
    title: 'Introduction',
  },
  {
    number: '02',
    id: 'chapter-academic-journey',
    tocLabel: '02. Academic Journey',
    title: 'My Academic Journey',
  },
  {
    number: '03',
    id: 'chapter-design-development',
    tocLabel: '03. Design & Development',
    title: 'Discovering Technology and Finding My Direction',
  },
  {
    number: '04',
    id: 'chapter-learning-by-building',
    tocLabel: '04. Learning by Building',
    title: 'Learning by Building',
  },
  {
    number: '05',
    id: 'chapter-projects-story',
    tocLabel: '05. Projects That Tell My Story',
    title: 'The Projects That Tell My Story',
  },
  {
    number: '06',
    id: 'chapter-exploring-ai',
    tocLabel: '06. Exploring Artificial Intelligence',
    title: 'Exploring Artificial Intelligence',
  },
  {
    number: '07',
    id: 'chapter-competitions-recognition',
    tocLabel: '07. Competitions & Recognition',
    title: 'Beyond Technology: Competitions and Recognition',
  },
  {
    number: '08',
    id: 'chapter-community-growth',
    tocLabel: '08. Community & Growth',
    title: 'Learning, Leadership and Community',
  },
  {
    number: '09',
    id: 'chapter-beliefs',
    tocLabel: '09. What I Believe In',
    title: 'What I Believe In',
  },
  {
    number: '10',
    id: 'chapter-heading',
    tocLabel: "10. Where I'm Heading",
    title: "The Direction I'm Heading",
  },
];

export const STORY_INTRO_PARAGRAPHS = [
  "I'm Abdullah Maruf Orewole, although I generally go by Abdullah Orewole. I am a 200-Level Computer Science with Mathematics student at Obafemi Awolowo University (OAU) in Ile-Ife, Nigeria, working at the intersection of product design, frontend engineering, native Android development, and applied artificial intelligence.",
  "I like to think of myself as a deliberate work in progress—someone who refuses to leave ideas trapped in notebooks or static screens. Whether I'm structuring a design system in Figma, debugging layout responsiveness in CSS, or modeling database tables in SQLite, my focus remains the same: turning everyday curiosity and real campus friction into tangible, useful digital products.",
];

export const STORY_ACADEMIC_PARAGRAPHS = [
  'Studying Computer Science with Mathematics at Obafemi Awolowo University has given me far more than lecture notes—it has trained how I reason about complexity. Formal mathematics sharpens how I break down ambiguous systems into clear assumptions, while computer science anchors those abstractions in executable logic.',
  'Alongside my university coursework in calculus, linear algebra, discrete logic, and programming fundamentals, I consistently push beyond the syllabus through independent exploration—studying data structures, algorithms, software architecture, and Harvard CS50x problem sets so theory and practical engineering reinforce one another.',
];

export const STORY_DIRECTION_PARAGRAPHS = [
  "Early on, I noticed that great software rarely succeeds on backend power alone. Users experience a product first through its clarity, pacing, visual hierarchy, typography, and empathy. That realization drew me deeply into UI/UX and Product Design—learning how to map user journeys in Figma before touching production code.",
  "Yet designing static mockups wasn't enough; I wanted to bring those interfaces to life myself. Learning Frontend Development bridged that gap, transforming wireframes into responsive, interactive experiences in the browser. Together, design craft and engineering discipline forged my hybrid builder identity under OrionDev: Build. Learn. Create. Impact.",
];

export const STORY_LEARNING_PARAGRAPHS = [
  'Tutorials and documentation only make sense to me when they immediately collide with a real problem. Instead of passively watching endless playlists, I apply every concept directly to working builds—debugging layout edge cases, fighting compiler errors, refactoring messy state, and shipping small iterations consistently.',
  'That hands-on loop has carried me across modern web interfaces with HTML5, CSS3, JavaScript, TypeScript, React, Next.js, and Tailwind CSS; systems and scripting foundations in Python and C; native offline-first Android engineering with Kotlin and Jetpack Compose; and backend persistence using Flask, SQLite, Git, and GitHub.',
];

export const STORY_LEARNING_STACK = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Python',
  'C',
  'Kotlin',
  'Jetpack Compose',
  'Flask',
  'SQLite',
  'Git',
  'GitHub',
] as const;

export const STORY_PROJECT_MILESTONES: StoryProjectMilestone[] = [
  {
    id: 'gradepoint',
    title: 'GradePoint — Making Academic Calculations Easier',
    subtitle: 'Web Application · Deployed on Vercel',
    summary:
      'Built a clean, zero-sign-up GPA and CGPA calculator tailored to university grading scales so students can compute, track, and understand their academic standing in seconds.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    url: 'https://gradepoint-ten.vercel.app',
    linkLabel: 'Visit GradePoint',
  },
  {
    id: 'dhikr-counter',
    title: 'Dhikr Counter — Building Something Personal',
    subtitle: 'Native Android App · Offline-First',
    summary:
      'Engineered an ad-free, distraction-free Android dhikr counter featuring custom cycle targets, tactile haptic feedback, undo-last-tap safety, daily presets, usage statistics, and dark/light Material 3 themes.',
    tools: ['Kotlin', 'Jetpack Compose', 'Android'],
    url: 'https://github.com/orewoleabdullah/Dhikr',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'campuspath',
    title: 'CampusPath — Exploring Opportunity Discovery',
    subtitle: 'Harvard CS50x Final Project · Full-Stack',
    summary:
      'Designed and built a full-stack web platform enabling students to register, search, filter, and bookmark verified academic and career opportunities alongside admin moderation tools.',
    tools: ['Python', 'Flask', 'SQLite', 'HTML/CSS'],
    url: 'https://github.com/orewoleabdullah/CampusPath',
    linkLabel: 'Explore Repository',
  },
  {
    id: 'kopo',
    title: 'Kopo — Connecting Design with Development',
    subtitle: 'Product Design & Responsive Frontend',
    summary:
      'Translated high-fidelity Figma screens for a Nigerian student-focused fintech landing page directly into clean, responsive production HTML and CSS with a clear waitlist journey.',
    tools: ['Figma', 'HTML5', 'CSS3', 'Responsive UI'],
    url: 'https://www.figma.com/proto/y6zMd0K2FrVZKXRf7UlyC3/KOPO---Abdullah---NACOS-Bootcamp?node-id=66-2&t=YdSCXI1SkkZnaMja-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    linkLabel: 'View Prototype',
  },
];

export const STORY_AI_PARAGRAPHS = [
  'As software evolves, practical Artificial Intelligence and Machine Learning have become an essential frontier in how intelligent products are built. Rather than treating AI as distant hype, I approach it through structured fundamentals and real engineering practice.',
  'Selected for the Federal Ministry of Education & NESRI DTA AI/ML Scholarship—completing certified tracks in AI-Powered Chatbots and Computer Vision & Image Processing, actively studying Scalable Machine Learning on Big Data with Apache Spark, and progressing through a comprehensive specialization covering Python for Data Science, Deep Learning (TensorFlow, Keras, PyTorch), Cloud ML (AWS, Azure, Google Cloud), Model Serving, and MLOps.',
];

export const STORY_COMPETITIONS = [
  {
    id: 'ncdmb',
    badge: '10th Edition · 2026 Top 10 National Finalist',
    title:
      'Top 10 Finalist — NCDMB Annual National Undergraduate Essay Competition (10th Edition, 2026)',
    detail:
      'Selected nationwide among the Top 10 finalists in the 10th edition with my essay titled "Promoting Manufacturing for Sustainable Local Content Development in Nigeria," examining industrial capacity, domestic manufacturing value chains, and long-term national development.',
  },
  {
    id: 'fatemsa',
    badge: 'July 2026 · OAU Engineering · Team Winner',
    title: 'Fatemsa Engineering Challenge — Team Winner (ChargeVault)',
    detail:
      'Collaborated on the winning engineering team behind ChargeVault—a community solar charging station concept engineered to address campus and neighborhood power reliability through clean, accessible energy infrastructure.',
  },
] as const;

export const STORY_COMMUNITY_ITEMS = [
  {
    id: 'gdg-oau',
    organization: 'GDG OAU',
    role: 'Build With AI Volunteer (BWAI)',
    summary:
      'Contributing on-ground volunteer support to help student builders explore applied AI tools and hands-on developer sessions across campus.',
  },
  {
    id: 'techcrush',
    organization: 'TechCrush · OAU',
    role: 'TechCrush Campus Innovator',
    summary:
      'Collaborated under focused innovation sprints to ideate, structure, and validate practical solutions alongside fellow student builders.',
  },
  {
    id: 'great-ife-health',
    organization: 'Great Ife International Health Conference',
    role: 'Welfare Volunteer',
    summary:
      'Supported attendee logistics, hospitality, and community welfare coordination for a large-scale student-led health conference.',
  },
] as const;

export const STORY_BELIEFS: StoryBeliefPrinciple[] = [
  {
    number: '01',
    title: 'Curiosity',
    description:
      'Asking sharp questions and staying open to unfamiliar disciplines across math, design, and engineering.',
  },
  {
    number: '02',
    title: 'Consistency',
    description:
      'Real capability compounds quietly through repeated effort, daily practice, and thoughtful iteration.',
  },
  {
    number: '03',
    title: 'Practical Learning',
    description:
      'Concepts stick when applied—turning theory and documentation into working, testable builds.',
  },
  {
    number: '04',
    title: 'Problem-Solving',
    description:
      'Looking past surface complaints to understand the root friction experienced by real people.',
  },
  {
    number: '05',
    title: 'Collaboration',
    description:
      'Ideas sharpen dramatically when built alongside teammates bringing diverse viewpoints and strengths.',
  },
  {
    number: '06',
    title: 'Impact',
    description:
      'Measuring progress by whether software, interfaces, and community initiatives genuinely help beyond oneself.',
  },
];

export const STORY_HEADING_PARAGRAPHS = [
  "Looking forward, I'm focused on deepening my craft at the convergence of disciplined software engineering, human-centered product design, and practical AI/ML systems. Every challenge I take on—whether a mobile utility, an academic tool, or an AI workflow—is another step toward building products that feel effortless because they were engineered with care.",
];

export const STORY_CLOSING_QUOTE = {
  quote:
    "I'm not trying to have everything figured out. I'm committed to becoming someone capable of figuring things out, building meaningful things and making a difference wherever I find myself.",
  attribution: 'Abdullah Orewole · Still learning. Still building. Still becoming.',
};
