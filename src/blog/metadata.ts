import { SITE_URL } from '#/lib/site'
import type { PostSummary } from './post'

export const blogUrl = SITE_URL + '/blog'
export const blogTitle = 'Field Notes — Hypo Labs'
export const blogDescription =
  'Engineering notes from Hypo Labs on building software and working with coding agents.'
export const feedLink = { rel: 'alternate', type: 'application/rss+xml', title: blogTitle, href: '/blog/feed.xml' }
const publisher = { '@type': 'Organization', name: 'Hypo Labs', url: SITE_URL }

type PostMetadata = Pick<
  PostSummary,
  'title' | 'description' | 'slug' | 'date' | 'category' | 'originalUrl' | 'socialImage' | 'updated'
> & { author: string }

function breadcrumbs(title: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Hypo Labs', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Field Notes', item: blogUrl },
      { '@type': 'ListItem', position: 3, name: title },
    ],
  }
}

function blogHead(title: string, description: string, url: string, schema: object, post?: PostMetadata) {
  const image = SITE_URL + (post ? (post.socialImage ?? '/og.png') : '/social/field-notes.png')
  const imageAlt = post && !post.socialImage ? 'Hold your hype. Hypo Labs.' : title
  const preview = import.meta.env.MODE === 'blog-preview'

  const structuredData = {
    '@context': 'https://schema.org',
    url,
    description,
    publisher,
    inLanguage: 'en',
    image: post && !post.socialImage ? undefined : image,
    ...schema,
  }

  return {
    links: [{ rel: 'canonical', href: url }, feedLink],
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: post ? 'article' : 'website' },
      { property: 'og:site_name', content: publisher.name },
      // The root supplies 1200 × 630 dimensions and the large Twitter card.
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
      ...(post
        ? [
            { name: 'author', content: post.author },
            { property: 'article:published_time', content: post.date },
            { property: 'article:section', content: post.category },
            ...(post.updated ? [{ property: 'article:modified_time', content: post.updated }] : []),
          ]
        : []),
      // HeadContent serializes JSON-LD and escapes script delimiters for SSR.
      ...(preview
        ? [{ name: 'robots', content: 'noindex' }]
        : [
            { name: 'robots', content: 'max-image-preview:large' },
            { 'script:ld+json': structuredData },
            ...(post ? [{ 'script:ld+json': breadcrumbs(post.title) }] : []),
          ]),
    ],
  }
}

export function indexHead(posts: readonly PostSummary[]) {
  return blogHead(blogTitle, blogDescription, blogUrl, {
    '@type': 'Blog',
    name: 'Field Notes',
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: post.originalUrl ?? blogUrl + '/' + post.slug,
      datePublished: post.date,
      author: { '@type': 'Person', name: post.author.name },
    })),
  })
}

export function postHead(post: PostMetadata) {
  const url = post.originalUrl ?? blogUrl + '/' + post.slug
  return blogHead(
    post.title + ' — Hypo Labs',
    post.description,
    url,
    {
      '@type': 'BlogPosting',
      mainEntityOfPage: url,
      headline: post.title,
      datePublished: post.date,
      dateModified: post.updated,
      author: { '@type': 'Person', name: post.author },
      articleSection: post.category,
      isPartOf: { '@type': 'Blog', name: 'Field Notes', url: blogUrl },
    },
    post,
  )
}
