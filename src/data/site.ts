/**
 * Temporary site settings. Mirrors the Sanity `siteSettings` singleton and is
 * replaced by Sanity data in phase 3.
 */

export type SocialPlatform = 'linkedin' | 'github';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export const site = {
  name: 'Andrej Jović',
  roleLine: 'Frontend developer at Veza Digital',
  roleStack: 'Webflow, Astro, Sanity',
  email: 'andrej.webflow@gmail.com',
  socialLinks: [
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/andrej-jovic/' },
    { platform: 'github', label: 'GitHub', url: 'https://github.com/andrejwebflow-dotcom' },
  ] satisfies SocialLink[],
  /** URL of the CV PDF. `null` hides every "Download CV" button. */
  cvFile: null as string | null,
  availability: {
    status: 'openToRoles',
    label: 'Open to new roles',
    show: true,
  },
  education: {
    program: 'Programming and Software Engineering',
    institution: 'Pan-European University Apeiron, Banja Luka',
    status: 'Final thesis in progress.',
  },
  lastUpdated: '2026-12-01',
} as const;

export const navLinks: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
];

export const contactLink: NavLink = { label: 'Contact', href: '#contact' };
