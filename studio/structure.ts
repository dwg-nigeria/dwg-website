import type {StructureResolver} from 'sanity/structure'
import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'

/** Editor-facing menu: singletons first, then content in the order staff use it most. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('DWG website')
    .items([
      S.listItem()
        .title('Home page')
        .icon(HomeIcon)
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.divider(),
      S.documentTypeListItem('post').title('News'),
      S.documentTypeListItem('event').title('Events'),
      S.documentTypeListItem('resource').title('Resources'),
      S.divider(),
      S.documentTypeListItem('organisation').title('Members & partners'),
      S.documentTypeListItem('person').title('Leadership'),
      S.documentTypeListItem('faq').title('FAQs'),
      S.documentTypeListItem('page').title('Pages'),
      S.documentTypeListItem('theme').title('Themes'),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ])
