import { useEffect, useId, useRef } from 'react'

type Grain = {
  x: number
  y: number
  size: number
  alpha: number
  dx: number
  dy: number
  bend: number
}

const width = 1200
const height = 288
const scale = 2

// Every grain follows the same path in both directions. Generate the paths once
// on the client, so neither the server nor subsequent frames have to seed them.
function createStreams() {
  const ink: Grain[] = []
  const accent: Grain[] = []
  let seed = 347
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const signed = () => random() - 0.5

  for (const side of [-1, 1]) {
    for (let row = 0; row < 44; row++) {
      const stream = row === 18 || row === 19 ? accent : ink
      const offset = row / 43 - 0.5
      for (let i = 0; i < 240; i++) {
        const d = i / 240
        const x = side * d * (width / 2)
        const wave = Math.sin(x * 0.012 + offset * 1.9)
        const fold = Math.sin(x * 0.022 + offset * 2.4)
        const scatter = random() ** 4 * (8 + 135 * d ** 2)
        const y = height / 2 + offset * (105 + 57 * Math.cos(x * 0.019)) +
          wave * 34 + fold * 16 + signed() * scatter * 2
        const edge = Math.min(1, (1 - d) * 5, y / 20, (height - y) / 20)
        stream.push({
          size: Math.round((0.65 + random() * 1.45) * scale),
          x: width / 2 + x + signed() * (1 + scatter),
          y,
          alpha: edge * (0.35 + random() * 0.65),
          dx: side * (68 + random() * 310),
          dy: signed() * 310,
          bend: wave * 48 + offset * 90,
        })
      }
    }

    for (let i = 0; i < 1500; i++) {
      const x = random() * 580
      const y = random() * 280
      const stream = i % 5 === 0 ? accent : ink
      stream.push({
        x: width / 2 + side * x,
        y,
        size: Math.round((0.75 + random() ** 4 * 2.8) * scale),
        alpha: (1 - x / (width / 2)) * random() * Math.sin(y * Math.PI / 280),
        dx: side * (30 + random() * 150),
        dy: signed() * 90,
        bend: 0,
      })
    }
  }
  return [ink, accent]
}

function createRenderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const figure = canvas.parentElement
  if (!ctx || !figure) return
  const streams = createStreams()
  const raster = ctx.createImageData(canvas.width, canvas.height)

  // Resolve CSS colours (including light-dark and oklch) to sRGB only when
  // the theme changes. The SVG remains visible even if canvas is unavailable.
  const sample = (element: Element) => {
    ctx.fillStyle = getComputedStyle(element).color
    ctx.fillRect(0, 0, 1, 1)
    return ctx.getImageData(0, 0, 1, 1).data
  }
  let lastTheme: boolean | undefined
  let colors: Uint8ClampedArray[] = []
  return (t: number, dark: boolean) => {
    if (lastTheme !== dark) {
      colors = [sample(canvas), sample(figure)]
      lastTheme = dark
    }
    const pixels = raster.data
    pixels.fill(0)
    const bend = Math.sin(t * Math.PI)
    for (let n = 0; n < streams.length && t < 1; n++) {
      const [red, green, blue] = colors[n]
      for (const p of streams[n]) {
        const x = p.x + p.dx * t
        const y = p.y + p.dy * t + p.bend * bend
        if (x < 0 || x > width - 4 || y < 0 || y > height - 4) continue
        const alpha = p.alpha * (1 - t * t) * Math.min(1, y / 20, (height - y) / 20)
        if (alpha <= 0) continue
        const left = Math.round(x * scale)
        const top = Math.round(y * scale)
        for (let j = 0; j < p.size; j++) {
          let k = 4 * ((top + j) * raster.width + left)
          for (let i = 0; i < p.size; i++, k += 4) {
            pixels[k] = red
            pixels[k + 1] = green
            pixels[k + 2] = blue
            pixels[k + 3] += alpha * (255 - pixels[k + 3])
          }
        }
      }
    }
    // One upload per frame avoids thousands of translucent draw calls.
    ctx.putImageData(raster, 0, 0)
  }
}

export function ResetIllustration({ progress, dark }: { progress: number; dark: boolean }) {
  const id = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const render = useRef<ReturnType<typeof createRenderer>>(undefined)
  useEffect(() => {
    if (!canvas.current) return
    render.current ??= createRenderer(canvas.current)
    render.current?.(progress, dark)
  }, [progress, dark])

  return (
    <figure
      className="reset-illustration"
      role="img"
      aria-label="The conversation scatters into particles. The file containing the test stays intact."
    >
      <canvas width={width * scale} height={height * scale} ref={canvas} aria-hidden="true" />
      <svg viewBox="0 0 1200 288" fill="none" aria-hidden="true">
        <defs>
          <pattern id={id + '-screen'} width="4" height="4" patternUnits="userSpaceOnUse">
            <path fill="var(--bg)" d="M0 0h2v2H0z" />
          </pattern>
          <path id={id + '-file'} d="M530 56H627L670 99V232H530Z" />
          <path id={id + '-brace'} d="M592 115h-4q-12 0-12 12v13q0 10-13 10 13 0 13 10v13q0 12 12 12h4" />
        </defs>
        <g stroke="var(--accent)" strokeWidth="2">
          <use href={'#' + id + '-file'} x="-10" y="9" fill="var(--bg)" />
          <use href={'#' + id + '-file'} x="-5" y="4.5" fill="var(--bg)" />
          <use href={'#' + id + '-file'} fill="var(--accent)" />
          <use href={'#' + id + '-file'} fill={'url(#' + id + '-screen)'} />
          <path fill="var(--bg)" d="M627 55V99H671Z" />
          <path stroke="var(--bg)" d="M539 65h79M661 108v115H539V65" />
        </g>
        <g stroke="var(--bg)" strokeWidth="10">
          <use href={'#' + id + '-brace'} />
          <use href={'#' + id + '-brace'} transform="translate(1200 0) scale(-1 1)" />
        </g>
      </svg>
    </figure>
  )
}
