/**
 * Hype containment field — a WebGPU particle simulation.
 *
 * ~120k particles live in a storage buffer. A compute shader pulls each one
 * towards a "home" slot on a warped, Keplerian accretion disk (plus a hot core
 * and a tilted outer ring), stirs them with a cheap curl-ish flow, pushes them
 * away from the pointer, and blasts them outward on click. Because every
 * particle is spring-tethered to its home, the hype always comes back.
 *
 * The render pass reads the same buffer and draws one soft additive sprite per
 * particle, coloured by speed: calm = accent, agitated = hot, core = white.
 */

const COMMON = /* wgsl */ `
struct U {
  viewProj: mat4x4f,
  pointer: vec4f,   // xyz on the disk plane, w = strength
  params: vec4f,    // time, dt, burst, aspect
  res: vec4f,       // width, height, pointSize, opacity boost
  colA: vec4f,      // calm
  colB: vec4f,      // agitated
  colC: vec4f,      // core
};
struct P { pos: vec4f, vel: vec4f }; // pos.w = kind * 10 + orbit radius, vel.w = seed
// kind: 0 = disk, 1 = core, 2 = outer ring
fn kindOf(w: f32) -> f32 { return floor(w / 10.0); }
fn radiusOf(w: f32) -> f32 { return w - floor(w / 10.0) * 10.0; }
@group(0) @binding(0) var<uniform> u: U;

fn hash(n: f32) -> f32 { return fract(sin(n * 12.9898 + 78.233) * 43758.5453); }
`

const SIM = /* wgsl */ `
${COMMON}
@group(0) @binding(1) var<storage, read_write> ps: array<P>;

fn home(seed: f32, kind: f32, r: f32, t: f32) -> vec3f {
  if (kind == 1.0) {
    // core: a hollow, breathing shell that slowly tumbles
    let th = hash(seed * 5.1) * 6.2831853 + t * 0.5;
    let ph = acos(2.0 * hash(seed * 7.7) - 1.0);
    let breathe = 1.0 + sin(t * 1.3 + ph * 3.0) * 0.06;
    return vec3f(sin(ph) * cos(th), cos(ph), sin(ph) * sin(th)) * r * breathe;
  }
  let w = 0.5 / pow(r, 1.5);                       // Kepler-ish: inner orbits faster
  let a = hash(seed * 1.7) * 6.2831853 + t * w;
  let warp = sin(a * 2.0 + t * 0.4 + r * 3.0) * 0.09 * r;
  let jitter = (hash(seed * 9.3) - 0.5) * 0.05 * r;
  var p = vec3f(cos(a) * r, warp + jitter, sin(a) * r);
  if (kind == 2.0) {
    // outer ring, tilted against the disk
    let c = cos(0.5); let s = sin(0.5);
    p = vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  }
  return p;
}

@compute @workgroup_size(256)
fn sim(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&ps)) { return; }
  let p = ps[i];
  let seed = p.vel.w;
  let kind = kindOf(p.pos.w);
  let r = radiusOf(p.pos.w);
  let t = u.params.x;
  let dt = u.params.y;
  var pos = p.pos.xyz;
  var vel = p.vel.xyz;

  // tether to home slot (looser for the outer ring so it shimmers)
  var f = (home(seed, kind, r, t) - pos) * (4.0 + hash(seed * 2.9) * 4.0);

  // turbulence
  let q = pos * 2.3 + vec3f(t * 0.15);
  f += vec3f(sin(q.y + seed * 4.0), sin(q.z * 1.3 + t * 0.3), sin(q.x * 0.9 - t * 0.2)) * 0.35;

  // pointer: a soft repulsive bubble + a little swirl around it
  let d = pos - u.pointer.xyz;
  let d2 = dot(d, d) + 0.002;
  let push = u.pointer.w * exp(-d2 * 9.0);
  f += normalize(d) * push * 14.0;
  f += cross(normalize(d), vec3f(0.0, 1.0, 0.0)) * push * 8.0;

  // burst: radial outward kick, varied per particle
  let out = normalize(pos + vec3f(0.0, 0.0001, 0.0));
  f += (out + vec3f(0.0, (hash(seed * 4.4) - 0.5) * 1.5, 0.0)) * u.params.z * (6.0 + hash(seed * 6.1) * 30.0);

  vel = (vel + f * dt) * exp(-dt * 2.6);
  pos = pos + vel * dt;
  ps[i] = P(vec4f(pos, p.pos.w), vec4f(vel, seed));
}
`

const DRAW = /* wgsl */ `
${COMMON}
@group(0) @binding(1) var<storage, read> ps: array<P>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) col: vec3f,
  @location(1) quad: vec2f,
  @location(2) alpha: f32,
};

@vertex
fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var corners = array<vec2f, 6>(vec2f(-1, -1), vec2f(1, -1), vec2f(-1, 1), vec2f(-1, 1), vec2f(1, -1), vec2f(1, 1));
  let p = ps[ii];
  let seed = p.vel.w;
  let r = radiusOf(p.pos.w);
  let speed = length(p.vel.xyz);
  let heat = clamp(speed * 0.45 - 0.1, 0.0, 1.0);
  let isCore = kindOf(p.pos.w) == 1.0;

  // hot near the core, calm at the rim; anything moving fast flares white
  var c = mix(u.colB.rgb, u.colA.rgb, smoothstep(0.5, 1.6, r));
  c = mix(c, u.colC.rgb, heat * 0.75);
  if (isCore) { c = u.colC.rgb; }
  // a few particles sparkle brighter
  let sparkle = select(1.0, 2.2, hash(seed * 8.8) > 0.97);

  var clip = u.viewProj * vec4f(p.pos.xyz, 1.0);
  let q = corners[vi];
  let size = u.res.z * (0.7 + hash(seed * 3.9) * 0.9 + heat * 1.4) * sparkle * select(1.0, 1.35, isCore);
  clip = vec4f(clip.xy + q * size * 2.0 / u.res.xy * clip.w, clip.zw);

  var o: VOut;
  o.pos = clip;
  o.col = c * sparkle;
  o.quad = q;
  // fade far particles a touch for depth
  o.alpha = min(1.0, clamp(1.5 - clip.w * 0.18, 0.3, 1.0) * select(0.6 + heat * 0.4, 1.0, isCore) * u.res.w);
  return o;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4f {
  let d = dot(i.quad, i.quad);
  if (d > 1.0) { discard; }
  let a = (1.0 - d) * (1.0 - d) * i.alpha;
  return vec4f(i.col * a, a);
}
`

type RGB = [number, number, number]
export type FieldTheme = { calm: RGB; agitated: RGB; core: RGB; additive: boolean }

export type FieldHandle = {
  setRunning: (running: boolean) => void
  setTheme: (theme: FieldTheme) => void
  /** Advance the simulation off-screen and draw one settled frame (reduced motion). */
  settle: () => void
  destroy: () => void
}

export async function createField(
  canvas: HTMLCanvasElement,
  initialTheme: FieldTheme,
  count: number,
  signal?: AbortSignal,
): Promise<FieldHandle | null> {
  if (!('gpu' in navigator) || !navigator.gpu) return null
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' })
  if (!adapter) return null
  const device = await adapter.requestDevice()
  // A canvas context can only be configured for one device: bail before
  // touching it if the caller went away while we awaited the GPU.
  const ctx = signal?.aborted ? null : canvas.getContext('webgpu')
  if (!ctx) {
    device.destroy()
    return null
  }
  const format = navigator.gpu.getPreferredCanvasFormat()
  ctx.configure({ device, format, alphaMode: 'premultiplied' })

  const simModule = device.createShaderModule({ code: SIM })
  const drawModule = device.createShaderModule({ code: DRAW })
  if (import.meta.env.DEV) {
    device.addEventListener('uncapturederror', (e) => console.error('[field]', e.error.message))
    for (const m of [simModule, drawModule]) {
      m.getCompilationInfo().then((info) => {
        for (const msg of info.messages) console.warn(`[field] ${msg.type} ${msg.lineNum}:${msg.linePos} ${msg.message}`)
      })
    }
  }

  // ── Buffers ──────────────────────────────────────────────
  const uniform = device.createBuffer({ size: 160, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  const particles = device.createBuffer({
    size: count * 32,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  })
  const init = new Float32Array(count * 8)
  for (let i = 0; i < count; i++) {
    const seed = Math.random() * 100
    const roll = Math.random()
    const kind = roll < 0.05 ? 1 : roll < 0.16 ? 2 : 0
    const r =
      kind === 1
        ? 0.3 + Math.random() * 0.025 // core shell
        : kind === 2
          ? 1.9 + Math.random() * 0.35 // outer ring
          : 0.45 + Math.random() ** 1.4 * 1.4 // disk, denser inside
    // start scattered far out so the field assembles itself on load
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    const R = 3 + Math.random() * 4
    const o = i * 8
    init[o] = Math.sin(ph) * Math.cos(th) * R
    init[o + 1] = Math.cos(ph) * R * 0.6
    init[o + 2] = Math.sin(ph) * Math.sin(th) * R
    init[o + 3] = kind * 10 + r
    init[o + 7] = seed
  }
  device.queue.writeBuffer(particles, 0, init)

  // ── Pipelines ────────────────────────────────────────────
  const simLayout = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: {} },
      { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } },
    ],
  })
  const drawLayout = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: {} },
      { binding: 1, visibility: GPUShaderStage.VERTEX, buffer: { type: 'read-only-storage' } },
    ],
  })
  const simPipeline = device.createComputePipeline({
    layout: device.createPipelineLayout({ bindGroupLayouts: [simLayout] }),
    compute: { module: simModule, entryPoint: 'sim' },
  })
  const blend = (additive: boolean): GPUBlendState => ({
    color: { srcFactor: 'one', dstFactor: additive ? 'one' : 'one-minus-src-alpha', operation: 'add' },
    alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
  })
  const drawPipelineLayout = device.createPipelineLayout({ bindGroupLayouts: [drawLayout] })
  const makeDraw = (additive: boolean) =>
    device.createRenderPipeline({
      layout: drawPipelineLayout,
      vertex: { module: drawModule, entryPoint: 'vs' },
      fragment: { module: drawModule, entryPoint: 'fs', targets: [{ format, blend: blend(additive) }] },
      primitive: { topology: 'triangle-list' },
    })
  const drawPipelines = { add: makeDraw(true), over: makeDraw(false) }
  const entries = [
    { binding: 0, resource: { buffer: uniform } },
    { binding: 1, resource: { buffer: particles } },
  ]
  const simGroup = device.createBindGroup({ layout: simLayout, entries })
  const drawGroup = device.createBindGroup({ layout: drawLayout, entries })

  // ── State ────────────────────────────────────────────────
  let theme = initialTheme
  let running = false
  let raf = 0
  let lost = false
  let time = 0
  let last = performance.now()
  let burst = 0
  const pointer = { ndcX: 0, ndcY: 0, inside: false, strength: 0, world: [0, 9, 0] as number[] }
  const cam = { shiftX: 0, shiftY: 0, yaw: 0, pitch: 0 }
  const data = new Float32Array(40)

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    // Wide screens: park the field on the right, away from the headline.
    // Portrait: lift it into the top half.
    const aspect = w / h
    cam.shiftX = aspect > 1.1 ? Math.min(0.42, (aspect - 1.1) * 0.6) : 0
    cam.shiftY = aspect < 0.9 ? 0.32 : 0
  }
  const ro = new ResizeObserver(() => {
    resize()
    if (!running) draw(0)
  })
  ro.observe(canvas)
  resize()

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    pointer.inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
    const nx = x * 2 - 1
    const ny = 1 - y * 2
    const moved = Math.hypot(nx - pointer.ndcX, ny - pointer.ndcY)
    pointer.ndcX = nx
    pointer.ndcY = ny
    pointer.strength = Math.min(1, pointer.strength + moved * 6 + 0.05)
  }
  const onDown = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    if (e.clientY < rect.top || e.clientY > rect.bottom) return
    // don't hijack clicks on real controls
    if ((e.target as Element | null)?.closest('a, button, input, label')) return
    burst = 1
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown, { passive: true })
  device.lost.then(() => {
    lost = true
  })

  // ── Camera ───────────────────────────────────────────────
  const FOV = (38 * Math.PI) / 180
  function camera(aspect: number) {
    const dist = aspect < 0.9 ? 7.4 : 5.6
    const yaw = cam.yaw + time * 0.03
    const pitch = 0.42 + cam.pitch
    const eye: V3 = [Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist]
    const view = lookAt(eye, [0, 0, 0])
    const proj = perspective(FOV, aspect, 0.1, 30)
    // lens shift, so the field can sit off-centre without perspective skew
    proj[8] = -cam.shiftX
    proj[9] = -cam.shiftY
    return { eye, view, viewProj: mul(proj, view) }
  }

  function pointerOnPlane(eye: V3, view: Float32Array, aspect: number): number[] | null {
    const tanH = Math.tan(FOV / 2)
    const vx = (pointer.ndcX - cam.shiftX) * aspect * tanH
    const vy = (pointer.ndcY - cam.shiftY) * tanH
    // camera basis vectors are the rows of the view rotation
    const x: V3 = [view[0], view[4], view[8]]
    const y: V3 = [view[1], view[5], view[9]]
    const z: V3 = [view[2], view[6], view[10]]
    const dir: V3 = [x[0] * vx + y[0] * vy - z[0], x[1] * vx + y[1] * vy - z[1], x[2] * vx + y[2] * vy - z[2]]
    if (dir[1] > -1e-4) return null
    const t = -eye[1] / dir[1]
    return [eye[0] + dir[0] * t, 0, eye[2] + dir[2] * t]
  }

  function step(encoder: GPUCommandEncoder) {
    const pass = encoder.beginComputePass()
    pass.setPipeline(simPipeline)
    pass.setBindGroup(0, simGroup)
    pass.dispatchWorkgroups(Math.ceil(count / 256))
    pass.end()
  }

  function writeUniforms(dt: number) {
    const aspect = canvas.width / canvas.height
    const { eye, view, viewProj } = camera(aspect)
    const hit = pointer.inside ? pointerOnPlane(eye, view, aspect) : null
    if (hit) pointer.world = hit
    data.set(viewProj, 0)
    data.set([pointer.world[0], pointer.world[1], pointer.world[2], hit ? pointer.strength : 0], 16)
    data.set([time, dt, burst, aspect], 20)
    // normal blending doesn't accumulate like additive, so light mode needs denser dots
    data.set([canvas.width, canvas.height, 1.15 * Math.min(window.devicePixelRatio || 1, 2), theme.additive ? 1 : 2.2], 24)
    data.set([...theme.calm, 1], 28)
    data.set([...theme.agitated, 1], 32)
    data.set([...theme.core, 1], 36)
    device.queue.writeBuffer(uniform, 0, data)
  }

  function render(encoder: GPUCommandEncoder) {
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: ctx!.getCurrentTexture().createView(),
          clearValue: { r: 0, g: 0, b: 0, a: 0 },
          loadOp: 'clear',
          storeOp: 'store',
        },
      ],
    })
    pass.setPipeline(theme.additive ? drawPipelines.add : drawPipelines.over)
    pass.setBindGroup(0, drawGroup)
    pass.draw(6, count)
    pass.end()
  }

  /** One frame: optionally advance the sim by dt, then draw. */
  function draw(dt: number) {
    if (lost) return
    if (dt > 0) {
      time += dt
      burst *= Math.exp(-dt * 7)
      pointer.strength *= Math.exp(-dt * 1.8)
      // a touch of parallax towards the pointer
      cam.yaw += (pointer.ndcX * 0.12 - cam.yaw) * Math.min(1, dt * 1.5)
      cam.pitch += (-pointer.ndcY * 0.06 - cam.pitch) * Math.min(1, dt * 1.5)
    }
    writeUniforms(dt)
    const encoder = device.createCommandEncoder()
    if (dt > 0) step(encoder)
    render(encoder)
    device.queue.submit([encoder.finish()])
  }

  const loop = () => {
    const now = performance.now()
    const dt = Math.min(1 / 30, (now - last) / 1000)
    last = now
    draw(dt)
    if (running) raf = requestAnimationFrame(loop)
  }

  return {
    setRunning(next) {
      if (next === running) return
      running = next
      cancelAnimationFrame(raf)
      if (running) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    },
    setTheme(next) {
      theme = next
      if (!running) draw(0)
    },
    settle() {
      // Run ~6 simulated seconds in one go so the still frame shows the formed field.
      const dt = 1 / 60
      for (let s = 0; s < 360; s += 40) {
        const encoder = device.createCommandEncoder()
        for (let k = 0; k < 40; k++) {
          time += dt
          writeUniforms(dt)
          step(encoder)
        }
        device.queue.submit([encoder.finish()])
      }
      draw(0)
    },
    destroy() {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      device.destroy()
    },
  }
}

// ── Tiny column-major mat4 helpers (WGSL layout) ──────────────
type V3 = [number, number, number]

function perspective(fovy: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovy / 2)
  const nf = 1 / (near - far)
  // prettier-ignore
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, far * nf, -1,
    0, 0, far * near * nf, 0,
  ])
}

function lookAt(eye: V3, target: V3): Float32Array {
  const z = norm([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]])
  const x = norm(cross([0, 1, 0], z))
  const y = cross(z, x)
  // prettier-ignore
  return new Float32Array([
    x[0], y[0], z[0], 0,
    x[1], y[1], z[1], 0,
    x[2], y[2], z[2], 0,
    -dot(x, eye), -dot(y, eye), -dot(z, eye), 1,
  ])
}

function mul(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16)
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]
      o[c * 4 + r] = s
    }
  return o
}

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
