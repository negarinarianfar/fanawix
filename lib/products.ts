export type ProductStatus = 'prototype' | 'in-development' | 'internal-testing';

export const productStatusLabels: Record<ProductStatus, string> = {
  prototype: 'Prototype',
  'in-development': 'In Development',
  'internal-testing': 'Internal Testing',
};

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ProductConcept = {
  src: string;
  alt: string;
  caption?: string;
};

export type Product = {
  slug: string;
  name: string;
  logo?: ProductImage;
  tagline?: string;
  description?: string;
  overview?: string;
  category?: string;
  audience?: string;
  problem?: string;
  features?: readonly string[];
  stack?: readonly string[];
  conceptVisual?: ProductConcept;
  gallery?: readonly ProductImage[];
  status?: ProductStatus;
  publicUrl?: string;
};

export const products: readonly Product[] = [
  {
    slug: 'faneg',
    name: 'Faneg',
    logo: { src: '/products/faneg/logo.png', alt: 'Faneg', width: 192, height: 192 },
    tagline: 'Private money. Shared life.',
    gallery: [{
      src: '/products/faneg/overview.webp',
      alt: 'Faneg dashboard showing spending, shared balance, and budget cards for a fictional household.',
      caption: 'Local dashboard with a fictional account.',
      width: 1440,
      height: 900,
    }, {
      src: '/products/faneg/overview-mobile.webp',
      alt: 'Faneg mobile dashboard with its bottom navigation and spending summary.',
      caption: 'Mobile dashboard with a fictional account.',
      width: 390,
      height: 844,
    }, {
      src: '/products/faneg/login.webp',
      alt: 'Faneg sign-in page with email and password fields.',
      caption: 'Faneg — Sign-in experience',
      width: 1949,
      height: 1083,
    }],
    description: 'Personal & Shared Finance',
    category: 'Finance',
    overview: 'Faneg gives people a private space for personal spending and a shared space for household expenses.',
    audience: 'Individuals and households that manage both personal and shared expenses.',
    problem: 'Tracking personal spending and settling shared bills can require separate records and manual calculations.',
    features: [
      'Personal income and budgets',
      'Household expense tracking with equal or custom splits',
      'Repayment tracking and private receipt storage',
      'Expense reports and data exports',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL'],
    status: 'internal-testing',
  },
  {
    slug: '3nfar',
    name: '3nfar',
    description: 'Digital workspace for business administration',
    category: 'Business workspace',
    overview: '3nfar brings clients, projects, tasks, documents, and calendars together in a workspace for day-to-day business administration.',
  },
  {
    slug: 'artaki',
    name: 'Artaki',
    description: 'AI-assisted combat sports video analysis',
    logo: { src: '/products/artaki/logo.webp', alt: 'Artaki', width: 128, height: 92 },
    gallery: [{
      src: '/products/artaki/sign-in.webp',
      alt: 'Artaki sign-in screen with empty fields and teal branding.',
      caption: 'Artaki sign-in interface from an internal QA capture.',
      width: 1280,
      height: 720,
    }],
    category: 'Sports video',
    overview: 'Artaki is an early-stage software project for reviewing combat sports footage.',
    audience: 'Combat sports coaches.',
    features: ['Video playback with a review timeline', 'Manual event tagging and coach review'],
    status: 'in-development',
  },
  {
    slug: 'sprechclub',
    name: 'SprechClub',
    description: 'Collaborative language learning',
    tagline: 'A little practice. A little closer.',
    gallery: [{
      src: '/products/sprechclub/dashboard.webp',
      alt: 'SprechClub dashboard with a German learning journey, goals, and upcoming sessions.',
      caption: 'Local dashboard with a fictional member and no club activity.',
      width: 1440,
      height: 900,
    }, {
      src: '/products/sprechclub/dashboard-mobile.webp',
      alt: 'SprechClub mobile dashboard with its compact navigation and practice summary.',
      caption: 'Mobile dashboard with a fictional member.',
      width: 390,
      height: 844,
    }],
    category: 'Language learning',
    overview: 'SprechClub is a private workspace for a German speaking club to plan sessions, share learning materials, and track practice.',
    audience: 'German learners who practice together in a speaking club.',
    problem: 'A speaking club needs a shared place to coordinate sessions and keep learning materials and practice records accessible.',
    features: [
      'Shared learning packs and session agendas',
      'Proposed meeting times and member voting',
      'Personal goals and practice logs',
    ],
    stack: ['React', 'TypeScript', 'Cloudflare D1'],
    status: 'in-development',
  },
  {
    slug: 'arimind-academy',
    name: 'Arimind Academy',
    description: 'Digital learning platform',
    tagline: 'Learn · Build · Lead',
    gallery: [{
      src: '/products/arimind-academy/dashboard.webp',
      alt: 'Arimind Academy prototype dashboard with Persian navigation, study progress, and course cards.',
      caption: 'Local HTML prototype with fresh browser storage.',
      width: 1440,
      height: 818,
    }, {
      src: '/products/arimind-academy/dashboard-mobile.webp',
      alt: 'Arimind Academy prototype dashboard with course and progress cards stacked for mobile.',
      caption: 'Mobile view of the local HTML prototype.',
      width: 390,
      height: 716,
    }],
    category: 'Education',
    overview: 'Arimind Academy brings curricula, lessons, and study progress into an independent learning portal.',
    features: ['Course and lesson browsing', 'Separate study and practice progress tracking', 'Gradebook view'],
    stack: ['Next.js', 'React', 'TypeScript'],
    status: 'prototype',
  },
  {
    slug: 'daymark',
    name: 'Daymark',
    description: 'Personal productivity and task management',
  },
  {
    slug: 'smartlanding-ai',
    name: 'SmartLanding AI',
    description: 'Landing page analysis',
    gallery: [{
      src: '/products/smartlanding-ai/analyzer.webp',
      alt: 'SmartLanding AI analyzer with a website URL field and analysis controls.',
      caption: 'Local Streamlit interface. The current analyzer uses rule-based checks.',
      width: 1440,
      height: 842,
    }, {
      src: '/products/smartlanding-ai/analysis-results.webp',
      alt: 'SmartLanding AI results displaying heuristic overall, SEO, UX, and accessibility scores.',
      caption: 'Rule-based results for a fictional website served locally.',
      width: 1440,
      height: 237,
    }],
    category: 'Website analysis',
    overview: 'SmartLanding AI inspects a page’s HTML and uses rule-based checks to flag issues in its structure and content.',
    audience: 'People reviewing or maintaining landing pages.',
    problem: 'Checking headings, metadata, calls to action, and image text by hand takes time across multiple pages.',
    features: [
      'Page title, metadata, and heading checks',
      'Call-to-action keyword detection and image alt text checks',
      'Rule-based scoring, suggestions, and downloadable text reports',
    ],
    stack: ['Python', 'Streamlit', 'Beautiful Soup'],
    status: 'prototype',
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
