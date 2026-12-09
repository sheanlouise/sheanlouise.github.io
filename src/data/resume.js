// All site content lives here — edit this file to update the CV.

// Years of experience are counted from this year, in the visitor's browser,
// so the number goes up on its own every January without a rebuild.
export const careerStartYear = 2017;
export const yearsExperience = new Date().getFullYear() - careerStartYear;

// Sites listed under each industry in the WordPress portfolio.
// Names containing "dev" (staging/dev copies) have the "dev" part stripped on display.
export const wordpress = {
  sectors: [
    {
      name: 'Retail & e-commerce',
      sites: [
        'Mowers Galore',
        'Just Cushions',
        'Cushy',
        'Furniture Court',
        'Prestige Pianos & Organs',
        'Piano Hire Australia',
        'EZIKIT Kitchens',
        'Lard Ass Butter',
        'Robo House',
      ],
    },
    {
      name: 'Trades & transport',
      sites: [
        'Icon Transport Solutions',
        'Best Exhaust',
        'Heads Tractor Spares',
        'Western Sydney Trailer for Hire',
        'BuildStrong',
        'JB Roofing',
        'Ago Projects',
      ],
    },
    {
      name: 'Health & science',
      sites: ['Biocellix', 'Epsilon Pharma', 'PharmEquip', 'BioStat Nexus', 'Kesta Fleming EFT'],
    },
    {
      name: 'Professional services',
      sites: [
        'Elsum Family Law',
        'Des Allen',
        'Financfy',
        'Lean Process Co.',
        'MakeWay Migration',
        'Meta Management',
        'Datalink Technologies',
        'Securiq',
        'Xperto',
        'Titros',
        'Loop Web Design',
      ],
    },
    {
      name: 'Education & media',
      sites: [
        'Evo Academics',
        'Australian Institute of International Affairs',
        'My Life FM',
        'Ultra106five',
        'Explore Grow Go',
        'TF Online',
      ],
    },
  ],
};

// Total sites across all industries, rounded down to the nearest 5 (38 sites shows as 35 plus).
// Updates on its own when sites are added to the lists above.
export const wordpressSiteCount = wordpress.sectors.reduce((n, s) => n + s.sites.length, 0);
export const wordpressSitesLabel = `${Math.floor(wordpressSiteCount / 5) * 5}+`;
wordpress.summary = `Built and maintained ${wordpressSitesLabel} WordPress sites for Australian and overseas clients.`;

export const profile = {
  firstName: 'Shean Louise',
  lastName: 'Margallo',
  role: 'Web Developer',
  // Big headline on the home card. The second line is drawn in the accent colour.
  headline: ['Websites for clients.', 'Apps of my own.'],
  intro:
    `${yearsExperience}+ years building WordPress, Laravel and React sites for clients in Australia and the Philippines, ` +
    'and shipping my own products on the side.',
  // Shown as live clocks, so clients can see the time where I am and in Sydney.
  timezones: [
    { city: 'Bukidnon', zone: 'Asia/Manila' },
    { city: 'Sydney', zone: 'Australia/Sydney' },
  ],
  stack: 'Laravel · React · WordPress',
  location: 'Manolo Fortich, Bukidnon, Philippines · Open to remote',
  email: 'sheanlouisemargallo@gmail.com',
  phone: '+63 921 573 3164',
  summary:
    `Web developer with ${yearsExperience}+ years building and maintaining websites and web apps for clients in Australia, ` +
    `the Philippines and overseas. I have built and maintained ${wordpressSitesLabel} WordPress sites, and work across Laravel, ` +
    'React.js, CodeIgniter and WordPress, from front-end builds and backend development to deployment and ' +
    'third-party integrations. I also build full-stack React + Supabase products.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mr20030101', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shean-louise-margallo-79a6291a6/', icon: 'linkedin' },
  ],
};

export const experience = [
  {
    role: 'Web Developer',
    company: 'Loop Web Design',
    place: 'Hobart, Australia · Remote',
    period: '2026',
    points: [
      'Build and maintain WordPress sites for Australian clients.',
      'Built the Mowers Galore WooCommerce store and its automatic product import.',
      'Built a custom WordPress plugin for Zip (buy-now-pay-later) landing pages.',
    ],
    tags: ['WordPress', 'WooCommerce', 'Custom plugins', 'Zip', 'Product imports'],
  },
  {
    role: 'Web Developer',
    company: 'Next Click Partners',
    place: '',
    period: 'Apr 2024 – Nov 2026',
    points: [
      'Built a front-end website with Laravel.',
      'Set up WordPress sites and third-party integrations.',
    ],
    tags: ['Laravel', 'WordPress', 'Integrations'],
  },
  {
    role: 'Web Developer',
    company: 'Logicbase Interactive',
    place: '',
    period: 'Dec 2022 – Apr 2024',
    points: ['Developed and managed websites for external clients.'],
    tags: [],
  },
  {
    role: 'Software Engineer',
    company: 'Fligno PH',
    place: '',
    period: 'Aug 2020 – 2022',
    points: [
      'Built applications with React.js and Laravel, and maintained CodeIgniter apps.',
      'Developed and managed client websites, handling WordPress front end and back end.',
      'Deployed sites across multiple web servers.',
    ],
    tags: ['React.js', 'Laravel', 'CodeIgniter', 'WordPress'],
  },
  {
    role: 'Web Developer',
    company: 'jmwebvision IT Solutions',
    place: '',
    period: 'May 2017 – Jul 2020',
    points: [
      'Developed Laravel applications.',
      'Designed and managed a website for an overseas client.',
      'Produced multimedia design work.',
    ],
    tags: ['Laravel', 'Multimedia design'],
  },
];

// Scrolling strip of tools on the home card. Icons are matched by name in Hero.jsx.
export const tools = [
  'Claude Code',
  'VS Code',
  'Laravel',
  'React',
  'WordPress',
  'WooCommerce',
  'PHP',
  'Supabase',
  'Cloudflare',
  'Vite',
  'Tailwind CSS',
  'TypeScript',
  'GitHub',
  'Fedora',
];

// image: screenshot in src/assets/projects/<image>.webp; accent: the app's own brand colour.
export const projects = [
  {
    name: 'Kahon',
    description:
      'Asana-style team task manager with projects, sections, assignees, priorities, comments, list and board views, and live updates.',
    stack: ['React', 'Supabase', 'Cloudflare Workers'],
    url: 'https://kahon.greyowlstracker.space',
    image: 'kahon',
    accent: '#3b5bdb',
  },
  {
    name: 'Grey Owls Tracker',
    description:
      'Team operations tracker for leads and contributors: attendance with photo check-in, audits, shared resources and a browser extension.',
    stack: ['React', 'TypeScript', 'Supabase', 'Cloudflare'],
    url: 'https://greyowlstracker.space',
    image: 'greyowls',
    accent: '#b3261e',
  },
  {
    name: 'Tihap',
    description:
      'Capital and lending app for a savings group: members, yearly capital, one-month loans, a fund ledger and year-end shares, with invite-only accounts.',
    stack: ['React', 'TypeScript', 'Supabase', 'Cloudflare Workers'],
    url: 'https://tihap.greyowlstracker.space',
    image: 'tihap',
    accent: '#1b6e3e',
  },
  {
    name: 'Posora',
    description:
      'Offline-first, multi-store point of sale for retail. Tills keep selling without internet and sync when back online, with roles for admins, staff and cashiers, and Android and iOS apps.',
    stack: ['React', 'Vite', 'Supabase', 'Capacitor'],
    url: 'https://posora.greyowlstracker.space',
    image: 'posora',
    accent: '#b42318',
  },
];

export const skills = [
  { group: 'Front end', items: ['React.js', 'Vite', 'HTML', 'CSS', 'JavaScript'] },
  { group: 'Back end', items: ['PHP', 'Laravel', 'CodeIgniter', 'Supabase', 'Cloudflare Workers'] },
  {
    group: 'CMS & e-commerce',
    items: ['WordPress themes', 'Custom WordPress plugins', 'WooCommerce', 'Shopify'],
  },
  {
    group: 'Hosting & deployment',
    items: ['AWS', 'DigitalOcean', 'ServerPilot', 'SiteGround', 'GoDaddy', 'Vercel', 'Cloudflare Pages'],
  },
  { group: 'Version control', items: ['Git', 'GitHub', 'GitLab', 'Bitbucket'] },
  {
    group: 'Integrations & other',
    items: ['Third-party APIs', 'Zip buy-now-pay-later', 'Automated product imports', 'Mobile app development', 'Multimedia design'],
  },
];

export const education = [
  {
    school: 'Northern Bukidnon Community College',
    degree: 'Bachelor of Science in Information Technology',
    period: '2014 – 2017',
  },
];

export const interests = [
  {
    title: 'AI-assisted development',
    text: 'Building workflows with Claude Code and MCP servers that handle the repetitive parts of web work.',
    icon: 'ai',
  },
  {
    title: 'Building my own products',
    text: 'Taking my own ideas from first sketch to launch: Kahon, Grey Owls Tracker, Tihap and Posora.',
    icon: 'rocket',
  },
  {
    title: 'Linux & tooling',
    text: 'Running Fedora day to day, and writing small scripts and tools to make my setup work the way I want.',
    icon: 'terminal',
  },
  {
    title: 'Fast websites',
    text: 'Chasing better PageSpeed and Core Web Vitals scores on the sites I build.',
    icon: 'gauge',
  },
];
