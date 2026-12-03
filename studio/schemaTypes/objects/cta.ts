import { defineField, defineType } from 'sanity';

export const cta = defineType({
  name: 'cta',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Button text. Short and active, e.g. "Get in touch".',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'target',
      title: 'Target',
      type: 'string',
      description:
        'Where the button goes: a section anchor like "#contact", a full URL, or "cv" to download the CV file from Site settings (the button is hidden while no CV is uploaded).',
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true;
          if (value === 'cv' || value.startsWith('#') || /^https?:\/\//.test(value) || value.startsWith('mailto:')) {
            return true;
          }
          return 'Use "#section", "cv", a mailto: link or a full https:// URL.';
        }),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'target' } },
});
