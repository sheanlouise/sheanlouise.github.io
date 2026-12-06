// All site content lives here — edit this file to update the CV.

export const profile = {
  firstName: 'Shean Louise',
  lastName: 'Margallo',
  role: 'Web Developer',
  stack: 'Laravel · React · WordPress',
  location: 'Manolo Fortich, Bukidnon, Philippines · Open to remote',
  email: 'sheanlouisemargallo@gmail.com',
  phone: '+63 921 573 3164',
  summary:
    'Web developer with 9+ years building and maintaining websites and web apps for clients in Australia, ' +
    'the Philippines and overseas. I have built and maintained 35+ WordPress sites, and work across Laravel, ' +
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

export const projects = [
  {
    name: 'Kahon',
    description:
      'Asana-style team task manager with projects, sections, assignees, priorities, comments, list and board views, and live updates.',
    stack: ['React', 'Supabase', 'Cloudflare Workers'],
    url: 'https://kahon.greyowlstracker.space',
  },
  {
    name: 'Grey Owls Tracker',
    description: 'Software and data product.',
    stack: ['Vite', 'React', 'Cloudflare Pages'],
    url: 'https://greyowlstracker.space',
  },
  {
    name: 'Posora',
    description: 'Point-of-sale and retail system with a mobile app.',
    stack: ['Mobile app'],
    status: 'In development',
  },
];

// Sites listed under each industry in the WordPress portfolio.
// Names containing "dev" (staging/dev copies) have the "dev" part stripped on display.
export const wordpress = {
  summary: 'Built and maintained 35+ WordPress sites for Australian and overseas clients.',
  sectors: [
    {
      name: 'Retail & e-commerce',
      sites: ['Mowers Galore', 'Just Cushions', 'Cushy', 'The Glasshouse Company', 'Plastics2U', 'The Whisky Club', 'Pool Poppits'],
    },
    {
      name: 'Trades & transport',
      sites: ['Icon Transport Solutions', 'Best Exhaust', 'Adams Engineering', 'MOCA Construction'],
    },
    {
      name: 'Health & science',
      sites: ['Dartnells Pharmacy', 'Biocellix', 'Epsilon'],
    },
    {
      name: 'Professional services',
      sites: ['Yield Financial', 'Force IT', 'J3 Trainers & Consultants', 'jmwebvision'],
    },
    {
      name: 'Education & media',
      sites: ['365 Dental Training', 'Sushi@ School'],
    },
  ],
};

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
    text: 'Taking my own ideas from first sketch to launch: Kahon, Grey Owls Tracker and Posora.',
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
