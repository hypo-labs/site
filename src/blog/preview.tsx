import { Article } from './Article'
import { markdown } from './Markdown'
import marcosPhoto from './authors/marcos.jpg'
import { ResetIllustration } from './ResetIllustration'
import { Appendix } from './appendix/Appendix'
import Reset from './posts/what-survives-a-reset.mdx'
import type { Post, PostSummary } from './post'
import { posts as publicPosts } from './posts'

const demo: PostSummary = {
  slug: 'what-survives-a-reset',
  title: 'What survives a reset?',
  titleBreak: 2,
  description:
    'Give a coding agent a bug, then clear the conversation. What does it need to pick up where it left off?',
  date: '2026-12-21',
  author: { name: 'Marcos Oliveira', photo: marcosPhoto },
  category: 'Coding agents',
  number: 'Demo',
  minutes: 2,
  motion: 'scroll',
  illustration: ResetIllustration,
  scrub: { start: 'Chat intact', end: 'Cleared', label: 'Conversation cleared' },
}

export const posts: readonly Post[] = [
  ...publicPosts,
  {
    ...demo,
    Content: () => (
      <Article {...demo} appendix={<Appendix author={demo.author} />}>
        <Reset components={markdown} />
      </Article>
    ),
  },
]

export { posts as summaries }
