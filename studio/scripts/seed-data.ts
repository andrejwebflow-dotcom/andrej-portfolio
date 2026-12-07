/**
 * All site copy, taken verbatim from docs/design/prototype.html.
 * Used once by seed.ts to fill an empty dataset. After that, Sanity is the
 * source of truth: edit content in the Studio, not here.
 */

export const techItems = [
  // In marquee order.
  { id: 'webflow', name: 'Webflow', category: 'platform', showInStack: true },
  { id: 'astro', name: 'Astro', category: 'framework', showInStack: true },
  { id: 'sanity', name: 'Sanity', category: 'platform', showInStack: true },
  { id: 'nextjs', name: 'Next.js', category: 'framework', showInStack: true },
  { id: 'typescript', name: 'TypeScript', category: 'language', showInStack: true },
  { id: 'supabase', name: 'Supabase', category: 'backend', showInStack: true },
  { id: 'gsap', name: 'GSAP', category: 'library', showInStack: true },
  { id: 'client-first', name: 'Client-First', category: 'framework', showInStack: true },
  { id: 'lumos', name: 'Lumos', category: 'framework', showInStack: true },
  { id: 'figma', name: 'Figma', category: 'design', showInStack: true },
  { id: 'javascript', name: 'JavaScript', category: 'language', showInStack: true },
  { id: 'html-css', name: 'HTML & CSS', category: 'language', showInStack: true },
  { id: 'claude', name: 'Claude', category: 'ai', showInStack: true },
  { id: 'mcp', name: 'MCP', category: 'ai', showInStack: true },
  // Used on project cards only.
  { id: 'tailwind', name: 'Tailwind CSS', category: 'framework', showInStack: false },
] as const;

export type TechId = (typeof techItems)[number]['id'];

export const siteSettings = {
  name: 'Andrej Jović',
  roleLine: 'Frontend developer at Veza Digital',
  roleStack: 'Webflow, Astro, Sanity',
  email: 'andrej.webflow@gmail.com',
  socialLinks: [
    { platform: 'linkedin', url: 'https://www.linkedin.com/in/andrej-jovic/' },
    { platform: 'github', url: 'https://github.com/andrejwebflow-dotcom' },
  ],
  lastUpdated: '2026-12-01',
  availability: { status: 'openToRoles', label: 'Open to new roles', show: true },
  education: {
    program: 'Programming and Software Engineering',
    institution: 'Pan-European University Apeiron, Banja Luka',
    status: 'Final thesis in progress.',
  },
  seo: {
    metaTitle: 'Andrej Jović | Frontend developer',
    metaDescription:
      'Frontend developer from Banja Luka building fast Webflow and Astro sites that content teams can run.',
  },
};

export const home = {
  hero: {
    headline: 'Fast websites your team can actually run.',
    subheadline: 'No developer needed for every text change. Just clean builds that load fast and get found.',
    fieldLabel: 'Subheadline',
    statusDraft: 'Draft',
    statusEditing: 'Editing',
    statusPublished: 'Published just now',
    primaryCta: { label: 'Get in touch', target: '#contact' },
    secondaryCta: { label: 'Download CV', target: 'cv' },
  },
  sections: [
    {
      key: 'work',
      heading: 'Selected work',
      intro: 'What each project needed, what I built, and what changed after launch.',
    },
    { key: 'expertise', heading: 'What I do', intro: 'The work teams usually bring me in for.' },
    { key: 'tools', heading: 'Tools I work with' },
    { key: 'experience', heading: 'Experience' },
    { key: 'about', heading: 'About' },
    {
      key: 'faq',
      heading: 'Working together',
      intro: 'For agencies and teams looking for a developer, and for anyone with a project.',
    },
    { key: 'contact', heading: 'Have a role or a project in mind?' },
  ],
};

export const about = {
  lead: "I'm Andrej, a frontend developer from Banja Luka. Most of my work sits between design, development and content: turning a Figma file into something a content team can run.",
  body: [
    'At Veza Digital I work alongside designers, SEO strategists and copywriters. I flag problems in a design before they reach the build, ask what will change often before deciding what goes into the CMS, and leave notes so the next developer can pick up where I stopped.',
  ],
  photo: {
    file: 'andrej-portrait.webp',
    alt: 'Portrait of Andrej Jović',
    // Matches the prototype's object-position: center 25%.
    hotspot: { x: 0.5, y: 0.4, width: 0.6, height: 0.6 },
  },
  facts: [
    'Based in Banja Luka, Bosnia and Herzegovina',
    'Building for the web since 2022',
    'Works remotely, in English',
  ],
};

interface SeedProject {
  id: string;
  title: string;
  brief: string;
  built: string;
  stack: TechId[];
  coverImage?: { file: string; alt: string; hotspot: { x: number; y: number; width: number; height: number } };
  links: { label: string; url: string }[];
  note?: string;
}

export const projects: SeedProject[] = [
  {
    id: 'made-by-libra',
    title: 'Made by Libra',
    brief: 'A leather atelier selling to three very different buyers: gift shoppers, companies and hotels.',
    built:
      'One Webflow site with a clear path for each buyer, in English and Serbian, that the owner updates on her own.',
    stack: ['webflow', 'gsap'],
    coverImage: {
      file: 'libra-home.webp',
      alt: 'Made by Libra homepage: a leather travel bag on a hotel bed with the headline Bespoke Leather Beauty',
      hotspot: { x: 0.5, y: 0.5, width: 0.6, height: 0.6 },
    },
    links: [{ label: 'Visit the live site', url: 'https://madebylibra.com' }],
  },
  {
    id: 'ordinacija',
    title: 'Ordinacija',
    brief:
      'My final thesis: a web app for a private polyclinic, where patients book their own appointments and staff run schedules, exam reports and invoices.',
    built:
      'Four roles with access rules enforced in the database itself, and double booking blocked at the database level. Backed by 429 SQL checks. Built with Claude Code from my own spec, every step reviewed and tested.',
    stack: ['nextjs', 'typescript', 'supabase', 'tailwind'],
    coverImage: {
      file: 'ordinacija-booking.webp',
      alt: 'Ordinacija booking screen: picking a day and a free 15-minute slot for a check-up with a doctor',
      // Matches the prototype's object-position: left top.
      hotspot: { x: 0.3, y: 0.3, width: 0.6, height: 0.6 },
    },
    links: [{ label: 'Open the demo', url: 'https://ordinacija-rho.vercel.app' }],
    note: 'Code available on request',
  },
  {
    id: 'this-portfolio',
    title: 'This portfolio',
    brief: 'Replace an outdated Webflow portfolio with a site that is faster, cheaper to host and easy to update.',
    built: 'An Astro site on a Sanity content model, with the decisions and setup written up in a public repo.',
    stack: ['astro', 'sanity', 'claude'],
    coverImage: {
      file: 'this-portfolio.webp',
      alt: 'The live portfolio hero next to the Sanity Studio Site settings, where the role line shown in the hero is edited',
      hotspot: { x: 0.5, y: 0.5, width: 0.6, height: 0.6 },
    },
    links: [{ label: 'View the repository', url: 'https://github.com/andrejwebflow-dotcom/andrej-portfolio' }],
  },
];

export const expertise = [
  {
    id: 'cms-architecture',
    title: 'CMS architecture',
    description: 'Collections, references and fields planned so content teams can publish without breaking the layout.',
    subskills: ['Webflow CMS', 'Sanity', 'content modeling'],
  },
  {
    id: 'design-to-production',
    title: 'Design to production',
    description:
      'Figma files turned into responsive, accessible builds, including the interactions the designer actually asked for.',
    subskills: ['Webflow', 'Astro', 'GSAP', 'custom code'],
  },
  {
    id: 'technical-seo',
    title: 'Technical SEO and AEO',
    description:
      'Semantic HTML, structured data and clean migrations, so sites rank in search and get cited by AI assistants.',
    subskills: ['JSON-LD', '301 redirects', 'Core Web Vitals'],
  },
  {
    id: 'ai-workflow',
    title: 'AI-assisted workflow',
    description:
      'Claude and MCP take over CMS setup and repetitive build work, so more of my time goes into accessibility, interactions and mobile edge cases.',
    subskills: ['Claude', 'MCP', 'Webflow API'],
  },
];

export const experience = [
  {
    id: 'veza-digital',
    organization: 'Veza Digital',
    organizationUrl: 'https://www.vezadigital.com',
    role: 'Webflow Developer',
    startYear: 2025,
    endYear: null,
    description:
      'Worked on 30+ client projects at a Webflow Premium Partner agency serving B2B SaaS and enterprise teams: new builds from Figma, takeovers and maintenance of existing sites, custom code, and WordPress to Webflow migrations.',
  },
  {
    id: 'craftflow',
    organization: 'CraftFlow',
    role: 'Web Developer',
    startYear: 2024,
    endYear: 2025,
    description: "Built and launched the agency's own website in Webflow and worked on the team's internal projects.",
  },
  {
    id: 'independent',
    role: 'Independent projects',
    startYear: 2022,
    endYear: 2024,
    description: 'Learning by building: Webflow sites and frontend experiments.',
  },
];

export const faqs = [
  {
    id: 'full-time-role',
    question: 'Are you open to a full-time role?',
    answer:
      "Yes. I'm looking for a frontend or Webflow developer role, ideally at an agency that builds marketing sites for SaaS and enterprise teams. Remote works best for me.",
  },
  {
    id: 'working-with-teams',
    question: 'How do you work with designers and developers?',
    answer:
      "I go through the Figma file before building and raise anything that will break on mobile or in the CMS. Day to day I'm used to async work in Slack and ClickUp, daily updates and clear handovers.",
  },
  {
    id: 'takeovers',
    question: 'Can you take over an existing Webflow build?',
    answer:
      "Yes, a lot of my agency work is exactly that: auditing someone else's build, cleaning up classes and CMS structure, and shipping new features without breaking what already works.",
  },
  {
    id: 'freelance',
    question: 'Do you take freelance projects?',
    answer:
      "Yes, alongside my main role. Send me a Figma file, a brief or an existing site, and I'll reply with a scope and a fixed quote.",
  },
];
