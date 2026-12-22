import { blogCache } from '#/blog/cache'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { posts } from '#blog-posts'
import { postHead } from '#/blog/metadata'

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
      updated: post.updated,
      category: post.category,
      socialImage: post.socialImage,
      originalUrl: post.originalUrl,
    }
  },
  headers: ({ loaderData }) => (loaderData ? blogCache : { 'Cache-Control': 'no-store' }),
  head: ({ loaderData: post }) => {
    if (!post) return { meta: [{ name: 'robots', content: 'noindex' }] }
    return postHead(post)
  },
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useLoaderData()
  const { Content } = posts.find((entry) => entry.slug === slug)!
  return <Content />
}
