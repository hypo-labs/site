import { createFileRoute } from '@tanstack/react-router'
import { FieldNotes } from '#/blog/FieldNotes'
import { summaries } from '#blog-index'
import { SITE_URL } from '#/lib/site'

const title = 'Field Notes — Hypo Labs'
const description = 'Engineering notes from Hypo Labs on building software and working with coding agents.'
const url = SITE_URL + '/blog'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    links: [{ rel: 'canonical', href: url }],
    meta: [
      { title },
      ...(import.meta.env.MODE === 'blog-preview' ? [{ name: 'robots', content: 'noindex' }] : []),
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
    ],
  }),
  component: () => <FieldNotes posts={summaries} />,
})
