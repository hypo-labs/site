import { useEffect, useRef, useState } from 'react'
import type { FieldHandle, FieldTheme } from '#/lib/particles'
import { particleCount } from '#/lib/particle-count'

export type FieldStatus = 'loading' | 'webgpu' | 'fallback'

/**
 * Decorative WebGPU particle field behind the hero (aria-hidden).
 *
 * - prefers-reduced-motion: the simulation is settled off-screen and shown as a
 *   single still frame; it never animates.
 * - `paused` freezes it (the header's pause button).
 * - Stops when the hero leaves the viewport or the tab is hidden.
 * - No WebGPU: a static CSS starfield-ish glow takes its place.
 */
export function ParticleField({
  paused,
  onStatus,
}: {
  paused: boolean
  onStatus: (status: FieldStatus) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<FieldStatus>('loading')

  const pausedRef = useRef(paused)
  const syncRef = useRef<() => void>(() => {})

  useEffect(() => {
    pausedRef.current = paused
    syncRef.current()
  }, [paused])

  useEffect(() => onStatus(status), [status, onStatus])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const abort = new AbortController()
    let field: FieldHandle | null = null
    let visible = true
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const scheme = matchMedia('(prefers-color-scheme: dark)')

    const sync = () => {
      if (!field) return
      if (reduce.matches) {
        field.setRunning(false)
        return
      }
      field.setRunning(!pausedRef.current && visible && document.visibilityState === 'visible')
    }

    syncRef.current = sync

    ;(async () => {
      try {
        // Code-split: the simulation only downloads on the client, after hydration.
        const { createField } = await import('#/lib/particles')
        const f = await createField(canvas, readTheme(), particleCount(), abort.signal)
        if (abort.signal.aborted) {
          f?.destroy()
          return
        }
        if (!f) {
          setStatus('fallback')
          return
        }
        field = f
        setStatus('webgpu')
        if (reduce.matches) f.settle()
        sync()
      } catch {
        if (!abort.signal.aborted) setStatus('fallback')
      }
    })()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(canvas)
    const onReduce = () => {
      if (reduce.matches) field?.settle()
      sync()
    }
    const onScheme = () => field?.setTheme(readTheme())
    document.addEventListener('visibilitychange', sync)
    reduce.addEventListener('change', onReduce)
    scheme.addEventListener('change', onScheme)

    return () => {
      abort.abort()
      syncRef.current = () => {}
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', onReduce)
      scheme.removeEventListener('change', onScheme)
      field?.destroy()
    }
  }, [])

  return (
    <div className="field" data-status={status} aria-hidden="true">
      <canvas ref={canvasRef} className="field__canvas" />
      <div className="field__fallback" />
    </div>
  )
}

/** Particle colours live in CSS (styles.css) so the theme stays in one place. */
function readTheme(): FieldTheme {
  const s = getComputedStyle(document.documentElement)
  return {
    calm: parseRgb(s.getPropertyValue('--field-calm')) ?? [0.75, 1, 0.05],
    agitated: parseRgb(s.getPropertyValue('--field-agitated')) ?? [1, 0.36, 0.08],
    core: parseRgb(s.getPropertyValue('--field-core')) ?? [1, 0.97, 0.9],
    additive: s.getPropertyValue('--field-blend').trim() !== 'over',
  }
}

function parseRgb(v: string): [number, number, number] | null {
  const parts = v.trim().split(/[\s,]+/).map(Number)
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null
  return parts as [number, number, number]
}
