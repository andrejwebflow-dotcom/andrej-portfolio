/** Page structure that is not content: menu labels and their sections. */
import type { SectionKey, SocialPlatform } from '../lib/types';

export interface NavLink {
  label: string;
  href: `#${string}`;
  section: SectionKey;
}

/** Links are shown only while their section is visible (Home page > Sections in the Studio). */
export const navLinks: NavLink[] = [
  { label: 'Work', href: '#work', section: 'work' },
  { label: 'Expertise', href: '#expertise', section: 'expertise' },
  { label: 'Experience', href: '#experience', section: 'experience' },
  { label: 'About', href: '#about', section: 'about' },
];

export const contactLink: NavLink = { label: 'Contact', href: '#contact', section: 'contact' };

export const SOCIAL_LABELS: Record<SocialPlatform, string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
};
