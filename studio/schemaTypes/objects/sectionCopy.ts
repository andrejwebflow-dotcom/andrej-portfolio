import { defineField, defineType } from 'sanity';

export const SECTION_KEYS = [
  { title: 'Selected work', value: 'work' },
  { title: 'What I do', value: 'expertise' },
  { title: 'Tools marquee', value: 'tools' },
  { title: 'Experience', value: 'experience' },
  { title: 'About', value: 'about' },
  { title: 'Working together (FAQ)', value: 'faq' },
  { title: 'Contact', value: 'contact' },
];

export const sectionCopy = defineType({
  name: 'sectionCopy',
  title: 'Section',
  type: 'object',
  fields: [
    defineField({
      name: 'key',
      title: 'Section',
      type: 'string',
      description: 'Which section of the page this text belongs to. The order of sections on the page is fixed.',
      options: { list: SECTION_KEYS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description:
        'Section heading (h2). For the tools marquee it is not visible: screen readers announce it as the name of the list.',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 2,
      description: 'One sentence under the heading. Only Selected work, What I do and Working together show it.',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'visible',
      title: 'Show this section',
      type: 'boolean',
      description: 'Turn off to hide the section and its menu link without deleting the content.',
      initialValue: true,
    }),
  ],
  preview: {
    select: { key: 'key', heading: 'heading', visible: 'visible' },
    prepare: ({ key, heading, visible }) => ({
      title: heading,
      subtitle: `${SECTION_KEYS.find((s) => s.value === key)?.title ?? key}${visible === false ? ' (hidden)' : ''}`,
    }),
  },
});
