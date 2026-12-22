import { useEffect, useState } from 'react'
import { useHydrated } from '../CopyButton'
import { useMotion } from '../Article'

export function RetryReplay() {
  const { running } = useMotion()
  const hydrated = useHydrated()
  const [keyed, setKeyed] = useState(false)
  const [phase, setPhase] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1700)
  const events = [
    'Request sent',
    'Invoice created',
    'Response lost',
    'Retry',
    keyed ? 'Original invoice returned' : 'Duplicate invoice created',
  ]
  const invoiceCount = phase < 2 ? 0 : phase === 5 && !keyed ? 2 : 1

  useEffect(() => {
    if (!running) setPlaying(false)
  }, [running])

  useEffect(() => {
    if (!playing || !running || phase === 5) return
    const timer = setTimeout(() => {
      setPhase(phase + 1)
      if (phase === 4) setPlaying(false)
    }, speed)
    return () => clearTimeout(timer)
  }, [playing, running, phase, speed])

  useEffect(() => {
    const pause = () => {
      if (document.hidden) setPlaying(false)
    }
    document.addEventListener('visibilitychange', pause)
    return () => document.removeEventListener('visibilitychange', pause)
  }, [])

  function reset() {
    setPhase(0)
    setPlaying(false)
  }

  function play() {
    if (playing) {
      setPlaying(false)
      return
    }
    setPhase(phase === 5 ? 1 : phase + 1)
    setPlaying(phase !== 4)
  }

  return (
    <div className="box" id="player">
      <p className="mono eyebrow">Illustrative simulation</p>
      {hydrated && (
        <div className="switch" role="group" aria-label="Request handling">
          <button
            type="button"
            aria-pressed={!keyed}
            onClick={() => {
              setKeyed(false)
              reset()
            }}
          >
            Without a request ID
          </button>
          <button
            type="button"
            aria-pressed={keyed}
            onClick={() => {
              setKeyed(true)
              reset()
            }}
          >
            With a request ID
          </button>
        </div>
      )}
      <ol className="events">
        {events.map((event, index) => (
          <li
            key={index}
            className={index < phase ? 'done' : undefined}
            aria-current={index === phase - 1 ? 'step' : undefined}
          >
            {event}
          </li>
        ))}
      </ol>
      <output id="invoices">
        {hydrated ? `${invoiceCount} ${invoiceCount === 1 ? 'invoice' : 'invoices'}` : '2 invoices'}
      </output>
      <p id="explain" className="caption" role="status">
        {!hydrated
          ? 'The server handles each request as a new purchase.'
          : phase
            ? `Step ${phase} of 5 · ${events[phase - 1]}`
            : 'Ready. Start with an empty store.'}
      </p>
      {hydrated && (
        <div className="transport">
          <button
            className="btn primary"
            type="button"
            disabled={phase === 5}
            onClick={() => {
              setPlaying(false)
              setPhase(phase + 1)
            }}
          >
            Step
          </button>
          <button className="btn" type="button" disabled={!running} onClick={play}>
            {playing ? 'Pause' : phase === 5 ? 'Replay' : 'Play'}
          </button>
          <button className="btn" type="button" disabled={phase === 0} onClick={reset}>
            Reset
          </button>
          <label className="caption">
            Speed{' '}
            <select id="speed" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
              <option value="1700">1×</option>
              <option value="850">2×</option>
              <option value="3400">0.5×</option>
            </select>
          </label>
        </div>
      )}
    </div>
  )
}

const defaultScenario = { retries: 1, keyed: true, replacement: false }

function readScenario() {
  const params = new URLSearchParams(window.location.search)
  const raw = params.get('retries')
  const value = raw === null || raw.trim() === '' ? 1 : Number(raw)
  return {
    retries: Number.isFinite(value) ? Math.min(8, Math.max(0, Math.round(value))) : 1,
    keyed: params.get('key') !== 'off',
    replacement: params.get('replace') === 'yes',
  }
}

export function InvoiceModel() {
  const hydrated = useHydrated()
  const [scenario, setScenario] = useState(defaultScenario)
  const [location, setLocation] = useState('')
  const { retries, keyed, replacement } = scenario
  const count = 1 + (keyed ? 0 : retries) + Number(replacement)

  useEffect(() => {
    setLocation(window.location.href)
    setScenario(readScenario())
  }, [])

  if (!hydrated) return null

  const link = location ? new URL(location) : null
  if (link) {
    link.searchParams.set('retries', String(retries))
    link.searchParams.set('key', keyed ? 'on' : 'off')
    link.searchParams.set('replace', replacement ? 'yes' : 'no')
    link.hash = 'id-model'
  }

  return (
    <form
      id="model"
      onSubmit={(event) => event.preventDefault()}
      onReset={(event) => {
        event.preventDefault()
        setScenario(defaultScenario)
      }}
    >
      <fieldset>
        <legend>Request model</legend>
        <label className="check">
          <input
            type="checkbox"
            name="dedupe"
            checked={keyed}
            onChange={(event) => setScenario({ ...scenario, keyed: event.target.checked })}
          />{' '}
          Reuse the original invoice for the same request ID
        </label>
        <label className="check">
          <input
            type="checkbox"
            name="replacement"
            checked={replacement}
            onChange={(event) => setScenario({ ...scenario, replacement: event.target.checked })}
          />{' '}
          Issue a replacement under a different ID
        </label>
        <label htmlFor="retries">Retries after the first write</label>
        <div className="transport">
          <button
            className="btn"
            type="button"
            aria-label="One fewer retry"
            disabled={retries === 0}
            onClick={() => setScenario({ ...scenario, retries: retries - 1 })}
          >
            −
          </button>
          <input
            className="retry-range"
            type="range"
            id="retries"
            name="retries"
            min="0"
            max="8"
            value={retries}
            onChange={(event) => setScenario({ ...scenario, retries: event.target.valueAsNumber })}
          />
          <button
            className="btn"
            type="button"
            aria-label="One more retry"
            disabled={retries === 8}
            onClick={() => setScenario({ ...scenario, retries: retries + 1 })}
          >
            +
          </button>
        </div>
        <output htmlFor="retries" id="total" className="readout">
          {retries} {retries === 1 ? 'retry' : 'retries'} · {count} {count === 1 ? 'invoice' : 'invoices'}
        </output>
        <div className="transport">
          <button className="btn" type="reset">
            Reset
          </button>
          <a id="scenario" href={link?.href ?? '#id-model'}>
            Link to this scenario
          </a>
        </div>
      </fieldset>
    </form>
  )
}
