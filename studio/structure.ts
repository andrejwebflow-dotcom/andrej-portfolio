import type { StructureResolver } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';

/** Desk structure: the three singletons on top, then the orderable collections. */
export const structure: StructureResolver = (S, context) => {
  const singleton = (type: string, title: string) =>
    S.listItem()
      .title(title)
      .id(type)
      .schemaType(type)
      .child(S.document().schemaType(type).documentId(type).title(title));

  const orderable = (type: string, title: string) => orderableDocumentListDeskItem({ type, title, S, context });

  return S.list()
    .title('Content')
    .items([
      singleton('siteSettings', 'Site settings'),
      singleton('home', 'Home page'),
      singleton('about', 'About section'),
      S.divider(),
      orderable('project', 'Projects'),
      orderable('expertise', 'What I do'),
      orderable('experience', 'Experience'),
      orderable('faq', 'FAQ'),
      orderable('techItem', 'Tools and tech'),
    ]);
};
