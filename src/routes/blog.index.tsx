import { blogCache } from '#/blog/cache'
import { createFileRoute } from '@tanstack/react-router'
import { FieldNotes } from '#/blog/FieldNotes'
import { summaries } from '#blog-index'
import { indexHead } from '#/blog/metadata'

export const Route = createFileRoute('/blog/')({
  headers: () => blogCache,
  head: () => indexHead(summaries),
  component: () => <FieldNotes posts={summaries} />,
})
