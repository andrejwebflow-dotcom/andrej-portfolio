/**
 * Temporary site data. Replaced by Sanity (siteSettings) in phase 3.
 */
export const site = {
  name: 'Andrej Jović',
  email: 'andrej.webflow@gmail.com',
  lastUpdated: '2026-12-01',
} as const;

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export const navLinks: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
];

export const contactLink: NavLink = { label: 'Contact', href: '#contact' };
