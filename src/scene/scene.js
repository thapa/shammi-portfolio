import projects from '../data/projects.json'
import { renderer } from './renderer.js'

const { sin, cos, PI, exp, min, max } = Math
const clamp = (v, a, b) => max(a, min(b, v))
const rgb = (color) =>
  color.startsWith('#')
    ? color
        .slice(1)
        .match(/../g)
        .map((c) => parseInt(c, 16) / 255)
    : color.match(/\d+/g).map((c) => +c / 255)
const palette = ['#9fe0ac', '#fadb79', '#9db6ff', '#ffb489', '#d9adf2'].map(rgb)
const offering = palette.map((_, i) => rgb(i % 2 ? '#f590c0' : '#ff6427'))
const mix = (a, b, t) => a + (b - a) * t
const blend = (a, b, t) => a.map((n, i) => mix(n, b[i], t))
const white = [1, 1, 1]
function cue(says, stand, mode, colors, size = 1, up = false) {
  const [a, c] = colors.map((hex) => blend(rgb(hex), white, 0.38))
  return {
    says,
    stand,
    mode,
    size,
    up,
    look: up ? [0, -0.3, 0] : [-stand * 0.62, stand ? 0.04 : 0, -stand * 0.03],
    sky: [a, blend(blend(a, c, 0.5), white, 0.3), c],
  }
}
const peach = ['#f3cbdd', '#fbd3b6'],
  lilac = ['#c5d4fa', '#dccbf3']
const cues = {
  intro: cue(
    'Hi, I’m Pim. Scroll and I’ll show you around.',
    1,
    'drift',
    peach,
  ),
  work: cue('These were built to last. Have a look.', -1, 'flow', [
    '#c5e8cb',
    '#f8e3a6',
  ]),
  services: cue('Themes, plugins, apps. Pick one.', 1, 'listen', [
    '#c5e8cb',
    '#c5d4fa',
  ]),
  process: cue('Five steps. No surprises.', -1, 'flow', ['#f8e3a6', '#f3cbdd']),
  about: cue('Meet the human who writes the code.', 0, 'orbit', [
    '#f8e3a6',
    '#fbd3b6',
  ]),
  proof: cue('Real numbers. Real clients.', 1, 'listen', lilac),
  faq: cue('Good questions. Shammi answered them.', -1, 'flow', ['#c5e8cb', '#f8e3a6']),
  contact: cue('Your turn. What are we building?', 0, 'offer', peach, 0.82, true),
  lost: cue('Hmm. Where are we?', 0, 'orbit', lilac, 1, true),
}
for (const p of projects) cues[p.slug] = cue(p.says, -1, 'flow', p.colors)

const drift = [
  [0.98, 0.86, -0.7, 0.19],
  [-1.3, 0.9, -1, 0.16],
  [0.94, -0.3, 0.5, 0.11],
  [-1.12, 0, 0.5, 0.135],
  [-0.35, 1.22, -1.3, 0.12],
]
function particles(mode, time, side) {
  return drift.map(([x, y, z, r], i) => {
    if (mode === 'orbit') {
      const a = 0.35 * time + (2 * PI * i) / 5
      return [
        0.66 * cos(a),
        0.64 + 0.17 * sin(a),
        0.6 * sin(a),
        0.085 + (i % 2) * 0.02,
      ]
    }
    if (mode === 'offer') {
      const a = 0.9 * time + PI * i
      return [
        side * 0.56 + (i ? 0.2 * cos(a) : 0),
        0.02 + 0.03 * sin(0.9 * time) + (i ? 0.2 * sin(a) : 0),
        0.5 + (i ? 0.1 * sin(a) : 0),
        i === 0 ? 0.15 : i < 3 ? 0.045 : 0,
      ]
    }
    if (mode === 'flow' || mode === 'listen') {
      let u = (time * 0.085 + i * 0.2) % 1
      if (mode === 'listen') u = 1 - u
      return [
        side * (0.22 + 1.8 * u),
        0.74 + 0.4 * sin(PI * u) - 0.28 * u,
        0.36 - 0.5 * u,
        0.15 *
          sin(PI * min(1, u * 1.12)) ** 0.8 *
          (0.72 + 0.07 * ((i * 3) % 5)),
      ]
    }
    return [
      side * x + 0.05 * cos(time * 0.37 + i * 2.3),
      y + 0.07 * sin(time * 0.5 + i * 1.7),
      z,
      r,
    ]
  })
}

// Project a point on Pim's head with the same camera and rotations as the shader.
function project([x, y, z], { head, body, figure }) {
  const rotate = (a, b, t) => [a * cos(t) - b * sin(t), a * sin(t) + b * cos(t)]
  ;[x, y] = rotate(x * 1.02, y * 1.02, -head[2])
  ;[y, z] = rotate(y, z * 1.02, head[1])
  ;[x, z] = rotate(x, z, -head[0])
  ;[x, z] = rotate(x, z, -body[0])
  ;[x, y] = rotate(x, y + 1.435, body[1])
  const scale = figure[2] / ((4 - z) * 0.4986)
  return [figure[0] + scale * x, figure[1] + scale * (y - 1.3)]
}

export function mountScene(root) {
  const canvas = root.querySelector('canvas'),
    bubble = root.querySelector('.bubble')
  const [ghost, live, reader, dot1, dot2] = bubble.children
  const slug = root.dataset.scene
  const full = !slug,
    lost = slug === 'lost'
  const inset = full ? 96 : 12
  const list = [...document.querySelectorAll('[data-cue]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const fixed = full
    ? null
    : lost
      ? cues.lost
      : cue(
          cues[slug].says,
          1,
          'drift',
          projects.find((p) => p.slug === slug).colors,
          1.18,
        )
  let draw = renderer(canvas)
  let w,
    h,
    compact,
    dirty = true,
    current = null,
    top = 0,
    active = true,
    previous = 0,
    frame = 0
  let opacity = 0,
    typed = 0,
    bx,
    by,
    scaleLimit = false,
    blinkIn = 2.5,
    mx = 0,
    my = 0
  let pixels = 1100000,
    slow = 0,
    fast = 0
  const velocity = [0, 0, 0]
  const state = {
    time: 0,
    figure: [0, 0, 1],
    head: [0, 0, 0],
    body: [0, 0, 0],
    eye: [0, 0, 0],
    sky: cues.intro.sky,
    colors: palette,
    blend: 0.1,
    pebbles: drift,
    speech: 0,
    arm: 0,
    reduced,
  }
  function resize() {
    w = max(1, root.offsetWidth)
    h = max(1, root.offsetHeight)
    compact = !lost && innerWidth < 1200
    const ratio = min(devicePixelRatio, 1.5, Math.sqrt(pixels / (w * h)))
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    dirty = true
    resume()
  }
  function select() {
    dirty = false
    if (fixed) return fixed
    // Nested project cards take priority over their containing section.
    let next = cues.intro,
      best = Infinity,
      area = Infinity
    for (const el of list) {
      const r = el.getBoundingClientRect()
      const distance = max(
        r.top - innerHeight / 2,
        innerHeight / 2 - r.bottom,
        0,
      )
      const size = r.width * r.height
      if (
        distance < best - 0.5 ||
        (Math.abs(distance - best) <= 0.5 && size <= area + 1)
      ) {
        best = distance
        area = size
        next = cues[el.dataset.cue]
        top = r.top / innerHeight
      }
    }
    if (next === cues.work && projects.some((p) => cues[p.slug] === current))
      return current
    return next
  }
  function tick(now) {
    frame = 0
    if (!active || document.hidden) return
    const elapsed = previous ? now - previous : 16,
      dt = min(0.05, elapsed / 1000)
    previous = now
    const first = !current,
      rate = (k) => (first || reduced ? 1 : 1 - exp(-k * dt))
    if (dirty) {
      // Start facing the visitor, then ease toward the first section.
      const opening = first && full && !reduced && window.scrollY === 0
      const next = opening ? cue(cues.intro.says, 0, 'drift', peach) : select()
      if (next !== current) {
        current = next
        ghost.textContent = reader.textContent = current.says
        typed = reduced ? current.says.length : 0
        live.textContent = current.says.slice(0, typed)
      }
    }
    const { stand, look, mode, size, says, up } = current
    const side = stand === 1 ? -1 : 1,
      offer = mode === 'offer'
    const bw = bubble.offsetWidth,
      bh = bubble.offsetHeight
    const show = !(compact && full && (h < 460 || top <= -0.2 || top >= 0.2))
    const baseScale = size * (compact ? 0.62 : 1)
    const offset = compact ? 0 : (stand * 0.25 * min(w - 80, 1200)) / h
    const radius = 0.16 * baseScale * h
    const fits = (sign) => {
      const x =
        w / 2 + offset * h + sign * (radius * 1.32 + 30) - (sign < 0 ? bw : 0)
      return x >= 12 && x + bw <= w - 12
    }
    let lateral = up && !compact && fits(-1) ? -1 : 0
    const room = h * (compact ? 1.05 : 1) - bh - inset - 12
    scaleLimit = room - h * baseScale * 0.811 < (scaleLimit ? 20 : 0)
    if (!lateral && scaleLimit && !full && !compact)
      lateral = fits(-1) ? -1 : fits(1) ? 1 : 0
    const scale =
      scaleLimit && !lateral && !(compact && full && h < 460)
        ? clamp(room / (h * 0.811), 0.6 * baseScale, baseScale)
        : baseScale
    state.figure = blend(
      state.figure,
      [offset, -0.5 + 0.311 * scale - (compact ? 0.015 : 0), scale],
      rate(2.4),
    )
    if (typed < says.length) {
      typed = min(says.length, typed + dt * (compact ? 60 : 34))
      live.textContent = says.slice(0, Math.floor(typed))
      state.speech = 1
    }
    state.speech *= exp(-dt * 3)
    const t = (state.time += reduced ? 0 : dt)
    const goal = [
      look[0] +
        mx * 0.24 +
        (reduced ? 0 : 0.035 * sin(t * 0.31) + 0.02 * sin(t * 0.73 + 1.3)),
      look[1] - my * 0.13 + (reduced ? 0 : 0.02 * sin(t * 0.41 + 0.7)),
      look[2] + mx * 0.04,
    ]
    state.head = state.head.map((v, i) => {
      if (first || reduced) return goal[i]
      velocity[i] += ((goal[i] - v) * 38 - velocity[i] * 9.5) * dt
      return v + velocity[i] * dt
    })
    state.body = blend(
      state.body,
      [look[0] * 0.34 + mx * 0.07 + state.head[0] * 0.22, look[2] * 0.6, 0],
      rate(2.2),
    )
    state.body[2] = 0.006 * sin(t * 1.35)
    state.glow = project([-0.06, 0.24, 0.2], state)
    blinkIn -= dt
    if (blinkIn < 0) blinkIn = 2.2 + Math.random() * 3.5
    state.blink = !reduced && blinkIn < 0.14 ? sin((PI * blinkIn) / 0.14) : 0
    state.eye = blend(
      state.eye,
      [mx * 0.014, -my * 0.01, +(offer || mode === 'listen')],
      rate(5),
    )
    state.sky = state.sky.map((v, i) => blend(v, current.sky[i], rate(1.6)))
    state.blend = mix(state.blend, offer ? 0.2 : 0.1, rate(2))
    state.arm = mix(state.arm, offer ? 1 : state.speech * 0.45, rate(3.2))
    state.colors = state.colors.map((v, i) =>
      blend(v, (offer ? offering : palette)[i], rate(1.8)),
    )
    state.pebbles = particles(mode, t, side).map((target, i) => {
      const old = state.pebbles[i]
      return old[3] < 0.012 && target[3] < 0.03
        ? target
        : blend(old, target, rate(offer || mode === 'drift' ? 1.9 : 3.4))
    })
    draw?.(state)
    const [u, v] = project([0, lateral ? 0.32 : 0.64, 0], state),
      r = 0.16 * state.figure[2] * h
    const x = w / 2 + u * h + lateral * r * 1.02,
      y = h / 2 - v * h
    let left = lateral
      ? x + lateral * (30 + r * 0.3) - (lateral < 0 ? bw : 0)
      : x + state.head[0] * r * 1.5 - bw / 2
    const y0 = lateral
      ? min(h - bh - 12, y - bh / 2 - r * 0.25)
      : y - bh - r * 0.2 - 14
    if (!compact && !lateral && stand)
      left = stand < 0 ? min(left, w / 2 - bw - 8) : max(left, w / 2 + 8)
    bx = mix(bx ?? 0, clamp(left, 12, w - bw - 12), rate(7))
    by = mix(by ?? 0, max(inset, y0), rate(7))
    opacity = mix(opacity, +show, rate(7))
    bubble.style.opacity = opacity
    bubble.style.filter =
      opacity > 0.98 ? 'none' : 'blur(' + (1 - opacity) * 8 + 'px)'
    const move = (el, x, y) =>
      (el.style.transform =
        'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)')
    move(bubble, bx, by + sin(t * 1.1) * 3 + (1 - opacity) * 10)
    const ax = lateral > 0 ? 0 : lateral < 0 ? bw : bw / 2,
      ay = lateral ? bh / 2 : bh
    let dx = x - bx - ax,
      dy = y - by - ay
    if (lateral) dx = lateral > 0 ? min(-14, dx) : max(14, dx)
    else dy = max(dy, 10)
    move(dot1, ax + dx * 0.34 - 5.5, ay + dy * 0.34 - 5.5 + (lateral ? 0 : 4))
    move(dot2, ax + dx * 0.72 - 3.5, ay + dy * 0.72 - 3.5 + (lateral ? 3 : 5))
    if (reduced) return
    if (elapsed > 26) slow++
    else if (elapsed < 19) fast++
    if (slow > 24 || fast > 360) {
      const budget = clamp(pixels * (slow > 24 ? 0.72 : 1.15), 260000, 1100000)
      slow = fast = 0
      if (budget !== pixels) {
        pixels = budget
        resize()
        return
      }
    }
    frame = requestAnimationFrame(tick)
  }
  function resume() {
    if (active && !frame && !document.hidden) {
      previous = 0
      frame = requestAnimationFrame(tick)
    }
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    draw = null
  })
  canvas.addEventListener('webglcontextrestored', () => {
    draw = renderer(canvas)
    resume()
  })
  window.addEventListener(
    'pointermove',
    (e) => {
      if (reduced || e.pointerType === 'touch') return
      const rect = root.getBoundingClientRect(),
        [u, v] = project([0, 0.32, 0], state)
      mx = clamp(((e.clientX - rect.left - w / 2 - u * h) * 2) / innerWidth, -1, 1)
      my = clamp(((e.clientY - rect.top - h / 2 + v * h) * 2) / innerHeight, -1, 1)
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    mx = my = 0
  })
  window.addEventListener(
    'scroll',
    () => {
      dirty = true
      resume()
    },
    { passive: true },
  )
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', resume)
  new ResizeObserver(resize).observe(root)
  document.fonts.ready.then(resize)
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting
    resume()
  }).observe(root)
  resize()
  resume()
}
