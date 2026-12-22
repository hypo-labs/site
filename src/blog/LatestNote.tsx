import { Byline } from './Byline'
import type { PostSummary } from './post'
import './note.css'

type NoteProps = { post: PostSummary; onIndex?: boolean }

export function LatestNote({ post, onIndex = false }: NoteProps) {
  const { illustration: Illustration, slug, number, category, title, description, author, date, minutes } = post
  const Heading = onIndex ? 'h2' : 'h3'

  return (
    <article className={onIndex ? 'note-entry' : 'note-entry note-home'}>
      <div className="note-cover" aria-hidden="true">
        <Illustration progress={0.85} dark={false} />
      </div>
      <div className="note-summary">
        <p className="note-label">
          <span>Note {number}</span> / {category}
        </p>
        <Heading className="note-heading wide">
          <a href={'/blog/' + slug}>{title}</a>
        </Heading>
        <p className="note-description">{description}</p>
        <Byline author={author} date={date} minutes={minutes} loading={onIndex ? 'eager' : 'lazy'} />
        <span className="note-arrow" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M2 12h19M13 4l8 8-8 8" />
          </svg>
        </span>
      </div>
    </article>
  )
}
