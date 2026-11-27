import {stat} from './objects/stat'
import {homePage, siteSettings} from './documents/singletons'
import {event, faq, organisation, page, person, post, resource, theme} from './documents/content'

export const schemaTypes = [
  // objects
  stat,
  // singletons
  siteSettings,
  homePage,
  // documents
  post,
  event,
  resource,
  organisation,
  person,
  faq,
  page,
  theme,
]

/** Types that exist exactly once and cannot be created or deleted from the Studio. */
export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage'])
