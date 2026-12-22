import { Logo } from '#/components/Logo'
import { GITHUB_ORG, TOOLS } from '#/lib/site'

export function NotFound() {
  return (
    <main className="gutter flex min-h-svh flex-col justify-between gap-16 px-5 py-6 sm:px-8 sm:py-10">
      <title>Page not found — Hypo Labs</title>
      <meta name="robots" content="noindex" />
      <a href="/" className="w-fit text-fg" aria-label="Hypo Labs, home">
        <Logo />
      </a>
      <div>
        <h1 className="display text-[clamp(4rem,1rem+14vw,13rem)]">
          Page <span className="text-accent">disproved.</span>
        </h1>
        <p className="wide mt-8 max-w-[32ch] text-xl leading-tight font-extrabold text-balance sm:text-2xl">
          We had a hypothesis that something lived at this address. It didn’t hold up.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3" role="list">
          {[{ name: 'Back to home', href: '/' }, ...TOOLS, { name: 'GitHub', href: GITHUB_ORG }].map((l) => (
            <li key={l.name}>
              <a href={l.href} className="tool-link">
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
