export type ProjectCategory = 'All' | 'Full-Stack' | 'SaaS' | 'Web & SEO';

export interface ProjectLiveLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  timeframe: string;
  shortDescription: string;
  summary: string;
  highlights: string[];
  stack: string[];
  architectureNotes: { label: string; detail: string }[];
  liveLinks: ProjectLiveLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Zohaib Liaqat',
  shortMark: 'Zohaib Liaqat',
  headline: 'Associate Software Engineer & Full-Stack Developer',
  subheadline:
    'Building scalable Next.js, React, and Supabase web applications with clean architecture, high-performance UI, and technical SEO precision.',
  location: 'Lahore, Pakistan',
  availability: 'Available for Opportunities',
  email: 'mianzohaibliaqat2@gmail.com',
  phone: '+92 334 4314146',
  phoneHref: 'tel:+923344314146',
  linkedin: 'https://linkedin.com/in/zohaib-liaqat-10a933287',
  github: 'https://github.com/Mianzohaib950',
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.02.53_AM__1__04e591de.jpeg',
  cvUrl:
    '/assets/aistudio/Zohaib_Liaqat_-_Associate_Software_Engineer___Full-Stack_Developer_CV_dc4bae31.pdf',
  cvFilename: 'Zohaib_Liaqat_CV.pdf',
  bio: 'Full-Stack Developer and Associate Software Engineer with 1+ year of professional experience building responsive, scalable web applications using React.js, Next.js, TypeScript, Node.js, and Supabase (PostgreSQL). Skilled in developing role-based admin dashboards, REST APIs, e-commerce platforms, Stripe payment integrations, and technical SEO architectures.',
} as const;

export const STATS = [
  {
    value: '1+ Year',
    label: 'Production Experience',
    detail: 'Shipping client SaaS & web platforms',
  },
  {
    value: '5+ Live Sites',
    label: 'Full-Stack & Web Shipped',
    detail: 'End-to-end engineering delivery',
  },
  {
    value: '3.44 / 4.00',
    label: 'BSCS CGPA',
    detail: 'University of Okara (2021–2025)',
  },
  {
    value: 'Lahore, PK',
    label: 'Remote & On-site Ready',
    detail: 'Global async & hybrid collaboration',
  },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Accessible interfaces, component systems, and fluid responsive layouts.',
    items: [
      'React.js',
      'Next.js (App Router)',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Vite',
      'Bootstrap',
    ],
  },
  {
    title: 'Backend & APIs',
    description: 'Reliable server rendering pipelines and clean API integrations.',
    items: [
      'Node.js',
      'Next.js API Routes',
      'REST APIs',
      'Server-Side Rendering (SSR)',
      'Static Site Generation (SSG)',
    ],
  },
  {
    title: 'Database & Auth',
    description: 'Structured relational modeling and hardened tenant-level security.',
    items: [
      'PostgreSQL',
      'Supabase',
      'Authentication',
      'Migrations',
      'Row Level Security (RLS)',
    ],
  },
  {
    title: 'Integrations & CMS',
    description: 'Commerce workflows, headless publishing, and automated marketing sync.',
    items: [
      'Stripe Payments',
      'Spotify API',
      'Sanity CMS',
      'Zoho Marketing Automation',
      'Email Notifications',
    ],
  },
  {
    title: 'Tools, SEO & DevOps',
    description: 'Deployment pipelines, analytics instrumentation, and search visibility.',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'Netlify',
      'VS Code',
      'XML Sitemaps',
      'Open Graph',
      'GTM & GA4',
      'Search Console',
      'llms.txt',
    ],
  },
];

export const MARQUEE_STACK = [
  'Next.js',
  'React.js',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'Tailwind CSS',
  'Node.js',
  'Stripe Payments',
  'Sanity CMS',
  'Spotify API',
  'REST APIs',
  'Technical SEO',
  'Vercel',
  'Row Level Security',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'novatore',
    role: 'Associate Software Engineer',
    company: 'Novatore Solutions',
    period: 'Dec 2025 – Present',
    location: 'Lahore, Pakistan',
    type: 'Full-Time',
    bullets: [
      'Develop, maintain, and deploy responsive full-stack web applications and SaaS platforms using Next.js, React.js, TypeScript, and Tailwind CSS.',
      'Architect reusable UI components, integrate REST APIs, and manage PostgreSQL/Supabase schemas, authentication flows, and Row Level Security (RLS) policies.',
      'Collaborate with senior engineers on code reviews, bug resolution, staging deployments (Vercel/GitHub), and Core Web Vitals performance optimization.',
      'Implement technical SEO architectures across client websites, including XML sitemap indexing, Google Tag Manager (GTM), GA4, Search Console, and llms.txt setup.',
    ],
  },
  {
    id: 'apexcify',
    role: 'Front-End Developer Intern',
    company: 'Apexcify Technologys',
    period: 'Apr 2024 – Sep 2024',
    location: 'Remote',
    type: '6-Month Internship',
    bullets: [
      'Built responsive, cross-browser web interfaces from UI designs using HTML5, CSS3, JavaScript, and React.js.',
      'Improved mobile responsiveness, layout consistency, and page usability across desktop and mobile viewports.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Front-End Developer',
    company: 'Independent',
    period: '2024 – 2025',
    location: 'Remote',
    type: 'Contract',
    bullets: [
      'Delivered custom landing pages and business websites for clients using React.js, Next.js, and Tailwind CSS tailored to project requirements and SEO best practices.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jamaica-music',
    index: '01',
    title: '1N Jamaica Music',
    subtitle: 'Music Label & E-Commerce Platform',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    timeframe: '2025',
    shortDescription:
      'Full-stack label showcase, merch storefront, booking workflow, and admin operations suite powered by Stripe and Spotify.',
    summary:
      'Engineered a full-stack music and e-commerce platform featuring artist profiles, releases, events, merchandise, bookings, cart/wishlist, checkout, and order history.',
    highlights: [
      'Built end-to-end storefront flows including cart, wishlist, Stripe checkout, and order history.',
      'Developed an admin dashboard to manage inventory, artists, orders, bookings, and editorial content.',
      'Integrated Stripe payments and the Spotify API for live catalog enrichment and streaming links.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Stripe', 'Tailwind CSS'],
    architectureNotes: [
      { label: 'Commerce', detail: 'Stripe checkout sessions synced with PostgreSQL order records.' },
      { label: 'Catalog Sync', detail: 'Spotify API integration for artist profiles and releases.' },
    ],
    liveLinks: [{ label: 'Live Site', url: 'https://1njamaicamusic.vercel.app/' }],
  },
  {
    id: 'jurvexis',
    index: '02',
    title: 'Jurvexis',
    subtitle: 'Legal SaaS Marketing & Automation Website',
    category: 'SaaS',
    role: 'Frontend & SEO Engineer',
    timeframe: '2025',
    shortDescription:
      'Responsive legal practice SaaS marketing site with Sanity CMS editorial workflows and Zoho-to-Stripe QA automation.',
    summary:
      'Built responsive marketing pages for legal practice management software covering product features, pricing, blogs, legal resources, and demo request forms.',
    highlights: [
      'Configured Sanity CMS content workflows for blogs, product features, and legal resource libraries.',
      'Implemented Open Graph meta tags and XML sitemap indexing for clean search visibility.',
      'Executed QA verification for Zoho Marketing Automation syncing Stripe plan lifecycle events.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Tailwind CSS', 'Vercel'],
    architectureNotes: [
      { label: 'Publishing', detail: 'Structured Sanity CMS schemas powering rapid content updates.' },
      { label: 'Automation', detail: 'Verified Stripe plan event sync into Zoho marketing lists.' },
    ],
    liveLinks: [{ label: 'Live Site', url: 'https://jurvexis.com/' }],
  },
  {
    id: 'expert-physio',
    index: '03',
    title: 'Expert Physiotherapy',
    subtitle: 'Clinic Website & Appointment Platform',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    timeframe: '2025',
    shortDescription:
      'Online patient scheduling platform paired with a secure clinic dashboard and automated booking confirmations.',
    summary:
      'Developed an online patient booking platform with a secure admin dashboard to view, confirm, reschedule, or cancel appointments.',
    highlights: [
      'Connected public booking flows directly to Supabase/PostgreSQL with clean validation states.',
      'Built a secure clinic admin panel to confirm, reschedule, or cancel patient appointments.',
      'Automated email notification confirmations on booking submission and status changes.',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Netlify'],
    architectureNotes: [
      { label: 'Scheduling', detail: 'Real-time appointment state transitions persisted in Supabase.' },
      { label: 'Notifications', detail: 'Automated email confirmations dispatched per booking event.' },
    ],
    liveLinks: [{ label: 'Live Site', url: 'https://drshoaibliaqatpt.vercel.app/' }],
  },
  {
    id: 'nets-unlimited',
    index: '04',
    title: 'Nets Unlimited & Golf Nets Unlimited',
    subtitle: 'Corporate Service Websites',
    category: 'Web & SEO',
    role: 'Web Developer & Technical SEO',
    timeframe: '2025',
    shortDescription:
      'Service websites, project galleries, 8+ blog posts, quote request pipelines, and complete GTM/GA4/llms.txt SEO setup.',
    summary:
      'Built independent service pages, project galleries, a Blogs module (8+ published posts), and contact/quote request forms with automated email notifications.',
    highlights: [
      'Shipped dedicated service pages, curated project galleries, and a blog module with 8+ published posts.',
      'Built quote and contact request pipelines with automated email notification delivery.',
      'Configured GTM, GA4, Google Search Console, llms.txt, and optimized image loading for on-page SEO.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Tailwind CSS', 'Vercel'],
    architectureNotes: [
      { label: 'Analytics', detail: 'Full GTM, GA4, and Search Console instrumentation.' },
      { label: 'AI Readiness', detail: 'Structured llms.txt and image optimization for fast LCP.' },
    ],
    liveLinks: [
      { label: 'Nets Unlimited', url: 'https://netsunlimited.com/' },
      { label: 'Golf Nets Unlimited', url: 'https://golfnetsunlimited.com/' },
    ],
  },
];

export const EDUCATION = {
  degree: 'BS in Computer Science',
  institution: 'University of Okara',
  period: '2021 – 2025',
  cgpa: '3.44 / 4.00',
  highlights: [
    'Focused coursework in Software Engineering, Data Structures, Databases, and Web Technologies.',
    'Applied academic foundations directly into full-stack production work and SaaS delivery.',
  ],
} as const;

export const LANGUAGES = [
  { name: 'English', proficiency: 'Professional' },
  { name: 'Urdu', proficiency: 'Native' },
] as const;
