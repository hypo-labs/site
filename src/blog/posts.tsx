import type { MDXContent } from 'mdx/types'
import { Article } from './Article'
import { markdown } from './Markdown'
import Harvest from './posts/harvest-engineering.mdx'
import { published } from './published'
import type { Post } from './post'

const bodies: Record<(typeof published)[number]['slug'], MDXContent> = {
  'harvest-engineering': Harvest,
}

export const posts: readonly Post[] = published.map((summary) => {
  const Body = bodies[summary.slug]
  return {
    ...summary,
    Content: () => (
      <Article {...summary}>
        <Body components={markdown} />
      </Article>
    ),
  }
})
