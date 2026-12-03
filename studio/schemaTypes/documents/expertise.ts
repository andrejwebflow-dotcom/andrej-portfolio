import { defineArrayMember, defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export const expertise = defineType({
  name: 'expertise',
  title: 'Expertise',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'expertise' }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Short name of the skill area, e.g. "CMS architecture".',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'One sentence on what you do and why it matters to the team.',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'subskills',
      title: 'Subskills',
      type: 'array',
      description: 'Tools or methods, shown as a comma-separated line in amber.',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(30) })],
      validation: (rule) => rule.max(6),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
});
