import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { feedLink } from '#/blog/metadata'
import { LatestNote } from '#/blog/LatestNote'
import { published } from '#/blog/published'
import { Logo } from '#/components/Logo'
import { ParticleField, type FieldStatus } from '#/components/ParticleField'
import { GITHUB_ORG, SITE_TITLE, SITE_URL, TOOLS } from '#/lib/site'

export const Route = createFileRoute('/')({
  component: Home,
  head: () => ({
    links: [
      { rel: 'canonical', href: SITE_URL + '/' },
      feedLink,
    ],
    meta: [
      { title: SITE_TITLE },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Hypo Labs',
          url: SITE_URL + '/',
          publisher: { '@type': 'Organization', name: 'Hypo Labs', url: SITE_URL, sameAs: [GITHUB_ORG] },
        },
      },
    ],
  }),
})

const TAPE = ['Under construction', 'Hold your hype', 'Try hards only', 'Hype levels: contained']

const REPO = (name: string) => `${GITHUB_ORG}/${name}`

type Source = { name: string; what: string; href: string }

type Status = 'Holding up' | 'Testing' | 'Disproved' | 'Queued' | 'Classified'

const HYPOTHESES: { n: string; claim: string | null; source: Source | null; status: Status }[] = [
  {
    n: 'H-01',
    claim: 'Agents can carry multi-week engineering work if the plan and proof live in the repo, not in the chat.',
    source: { name: 'Koi', what: 'long-running agent work', href: TOOLS[0].href },
    status: 'Holding up',
  },
  {
    n: 'H-02',
    claim: 'Reviewing the running artifact beats reviewing its diff.',
    source: { name: 'Scena', what: 'artifact review', href: TOOLS[1].href },
    status: 'Testing',
  },
  {
    n: 'H-03',
    claim: 'A well-structured HTML page beats a long markdown file as an agent’s handoff.',
    source: { name: 'html-artifact', what: 'agent skill for HTML reading pages', href: REPO('html-artifact') },
    status: 'Testing',
  },
  {
    n: 'H-04',
    claim: 'AI writes worse in Portuguese than in English, and a style pass fixes most of it.',
    source: { name: 'pt-br', what: 'agent skill for Brazilian Portuguese', href: REPO('pt-br') },
    status: 'Holding up',
  },
  { n: 'H-05', claim: null, source: null, status: 'Classified' },
]

const STATUS_STYLE: Record<Status, string> = {
  'Holding up': 'bg-ok text-bg border-ok',
  Testing: 'border-hot text-hot',
  Disproved: 'border-fg text-fg line-through',
  Queued: 'border-line text-muted',
  Classified: 'bg-fg text-bg border-fg',
}

const STATUS_KEY: { status: Status; meaning: string }[] = [
  { status: 'Holding up', meaning: 'Nothing has broken it yet.' },
  { status: 'Testing', meaning: 'Too early to call.' },
  { status: 'Disproved', meaning: 'We were wrong. It stays listed.' },
]

const MANIFESTO =
  'Hypo Labs is an open R&D organization building developer and AI primitives to test what actually works in software engineering.'

function Home() {
  const [paused, setPaused] = useState(false)
  const [field, setField] = useState<FieldStatus>('loading')
  // Only invite people to play with the particles when they will respond.
  const hint = field === 'webgpu' && !paused ? 'motion-reduce:invisible' : 'invisible'

  return (
    <div data-motion={paused ? 'paused' : 'running'}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-bg"
      >
        Skip to content
      </a>

      {/* ── Top bar ─────────────────────────────────────────── */}
      <header className="site-header gutter fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 font-mono text-xs tracking-wide uppercase sm:px-8">
        <a href="/" className="group flex items-center gap-3 text-fg no-underline" aria-label="Hypo Labs, home">
          <Logo />
          <span className="hidden font-bold sm:inline">
            Hypo<span className="text-hot">/</span>Labs
          </span>
        </a>

        <div className="flex items-center gap-5 sm:gap-8">
          <button
            type="button"
            className="header-action uppercase motion-reduce:hidden"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
          <a href={GITHUB_ORG} className="header-action">
            GitHub
          </a>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ──────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-title"
          className="hero gutter relative isolate flex min-h-svh flex-col justify-end overflow-clip px-5 pt-24 pb-14 sm:px-8"
        >
          <ParticleField paused={paused} onStatus={setField} />
          <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 id="hero-title" className="display display-xl">
                <span className="reveal-line" style={{ ['--i' as string]: 0 }}>
                  <span>Hold</span>
                </span>{' '}
                <span className="reveal-line" style={{ ['--i' as string]: 1 }}>
                  <span className="outline-text">your</span>
                </span>{' '}
                <span className="reveal-line" style={{ ['--i' as string]: 2 }}>
                  <span className="text-accent">hype.</span>
                </span>
              </h1>

              <p
                className="wide fade-in mt-6 max-w-[34ch] text-[clamp(1.25rem,1rem+1.1vw,1.875rem)] leading-[1.15] font-extrabold text-balance"
                style={{ ['--d' as string]: '550ms' }}
              >
                Hypo Labs is an open R&amp;D organization testing what actually works in software engineering.
              </p>
              <p
                className="fade-in mt-3 max-w-[52ch] text-base text-pretty text-muted sm:text-lg"
                style={{ ['--d' as string]: '700ms' }}
              >
                The next thing is under construction. Keep your curiosity dangerously high.
              </p>
              <div
                className="fade-in mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"
                style={{ ['--d' as string]: '800ms' }}
              >
                <p id="shipping-label">Already shipping:</p>
                <ul className="flex gap-3" role="list" aria-labelledby="shipping-label">
                  {TOOLS.map((t) => (
                    <li key={t.name}>
                      <a href={t.href} className="tool-link">
                        {t.name}
                        <DiagonalArrow className="size-[0.8em]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p
                className={`fade-in mt-6 font-mono text-xs tracking-wide text-muted uppercase lg:hidden ${hint}`}
                style={{ ['--d' as string]: '900ms' }}
                aria-hidden="true"
              >
                <HookArrow className="text-accent" />
                Tap to release the hype
              </p>
            </div>

            <p
              className={`fade-in hidden max-w-[24ch] border-t border-line pt-4 font-mono text-xs leading-relaxed tracking-wide text-muted uppercase lg:block ${hint}`}
              style={{ ['--d' as string]: '900ms' }}
              aria-hidden="true"
            >
              Move through it. Click to release the hype.
              <br />
              <span className="text-fg">It always comes back.</span>
            </p>
          </div>
        </section>

        {/* ── Hazard tape ───────────────────────────────────── */}
        <div className="relative z-10 -my-6 overflow-x-clip py-10" aria-hidden="true">
          <Tape className="-rotate-2" speed="42s" />
          <Tape className="tape--stripes absolute inset-x-0 top-1/2 -z-10 h-12 -translate-y-1/2 rotate-[1.5deg]" stripesOnly />
        </div>
        <p className="sr-only">Under construction. Hold your hype.</p>

        {/* ── Manifesto ─────────────────────────────────────── */}
        <section aria-labelledby="manifesto-title" className="gutter px-5 pt-20 sm:px-8 sm:pt-40">
          <div className="mx-auto max-w-7xl 3xl:max-w-none">
            <p className="font-mono text-xs tracking-wide text-accent uppercase">Manifesto</p>
            <h2
              id="manifesto-title"
              className="display mt-6 text-[clamp(3.25rem,1rem+9vw,10rem)] text-balance max-sm:text-[clamp(3.25rem,1rem+13vw,5rem)]"
            >
              Beneath the hype, there is only the{' '}
              <span className="whitespace-nowrap">
                <span className="text-accent">Hypo</span>
                <span className="outline-text">thesis.</span>
              </span>
            </h2>

            <div className="mt-14 grid gap-6 border-t-2 border-fg pt-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
              <p className="font-mono text-xs leading-relaxed tracking-wide text-muted uppercase">
                Hypo Labs
                <br />
                Open R&amp;D
              </p>
              <p className="wide text-[clamp(1.5rem,1rem+2vw,2.75rem)] leading-[1.1] font-extrabold text-pretty">
                {MANIFESTO.split(' ').map((word, i) => (
                  <span key={i} className="manifesto-word">
                    {word}{' '}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>

        {/* ── Shipped tools ────────────────────────────────── */}
        <section aria-labelledby="peek-title" className="gutter px-5 pt-24 sm:px-8 sm:pt-32">
          <div className="mx-auto max-w-7xl 3xl:max-w-none">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-wide text-accent uppercase">Live now</p>
                <h2 id="peek-title" className="display mt-4 text-[clamp(3rem,1.5rem+6vw,7rem)]">
                  Two tools we <span className="outline-text">already</span> ship
                </h2>
              </div>
              <p className="max-w-[40ch] text-pretty text-muted lg:text-right">
                Both are ready to use. Open the site, or read the code on GitHub.
              </p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-2 md:grid-rows-[auto_1fr_auto_auto_auto] md:gap-y-0" role="list">
              {TOOLS.map((p) => (
                <li key={p.name} className="peek-card flex min-h-[26rem] flex-col p-6 sm:p-8 md:row-span-5 md:grid md:grid-rows-subgrid">
                  <h3 className="mt-auto pt-16">
                    <a href={p.href} className="peek-card__link display block text-[clamp(4.5rem,2.5rem+7vw,9rem)] focus-visible:outline-none">
                      {p.name}
                    </a>
                  </h3>
                  {/* After the title in the DOM so the tool comes before its source code; shown first. */}
                  <div className="order-first flex items-center justify-between gap-4 font-mono text-xs tracking-wide uppercase">
                    <span>{p.n} / 02</span>
                    <a
                      href={p.repo}
                      className="peek-card__secondary rounded-full border border-current px-3 py-1.5"
                    >
                      GitHub<span className="sr-only">: {p.name} source code</span>
                    </a>
                  </div>
                  <p className="wide mt-4 text-xl leading-tight font-extrabold text-balance sm:text-2xl">
                    {p.tagline}
                  </p>
                  <p className="mt-3 max-w-[48ch] text-pretty text-muted">{p.body}</p>
                  <div className="mt-8 flex items-center justify-between gap-4" aria-hidden="true">
                    <span className="font-mono text-xs tracking-wide uppercase">{p.host}</span>
                    <ArrowButton />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {published[0] && (
          <section aria-labelledby="notes-title" className="gutter px-5 pt-24 sm:px-8 sm:pt-32">
            <div className="mx-auto max-w-7xl 3xl:max-w-none">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-fg pb-6">
                <h2 id="notes-title" className="display text-[clamp(3rem,1.5rem+6vw,7rem)]">
                  Field <span className="outline-text">notes</span>
                </h2>
                <a href="/blog" className="source-link flex min-h-11 items-center gap-2 font-mono text-xs tracking-wide uppercase">
                  All notes
                  <DiagonalArrow className="size-4" />
                </a>
              </div>
              <LatestNote post={published[0]} />
            </div>
          </section>
        )}

        {/* ── Hypothesis log ────────────────────────────────── */}
        <section aria-labelledby="log-title" className="gutter px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-7xl 3xl:max-w-none">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-fg pb-6">
              <div>
                <p className="font-mono text-xs tracking-wide text-accent uppercase">Under test</p>
                <h2 id="log-title" className="display mt-4 text-[clamp(3rem,1.5rem+6vw,7rem)]">
                  Hypothesis log
                </h2>
              </div>
              <p className="font-mono text-xs tracking-wide text-muted uppercase">
                {HYPOTHESES.filter((h) => h.claim).length} public · {HYPOTHESES.filter((h) => !h.claim).length} classified · opened Dec 2026
              </p>
            </div>

            <ol>
              {HYPOTHESES.map((h) => (
                <li
                  key={h.n}
                  className="log-item grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 border-b border-line py-8 sm:grid-cols-[5rem_1fr_auto] sm:gap-x-10"
                >
                  <span className="pt-2 font-mono text-xs tracking-wide text-muted uppercase">{h.n}</span>

                  <div className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                    {h.claim && h.source ? (
                      <>
                        <p className="wide max-w-[34ch] text-[clamp(1.35rem,1rem+1.4vw,2.25rem)] leading-[1.12] font-extrabold text-pretty">
                          {h.claim}
                        </p>
                        <p className="mt-3 font-mono text-xs tracking-wide text-muted uppercase">
                          Grounded in{' '}
                          <a href={h.source.href} className="source-link">
                            {h.source.name}
                          </a>
                          , {h.source.what}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="sr-only">Classified hypothesis. Details are not public yet.</p>
                        <div className="flex w-full max-w-[38rem] flex-col gap-2.5 pt-1" aria-hidden="true">
                          <span className="redacted w-[92%]" />
                          <span className="redacted w-[64%]" />
                        </div>
                        <p className="mt-4 font-mono text-xs tracking-wide text-muted uppercase" aria-hidden="true">
                          Grounded in <span className="text-fg">something unannounced</span>
                        </p>
                      </>
                    )}
                  </div>

                  <span
                    className={`justify-self-end rounded-full border px-3 py-1 font-mono text-xs tracking-wide whitespace-nowrap uppercase ${STATUS_STYLE[h.status]}`}
                  >
                    {h.status}
                  </span>
                </li>
              ))}
            </ol>

            <dl className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-3">
              {STATUS_KEY.map((k) => (
                <div key={k.status}>
                  <dt className="font-bold">{k.status}</dt>
                  <dd className="text-muted">{k.meaning}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 max-w-[60ch] text-lg text-pretty">
              Every tool we ship starts as a claim we can be wrong about. When one breaks, it goes
              on this list as <strong>disproved</strong>, not quietly deleted.
            </p>
            <p className="mt-3 max-w-[60ch] text-pretty text-muted">
              Each claim links to the tool it comes from. Test write-ups aren’t linked here yet.
            </p>
          </div>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="gutter overflow-clip border-t border-line px-5 pt-16 pb-8 sm:px-8">
        <p
          className="giant-word display outline-text text-[clamp(6rem,1rem+24vw,24rem)] leading-[0.78] max-sm:text-[calc((100vw_-_2.5rem)/2.05)] 3xl:text-[calc(min(100vw_-_8rem,1920px_-_8rem)/2.05)] whitespace-nowrap select-none"
          aria-hidden="true"
        >
          Hypo
        </p>
        <nav aria-label="Tools and source code" className="mt-10">
          <ul className="flex flex-wrap gap-3" role="list">
            {[...TOOLS, { name: 'GitHub', href: GITHUB_ORG }].map((l) => (
              <li key={l.name}>
                <a href={l.href} className="tool-link">
                  {l.name}
                  <DiagonalArrow className="size-[0.8em]" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex flex-col items-start gap-2 font-mono sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 text-xs tracking-wide text-muted uppercase">
          <p>© {new Date().getFullYear()} Hypo Labs</p>
          <p>Built loudly. Shipped quietly.</p>
          <p>Try hards beyond this point</p>
        </div>
      </footer>
    </div>
  )
}

function Tape({ className = '', speed, stripesOnly }: { className?: string; speed?: string; stripesOnly?: boolean }) {
  if (stripesOnly) return <div className={`tape ${className}`} />
  // The track is duplicated so translating by -50% loops seamlessly.
  const run = [...TAPE, ...TAPE]
  return (
    <div className={`tape overflow-clip py-3 ${className}`}>
      <div className="marquee" style={{ ['--speed' as string]: speed }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {run.map((t, i) => (
              <span
                key={i}
                className="display flex items-center gap-6 px-6 text-[clamp(1.75rem,1.2rem+2vw,3rem)]"
              >
                {t}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Star() {
  return (
    <svg width="0.7em" height="0.7em" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
    </svg>
  )
}

/** A "↳" drawn to sit on the mono font's baseline: em-sized, stroke weight
 *  matched to JetBrains Mono Regular. */
function HookArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`hook-arrow ${className}`}
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      aria-hidden="true"
    >
      {/* Stem ends inside the chevron (butt ends) so the tip stays sharp */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M3.5 1.75V10.5H12" />
        <path d="M10 7.5l3 3-3 3" />
      </g>
    </svg>
  )
}

/** Same grid, stroke and square ends as HookArrow, so the arrows read as one family. */
function DiagonalArrow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      {/* The shaft stops inside the head (butt ends) so the tip is one clean
          mitered corner, with no cap poking past it. */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M3.5 12.5 12 4" />
        <path d="M5 4H12V11" />
      </g>
    </svg>
  )
}

/** Round arrow "button" (decorative: the card's title link is the real target).
 *  Two arrows: on hover the first flies out top-right, the second slides in. */
function ArrowButton() {
  return (
    <span className="peek-arrow-btn">
      <DiagonalArrow className="peek-arrow peek-arrow--out" />
      <DiagonalArrow className="peek-arrow peek-arrow--in" />
    </span>
  )
}
