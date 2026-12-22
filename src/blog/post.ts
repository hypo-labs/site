import type { ComponentType } from 'react'

export interface Author {
  name: string
  photo?: string
}

export interface Post {
  slug: string
  originalUrl?: string
  title: string
  description: string
  date: string
  author: Author
  Byline: ComponentType
  Content: ComponentType
}
