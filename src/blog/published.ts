import type { PostSummary } from './post'
import matheusPhoto from './authors/matheusps.webp'
import { HarvestIllustration } from './posts/harvest/HarvestIllustration'

// Newest first. The homepage and index only need the summaries and cover artwork.
export const published = [
  {
    slug: 'harvest-engineering',
    title: 'Harvest Engineering',
    titleBreak: 1,
    description:
      'A method for long work with coding agents: agree on the proofs first, let the phases run, and come back to test the result.',
    date: '2026-09-02',
    author: { name: 'Matheus P. Silva', photo: matheusPhoto },
    category: 'Method',
    number: '001',
    minutes: 5,
    motion: 'scroll',
    illustration: HarvestIllustration,
    originalUrl: 'https://koi.hypolabs.co/en/stories/harvest-engineering',
    socialImage: '/social/harvest-engineering.png',
  },
] as const satisfies readonly PostSummary[]

export { published as summaries }
