import type { Author } from './post'
import './byline.css'

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function initials(name: string) {
  const words = name.trim().split(/\s+/)
  const first = words[0].charAt(0)
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : ''
  return (first + last).toUpperCase()
}

type BylineProps = {
  author: Author
  date?: string
  minutes?: number
  loading?: 'eager' | 'lazy'
}

export function Byline({ author, date, minutes, loading }: BylineProps) {
  return (
    <span className="post-byline">
      <span className="post-avatar" aria-hidden="true">
        {initials(author.name)}
        {author.photo && (
          <img
            key={author.photo}
            src={author.photo}
            loading={loading}
            width={40}
            height={40}
            alt=""
            ref={(image) => {
              // A failed request can finish before React attaches onError.
              if (image?.complete && !image.naturalWidth) image.hidden = true
            }}
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
          />
        )}
      </span>
      <span className="post-credit">
        <span className="post-author">{author.name}</span>
        {date && (
          <span className="post-date">
            <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
            {minutes !== undefined && <span>{minutes} min read</span>}
          </span>
        )}
      </span>
    </span>
  )
}
