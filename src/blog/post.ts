import type { ComponentType } from 'react'

export interface Post {
  slug: string
  title: string
  description: string
  date: string
  Content: ComponentType
}
