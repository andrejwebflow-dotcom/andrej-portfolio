import type { Content } from './content';
import { PERSON_ADDRESS } from '../data/seo';

/**
 * Structured data for the home page: a ProfilePage about Andrej (Person), and
 * the WebSite. One @graph, linked by @id, so search engines and answer engines
 * read it as one entity.
 */
export function personJsonLd(content: Content, site: URL) {
  const { settings, about, experience, tools } = content;
  const home = new URL('/', site).href;
  const personId = `${home}#person`;
  const websiteId = `${home}#website`;

  // The current job is the first experience entry without an end year.
  const current = experience.find((e) => e.endYear === null && e.organization);

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: settings.name,
    url: home,
    description: settings.seo?.metaDescription,
    jobTitle: current?.role ?? settings.roleLine,
    ...(current && {
      worksFor: {
        '@type': 'Organization',
        name: current.organization,
        ...(current.organizationUrl && { url: current.organizationUrl }),
      },
    }),
    address: { '@type': 'PostalAddress', ...PERSON_ADDRESS },
    ...(about.photo?.asset?.url && { image: about.photo.asset.url }),
    ...(settings.education && {
      alumniOf: { '@type': 'CollegeOrUniversity', name: settings.education.institution },
    }),
    knowsAbout: tools,
    sameAs: settings.socialLinks.map((link) => link.url),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${home}#page`,
        url: home,
        name: settings.seo?.metaTitle ?? settings.name,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        ...(settings.lastUpdated && { dateModified: settings.lastUpdated }),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: home,
        name: settings.name,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      person,
    ],
  };
}
