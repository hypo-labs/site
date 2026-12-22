import { Logo } from '#/components/Logo'
import { GITHUB_ORG } from '#/lib/site'
import { Byline } from './Byline'
import { LatestNote } from './LatestNote'
import type { PostSummary } from './post'
import './field-notes.css'

export function FieldNotes({ posts }: { posts: readonly PostSummary[] }) {
  const [latest, ...earlier] = posts
  return (
    <div className="notes-index">
      <header className="notes-bar">
        <a href="/" className="notes-brand" aria-label="Hypo Labs, home">
          <Logo />
          <span>Hypo<span>/</span>Labs</span>
        </a>
        <a className="header-action" href={GITHUB_ORG}>GitHub</a>
      </header>
      <main>
        <h1 className="display notes-title">
          <span>Field</span> <span className="outline-text">notes</span>
        </h1>
        {latest && <LatestNote post={latest} onIndex />}
        {earlier.map(({ slug, title, number, category, author, date, minutes }) => (
          <article className="notes-earlier" key={slug}>
            <p className="note-label"><span>Note {number}</span> / {category}</p>
            <h2 className="wide">
              <a href={'/blog/' + slug}>{title}</a>
            </h2>
            <Byline author={author} date={date} minutes={minutes} />
          </article>
        ))}
      </main>
      <footer className="notes-bar">
        <span>© {new Date().getFullYear()} Hypo Labs</span>
        <a href="/" className="source-link">Back to Hypo Labs</a>
      </footer>
    </div>
  )
}
