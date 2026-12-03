import { defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'faq' }),
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      description: 'Phrase it the way an agency or client would ask it.',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      description: 'Start with a direct answer ("Yes.", "No."), then one or two sentences. Plain text.',
      validation: (rule) => rule.required().max(600),
    }),
  ],
  preview: { select: { title: 'question', subtitle: 'answer' } },
});
