/**
 * Fills the dataset with the copy and images from the approved prototype.
 *
 *   npm run seed               creates documents that do not exist yet
 *   npm run seed -- --replace  overwrites existing documents with the seed copy
 *
 * Runs with the token of the logged-in Sanity CLI user (`sanity login`),
 * so no token is stored anywhere. Safe to run more than once: document IDs
 * are fixed and image uploads are deduplicated by Sanity.
 */
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { getCliClient } from 'sanity/cli';
import { sanityApiVersion } from '../apiVersion';
import * as data from './seed-data';

const client = getCliClient({ apiVersion: sanityApiVersion });
const replace = process.argv.includes('--replace');
const ASSETS_DIR = path.resolve(process.cwd(), '../docs/design/assets');

type Doc = { _id: string; _type: string; [key: string]: unknown };

let keyCounter = 0;
const key = () => `seed${(keyCounter++).toString(36).padStart(4, '0')}`;

/** Evenly spaced LexoRank values, the format @sanity/orderable-document-list expects. */
const rank = (index: number) => `0|${(index + 1).toString(36).padStart(2, '0')}0000:`;

const ref = (id: string) => ({ _type: 'reference', _ref: id, _key: key() });

async function uploadImage(file: string, alt: string, hotspot: { x: number; y: number; width: number; height: number }) {
  const asset = await client.assets.upload('image', createReadStream(path.join(ASSETS_DIR, file)), { filename: file });
  console.log(`  image  ${file} -> ${asset._id}`);
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: asset._id },
    hotspot: { _type: 'sanity.imageHotspot', ...hotspot },
    crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 },
    alt,
  };
}

const block = (text: string) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
});

async function buildDocuments(): Promise<Doc[]> {
  const docs: Doc[] = [];

  docs.push({ _id: 'siteSettings', _type: 'siteSettings', ...data.siteSettings,
    socialLinks: data.siteSettings.socialLinks.map((l) => ({ _type: 'socialLink', _key: key(), ...l })),
    seo: { _type: 'seo', ...data.siteSettings.seo },
  });

  docs.push({
    _id: 'home',
    _type: 'home',
    hero: {
      ...data.home.hero,
      primaryCta: { _type: 'cta', ...data.home.hero.primaryCta },
      secondaryCta: { _type: 'cta', ...data.home.hero.secondaryCta },
    },
    sections: data.home.sections.map((s) => ({ _type: 'sectionCopy', _key: key(), visible: true, ...s })),
  });

  const { photo } = data.about;
  docs.push({
    _id: 'about',
    _type: 'about',
    lead: data.about.lead,
    body: data.about.body.map(block),
    photo: await uploadImage(photo.file, photo.alt, photo.hotspot),
    facts: data.about.facts,
  });

  data.techItems.forEach((t, i) =>
    docs.push({ _id: `techItem-${t.id}`, _type: 'techItem', orderRank: rank(i), name: t.name, category: t.category, showInStack: t.showInStack }),
  );

  for (const [i, p] of data.projects.entries()) {
    docs.push({
      _id: `project-${p.id}`,
      _type: 'project',
      orderRank: rank(i),
      title: p.title,
      slug: { _type: 'slug', current: p.id },
      featured: true,
      brief: p.brief,
      built: p.built,
      stack: p.stack.map((id) => ref(`techItem-${id}`)),
      ...(p.coverImage && { coverImage: await uploadImage(p.coverImage.file, p.coverImage.alt, p.coverImage.hotspot) }),
      links: p.links.map((l) => ({ _type: 'link', _key: key(), ...l })),
      ...(p.note && { note: p.note }),
    });
  }

  data.expertise.forEach(({ id, ...e }, i) =>
    docs.push({ _id: `expertise-${id}`, _type: 'expertise', orderRank: rank(i), ...e }),
  );

  data.experience.forEach(({ id, endYear, ...e }, i) =>
    docs.push({ _id: `experience-${id}`, _type: 'experience', orderRank: rank(i), ...e, ...(endYear && { endYear }) }),
  );

  data.faqs.forEach(({ id, ...f }, i) => docs.push({ _id: `faq-${id}`, _type: 'faq', orderRank: rank(i), ...f }));

  return docs;
}

async function main() {
  const { projectId, dataset } = client.config();
  console.log(`Seeding ${projectId}/${dataset} (${replace ? 'replace existing' : 'only missing documents'})`);

  const docs = await buildDocuments();
  const tx = client.transaction();
  for (const doc of docs) {
    if (replace) tx.createOrReplace(doc);
    else tx.createIfNotExists(doc);
  }
  const result = await tx.commit({ visibility: 'sync' });
  const changed = new Set(result.results.filter((r) => r.operation !== 'none').map((r) => r.id));

  for (const doc of docs) console.log(`  ${changed.has(doc._id) ? 'write ' : 'kept  '} ${doc._id}`);
  console.log(`Done: ${changed.size} written, ${docs.length - changed.size} already existed.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
