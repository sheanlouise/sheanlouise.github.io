// All site content lives here — edit this file to update the CV.

export const profile = {
  firstName: 'Shean Louise',
  lastName: 'Margallo',
  role: 'Web Developer',
  location: 'Bukidnon, Philippines · Remote',
  email: 'louisefreelancer@gmail.com',
  summary:
    'Web developer with nearly a decade of experience building WordPress, Laravel and e-commerce sites. ' +
    'Today I work remotely with Loop Web Design, an Australian agency, building custom WordPress themes ' +
    'and tuning sites for speed. I care about clean code, fast pages and tools that make the work smoother.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/sheanlouise', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shean-louise-margallo-79a6291a6/', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://web.facebook.com/louiiiiisee', icon: 'facebook' },
  ],
};

export const experience = [
  {
    role: 'Web Developer',
    company: 'Loop Web Design',
    place: 'Australia · Remote',
    period: 'Present',
    points: [
      'Build and maintain custom WordPress themes on a Tailwind CSS starter theme, with ACF Pro flexible-content sections so clients can manage their own page layouts.',
      'Tune client sites for performance against PageSpeed Insights and Core Web Vitals (LCP, CLS, TBT): critical CSS, asset loading and SiteGround Speed Optimizer.',
      'Turn Figma designs into production pages, and build forms and integrations with Gravity Forms.',
      'Use AI-assisted workflows with Claude Code and MCP servers to manage WordPress content and ACF fields.',
    ],
    tags: ['WordPress', 'Tailwind CSS', 'ACF Pro', 'Gravity Forms', 'PHP', 'Performance'],
  },
  {
    role: 'Senior Web Developer',
    company: 'jmwebvision IT Solutions',
    place: 'Philippines',
    period: 'Apr 2017 – Jul 2020',
    points: [
      'Lead developer for corporate, personal and e-commerce websites.',
      'Delivered projects on WordPress, WooCommerce and Laravel, from build through launch and ongoing support.',
    ],
    tags: ['WordPress', 'WooCommerce', 'Laravel', 'PHP', 'JavaScript'],
  },
  {
    role: 'Web Development Intern',
    company: 'jmwebvision IT Solutions',
    place: 'Philippines',
    period: 'Nov 2016 – Feb 2017',
    points: ['Joined the development team while finishing my IT degree, and stayed on as a full-time developer.'],
    tags: [],
  },
];

export const education = [
  {
    school: 'Northern Bukidnon Community College',
    degree: 'Bachelor of Science in Information Technology',
    period: 'Jun 2013 – Mar 2017',
  },
  {
    school: 'Sto. Rosario Sapang Palay College',
    degree: 'Bachelor of Science in Computer Science (one semester)',
    period: '2012 – 2013',
  },
];

export const skills = [
  {
    group: 'Languages & frameworks',
    items: ['PHP', 'Laravel', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'Tailwind CSS', 'jQuery'],
  },
  {
    group: 'CMS & e-commerce',
    items: ['WordPress custom themes', 'ACF Pro', 'Gravity Forms', 'WooCommerce', 'Shopify', 'Joomla'],
  },
  {
    group: 'Performance & quality',
    items: ['PageSpeed / Lighthouse', 'Core Web Vitals', 'Critical CSS', 'Accessibility', 'Cross-browser testing', 'Responsive, mobile-first design'],
  },
  {
    group: 'Tools & workflow',
    items: ['Git & GitHub', 'Composer', 'npm', 'Linux', 'Figma', 'Canva', 'Asana', 'Claude Code & MCP', 'SiteGround', 'Agile teams'],
  },
];

export const portfolio = [
  'storme.app',
  '365dentaltraining.com',
  'bukidnon.shop',
  'astigtxt.biz',
  'solimark.com.ph',
  'j3solutions.com.ph',
  'poolpoppits.com.au',
  'thewhiskyclub.com.au',
  'scratchmenot.com',
  'jmwebvision.com',
  '2vdesigns.com/scandinavianprofiles/order-profile',
];

export const interests = [
  { title: 'Pottery', text: 'I make and sell clay pots. It started as a way to help support my family and became a craft I love.' },
  { title: 'Web comics', text: 'Reading is how I unwind, especially web comics, where the art brings the story to life.' },
  { title: 'Guitar', text: 'Playing guitar keeps me away from screens for a while.' },
  { title: 'Games & films', text: 'Online games to de-stress, and movies from every genre.' },
];
