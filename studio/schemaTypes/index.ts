import { cta } from './objects/cta';
import { link } from './objects/link';
import { sectionCopy } from './objects/sectionCopy';
import { seo } from './objects/seo';
import { socialLink } from './objects/socialLink';
import { about } from './documents/about';
import { experience } from './documents/experience';
import { expertise } from './documents/expertise';
import { faq } from './documents/faq';
import { home } from './documents/home';
import { project } from './documents/project';
import { siteSettings } from './documents/siteSettings';
import { techItem } from './documents/techItem';

export const SINGLETON_TYPES = new Set(['siteSettings', 'home', 'about']);

export const schemaTypes = [
  // Singletons
  siteSettings,
  home,
  about,
  // Collections
  project,
  experience,
  expertise,
  techItem,
  faq,
  // Objects
  cta,
  link,
  sectionCopy,
  seo,
  socialLink,
];
