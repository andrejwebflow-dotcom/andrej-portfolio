import { defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export const techItem = defineType({
  name: 'techItem',
  title: 'Tool or technology',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'techItem' }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Official spelling, e.g. "Next.js", "HTML & CSS".',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'For grouping in the Studio and in future pages.',
      options: {
        list: [
          { title: 'Platform or CMS', value: 'platform' },
          { title: 'Framework', value: 'framework' },
          { title: 'Language', value: 'language' },
          { title: 'Library', value: 'library' },
          { title: 'Backend', value: 'backend' },
          { title: 'Design', value: 'design' },
          { title: 'AI', value: 'ai' },
        ],
      },
    }),
    defineField({
      name: 'showInStack',
      title: 'Show in the tools marquee',
      type: 'boolean',
      description: 'Shown in the scrolling tools band, in the order of this list (drag to reorder).',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'name', category: 'category', show: 'showInStack' },
    prepare: ({ title, category, show }) => ({
      title,
      subtitle: [category, show === false ? 'not in marquee' : null].filter(Boolean).join(' · '),
    }),
  },
});
