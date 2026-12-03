import { defineField, defineType } from 'sanity';

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta title',
      type: 'string',
      description: 'Title shown in the browser tab and in Google results. Up to 60 characters, so it is not cut off.',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      description: 'The short summary under the title in Google results. Up to 160 characters.',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social share image',
      type: 'image',
      description: 'Shown when the link is shared on LinkedIn, Slack, X and similar. Use 1200 × 630 px.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe what the image shows, in one sentence.',
          validation: (rule) =>
            rule.max(160).custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (parent?.asset && !alt?.trim()) return 'Alt text is required for every image.';
              return true;
            }),
        }),
      ],
    }),
  ],
});
