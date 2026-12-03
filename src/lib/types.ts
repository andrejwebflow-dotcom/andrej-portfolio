/** Shapes returned by the GROQ query in content.ts. */

export type SocialPlatform = 'linkedin' | 'github';

export type SectionKey = 'work' | 'expertise' | 'tools' | 'experience' | 'about' | 'faq' | 'contact';

export interface SanityImageData {
  asset: {
    _id: string;
    url: string;
    width: number;
    height: number;
  };
  hotspot?: { x: number; y: number; width: number; height: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  alt: string;
}

export interface Cta {
  label: string;
  target: string;
}

export interface PortableTextSpan {
  _type: 'span';
  _key: string;
  text: string;
  marks?: string[];
}

export interface PortableTextBlock {
  _type: 'block';
  _key: string;
  style?: string;
  markDefs?: { _key: string; _type: string; href?: string }[];
  children: PortableTextSpan[];
}

export interface SiteSettings {
  name: string;
  roleLine: string;
  roleStack: string | null;
  email: string;
  socialLinks: { platform: SocialPlatform; url: string }[];
  cvUrl: string | null;
  availability: {
    status: 'openToRoles' | 'openToFreelance' | 'both' | 'notAvailable';
    label: string;
    show: boolean | null;
  } | null;
  lastUpdated: string | null;
  education: {
    program: string;
    institution: string;
    status: string | null;
    year: number | null;
  } | null;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: SanityImageData | null;
  } | null;
}

export interface Hero {
  headline: string;
  subheadline: string;
  fieldLabel: string;
  statusDraft: string;
  statusEditing: string;
  statusPublished: string;
  primaryCta: Cta;
  secondaryCta: Cta | null;
}

export interface Section {
  key: SectionKey;
  heading: string;
  intro: string | null;
  visible: boolean;
}

export interface About {
  lead: string;
  body: PortableTextBlock[];
  photo: SanityImageData;
  facts: string[];
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  brief: string;
  built: string;
  stack: string[];
  coverImage: SanityImageData | null;
  links: { label: string; url: string }[];
  note: string | null;
}

export interface Expertise {
  _id: string;
  title: string;
  description: string;
  subskills: string[];
}

export interface Experience {
  _id: string;
  organization: string | null;
  organizationUrl: string | null;
  role: string;
  startYear: number;
  /** `null` means Present. */
  endYear: number | null;
  description: string;
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
}

export interface HomeContent {
  settings: SiteSettings | null;
  home: { hero: Hero | null; sections: Section[] } | null;
  about: About | null;
  projects: Project[];
  expertise: Expertise[];
  tools: string[];
  experience: Experience[];
  faqs: Faq[];
}
