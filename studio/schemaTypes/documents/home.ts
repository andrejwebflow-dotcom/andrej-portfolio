import { defineField, defineType } from 'sanity';
import { SECTION_KEYS } from '../objects/sectionCopy';

export const home = defineType({
  name: 'home',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'sections', title: 'Sections' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      options: { collapsible: false },
      fields: [
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          description: 'The main heading (h1). The only h1 on the page, so make it say what you do.',
          validation: (rule) => rule.required().max(70),
        }),
        defineField({
          name: 'subheadline',
          title: 'Subheadline',
          type: 'text',
          rows: 2,
          description: 'The sentence that types itself in the CMS card under the headline.',
          validation: (rule) => rule.required().max(140),
        }),
        defineField({
          name: 'fieldLabel',
          title: 'CMS card label',
          type: 'string',
          description: 'Small label at the top left of the CMS card, e.g. "Subheadline".',
          validation: (rule) => rule.required().max(24),
        }),
        defineField({
          name: 'statusDraft',
          title: 'Badge: draft',
          type: 'string',
          description: 'Badge text before typing starts (grey).',
          validation: (rule) => rule.required().max(24),
        }),
        defineField({
          name: 'statusEditing',
          title: 'Badge: editing',
          type: 'string',
          description: 'Badge text while the sentence is typing (amber).',
          validation: (rule) => rule.required().max(24),
        }),
        defineField({
          name: 'statusPublished',
          title: 'Badge: published',
          type: 'string',
          description: 'Badge text when typing is done (green).',
          validation: (rule) => rule.required().max(24),
        }),
        defineField({
          name: 'primaryCta',
          title: 'Primary button',
          type: 'cta',
          description: 'The amber button.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'secondaryCta',
          title: 'Secondary button',
          type: 'cta',
          description: 'The outlined button next to it. With target "cv" it only shows once a CV is uploaded.',
        }),
      ],
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      group: 'sections',
      description:
        'Heading and intro for each section, and whether it is shown. Add each section once; their order on the page is fixed.',
      of: [{ type: 'sectionCopy' }],
      validation: (rule) =>
        rule.custom((sections) => {
          const keys = (sections ?? []).map((s) => (s as { key?: string }).key).filter(Boolean);
          const duplicate = keys.find((key, i) => keys.indexOf(key) !== i);
          if (duplicate) {
            const title = SECTION_KEYS.find((s) => s.value === duplicate)?.title ?? duplicate;
            return `"${title}" is added twice. Keep one.`;
          }
          return true;
        }),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});
