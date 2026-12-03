import { sanityClient } from './sanity';
import type { HomeContent, SectionKey } from './types';

const image = /* groq */ `{
  asset->{ _id, url, "width": metadata.dimensions.width, "height": metadata.dimensions.height },
  hotspot { x, y, width, height },
  crop { top, bottom, left, right },
  alt
}`;

/** Everything the one-page site needs, in a single request. */
const HOME_QUERY = /* groq */ `{
  "settings": *[_id == "siteSettings"][0]{
    name, roleLine, roleStack, email,
    "socialLinks": coalesce(socialLinks[defined(platform) && defined(url)]{ platform, url }, []),
    "cvUrl": cvFile.asset->url,
    availability { status, label, show },
    lastUpdated,
    education { program, institution, status, year },
    seo { metaTitle, metaDescription, ogImage ${image} }
  },
  "home": *[_id == "home"][0]{
    hero,
    "sections": coalesce(sections[defined(key)]{ key, heading, intro, "visible": coalesce(visible, true) }, [])
  },
  "about": *[_id == "about"][0]{
    lead,
    "body": coalesce(body, []),
    photo ${image},
    "facts": coalesce(facts, [])
  },
  "projects": *[_type == "project" && featured != false] | order(orderRank) {
    _id, title, "slug": slug.current, brief, built,
    "stack": coalesce(stack[]->name, []),
    "coverImage": select(defined(coverImage.asset) => coverImage ${image}, null),
    "links": coalesce(links[]{ label, url }, []),
    note
  },
  "expertise": *[_type == "expertise"] | order(orderRank) { _id, title, description, "subskills": coalesce(subskills, []) },
  "tools": *[_type == "techItem" && showInStack != false] | order(orderRank).name,
  "experience": *[_type == "experience"] | order(orderRank) { _id, organization, organizationUrl, role, startYear, endYear, description },
  "faqs": *[_type == "faq"] | order(orderRank) { _id, question, answer }
}`;

async function fetchContent() {
  const data = await sanityClient.fetch<HomeContent>(HOME_QUERY);
  const { settings, home, about } = data;

  // Fail the build loudly rather than publishing an empty page.
  const missing = [
    !settings && 'Site settings',
    !home?.hero && 'Home page (hero)',
    !about && 'About',
  ].filter(Boolean);
  if (!settings || !home?.hero || !about) {
    throw new Error(`Sanity content missing: ${missing.join(', ')}. Publish these documents in the Studio.`);
  }

  return { ...data, settings, about, hero: home.hero, sections: home.sections };
}

export type Content = Awaited<ReturnType<typeof fetchContent>>;

let cached: Promise<Content> | undefined;
let cachedAt = 0;

/**
 * Content for the page. During a build it is fetched once and shared by every
 * component. In `astro dev` it is refetched after a second, so a page reload
 * shows what was just published in the Studio.
 */
export function getContent(): Promise<Content> {
  const stale = import.meta.env.DEV && Date.now() - cachedAt > 1000;
  if (!cached || stale) {
    cachedAt = Date.now();
    cached = fetchContent();
    cached.catch(() => (cached = undefined));
  }
  return cached;
}

/** Heading and intro of a section, or `null` when it is hidden or not set up in the Studio. */
export async function getSection(key: SectionKey) {
  const { sections } = await getContent();
  const section = sections.find((s) => s.key === key);
  return section?.visible ? section : null;
}

/** "cv" points to the uploaded CV; `null` while there is none. */
export function resolveCtaHref(target: string, cvUrl: string | null): string | null {
  if (target === 'cv') return cvUrl ? cvDownloadUrl(cvUrl) : null;
  return target;
}

/** `?dl=` makes the Sanity CDN send the file as a download with its original name. */
export function cvDownloadUrl(cvUrl: string) {
  return `${cvUrl}?dl=`;
}
