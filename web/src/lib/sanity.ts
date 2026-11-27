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
 * Fetch helper used by every page. A failed query must never break the build,
 * so it logs and returns the fallback (empty list / null) instead of throwing.
 */
export async function load<T>(query: string, params: QueryParams = {}, fallback: T): Promise<T> {
  try {
    const result = await client.fetch<T>(query, params)
    return (result ?? fallback) as T
  } catch (err) {
    console.warn(`[sanity] query failed, using fallback: ${(err as Error).message}`)
    return fallback
  }
}

const builder = createImageUrlBuilder({projectId, dataset})

type ImageSource = Parameters<typeof builder.image>[0]

/** Sized, auto-format (AVIF/WebP) image URL from the Sanity CDN. */
export function imageUrl(source: ImageSource, width: number, height?: number) {
  let b = builder.image(source).width(width).auto('format').quality(70).fit('max')
  if (height) b = b.height(height).fit('crop')
  return b.url()
}
