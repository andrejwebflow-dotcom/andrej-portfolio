import { defineField, defineType } from 'sanity';

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Link text. Say where it goes, e.g. "Visit the live site" or "Open the demo". Avoid "Click here".',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'Full address including https://. Opens in a new tab.',
      validation: (rule) => rule.required().uri({ scheme: ['https', 'http'] }),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'url' } },
});
