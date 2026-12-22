import { createFileRoute, notFound } from '@tanstack/react-router'
import { posts } from '#blog-posts'
import { SITE_URL } from '#/lib/site'

export const Route = createFileRoute('/blog/{-$slug}')({
  loader: async ({ params: { slug } }) => {
    const { posts } = await import('#blog-posts')
    if (!posts.length) throw notFound()
    if (!slug) return null
    const post = posts.find((entry) => entry.slug === slug)
    if (!post) throw notFound()
    return {
      title: post.title,
      description: post.description,
      slug: post.slug,
      author: post.author.name,
      originalUrl: post.originalUrl,
    }
  },
  head: ({ loaderData: post }) => {
    const title = (post?.title ?? 'Field notes') + ' — Hypo Labs'
    const description = post?.description ?? 'Engineering notes from Hypo Labs.'
    return {
      links: post?.originalUrl ? [{ rel: 'canonical', href: post.originalUrl }] : [],
      meta: [
        { title },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'description', content: description },
        ...(post ? [{ name: 'author', content: post.author }] : []),
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: post ? 'article' : 'website' },
        { property: 'og:url', content: post?.originalUrl ?? SITE_URL + '/blog' + (post ? '/' + post.slug : '') },
      ],
    }
  },
  component: Blog,
})

function Blog() {
  const post = Route.useLoaderData()
  if (post) {
    const { Content } = posts.find((entry) => entry.slug === post.slug)!
    return <Content />
  }
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <a className="font-mono text-sm uppercase hover:text-accent" href="/">
        Hypo Labs
      </a>
      <h1 className="display my-14 text-7xl sm:text-9xl">Field notes</h1>
      {posts.map(({ slug, title, description, Byline }) => (
        <a key={slug} className="block border-t border-line py-8 hover:text-accent" href={'/blog/' + slug}>
          <Byline />
          <h2 className="my-3 text-3xl font-bold">{title}</h2>
          <p className="text-lg text-muted">{description}</p>
        </a>
      ))}
    </main>
  )
}
