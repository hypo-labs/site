import { createFileRoute, notFound } from '@tanstack/react-router'
import { posts } from '#blog-posts'
import { SITE_URL } from '#/lib/site'

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params: { slug } }) => {
    const { posts } = await import('#blog-posts')
    const post = posts.find((entry) => entry.slug === slug)
    if (!post) throw notFound()
    return {
      title: post.title,
      description: post.description,
      slug: post.slug,
      author: post.author.name,
      date: post.date,
      originalUrl: post.originalUrl,
    }
  },
  head: ({ loaderData: post }) => {
    if (!post) return { meta: [{ name: 'robots', content: 'noindex' }] }
    const title = post.title + ' — Hypo Labs'
    const canonical = post.originalUrl ?? SITE_URL + '/blog/' + post.slug
    return {
      links: [{ rel: 'canonical', href: canonical }],
      meta: [
        { title },
        ...(import.meta.env.MODE === 'blog-preview' ? [{ name: 'robots', content: 'noindex' }] : []),
        { name: 'description', content: post.description },
        { name: 'author', content: post.author },
        { property: 'og:title', content: title },
        { property: 'og:description', content: post.description },
        { property: 'og:type', content: 'article' },
        { property: 'article:published_time', content: post.date },
        { property: 'og:url', content: canonical },
      ],
    }
  },
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useLoaderData()
  const { Content } = posts.find((entry) => entry.slug === slug)!
  return <Content />
}
