import { SITE_URL } from '#/lib/site'
import { blogCache } from './cache'
import { blogDescription, blogTitle, blogUrl } from './metadata'
import type { PostSummary } from './post'
// The preview aliases include private drafts. Discovery always uses the public list.
import { published } from './published'

const posts: readonly PostSummary[] = published

function xml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function sitemap() {
  // Syndicated articles point to their original publisher as canonical.
  const urls = [
    { url: SITE_URL + '/', modified: undefined },
    { url: blogUrl, modified: undefined },
    ...posts
      .filter((post) => !post.originalUrl)
      .map((post) => ({
        url: blogUrl + '/' + post.slug,
        modified: post.updated ?? post.date,
      })),
  ]
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(({ url, modified }) => {
      const lastmod = modified ? `<lastmod>${xml(modified)}</lastmod>` : ''
      return `<url><loc>${xml(url)}</loc>${lastmod}</url>`
    })
    .join('\n  ')}
</urlset>`,
    { headers: { ...blogCache, 'Content-Type': 'application/xml; charset=utf-8' } },
  )
}

export function feed() {
  const items = posts.slice(0, 20).map((post) => {
    const link = xml(blogUrl + '/' + post.slug)
    return `<item>
      <title>${xml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xml(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`
  })
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(blogTitle)}</title>
    <link>${blogUrl}</link>
    <description>${xml(blogDescription)}</description>
    <language>en</language>
    <atom:link href="${blogUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items.join('\n    ')}
  </channel>
</rss>`,
    { headers: { ...blogCache, 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  )
}
