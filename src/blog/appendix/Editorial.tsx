import { useEffect, useState, type ReactNode } from 'react'

import { CopyButton, useHydrated } from '../CopyButton'

export function useMotion(ref: { current: HTMLElement | null }) {
  const [motion, setMotion] = useState({ running: false, scroll: false })
  useEffect(() => {
    const blog = ref.current?.closest<HTMLElement>('.blog')
    if (!blog) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      const running = !preference.matches && blog.dataset.motion === 'running'
      setMotion({ running, scroll: running && blog.dataset.motionMode === 'scroll' })
    }
    const observer = new MutationObserver(sync)
    observer.observe(blog, { attributes: true, attributeFilter: ['data-motion', 'data-motion-mode'] })
    preference.addEventListener('change', sync)
    sync()
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', sync)
    }
  }, [ref])
  return motion
}

export function Heading({ id, level, children }: { id: string; level: 3 | 4 | 5 | 6; children: ReactNode }) {
  const Tag = `h${level}` as const
  return (
    <Tag id={id}>
      <a href={`#${id}`}>{children}</a>
      <CopyButton icon label={`Copy link to ${children}`} text={() => {
        const url = new URL(window.location.href)
        url.hash = id
        return url.href
      }} />
    </Tag>
  )
}

export function Chapter({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section className="chapter" aria-labelledby={id}>
      <div className="chapter-nav"><span>Appendix / {number}</span><a href="#specimens">Index</a></div>
      <Heading id={id} level={3}>{title}</Heading>
      {children}
    </section>
  )
}

export function GlossaryTerm({ children, definition }: { children: ReactNode; definition: ReactNode }) {
  const hydrated = useHydrated()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className="term"
        type="button"
        disabled={!hydrated}
        aria-expanded={open}
        aria-controls="definition"
        aria-describedby="definition"
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >{children}</button>
      <span className="gloss" id="definition" data-unhydrated={!hydrated || undefined} role="tooltip">{definition}</span>
    </>
  )
}
