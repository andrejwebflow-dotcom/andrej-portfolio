import type { APIRoute } from 'astro';
import { getContent } from '../lib/content';
import { plainText } from '../lib/portableText';

/**
 * Plain-text summary for language models and answer engines (llmstxt.org).
 * Built from the same Sanity content as the page, so it never goes stale.
 */
export const GET: APIRoute = async ({ site }) => {
  const { settings, about, projects, expertise, experience, tools } = await getContent();
  const home = new URL('/', site).href;
  const years = (e: (typeof experience)[number]) => `${e.startYear} – ${e.endYear ?? 'Present'}`;

  const lines = [
    `# ${settings.name}`,
    '',
    `> ${settings.seo?.metaDescription ?? settings.roleLine}`,
    '',
    about.lead,
    '',
    plainText(about.body),
    '',
    '## What I do',
    '',
    ...expertise.map((x) => `- ${x.title}: ${x.description}`),
    '',
    '## Selected work',
    '',
    ...projects.flatMap((p) => [
      `### ${p.title}`,
      '',
      p.brief,
      '',
      p.built,
      ...(p.stack.length ? ['', `Stack: ${p.stack.join(', ')}`] : []),
      ...p.links.map((l) => `- [${l.label}](${l.url})`),
      ...(p.note ? [`- ${p.note}`] : []),
      '',
    ]),
    '## Experience',
    '',
    ...experience.map((e) => `- ${e.role}${e.organization ? `, ${e.organization}` : ''} (${years(e)}): ${e.description}`),
    '',
    ...(tools.length ? ['## Tools', '', tools.join(', '), ''] : []),
    '## Contact',
    '',
    `- Website: ${home}`,
    `- Email: ${settings.email}`,
    ...settings.socialLinks.map((l) => `- ${l.platform === 'linkedin' ? 'LinkedIn' : 'GitHub'}: ${l.url}`),
    '',
  ];

  return new Response(lines.join('\n').replace(/\n{3,}/g, '\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
