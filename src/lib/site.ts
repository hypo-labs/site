/** Production address, used for absolute URLs in social metadata. */
export const SITE_URL = 'https://hypolabs.co'

export const SITE_TITLE = 'Hypo Labs — Hold your hype'

export const GITHUB_ORG = 'https://github.com/hypo-labs'

/** The tools that are live today. */
export const TOOLS = [
  {
    n: '01',
    name: 'Koi',
    tagline: 'Long engineering work, carried across sessions.',
    body: 'Ports, migrations, big refactors. Koi runs the phases, checks each one, and calls you only when it needs a decision.',
    href: 'https://koi.hypolabs.co',
    host: 'koi.hypolabs.co',
    repo: 'https://github.com/hypo-labs/koi',
  },
  {
    n: '02',
    name: 'Scena',
    tagline: 'Make and review HTML artifacts with your coding agent.',
    body: 'Open a prototype, comment on the control you want changed, hand the thread to your agent. The preview refreshes as it works.',
    href: 'https://scena.hypolabs.co',
    host: 'scena.hypolabs.co',
    repo: 'https://github.com/hypo-labs/scena',
  },
] as const
