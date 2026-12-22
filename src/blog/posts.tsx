import type { MDXContent } from 'mdx/types'
import { Article, type ArticleProps } from './Article'
import { ResetIllustration } from './ResetIllustration'
import { Appendix } from './appendix/Appendix'
import { markdown } from './Markdown'
import Reset from './posts/what-survives-a-reset.mdx'
import type { Post } from './post'

type ArticleEntry = Omit<ArticleProps, 'children'> & { slug: string; body: MDXContent }

function article({ slug, body: Body, ...props }: ArticleEntry): Post {
  return {
    slug,
    title: props.title,
    description: props.description,
    date: props.date,
    Content: () => (
      <Article {...props}>
        <Body components={markdown} />
      </Article>
    ),
  }
}

// Only explicitly registered, trusted local files can be previewed.
export const posts: readonly Post[] = [
  article({
    slug: 'what-survives-a-reset',
    title: 'What survives a reset?',
    titleBreak: 2,
    description:
      'Give a coding agent a bug, then clear the conversation. What does it need to pick up where it left off?',
    date: '2026-12-21',
    author: 'Hypo Labs',
    category: 'Coding agents',
    number: '001',
    minutes: 2,
    motion: 'scroll',
    illustration: ResetIllustration,
    scrub: { start: 'Chat intact', end: 'Cleared', label: 'Conversation cleared' },
    body: Reset,
    appendix: <Appendix />,
  }),
]
