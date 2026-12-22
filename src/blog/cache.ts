// Published pages contain no per-reader state. Cache them at the edge only.
// Keep drafts and error pages out of the shared cache.
export const blogCache: Record<string, string> = import.meta.env.MODE === 'production'
  ? { 'Vercel-CDN-Cache-Control': 'public, s-maxage=600, stale-while-revalidate=60' }
  : { 'Cache-Control': 'no-store' }
