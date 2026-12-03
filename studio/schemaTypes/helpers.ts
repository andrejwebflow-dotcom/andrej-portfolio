import { defineField, type ImageRule } from 'sanity';

interface ImageFieldOptions {
  name: string;
  title: string;
  description: string;
  required?: boolean;
  group?: string;
}

/**
 * Image field with hotspot and a required alt text. Every image on the site
 * goes through this helper so alt text can never be skipped.
 */
export function imageWithAlt({ name, title, description, required = false, group }: ImageFieldOptions) {
  return defineField({
    name,
    title,
    description,
    type: 'image',
    group,
    options: { hotspot: true },
    validation: required ? (rule: ImageRule) => rule.required() : undefined,
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description:
          'Describe what the image shows for screen readers and search engines, in one sentence. Example: "Ordinacija booking screen: picking a free slot for a check-up".',
        validation: (rule) =>
          rule.max(160).custom((alt, context) => {
            const parent = context.parent as { asset?: unknown } | undefined;
            if (parent?.asset && !alt?.trim()) return 'Alt text is required for every image.';
            return true;
          }),
      }),
    ],
  });
}
