import type {APIRoute} from 'astro'
import {getEvents, getOtherPages, getPosts, getResources} from '../lib/queries'

const STATIC = ['/', '/about/', '/about/leadership/', '/about/faqs/', '/members/', '/members/join/', '/resources/', '/news/', '/events/', '/contact/']

export const GET: APIRoute = async ({site}) => {
  const [posts, events, resources, pages] = await Promise.all([getPosts(), getEvents(), getResources(), getOtherPages()])
  const paths = [
    ...STATIC,
    ...posts.map((p) => `/news/${p.slug}/`),
    ...events.map((e) => `/events/${e.slug}/`),
    ...resources.map((r) => `/resources/${r.slug}/`),
    ...new Set([...pages.map((p) => `/${p.slug}/`), '/accessibility/', '/privacy/']),
  ]
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n')}
</urlset>`
  return new Response(body, {headers: {'Content-Type': 'application/xml'}})
}
