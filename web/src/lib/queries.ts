import {load} from './sanity'

// ---------- Types (kept loose: content arrives from a CMS) ----------
export type Img = {asset?: {_ref: string}; alt?: string; credit?: string} | null
export type Link = {label: string; url?: string}
export type Settings = {
  title?: string
  shortName?: string
  tagline?: string
  description?: string
  logo?: Img
  email?: string
  phone?: string
  address?: string
  officeHours?: string
  social?: {platform: string; url: string}[]
  safeguardingText?: string
  safeguardingLinks?: Link[]
  newsletterUrl?: string
}
export type Stat = {value: string; label: string; source: string; asOf: string}
export type Home = {
  heroHeading?: string
  heroText?: string
  heroImage?: Img
  intro?: string
  areasOfWork?: {title: string; summary?: string}[]
  stats?: Stat[]
  featuredResources?: (ResourceCard & {cover?: Img})[]
}
export type PostCard = {title: string; slug: string; publishedAt: string; summary?: string; image?: Img}
export type Post = PostCard & {body?: unknown[]; seoDescription?: string; themes?: string[]; relatedResources?: ResourceCard[]}
export type EventCard = {
  title: string
  slug: string
  eventType: string
  start: string
  end?: string
  showTime?: boolean
  mode?: string
  venue?: string
  state?: string
  lga?: string
  summary?: string
}
export type Event = EventCard & {
  description?: unknown[]
  onlineLink?: string
  registrationLink?: string
  image?: Img
  relatedResources?: ResourceCard[]
}
export type ResourceCard = {
  title: string
  slug: string
  resourceType: string
  publishedAt: string
  summary?: string
  fileUrl?: string
  fileSize?: number
  fileExt?: string
  externalUrl?: string
  accessibleFormat?: boolean
  language?: string
}
export type Resource = ResourceCard & {publishers?: string[]; states?: string[]; themes?: string[]; cover?: Img}
export type Org = {
  name: string
  acronym?: string
  slug: string
  orgType: string
  roles: string[]
  opdLed?: boolean
  states?: string[]
  website?: string
  logo?: Img
  description?: string
}
export type Person = {name: string; role: string; organisation?: string; photo?: Img; bio?: string}
export type Faq = {question: string; answer: string; category?: string}
export type Page = {title: string; slug: string; summary?: string; body?: unknown[]; seoDescription?: string}

// ---------- Projections ----------
const postCard = `title, "slug": slug.current, publishedAt, summary, image`
const eventCard = `title, "slug": slug.current, eventType, start, end, showTime, mode, venue, state, lga, summary`
const resourceCard = `title, "slug": slug.current, resourceType, publishedAt, summary,
  "fileUrl": file.asset->url, "fileSize": file.asset->size, "fileExt": file.asset->extension,
  externalUrl, accessibleFormat, language`

// ---------- Loaders ----------
// Required: if site settings come back empty on a strict (Vercel/CI) build, stop the deploy.
export const getSettings = () => load<Settings>(`*[_id == "siteSettings"][0]`, {}, {}, true)

export const getHome = () =>
  load<Home>(
    `*[_id == "homePage"][0]{..., "featuredResources": featuredResources[]->{${resourceCard}, cover}}`,
    {},
    {},
  )

export const getPosts = (limit = 200) =>
  load<PostCard[]>(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...$limit]{${postCard}}`, {limit}, [])

export const getPost = (slug: string) =>
  load<Post | null>(
    `*[_type == "post" && slug.current == $slug][0]{${postCard}, body, seoDescription,
      "themes": themes[]->title, "relatedResources": relatedResources[]->{${resourceCard}}}`,
    {slug},
    null,
  )

export const getEvents = () =>
  load<EventCard[]>(`*[_type == "event" && defined(slug.current)] | order(start desc){${eventCard}}`, {}, [])

export const getEvent = (slug: string) =>
  load<Event | null>(
    `*[_type == "event" && slug.current == $slug][0]{${eventCard}, description, onlineLink, registrationLink, image,
      "relatedResources": relatedResources[]->{${resourceCard}}}`,
    {slug},
    null,
  )

export const getResources = () =>
  load<ResourceCard[]>(`*[_type == "resource" && defined(slug.current)] | order(publishedAt desc){${resourceCard}}`, {}, [])

export const getResource = (slug: string) =>
  load<Resource | null>(
    `*[_type == "resource" && slug.current == $slug][0]{${resourceCard}, states, cover,
      "publishers": publishers[]->name, "themes": themes[]->title}`,
    {slug},
    null,
  )

export const getOrgs = (role: 'member' | 'partner' | 'donor') =>
  load<Org[]>(
    `*[_type == "organisation" && active != false && $role in roles] | order(name asc){
      name, acronym, "slug": slug.current, orgType, roles, opdLed, states, website, logo, description}`,
    {role},
    [],
  )

export const getPeople = () =>
  load<Person[]>(
    `*[_type == "person" && active != false] | order(order asc, name asc){
      name, role, "organisation": organisation->name, bio,
      "photo": select(photoConsent == true => photo, null)}`,
    {},
    [],
  )

export const getFaqs = () => load<Faq[]>(`*[_type == "faq"] | order(order asc){question, answer, category}`, {}, [])

export const getPage = (slug: string) =>
  load<Page | null>(`*[_type == "page" && slug.current == $slug][0]{title, "slug": slug.current, summary, body, seoDescription}`, {slug}, null)

/**
 * Pages with their own fixed routes (about, membership, contact), plus slugs that built-in
 * sections and build output use. Everything else is served at /<slug>/.
 * Keep in sync with ROUTE_SLUGS in studio/schemaTypes/documents/content.ts.
 */
export const RESERVED_PAGE_SLUGS = [
  'about', 'membership', 'contact',
  'news', 'events', 'resources', 'members', 'search', '404', 'pagefind', 'fonts', '_astro', 'sitemap.xml', 'robots.txt',
]

export const getOtherPages = () =>
  load<Page[]>(
    `*[_type == "page" && defined(slug.current) && !(slug.current in $reserved)]{title, "slug": slug.current, summary, body, seoDescription}`,
    {reserved: RESERVED_PAGE_SLUGS},
    [],
  )
