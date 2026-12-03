import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageWithAlt } from '../helpers';

export const about = defineType({
  name: 'about',
  title: 'About section',
  type: 'document',
  description: 'Content of the About section on the home page. Its heading and visibility are set in Home page > Sections.',
  fields: [
    defineField({
      name: 'lead',
      title: 'Lead',
      type: 'text',
      rows: 4,
      description:
        'The large serif paragraph at the top of the About section. (The section heading and whether it is shown are set in Home page > Sections.)',
      validation: (rule) => rule.required().max(320),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      description: 'Paragraphs under the lead. Bold, italic and links are supported.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Paragraph', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    description: 'Full address including https://, or mailto:.',
                    validation: (rule) => rule.required().uri({ scheme: ['https', 'http', 'mailto'] }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    imageWithAlt({
      name: 'photo',
      title: 'Photo',
      description:
        'Portrait, at least 900 px wide. It is cropped to 4:5 on desktop and 4:3 on phones: set the hotspot on your face so it stays in view.',
      required: true,
    }),
    defineField({
      name: 'facts',
      title: 'Facts',
      type: 'array',
      description: 'Short lines under the text, e.g. "Works remotely, in English". Three work best.',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(60) })],
      validation: (rule) => rule.max(5),
    }),
  ],
  preview: { prepare: () => ({ title: 'About section' }) },
});
