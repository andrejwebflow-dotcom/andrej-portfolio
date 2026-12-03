import type { PortableTextBlock } from './types';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SAFE_HREF = /^(https?:|mailto:)/i;

/**
 * Renders the inner HTML of one Portable Text paragraph. The About body only
 * allows plain paragraphs with bold, italic and links (see the Studio schema),
 * so a small renderer is enough and avoids another dependency.
 */
export function blockToHtml(block: PortableTextBlock): string {
  const markDefs = new Map((block.markDefs ?? []).map((def) => [def._key, def]));

  return block.children
    .map((span) => {
      let html = escapeHtml(span.text).replace(/\n/g, '<br>');
      for (const mark of span.marks ?? []) {
        if (mark === 'strong') html = `<strong>${html}</strong>`;
        else if (mark === 'em') html = `<em>${html}</em>`;
        else {
          const def = markDefs.get(mark);
          if (def?._type === 'link' && def.href && SAFE_HREF.test(def.href)) {
            const external = def.href.startsWith('http');
            html = `<a class="ul" href="${escapeHtml(def.href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${html}</a>`;
          }
        }
      }
      return html;
    })
    .join('');
}

/** Body as plain text, one paragraph per block (for llms.txt). */
export function plainText(blocks: PortableTextBlock[]): string {
  return blocks
    .filter((block) => block._type === 'block')
    .map((block) => block.children.map((child) => child.text).join(''))
    .join('\n\n');
}
