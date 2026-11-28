import {createClient, type QueryParams} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'yur3yvdd'
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production'

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-02-19',
  // Static build: always read fresh, published content
  useCdn: false,
  perspective: 'published',
})

/**
 * Strict mode: a failed query fails the build, so Vercel keeps the last good
 * deployment live instead of publishing an empty site. On by default on Vercel
 * and in CI; override with SANITY_STRICT=1 or SANITY_STRICT=0.
 */
const env = typeof process !== 'undefined' ? process.env : {}
export const STRICT = env.SANITY_STRICT ? env.SANITY_STRICT === '1' : Boolean(env.VERCEL || env.CI)

/**
 * Fetch helper used by every page. In strict mode a failed query throws.
 * Locally (non-strict) it logs and returns the fallback (empty list / null) so
 * you can work on layout without Sanity access.
 * `required` also fails a strict build when the query returns nothing.
 */
export async function load<T>(query: string, params: QueryParams = {}, fallback: T, required = false): Promise<T> {
  let result: T | null
  try {
    result = await client.fetch<T>(query, params)
  } catch (err) {
    const msg = `[sanity] query failed: ${(err as Error).message}`
    if (STRICT) throw new Error(`${msg}. Build stopped so the live site is not replaced with an empty one.`)
    console.warn(`${msg}; using fallback (local build only)`)
    return fallback
  }
  if (result == null && required && STRICT) {
    throw new Error(`[sanity] required content missing for query: ${query.slice(0, 80)}. Check project ID, dataset and that it is published.`)
  }
  return (result ?? fallback) as T
}

const builder = createImageUrlBuilder({projectId, dataset})

type ImageSource = Parameters<typeof builder.image>[0]

/** Sized, auto-format (AVIF/WebP) image URL from the Sanity CDN. */
export function imageUrl(source: ImageSource, width: number, height?: number) {
  let b = builder.image(source).width(width).auto('format').quality(70).fit('max')
  if (height) b = b.height(height).fit('crop')
  return b.url()
}
