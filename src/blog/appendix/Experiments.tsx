import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useHydrated } from '../CopyButton'
import { useMotion } from '../Article'

const scenes = [
  {
    title: '01 / Sent',
    text: (
      <>
        The client sends <code>req_42</code>. The store is empty.
      </>
    ),
    client: 'Waiting',
    store: 'Empty',
  },
  {
    title: '02 / Saved',
    text: (
      <>
        The store saves <code>inv_7</code>. The client is still waiting.
      </>
    ),
    client: 'Waiting',
    store: 'inv_7',
  },
  {
    title: '03 / Lost',
    text: <>The connection drops. Only the server knows the invoice exists.</>,
    client: 'Timeout',
    store: 'inv_7',
  },
  {
    title: '04 / Received',
    text: (
      <>
        The client tries again. Both sides now have <code>inv_7</code>.
      </>
    ),
    client: 'inv_7',
    store: 'inv_7',
  },
]

export function ScrollStory() {
  const steps = useRef<HTMLOListElement>(null)
  const { scroll } = useMotion()
  const [wide, setWide] = useState(false)
  const [index, setIndex] = useState(0)
  const active = scroll && wide
  useEffect(() => {
    const media = window.matchMedia('(min-width: 601px)')
    const sync = () => setWide(media.matches)
    media.addEventListener('change', sync)
    sync()
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!active) return
    let frame = 0
    function update() {
      frame = 0
      const nodes = Array.from(steps.current?.children ?? [])
      setIndex(
        Math.max(
          0,
          nodes.filter((node) => node.getBoundingClientRect().top < window.innerHeight * 0.45).length - 1,
        ),
      )
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [active])

  return (
    <div className={`steps${active ? '' : ' stack'}`}>
      <ol ref={steps}>
        {scenes.map((scene) => (
          <li key={scene.title}>
            <b>{scene.title}</b>
            <p>{scene.text}</p>
          </li>
        ))}
      </ol>
      {active && (
        <div className="story stroke" aria-hidden="true">
          <div className="dots">
            {scenes.map((scene, n) => (
              <i key={scene.title} className={n <= index ? 'active' : undefined} />
            ))}
          </div>
          <p className="mono">Client</p>
          <p>{scenes[index].client}</p>
          <p className="mono">Store</p>
          <p>{scenes[index].store}</p>
        </div>
      )}
    </div>
  )
}

function EmbeddedModel() {
  const [changed, setChanged] = useState(false)
  return (
    <>
      <style>{`:root{color-scheme:light dark}body{margin:1.1rem;font:1rem/1.5 system-ui,sans-serif}button{min-height:44px;border:1px solid currentColor;color:inherit;background:transparent;font:inherit;padding:0 .8rem;cursor:pointer}output{display:block;margin-top:.8rem;font-weight:600}`}</style>
      <p>req_42 + {changed ? 'req_43' : 'req_42'}</p>
      <button type="button" onClick={() => setChanged(!changed)}>
        {changed ? 'Reuse ID' : 'Use new ID'}
      </button>
      <output>{changed ? '2 invoices' : '1 invoice'}</output>
    </>
  )
}

export function IsolatedClient() {
  const hydrated = useHydrated()
  const iframe = useRef<HTMLIFrameElement>(null)
  const [body, setBody] = useState<HTMLElement | null>(null)

  // The sandbox allows the parent to render React into the empty document.
  // It does not permit scripts from within the frame.
  function mount() {
    const document = iframe.current?.contentDocument
    if (document?.body) {
      document.documentElement.lang = 'en'
      setBody(document.body)
    }
  }

  useEffect(() => {
    if (hydrated) mount()
  }, [hydrated])

  return (
    <>
      {!body && (
        <p className="fallback">
          Two requests with <code>req_42</code> produce one invoice.
        </p>
      )}
      {hydrated && (
        <iframe
          title="Two requests in an isolated client"
          ref={iframe}
          sandbox="allow-same-origin"
          src="about:blank"
          hidden={!body}
          onLoad={mount}
        />
      )}
      {body && createPortal(<EmbeddedModel />, body)}
    </>
  )
}

const responses = {
  missing: 'No invoices yet.',
  lost: 'Connection lost. The invoice count is unknown.',
  found: 'Found inv_7 for req_42.',
}

type Response = keyof typeof responses

export function ResponseLookup() {
  const hydrated = useHydrated()
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const readButton = useRef<HTMLButtonElement>(null)
  const [result, setResult] = useState<Response>('found')
  const [reading, setReading] = useState(false)
  useEffect(() => () => clearTimeout(timer.current), [])

  function lookup(next: Response) {
    clearTimeout(timer.current)
    setReading(true)
    timer.current = setTimeout(() => {
      setResult(next)
      setReading(false)
    }, 650)
  }

  return (
    <div className="box" id="lookup">
      {hydrated && (
        <div className="switch" role="group" aria-label="Simulated read">
          <button type="button" onClick={() => lookup('missing')}>
            Empty store
          </button>
          <button type="button" onClick={() => lookup('lost')}>
            Disconnect
          </button>
          <button type="button" ref={readButton} onClick={() => lookup('found')}>
            Read invoice
          </button>
        </div>
      )}
      <output className="readout" id="read" role="status">
        {reading ? 'Reading the store…' : responses[result]}
      </output>
      {hydrated && !reading && result === 'lost' && (
        <button
          className="btn"
          type="button"
          onClick={() => {
            lookup('found')
            readButton.current?.focus()
          }}
        >
          Retry read
        </button>
      )}
    </div>
  )
}
