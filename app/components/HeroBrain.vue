<!-- Hero signature: a particle brain that reassembles into a mobile robot with an arm.
     Agentic AI (the brain plans) -> robotics (the robot acts). `morph` 0..1 comes from scroll.
     Canvas 2D, no library: every particle has a point on the brain and one on the robot,
     both in 3D model space; each frame we blend them, rotate and project with perspective. -->
<script setup lang="ts">
const props = defineProps<{ morph: number }>()
const { ui } = useContent()

const CONFIG = {
  countPerPx: 0.006, // particles per CSS px² of canvas, clamped to min/max
  countMin: 900,
  countMax: 2600,
  maxDpr: 2,
  fov: 3.4, // camera distance in model units; smaller = stronger perspective
  viewScale: 0.4, // model unit -> share of min(canvas w, h)
  yaw: -0.4, // resting turn (rad), a three-quarter view
  sway: 0.35, // yaw sway amplitude (rad)
  swaySpeed: 0.3,
  stagger: 0.5, // share of the morph spent staggering particles, so they don't move in lockstep
  puff: 0.35, // outward bulge mid-morph
  tilt: 0.35, // max extra turn (rad) towards the pointer
  tiltEase: 0.06, // share of the way the tilt moves per frame
  repel: 110, // px around the pointer that particles get pushed out of
  repelForce: 38, // px of push right at the pointer
  neuronShare: 0.14, // share of particles that are neurons (bigger, drifting, connected)
  neuronMax: 340, // cap: connections are checked between every pair of neurons each frame
  neuronDrift: 0.05, // how far neurons wander around their place, in model units
  dustDrift: 0.012,
  linkDist: 0.2, // neurons closer than this on screen (share of the model unit) get connected
  fireEvery: 90, // ms between new signals
  branch: 0.45, // chance a signal continues into each neighbour when it arrives
  pulseMax: 140 // cap on signals in flight
}
// cream, lavender, coral, sun - shares of the particles
const COLORS: [string, number][] = [['#FBF6EC', 0.66], ['#A9A6D6', 0.14], ['#EF6F4E', 0.12], ['#F6CB73', 0.08]]

type V = [number, number, number]

// Seeded random, so the shapes are identical on every load
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ---------- brain: front is -x, top is +y ---------- */
function brainPoint(r: () => number): V {
  const u = r()
  if (u < 0.8) {
    // cerebrum: two hemispheres with a gap between them and noisy folds on the surface
    const side = r() < 0.5 ? -1 : 1
    const a = r() * 2 * Math.PI
    const h = r() * 2 - 1
    const s = Math.sqrt(1 - h * h)
    let x = s * Math.cos(a), y = s * Math.sin(a)
    let z = side * (0.08 + Math.abs(h) * 0.92)
    const fold = 1 + 0.07 * Math.sin(9 * x + 4 * y + side) * Math.cos(8 * y - 6 * z)
    const depth = r() < 0.05 ? 0.3 + 0.6 * r() : 1 // a few points inside the volume
    x *= 1.05 * fold * depth; y *= 0.74 * fold * depth; z *= 0.6 * fold * depth
    if (y < -0.3 && x > 0.15) y = -0.3 + (y + 0.3) * 0.35 // flat underside where the cerebellum sits
    return [x, y + 0.12, z]
  }
  if (u < 0.94) {
    // cerebellum, with fine horizontal ridges
    const a = r() * 2 * Math.PI, h = r() * 2 - 1, s = Math.sqrt(1 - h * h)
    const y = s * Math.sin(a) * 0.2
    return [0.58 + s * Math.cos(a) * 0.34, -0.42 + y + 0.015 * Math.sin(60 * y), h * 0.46]
  }
  // brain stem
  const t = r(), a = r() * 2 * Math.PI
  return [0.3 - 0.1 * t + 0.09 * Math.cos(a), -0.4 - 0.55 * t, 0.09 * Math.sin(a)]
}

/* ---------- robot: mobile base with four wheels and an arm, front is -x ---------- */
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k]
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V): V => scale(a, 1 / Math.hypot(...a))

// surface point of a box (center c, size s), faces picked by their area;
// a share of the points goes onto the 12 edges so the outline reads clearly
function box(c: V, s: V, edges = 0.45) {
  const areas = [s[1] * s[2], s[0] * s[2], s[0] * s[1]]
  const sum = areas[0]! + areas[1]! + areas[2]!
  return (r: () => number): V => {
    if (r() < edges) {
      const p: V = [(r() < 0.5 ? -0.5 : 0.5) * s[0], (r() < 0.5 ? -0.5 : 0.5) * s[1], (r() < 0.5 ? -0.5 : 0.5) * s[2]]
      const free = Math.floor(r() * 3)
      p[free] = (r() - 0.5) * s[free]!
      return add(c, p)
    }
    let k = r() * sum
    const axis = k < areas[0]! ? 0 : (k -= areas[0]!) < areas[1]! ? 1 : 2
    const p: V = [(r() - 0.5) * s[0], (r() - 0.5) * s[1], (r() - 0.5) * s[2]]
    p[axis] = (r() < 0.5 ? -0.5 : 0.5) * s[axis]!
    return add(c, p)
  }
}
// surface of a cylinder from a to b; `caps` also fills the end discs (wheels)
function cyl(a: V, b: V, rad: number, caps = 0) {
  const d = sub(b, a)
  const n = norm(d)
  const u = norm(cross(n, Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]))
  const v = cross(n, u)
  return (r: () => number): V => {
    const ang = r() * 2 * Math.PI
    const onCap = r() < caps
    const rr = onCap ? rad * Math.sqrt(r()) : rad
    const t = onCap ? (r() < 0.5 ? 0 : 1) : r()
    return add(add(a, scale(d, t)), add(scale(u, Math.cos(ang) * rr), scale(v, Math.sin(ang) * rr)))
  }
}
const ROBOT: [(r: () => number) => V, number][] = [
  [box([0, -0.3, 0], [1.35, 0.3, 0.85]), 3],
  [box([0.05, -0.12, 0], [1.0, 0.06, 0.7]), 1],
  ...[-0.48, 0.48].flatMap(x => [-0.5, 0.5].map(z =>
    [cyl([x, -0.5, z - 0.08 * Math.sign(z)], [x, -0.5, z + 0.08 * Math.sign(z)], 0.23, 0.55), 0.9] as [(r: () => number) => V, number])),
  [cyl([0.3, -0.09, 0], [0.3, 0.08, 0], 0.11, 0.3), 0.35],
  [cyl([0.3, 0.08, 0], [0.02, 0.78, 0], 0.07), 0.7],
  [cyl([0.02, 0.78, 0], [-0.58, 0.58, 0], 0.06), 0.6],
  [cyl([-0.58, 0.58, 0], [-0.68, 0.38, 0], 0.05), 0.15],
  [cyl([-0.67, 0.38, 0.06], [-0.72, 0.22, 0.06], 0.018), 0.07],
  [cyl([-0.67, 0.38, -0.06], [-0.72, 0.22, -0.06], 0.018), 0.07]
]
const robotTotal = ROBOT.reduce((s, [, w]) => s + w, 0)
function robotPoint(r: () => number): V {
  let k = r() * robotTotal
  for (const [part, w] of ROBOT) if ((k -= w) < 0) return scale(part(r), 0.85)
  return scale(ROBOT[0]![0](r), 0.85)
}

/* ---------- rendering ---------- */
// Two kinds of particles share the same shapes:
//  - dust: thousands of small dots that draw the body of the brain / robot
//  - neurons: a few hundred larger nodes that drift on their own. Every frame, neurons that
//    happen to be close on screen get connected, so the web keeps rewiring as they move,
//    and signals hop along those live connections from neuron to neuron.
const canvas = ref<HTMLCanvasElement | null>(null)
let brain: Float32Array, robot: Float32Array, delay: Float32Array, size: Float32Array, color: Uint8Array
let spark: Float32Array, phase: Float32Array, offX: Float32Array, offY: Float32Array, sx: Float32Array, sy: Float32Array, sd: Float32Array
let count = 0, neurons = 0

function build(n: number) {
  count = n
  neurons = Math.min(CONFIG.neuronMax, Math.round(n * CONFIG.neuronShare))
  const r = rng(7)
  brain = new Float32Array(n * 3); robot = new Float32Array(n * 3); phase = new Float32Array(n * 3)
  delay = new Float32Array(n); size = new Float32Array(n); color = new Uint8Array(n); spark = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    brain.set(brainPoint(r), i * 3)
    robot.set(robotPoint(r), i * 3)
    phase.set([r() * 6.28, r() * 6.28, r() * 6.28], i * 3)
    delay[i] = r()
    size[i] = i < neurons ? 2.2 + r() * 1.6 : 0.8 + r() * 1.1
    let c = r(), k = 0
    while (k < COLORS.length - 1 && (c -= COLORS[k]![1]) > 0) k++
    color[i] = k
  }
  offX = new Float32Array(n); offY = new Float32Array(n); sx = new Float32Array(n); sy = new Float32Array(n); sd = new Float32Array(n)
}

type Pulse = { a: number, b: number, t: number, speed: number }

onMounted(() => {
  const el = canvas.value!
  const ctx = el.getContext('2d')!
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let w = 0, h = 0, raf = 0, visible = true, lastFire = 0, lastTime = 0
  let pulses: Pulse[] = []
  // pointer in canvas px (far away when outside) and the eased tilt it causes
  let px = -1e4, py = -1e4, tiltX = 0, tiltY = 0
  const onPointer = (e: PointerEvent) => {
    const rect = el.getBoundingClientRect()
    px = e.clientX - rect.left; py = e.clientY - rect.top
  }
  const onLeave = () => { px = py = -1e4 }
  window.addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('pointerleave', onLeave)

  function resize() {
    const rect = el.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.maxDpr)
    w = rect.width; h = rect.height
    el.width = Math.round(w * dpr); el.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const n = Math.round(Math.min(CONFIG.countMax, Math.max(CONFIG.countMin, w * h * CONFIG.countPerPx)))
    if (n !== count) { build(n); pulses = [] }
    draw(performance.now())
  }

  function draw(time: number) {
    const dt = Math.min(64, lastTime ? time - lastTime : 16) / 1000
    lastTime = time
    const moving = !still.matches
    const sec = moving ? time / 1000 : 0
    ctx.clearRect(0, 0, w, h)
    const m = props.morph
    // the shape turns towards the pointer: horizontal -> yaw, vertical -> pitch
    const inside = px > -1e3
    tiltX += ((inside ? (px / w - 0.5) * 2 : 0) * CONFIG.tilt - tiltX) * CONFIG.tiltEase
    tiltY += ((inside ? (py / h - 0.5) * 2 : 0) * CONFIG.tilt * 0.6 - tiltY) * CONFIG.tiltEase
    const yaw = CONFIG.yaw + tiltX + Math.sin(sec * CONFIG.swaySpeed) * CONFIG.sway
    const cy = Math.cos(yaw), sny = Math.sin(yaw)
    const cp = Math.cos(tiltY), sp0 = Math.sin(tiltY)
    const unit = Math.min(w, h) * CONFIG.viewScale
    const ox = w / 2, oy = h / 2
    const st = CONFIG.stagger

    // 1. position every particle: blend brain -> robot, add its own drift, rotate, project
    for (let i = 0; i < count; i++) {
      const t = Math.min(1, Math.max(0, (m * (1 + st) - delay[i]! * st))) // staggered start
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      const j = i * 3
      const amp = i < neurons ? CONFIG.neuronDrift : CONFIG.dustDrift
      const puff = 1 + Math.sin(Math.PI * e) * CONFIG.puff
      const x = (brain[j]! + (robot[j]! - brain[j]!) * e) * puff + amp * Math.sin(sec * 0.7 + phase[j]!)
      const y = (brain[j + 1]! + (robot[j + 1]! - brain[j + 1]!) * e) * puff + amp * Math.sin(sec * 0.55 + phase[j + 1]!)
      const z = (brain[j + 2]! + (robot[j + 2]! - brain[j + 2]!) * e) * puff + amp * Math.sin(sec * 0.62 + phase[j + 2]!)
      const rx = x * cy - z * sny
      const rz0 = x * sny + z * cy
      const ry = y * cp - rz0 * sp0
      const rz = y * sp0 + rz0 * cp
      const p = CONFIG.fov / (CONFIG.fov - rz) // perspective: nearer points larger and further out
      let X = ox + rx * unit * p, Y = oy - ry * unit * p
      // push particles out of a circle around the pointer; the offset eases so they swirl back
      const dx = X - px, dy = Y - py, d = Math.hypot(dx, dy)
      const push = d < CONFIG.repel ? (1 - d / CONFIG.repel) ** 2 * CONFIG.repelForce / (d || 1) : 0
      offX[i] = offX[i]! + (dx * push - offX[i]!) * 0.12
      offY[i] = offY[i]! + (dy * push - offY[i]!) * 0.12
      sx[i] = X + offX[i]!; sy[i] = Y + offY[i]!
      sd[i] = Math.min(1, Math.max(0, (rz + 1.2) / 2.4)) * p // ~0 back .. 1 front, used for size and alpha
    }

    // 2. live connections between neurons that are close on screen right now
    const D = unit * CONFIG.linkDist, D2 = D * D
    const adj: number[][] = Array.from({ length: neurons }, () => [])
    const buckets: number[][] = [[], [], [], []] // line segments grouped by brightness, one stroke per group
    for (let a = 0; a < neurons; a++) {
      for (let b = a + 1; b < neurons; b++) {
        const dx = sx[a]! - sx[b]!, dy = sy[a]! - sy[b]!
        const d2 = dx * dx + dy * dy
        if (d2 > D2) continue
        adj[a]!.push(b); adj[b]!.push(a)
        const k = (1 - Math.sqrt(d2) / D) * (sd[a]! + sd[b]!) / 2 // closer and nearer the camera = brighter
        buckets[Math.min(3, Math.floor(k * 4))]!.push(a, b)
      }
    }
    ctx.lineWidth = 0.7
    ctx.strokeStyle = '#A9A6D6'
    buckets.forEach((seg, level) => {
      if (!seg.length) return
      ctx.globalAlpha = 0.06 + level * 0.09
      ctx.beginPath()
      for (let k = 0; k < seg.length; k += 2) { ctx.moveTo(sx[seg[k]!]!, sy[seg[k]!]!); ctx.lineTo(sx[seg[k + 1]!]!, sy[seg[k + 1]!]!) }
      ctx.stroke()
    })

    // 3. signals: start new ones, move them along, and let each arrival fire into neighbours
    if (moving && neurons) {
      if (time - lastFire > CONFIG.fireEvery) {
        lastFire = time
        const a = Math.floor(Math.random() * neurons)
        const next = adj[a]!
        if (next.length) pulses.push({ a, b: next[Math.floor(Math.random() * next.length)]!, t: 0, speed: 1.6 + Math.random() * 1.4 })
      }
      const born: Pulse[] = []
      pulses = pulses.filter((q) => {
        q.t += q.speed * dt
        if (q.t < 1) return true
        spark[q.b] = 1
        for (const c of adj[q.b]!) {
          if (c === q.a || pulses.length + born.length >= CONFIG.pulseMax) continue
          if (Math.random() < CONFIG.branch) born.push({ a: q.b, b: c, t: 0, speed: 1.6 + Math.random() * 1.4 })
        }
        return false
      })
      pulses.push(...born)
      ctx.strokeStyle = '#F6CB73'
      ctx.fillStyle = '#F6CB73'
      ctx.lineWidth = 1.4
      for (const q of pulses) {
        const ax = sx[q.a]!, ay = sy[q.a]!, bx = sx[q.b]!, by = sy[q.b]!
        const hx = ax + (bx - ax) * q.t, hy = ay + (by - ay) * q.t
        const tt = Math.max(0, q.t - 0.35)
        ctx.globalAlpha = 0.85
        ctx.beginPath(); ctx.moveTo(ax + (bx - ax) * tt, ay + (by - ay) * tt); ctx.lineTo(hx, hy); ctx.stroke()
        ctx.globalAlpha = 1
        ctx.fillRect(hx - 1.6, hy - 1.6, 3.2, 3.2)
      }
    }

    // 4. dots: dust first, then neurons on top, with a glow on the ones a signal just reached
    for (let i = count - 1; i >= 0; i--) {
      const sp = spark[i]!
      const s = size[i]! * (0.6 + 0.6 * sd[i]!) * (1 + sp * 1.4)
      ctx.globalAlpha = Math.min(1, (i < neurons ? 0.55 : 0.2) + 0.6 * sd[i]! + sp)
      ctx.fillStyle = sp > 0.05 ? '#F6CB73' : COLORS[color[i]!]![0]
      ctx.fillRect(sx[i]! - s / 2, sy[i]! - s / 2, s, s)
      if (sp > 0.05) {
        ctx.globalAlpha = sp * 0.22
        ctx.beginPath(); ctx.arc(sx[i]!, sy[i]!, s * 1.7, 0, 6.283); ctx.fill()
      }
      if (sp > 0) spark[i] = Math.max(0, sp - 1.8 * dt)
    }
    ctx.globalAlpha = 1
  }

  function loop(time: number) {
    raf = 0
    draw(time)
    if (visible && !still.matches) raf = requestAnimationFrame(loop)
  }
  const start = () => { if (!raf && visible) raf = requestAnimationFrame(loop) }

  // Only animate while the hero is on screen
  const io = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; start() })
  io.observe(el)
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  // Without motion there is no loop, so redraw when the scroll changes the morph
  watch(() => props.morph, () => { if (still.matches) draw(0) })
  still.addEventListener('change', start)

  onBeforeUnmount(() => { window.removeEventListener('pointermove', onPointer); document.removeEventListener('pointerleave', onLeave); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); still.removeEventListener('change', start) })
})
</script>

<template>
  <div class="relative h-full w-full">
    <canvas ref="canvas" class="h-full w-full" aria-hidden="true" />
    <!-- What the shape stands for, crossfading with the morph -->
    <p class="pointer-events-none absolute inset-x-0 bottom-[12%] text-center font-mono text-xs uppercase tracking-[0.2em] text-lavender">
      <span class="absolute inset-x-0" :style="{ opacity: 1 - Math.min(1, morph * 2.5) }">{{ ui.brain.think }}</span>
      <span class="absolute inset-x-0 text-coral" :style="{ opacity: Math.max(0, morph * 2.5 - 1.5) }">{{ ui.brain.act }}</span>
    </p>
  </div>
</template>
