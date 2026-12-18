import { createFileRoute } from '@tanstack/react-router'
import { ParticleField } from '#/components/ParticleField'

export const Route = createFileRoute('/')({ component: Home })

const TAPE = ['Under construction', 'Hold your hype', 'Try hards only', 'Hype levels: contained']

type Status = 'Holding up' | 'Testing' | 'Disproved' | 'Queued' | 'Classified'

const HYPOTHESES: { n: string; claim: string | null; source: string | null; status: Status }[] = [
  {
    n: 'H-01',
    claim: 'Agents can carry multi-week engineering work if the plan and proof live in the repo, not in the chat.',
    source: 'Koi',
    status: 'Holding up',
  },
  {
    n: 'H-02',
    claim: 'Reviewing the running artifact beats reviewing its diff.',
    source: 'Scena',
    status: 'Testing',
  },
  {
    n: 'H-03',
    claim: "A well-structured HTML page beats a long markdown file as an agent's handoff.",
    source: 'html-artifact',
    status: 'Testing',
  },
  {
    n: 'H-04',
    claim: 'AI writes worse in Portuguese than in English, and a style pass fixes most of it.',
    source: 'pt-br',
    status: 'Holding up',
  },
  { n: 'H-05', claim: null, source: null, status: 'Classified' },
]

const STATUS_STYLE: Record<Status, string> = {
  'Holding up': 'bg-accent text-bg border-accent',
  Testing: 'border-hot text-hot',
  Disproved: 'border-muted text-muted line-through',
  Queued: 'border-line text-muted',
  Classified: 'bg-fg text-bg border-fg',
}

const MANIFESTO =
  'Hypo Labs is an open R&D organization building developer and AI primitives to test what actually works in software engineering.'

const PEEKS = [
  {
    n: '01',
    name: 'Koi',
    tagline: 'Long engineering work, carried across sessions.',
    body: 'Ports, migrations, big refactors. Koi runs the phases, checks each one, and calls you only when it needs a decision.',
    href: 'https://www.getkoi.dev',
    host: 'getkoi.dev',
    repo: 'https://github.com/hypo-labs/koi',
  },
  {
    n: '02',
    name: 'Scena',
    tagline: 'Make and review HTML artifacts with your coding agent.',
    body: 'Open a prototype, comment on the control you want changed, hand the thread to your agent. The preview refreshes as it works.',
    href: 'https://scena.marcos.id',
    host: 'scena.marcos.id',
    repo: 'https://github.com/hypo-labs/scena',
  },
] as const

function Home() {
  return (
    <>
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
            Hypo<span className="text-accent">/</span>Labs
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <p className="flex items-center gap-2">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Status: building</span>
          </p>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ──────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-title"
          className="gutter relative isolate flex min-h-svh flex-col justify-end overflow-clip px-5 pt-28 pb-14 sm:px-8 sm:pb-20"
        >
          <ParticleField />
          <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="fade-in mb-6 font-mono text-xs tracking-wide text-muted uppercase sm:text-sm" style={{ ['--d' as string]: '0ms' }}>
                <span className="text-accent">●</span> 503 — hype temporarily unavailable
              </p>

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
                className="wide fade-in mt-8 max-w-[22ch] text-[clamp(1.5rem,1rem+2.2vw,2.75rem)] leading-[1.05] font-extrabold text-balance"
                style={{ ['--d' as string]: '550ms' }}
              >
                Hypo is under&nbsp;construction.
              </p>
              <p
                className="fade-in mt-5 max-w-[46ch] text-base text-pretty text-muted sm:text-lg"
                style={{ ['--d' as string]: '700ms' }}
              >
                We are pouring the foundations of something we can’t talk about yet.
                Keep your expectations low and your curiosity dangerously high.
              </p>
              <p
                className="fade-in mt-6 font-mono text-xs tracking-wide text-muted uppercase lg:hidden"
                style={{ ['--d' as string]: '900ms' }}
                aria-hidden="true"
              >
                <HookArrow className="text-accent" />
                Tap to release the hype
              </p>
            </div>

            <p
              className="fade-in hidden max-w-[24ch] border-t border-line pt-4 font-mono text-[0.7rem] leading-relaxed tracking-wide text-muted uppercase lg:block"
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

        {/* ── While you wait ────────────────────────────────── */}
        <section aria-labelledby="peek-title" className="gutter px-5 pt-24 sm:px-8 sm:pt-32">
          <div className="mx-auto max-w-7xl 3xl:max-w-none">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-wide text-accent uppercase">While you wait</p>
                <h2 id="peek-title" className="display mt-4 text-[clamp(3rem,1.5rem+6vw,7rem)]">
                  A little <span className="outline-text">sneak</span> peek
                </h2>
              </div>
              <p className="max-w-[40ch] text-pretty text-muted lg:text-right">
                The big thing isn’t ready. These are. Two tools we already ship, built in the same
                workshop.
              </p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-2" role="list">
              {PEEKS.map((p) => (
                <li key={p.name} className="peek-card flex min-h-[26rem] flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs tracking-wide uppercase">
                    <span>{p.n} / 02</span>
                    <a
                      href={p.repo}
                      className="peek-card__secondary rounded-full border border-current px-3 py-1.5"
                    >
                      GitHub<span className="sr-only">: {p.name} source code</span>
                    </a>
                  </div>

                  <h3 className="mt-auto pt-16">
                    <a href={p.href} className="peek-card__link display block text-[clamp(4.5rem,2.5rem+7vw,9rem)] focus-visible:outline-none">
                      {p.name}
                    </a>
                  </h3>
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
                {HYPOTHESES.filter((h) => h.claim).length} public · 1 classified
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
                    {h.claim ? (
                      <>
                        <p className="wide max-w-[34ch] text-[clamp(1.35rem,1rem+1.4vw,2.25rem)] leading-[1.12] font-extrabold text-pretty">
                          {h.claim}
                        </p>
                        <p className="mt-3 font-mono text-xs tracking-wide text-muted uppercase">
                          Grounded in <span className="text-fg">{h.source}</span>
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
                          Grounded in <span className="text-fg">what’s under construction</span>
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

            <p className="mt-10 max-w-[60ch] text-pretty text-muted">
              Every tool we ship starts as a claim we can be wrong about. When one breaks, it goes
              on this list as <span className="text-fg">disproved</span>, not quietly deleted.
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
        <div className="mt-10 flex flex-col items-start gap-2 font-mono sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 text-xs tracking-wide text-muted uppercase">
          <p>© {new Date().getFullYear()} Hypo Labs</p>
          <p>Built loudly. Shipped quietly.</p>
          <p>Try hards beyond this point</p>
        </div>
      </footer>
    </>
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

/** A handwritten "H" in a single pen motion (no lifts) that writes itself on load. */
function Logo() {
  return (
    <svg width="52" height="35" viewBox="0 0 72 48" aria-hidden="true" className="signature overflow-visible">
      <path
        pathLength={1}
        d="M9 12 C13 6 21 4 21 10 C21 20 19 31 17 42 C16.5 44.5 15 44.5 15.6 41.5 C16.4 36 18 30 19.6 26 C26 23 38 24 47.5 24 C49 18 50 10 50.6 5 C50.9 2.6 49.4 2.6 49.3 5.5 C48.6 16 47.5 30 46 42 C45.6 45 48 46 51 43.5 C53 42 55.5 41 58.5 40.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="signature__dot" cx="62.4" cy="40.2" r="2.9" fill="var(--hot)" />
    </svg>
  )
}

function Star() {
  return (
    <svg width="0.7em" height="0.7em" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
    </svg>
  )
}

/** Round arrow "button" (decorative: the card's title link is the real target).
 *  Two arrows: on hover the first flies out top-right, the second slides in. */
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

function ArrowButton() {
  const arrow = (cls: string) => (
    <svg className={`peek-arrow ${cls}`} viewBox="0 0 16 16" aria-hidden="true">
      {/* Same grid, stroke and square ends as HookArrow, so the arrows read as one family */}
      {/* The shaft stops inside the head (butt ends) so the tip is one clean
          mitered corner, with no cap poking past it. */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M3.5 12.5 12 4" />
        <path d="M5 4H12V11" />
      </g>
    </svg>
  )
  return (
    <span className="peek-arrow-btn">
      {arrow('peek-arrow--out')}
      {arrow('peek-arrow--in')}
    </span>
  )
}
