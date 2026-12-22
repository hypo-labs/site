import type { MDXContent } from 'mdx/types'
import type { ComponentType } from 'react'
import { Byline } from './Byline'
import marcosPhoto from './authors/marcos.jpg'
import { Article, type ArticleProps } from './Article'
import { ResetIllustration } from './ResetIllustration'
import { Appendix } from './appendix/Appendix'
import { markdown } from './Markdown'
import Harvest from './posts/harvest-engineering.mdx'
import { HarvestIllustration } from './posts/harvest/HarvestIllustration'
import matheusPhoto from './authors/matheusps.webp'
import Reset from './posts/what-survives-a-reset.mdx'
import type { Author, Post } from './post'

const matheus: Author = { name: 'Matheus P. Silva', photo: matheusPhoto }
const marcos: Author = { name: 'Marcos Oliveira', photo: marcosPhoto }

type ArticleEntry = Omit<ArticleProps, 'children' | 'appendix'> & {
  slug: string
  originalUrl?: string
  body: MDXContent
  appendix?: ComponentType<{ author: Author }>
}

function article({ slug, originalUrl, body: Body, appendix: Catalog, ...props }: ArticleEntry): Post {
  return {
    slug,
    originalUrl,
    title: props.title,
    description: props.description,
    date: props.date,
    author: props.author,
    Byline: () => <Byline author={props.author} date={props.date} minutes={props.minutes} />,
    Content: () => (
      <Article {...props} appendix={Catalog && <Catalog author={props.author} />}>
        <Body components={markdown} />
      </Article>
    ),
  }
}

// Only explicitly registered, trusted local files can be previewed.
export const posts: readonly Post[] = [
  article({
    slug: 'harvest-engineering',
    title: 'Harvest Engineering',
    titleBreak: 1,
    description:
      'A method for long work with coding agents: agree on the proofs first, let the phases run, and come back to test the result.',
    date: '2026-09-02',
    author: matheus,
    category: 'Method',
    number: '001',
    minutes: 5,
    motion: 'scroll',
    illustration: HarvestIllustration,
    body: Harvest,
    originalUrl: 'https://koi.hypolabs.co/en/stories/harvest-engineering',
  }),
  article({
    slug: 'what-survives-a-reset',
    title: 'What survives a reset?',
    titleBreak: 2,
    description:
      'Give a coding agent a bug, then clear the conversation. What does it need to pick up where it left off?',
    date: '2026-12-21',
    author: marcos,
    category: 'Coding agents',
    number: 'Demo',
    minutes: 2,
    motion: 'scroll',
    illustration: ResetIllustration,
    scrub: { start: 'Chat intact', end: 'Cleared', label: 'Conversation cleared' },
    body: Reset,
    appendix: Appendix,
  }),
]
