import { defineArrayMember, defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'experience' }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Job title, e.g. "Webflow Developer". For independent work, e.g. "Independent projects".',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'organization',
      title: 'Organization',
      type: 'string',
      description: 'Company name, shown after the role. Leave empty for independent work.',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'organizationUrl',
      title: 'Organization website',
      type: 'url',
      description: 'Company website. Used in structured data (worksFor) for the current job.',
      validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
    }),
    defineField({
      name: 'startYear',
      title: 'Start year',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1990).max(2100),
    }),
    defineField({
      name: 'endYear',
      title: 'End year',
      type: 'number',
      description: 'Leave empty for your current job: it shows as "Present".',
      validation: (rule) =>
        rule
          .integer()
          .max(2100)
          .custom((end, context) => {
            const start = (context.document as { startYear?: number } | undefined)?.startYear;
            if (end && start && end < start) return 'End year is before the start year.';
            return true;
          }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description:
        'What you did there, in one or two sentences. For Veza Digital: describe your role in general terms only, never client names or metrics.',
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights (not shown yet)',
      type: 'array',
      description: 'Short bullet points, reserved for a longer experience view.',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(120) })],
    }),
  ],
  preview: {
    select: { role: 'role', organization: 'organization', start: 'startYear', end: 'endYear' },
    prepare: ({ role, organization, start, end }) => ({
      title: organization ? `${role}, ${organization}` : role,
      subtitle: `${start ?? '?'} – ${end ?? 'Present'}`,
    }),
  },
});
