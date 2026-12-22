import { useId, useState, type ReactNode } from 'react'

import { CopyButton, useHydrated } from '../CopyButton'

export function Heading({ id, level, children }: { id: string; level: 3 | 4 | 5 | 6; children: ReactNode }) {
  const Tag = `h${level}` as const
  return (
    <Tag id={id}>
      <a href={`#${id}`}>{children}</a>
      <CopyButton
        icon
        label={`Copy link to ${children}`}
        text={() => {
          const url = new URL(window.location.href)
          url.hash = id
          return url.href
        }}
      />
    </Tag>
  )
}

export function Chapter({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="chapter" aria-labelledby={id}>
      <div className="chapter-nav">
        <span>Appendix / {number}</span>
        <a href="#specimens">Index</a>
      </div>
      <Heading id={id} level={3}>
        {title}
      </Heading>
      {children}
    </section>
  )
}

export function GlossaryTerm({ children, definition }: { children: ReactNode; definition: ReactNode }) {
  const id = useId()
  const hydrated = useHydrated()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className="term"
        type="button"
        disabled={!hydrated}
        aria-expanded={open}
        aria-controls={id}
        aria-describedby={id}
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        {children}
      </button>
      <span className="gloss" id={id} data-unhydrated={!hydrated || undefined} role="tooltip">
        {definition}
      </span>
    </>
  )
}
