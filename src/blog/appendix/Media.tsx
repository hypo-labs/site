import { useEffect, useRef } from 'react'
import { useMotion } from '../Article'
import traceUrl from './media/trace.png?url'
import screenUrl from './media/screen.png?url'
import movieUrl from './media/retry.mp4?url'
import posterUrl from './media/poster.png?url'
import captionsUrl from './media/retry.vtt?url'
import audioUrl from './media/retry.mp3?url'
import photoUrl from './media/photo.webp?url'

export function ResultChart() {
  return (
    <figure className="illustration">
      <svg className="chart" viewBox="0 0 376 240" role="img" aria-labelledby="chart-title chart-desc">
        <title id="chart-title">Invoices after retries</title>
        <desc id="chart-desc">
          Counting all writes produces one to four invoices. Checking the request ID keeps the count at one.
        </desc>
        <path className="guide" d="M34 42H350M34 80H350M34 118H350M34 156H350M34 194H350" />
        <text x="4" y="16">
          Invoices
        </text>
        <g textAnchor="end">
          <text x="22" y="47">
            4
          </text>
          <text x="22" y="85">
            3
          </text>
          <text x="22" y="123">
            2
          </text>
          <text x="22" y="161">
            1
          </text>
          <text x="22" y="199">
            0
          </text>
        </g>
        <g textAnchor="middle">
          <text x="48" y="217">
            0
          </text>
          <text x="144" y="217">
            1
          </text>
          <text x="240" y="217">
            2
          </text>
          <text x="336" y="217">
            3
          </text>
          <text x="192" y="236">
            Retries
          </text>
        </g>
        <path d="M48 156L144 118L240 80L336 42" strokeWidth="2" />
        <g fill="currentColor">
          <circle cx="48" cy="156" r="4" />
          <circle cx="144" cy="118" r="4" />
          <circle cx="240" cy="80" r="4" />
          <circle cx="336" cy="42" r="4" />
        </g>
        <path className="trace" d="M48 156H336" strokeDasharray="5 3" strokeWidth="2" />
        <path
          className="highlight"
          d="M45 153h6v6h-6ZM141 153h6v6h-6ZM237 153h6v6h-6ZM333 153h6v6h-6Z"
          stroke="none"
        />
        <text x="80" y="72">
          Every write
        </text>
        <text x="162" y="146" className="highlight">
          Distinct IDs
        </text>
      </svg>
      <figcaption>
        <b>Fig. 2</b> &nbsp; The solid line counts every write. The dashed line counts distinct request IDs. Both
        start at one.
      </figcaption>
    </figure>
  )
}

export function TraceFigure() {
  return (
    <figure className="spread">
      <a href={traceUrl}>
        <img
          src={traceUrl}
          width="1600"
          height="900"
          loading="lazy"
          alt="Request req_42 creates inv_7. Its reply disappears. The retry returns inv_7 again."
        />
      </a>
      <figcaption>
        <b>Fig. 3</b> &nbsp; A retry under the same ID.{' '}
        <a href={traceUrl} download>
          Download the trace
        </a>{' '}
        · PNG · 45 KiB · Hypo Labs
      </figcaption>
    </figure>
  )
}

export function ArchitectureFigure() {
  return (
    <figure className="illustration">
      <svg
        viewBox="0 0 390 132"
        role="img"
        aria-label="Client calls the API. The API checks the request store. A hit returns the original invoice. A miss creates and saves one."
      >
        <defs>
          <marker id="architecture-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path fill="var(--fg)" d="M0 0L6 3L0 6Z" />
          </marker>
        </defs>
        <path d="M1 1h92v40H1zM149 1h92v40h-92zM297 1h92v40h-92z" />
        <path markerEnd="url(#architecture-arrow)" d="M93 21H148" />
        <path markerEnd="url(#architecture-arrow)" d="M241 21H296" />
        <path className="guide" d="M343 41v32H94v20M294 73v20" />
        <path className="trace" d="M4 93h180v36H4zM204 93h180v36H204z" />
        <g textAnchor="middle">
          <text x="47" y="26">
            Client
          </text>
          <text x="195" y="26">
            API
          </text>
          <text x="343" y="26">
            Store
          </text>
          <text x="94" y="116">
            Hit · return invoice
          </text>
          <text x="294" y="116">
            Miss · write invoice
          </text>
        </g>
      </svg>
      <figcaption>
        <b>Fig. 4</b> &nbsp; In this sequential model, the store has two states for each ID. An entry is either
        missing or saved.
      </figcaption>
    </figure>
  )
}

export function ScreenshotFigure() {
  return (
    <figure>
      <img
        src={screenUrl}
        width="1280"
        height="640"
        loading="lazy"
        alt="Illustrative test failure. The assertion expects one invoice and finds two."
      />
      <figcaption>
        <b>Fig. 5</b> &nbsp; The failing assertion before the ID check. Illustrative terminal output.
      </figcaption>
    </figure>
  )
}

export function useMediaControls(ref: { current: HTMLMediaElement | null }) {
  const { running } = useMotion()
  useEffect(() => {
    if (!running) ref.current?.pause()
  }, [running, ref])

  const onPlay = () => {
    const chapter = ref.current?.closest('.chapter')
    for (const player of chapter?.querySelectorAll('video, audio') ?? []) {
      if (player instanceof HTMLMediaElement && player !== ref.current) player.pause()
    }
  }
  return onPlay
}

export function VideoFigure() {
  const ref = useRef<HTMLVideoElement>(null)
  const onPlay = useMediaControls(ref)
  return (
    <figure>
      <video
        ref={ref}
        onPlay={onPlay}
        controls
        playsInline
        preload="none"
        width="1280"
        height="720"
        poster={posterUrl}
        aria-label="Silent retry timeline"
      >
        <source src={movieUrl} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English" src={captionsUrl} default />
      </video>
      <figcaption>
        Silent animation ·{' '}
        <a href={movieUrl} download>
          Download video
        </a>{' '}
        · MP4 · 105 KiB
      </figcaption>
    </figure>
  )
}

export function AudioFigure() {
  const ref = useRef<HTMLAudioElement>(null)
  const onPlay = useMediaControls(ref)
  return (
    <figure>
      <audio
        ref={ref}
        onPlay={onPlay}
        controls
        preload="none"
        src={audioUrl}
        aria-label="Sonification of a retry"
      />
      <figcaption>
        Sonification · 6 seconds ·{' '}
        <a href={audioUrl} download>
          Download audio
        </a>{' '}
        · MP3 · 95 KiB
      </figcaption>
    </figure>
  )
}

export function PhotoFigure() {
  return (
    <figure className="photo">
      <img
        src={photoUrl}
        width="720"
        height="1204"
        loading="lazy"
        alt="A rack of servers at the Internet Archive headquarters in San Francisco."
      />
      <figcaption>
        <b>Fig. 6</b> &nbsp; Servers at the Internet Archive in San Francisco. Photograph by{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Servers_at_the_Internet_Archive.jpg">
          Steven Walling, 2011
        </a>
        . Resized and converted to WebP under{' '}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </figcaption>
    </figure>
  )
}
