import { createFileRoute } from '@tanstack/react-router'
import { feed } from '#/blog/discovery.server'

export const Route = createFileRoute('/blog/feed.xml')({
  server: { handlers: { GET: feed } },
})
