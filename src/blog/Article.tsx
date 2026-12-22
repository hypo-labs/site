import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { Logo } from '#/components/Logo'
import { TOOLS } from '#/lib/site'
import './article.css'

export type MotionMode = 'static' | 'scroll' | 'interactive'

const Motion = createContext<MotionMode>('static')

export function useMotion() {
  const mode = useContext(Motion)
  return { running: mode !== 'static', scroll: mode === 'scroll' }
}

export type ArticleProps = {
  title: string
  /** Number of words on the first line on phones. */
  titleBreak?: number
  description: string
  date: string
  author: string
  category: string
  number: string
  minutes: number
  motion: MotionMode
  illustration: ComponentType<{ progress: number; dark: boolean }>
  scrub?: { start: string; end: string; label: string }
  children: ReactNode
  appendix?: ReactNode
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function usePreferences() {
  // The server renders a still illustration and no inactive controls.
  const [preferences, setPreferences] = useState<{ dark: boolean; animate: boolean } | null>(null)
  useEffect(() => {
    const scheme = matchMedia('(prefers-color-scheme: dark)')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const sync = () => setPreferences({ dark: scheme.matches, animate: motion.matches })
    sync()
    scheme.addEventListener('change', sync)
    motion.addEventListener('change', sync)
    return () => {
      scheme.removeEventListener('change', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])
  return preferences
}

function Headline({ title, titleBreak }: Pick<ArticleProps, 'title' | 'titleBreak'>) {
  const words = title.trim().split(/\s+/)
  const accent = words.pop()
  const split = titleBreak && titleBreak > 0 && titleBreak <= words.length ? titleBreak : 0
  return (
    <h1>
      {split > 0 && words.slice(0, split).join(' ') + ' '}
      <span className={split ? 'title-break' : undefined}>
        {words.length > split && words.slice(split).join(' ') + ' '}
        <em>{accent}</em>
      </span>
    </h1>
  )
}

type CoverProps = Pick<ArticleProps, 'motion' | 'illustration' | 'scrub'> & {
  paused: boolean
  dark: boolean
}

function Cover({
  motion,
  illustration: Illustration,
  scrub = { start: 'Start', end: 'End', label: 'Illustration progress' },
  paused,
  dark,
}: CoverProps) {
  // Keep frame updates within the cover, away from the article and appendix.
  const plate = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [manual, setManual] = useState(0)

  useEffect(() => {
    const node = plate.current
    if (!node || motion !== 'scroll' || paused) return
    let distance = 1
    let pending = 0
    let last = -1
    const paint = () => {
      pending = 0
      const next = Math.max(0, Math.min(1, window.scrollY / distance))
      if (next !== last) setScrollProgress(next)
      last = next
    }
    const schedule = () => {
      if (pending || (last === 1 && window.scrollY >= distance)) return
      pending = requestAnimationFrame(paint)
    }
    const measure = () => {
      const { top, height } = node.getBoundingClientRect()
      distance = Math.max(1, window.scrollY + top + height * 0.12)
      schedule()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(node)
    if (node.previousElementSibling) resize.observe(node.previousElementSibling)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(pending)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [motion, paused])

  const progress = motion === 'interactive' ? manual / 100 : motion === 'scroll' ? scrollProgress : 0
  return (
    <>
      <div className="plate" ref={plate}>
        <Illustration progress={progress} dark={dark} />
      </div>
      {motion === 'interactive' && (
        <label className="mono scrub" id="scrub">
          {scrub.start}
          <input
            id="progress"
            type="range"
            min={0}
            max={100}
            value={manual}
            disabled={paused}
            aria-label={scrub.label}
            aria-valuetext={manual + '%'}
            onChange={(event) => setManual(event.currentTarget.valueAsNumber)}
          />
          {scrub.end}
        </label>
      )}
    </>
  )
}

export function Article({
  title,
  titleBreak,
  description,
  date,
  author,
  category,
  number,
  minutes,
  motion,
  illustration,
  scrub,
  children,
  appendix,
}: ArticleProps) {
  const preferences = usePreferences()
  const [override, setOverride] = useState<boolean | null>(null)
  const [large, setLarge] = useState(false)
  const [paused, setPaused] = useState(false)
  const dark = override ?? preferences?.dark ?? false
  const mode = preferences?.animate ? motion : 'static'
  const action = paused ? 'Resume motion' : 'Pause motion'
  return (
    <div
      className={large ? 'blog large' : 'blog'}
      data-motion={mode === 'static' || paused ? 'paused' : 'running'}
      data-motion-mode={motion}
      data-theme={override === null ? undefined : dark ? 'dark' : 'light'}
      id="top"
    >
      <a className="skip" href="#article-body">
        Skip to article
      </a>
      <header className="reading-header">
        <a href="/" className="brand mono">
          <Logo />
          <span>
            Hypo<span>/</span>Labs
          </span>
        </a>
        {preferences && (
          <div className="reading-controls">
            {mode !== 'static' && (
              <button
                type="button"
                id="motion"
                aria-label={action}
                title={action}
                onClick={() => setPaused(!paused)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
                  <path d={paused ? 'M5 2L17 10L5 18Z' : 'M5 3H8V17H5ZM12 3H15V17H12Z'} />
                </svg>
              </button>
            )}
            <button
              type="button"
              id="size"
              aria-label="Larger text"
              aria-pressed={large}
              onClick={() => setLarge(!large)}
            >
              Aa
            </button>
            <button
              type="button"
              id="theme"
              aria-label="Dark theme"
              aria-pressed={dark}
              onClick={() => setOverride(!dark)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 2a8 8 0 010 16Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        )}
      </header>
      <Motion value={paused ? 'static' : mode}>
        <main>
          <article>
            <div className="hero">
              <div className="mono kicker">
                <a href="/blog">Field notes / {number}</a>
                <span aria-hidden="true">·</span>
                {category}
              </div>
              <Headline title={title} titleBreak={titleBreak} />
              <p className="deck">{description}</p>
              <div className="mono meta">
                <span>{author}</span>
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                <span>{minutes} min read</span>
              </div>
            </div>
            <Cover motion={mode} paused={paused} illustration={illustration} scrub={scrub} dark={dark} />
            <div className="copy" id="article-body" tabIndex={-1}>
              {children}
            </div>
          </article>
          {appendix}
        </main>
      </Motion>
      <footer className="reading-footer mono">
        <a href="#top">Back to top</a>
        <a href={TOOLS[0].href}>
          Explore {TOOLS[0].name}
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 10L10 2M2 2H10V10" fill="none" stroke="currentColor" />
          </svg>
        </a>
      </footer>
    </div>
  )
}
