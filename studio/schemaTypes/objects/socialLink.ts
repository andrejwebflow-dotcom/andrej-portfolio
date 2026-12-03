import { defineField, defineType } from 'sanity';

export const SOCIAL_PLATFORMS = [
  { title: 'LinkedIn', value: 'linkedin' },
  { title: 'GitHub', value: 'github' },
];

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      description: 'Picks the icon and the label ("LinkedIn", "GitHub").',
      options: { list: SOCIAL_PLATFORMS, layout: 'radio', direction: 'horizontal' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Profile URL',
      type: 'url',
      description: 'Full profile address, e.g. https://www.linkedin.com/in/your-name/. Also used in the structured data (JSON-LD) for search engines.',
      validation: (rule) => rule.required().uri({ scheme: ['https'] }),
    }),
  ],
  preview: {
    select: { platform: 'platform', url: 'url' },
    prepare: ({ platform, url }) => ({
      title: SOCIAL_PLATFORMS.find((p) => p.value === platform)?.title ?? 'Social link',
      subtitle: url,
    }),
  },
});
