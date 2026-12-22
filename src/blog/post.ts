import type { ComponentType } from 'react'
import type { ArticleProps } from './Article'

export interface Author {
  name: string
  photo?: string
}

export type PostSummary = Omit<ArticleProps, 'children' | 'appendix'> & {
  slug: string
  originalUrl?: string
}

export type Post = PostSummary & { Content: ComponentType }
