import { createClient } from '@sanity/client';

/**
 * Sanity project details. The project ID and dataset are public (the dataset
 * is readable without a token), so they live in code. Content is fetched at
 * build time only; the browser never talks to the Sanity API.
 */
export const sanityConfig = {
  projectId: '0yegj2x0',
  dataset: 'production',
  apiVersion: '2026-12-01',
} as const;

export const sanityClient = createClient({
  ...sanityConfig,
  // Builds read straight from the API so a rebuild right after "Publish" gets the new content.
  useCdn: false,
  perspective: 'published',
});
