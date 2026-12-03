/**
 * Temporary page content, copied verbatim from docs/design/prototype.html.
 * Shapes mirror the Sanity schemas (home, about, project, experience,
 * expertise, techItem, faq) so phase 3 only swaps the data source.
 */
import type { ImageMetadata } from 'astro';
import libraHome from '../assets/images/libra-home.webp';
import ordinacijaBooking from '../assets/images/ordinacija-booking.webp';
import portrait from '../assets/images/andrej-portrait.webp';

export interface Cta {
  label: string;
  target: string;
}

export interface SectionCopy {
  heading: string;
  intro?: string;
}

export const hero = {
  headline: 'Fast websites your team can actually run.',
  subheadline: 'No developer needed for every text change. Just clean builds that load fast and get found.',
  fieldLabel: 'Subheadline',
  statusDraft: 'Draft',
  statusEditing: 'Editing',
  statusPublished: 'Published just now',
  primaryCta: { label: 'Get in touch', target: '#contact' } satisfies Cta,
  secondaryCta: { label: 'Download CV', target: 'cv' } satisfies Cta,
};

export const sections = {
  work: {
    heading: 'Selected work',
    intro: 'What each project needed, what I built, and what changed after launch.',
  },
  expertise: { heading: 'What I do', intro: 'The work teams usually bring me in for.' },
  experience: { heading: 'Experience' },
  about: { heading: 'About' },
  faq: {
    heading: 'Working together',
    intro: 'For agencies and teams looking for a developer, and for anyone with a project.',
  },
  contact: { heading: 'Have a role or a project in mind?' },
} satisfies Record<string, SectionCopy>;

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
  /** Background behind the image (visible while it loads). */
  background: string;
  /** CSS object-position. */
  position: string;
}

export interface Project {
  title: string;
  brief: string;
  built: string;
  stack: string[];
  coverImage: ProjectImage | null;
  /** Shown instead of the image while there is none. */
  placeholder?: string;
  links: { label: string; url: string }[];
  note?: string;
}

export const projects: Project[] = [
  {
    title: 'Made by Libra',
    brief: 'A leather atelier selling to three very different buyers: gift shoppers, companies and hotels.',
    built:
      'One Webflow site with a clear path for each buyer, in English and Serbian, that the owner updates on her own.',
    stack: ['Webflow', 'GSAP'],
    coverImage: {
      src: libraHome,
      alt: 'Made by Libra homepage: a leather travel bag on a hotel bed with the headline Bespoke Leather Beauty',
      background: 'var(--surface)',
      position: 'center',
    },
    links: [{ label: 'Visit the live site', url: 'https://madebylibra.com' }],
  },
  {
    title: 'Ordinacija',
    brief:
      'My final thesis: a web app for a private polyclinic, where patients book their own appointments and staff run schedules, exam reports and invoices.',
    built:
      'Four roles with access rules enforced in the database itself, and double booking blocked at the database level. Backed by 429 SQL checks. Built with Claude Code from my own spec, every step reviewed and tested.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    coverImage: {
      src: ordinacijaBooking,
      alt: 'Ordinacija booking screen: picking a day and a free 15-minute slot for a check-up with a doctor',
      background: '#ffffff',
      position: 'left top',
    },
    links: [{ label: 'Open the demo', url: 'https://ordinacija-rho.vercel.app' }],
    note: 'Code available on request',
  },
  {
    title: 'This portfolio',
    brief: 'Replace an outdated Webflow portfolio with a site that is faster, cheaper to host and easy to update.',
    built: 'An Astro site on a Sanity content model, with the decisions and setup written up in a public repo.',
    stack: ['Astro', 'Sanity', 'Claude'],
    coverImage: null,
    placeholder: '[This portfolio: Sanity Studio and live site]',
    // Repo goes public before launch.
    links: [{ label: 'View the repository', url: 'https://github.com/andrejwebflow-dotcom/andrej-portfolio' }],
  },
];

export interface Expertise {
  title: string;
  description: string;
  subskills: string[];
}

export const expertise: Expertise[] = [
  {
    title: 'CMS architecture',
    description: 'Collections, references and fields planned so content teams can publish without breaking the layout.',
    subskills: ['Webflow CMS', 'Sanity', 'content modeling'],
  },
  {
    title: 'Design to production',
    description:
      'Figma files turned into responsive, accessible builds, including the interactions the designer actually asked for.',
    subskills: ['Webflow', 'Astro', 'GSAP', 'custom code'],
  },
  {
    title: 'Technical SEO and AEO',
    description:
      'Semantic HTML, structured data and clean migrations, so sites rank in search and get cited by AI assistants.',
    subskills: ['JSON-LD', '301 redirects', 'Core Web Vitals'],
  },
  {
    title: 'AI-assisted workflow',
    description:
      'Claude and MCP take over CMS setup and repetitive build work, so more of my time goes into accessibility, interactions and mobile edge cases.',
    subskills: ['Claude', 'MCP', 'Webflow API'],
  },
];

/** techItem documents with showInStack = true, in marquee order. */
export const tools: string[] = [
  'Webflow',
  'Astro',
  'Sanity',
  'Next.js',
  'TypeScript',
  'Supabase',
  'GSAP',
  'Client-First',
  'Lumos',
  'Figma',
  'JavaScript',
  'HTML & CSS',
  'Claude',
  'MCP',
];

export interface Experience {
  organization: string;
  role: string;
  startYear: number;
  /** `null` means Present. */
  endYear: number | null;
  description: string;
}

export const experience: Experience[] = [
  {
    organization: 'Veza Digital',
    role: 'Webflow Developer',
    startYear: 2025,
    endYear: null,
    description:
      'Worked on 30+ client projects at a Webflow Premium Partner agency serving B2B SaaS and enterprise teams: new builds from Figma, takeovers and maintenance of existing sites, custom code, and WordPress to Webflow migrations.',
  },
  {
    organization: 'CraftFlow',
    role: 'Web Developer',
    startYear: 2024,
    endYear: 2025,
    description: "Built and launched the agency's own website in Webflow and worked on the team's internal projects.",
  },
  {
    organization: '',
    role: 'Independent projects',
    startYear: 2022,
    endYear: 2024,
    description: 'Learning by building: Webflow sites and frontend experiments.',
  },
];

export const about = {
  lead: "I'm Andrej, a frontend developer from Banja Luka. Most of my work sits between design, development and content: turning a Figma file into something a content team can run.",
  body: [
    'At Veza Digital I work alongside designers, SEO strategists and copywriters. I flag problems in a design before they reach the build, ask what will change often before deciding what goes into the CMS, and leave notes so the next developer can pick up where I stopped.',
  ],
  photo: { src: portrait, alt: 'Portrait of Andrej Jović' },
  facts: [
    'Based in Banja Luka, Bosnia and Herzegovina',
    'Building for the web since 2022',
    'Works remotely, in English',
  ],
};

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'Are you open to a full-time role?',
    answer:
      "Yes. I'm looking for a frontend or Webflow developer role, ideally at an agency that builds marketing sites for SaaS and enterprise teams. Remote works best for me.",
  },
  {
    question: 'How do you work with designers and developers?',
    answer:
      "I go through the Figma file before building and raise anything that will break on mobile or in the CMS. Day to day I'm used to async work in Slack and ClickUp, daily updates and clear handovers.",
  },
  {
    question: 'Can you take over an existing Webflow build?',
    answer:
      "Yes, a lot of my agency work is exactly that: auditing someone else's build, cleaning up classes and CMS structure, and shipping new features without breaking what already works.",
  },
  {
    question: 'Do you take freelance projects?',
    answer:
      "Yes, alongside my main role. Send me a Figma file, a brief or an existing site, and I'll reply with a scope and a fixed quote.",
  },
];
