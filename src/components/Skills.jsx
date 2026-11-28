import { useEffect, useRef } from 'react'
import { SKILLS, SKILL_CLOUD } from '../data'
import Section, { DotList } from './Section'

const IDLE_X = 0.0045 // idle spin around the vertical axis (rad / frame)
const IDLE_Y = 0.0012 // slight tumble around the horizontal axis

// Wireframe tint, left → right across the sphere: amber → rose → lilac (same as the hero glow).
const AMBER = [233, 173, 98]
const ROSE = [217, 97, 108]
const LILAC = [157, 128, 210]
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** Build latitude/longitude circles as unit-sphere point lists. */
function buildGrid(lats = 9, lons = 12, seg = 64) {
  const lines = []
  for (let i = 1; i < lats; i++) {
    const phi = (i / lats) * Math.PI - Math.PI / 2
    const y = Math.sin(phi)
    const r = Math.cos(phi)
    const pts = []
    for (let s = 0; s <= seg; s++) {
      const t = (s / seg) * Math.PI * 2
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r])
    }
    lines.push(pts)
  }
  for (let j = 0; j < lons; j++) {
    const t = (j / lons) * Math.PI
    const pts = []
    for (let s = 0; s <= seg; s++) {
      const phi = (s / seg) * Math.PI * 2
      pts.push([Math.cos(phi) * Math.cos(t), Math.sin(phi), Math.cos(phi) * Math.sin(t)])
    }
    lines.push(pts)
  }
  return lines
}

/**
 * Draggable 3D sphere: skill names on a Fibonacci lattice plus a lat/long wireframe drawn
 * on a canvas. Both are rotated together every frame; transforms are written straight
 * to the DOM so React never re-renders during the animation.
 */
function SkillSphere() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const tagRefs = useRef([])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')

    const n = SKILL_CLOUD.length
    const tags = SKILL_CLOUD.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = Math.PI * (3 - Math.sqrt(5)) * i
      return [Math.cos(theta) * r, y, Math.sin(theta) * r]
    })
    const grid = buildGrid()

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let vx = reduce ? 0 : IDLE_X
    let vy = reduce ? 0 : IDLE_Y
    let dragging = false
    let last = null
    let raf = 0
    let visible = true
    let size = 0
    let dpr = 1

    const resize = () => {
      size = wrap.clientWidth
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
    }

    const rotate = (p, cy, sy, cx, sx) => {
      const x1 = p[0] * cy - p[2] * sy
      const z1 = p[0] * sy + p[2] * cy
      const y1 = p[1] * cx - z1 * sx
      const z2 = p[1] * sx + z1 * cx
      p[0] = x1
      p[1] = y1
      p[2] = z2
    }

    const render = () => {
      const cy = Math.cos(vx), sy = Math.sin(vx)
      const cx = Math.cos(vy), sx = Math.sin(vy)
      const R = size * 0.4
      const c = size / 2

      // Wireframe
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      ctx.lineWidth = 0.8
      for (const line of grid) {
        for (const p of line) rotate(p, cy, sy, cx, sx)
        for (let k = 1; k < line.length; k++) {
          const a = line[k - 1], b = line[k]
          const front = ((a[2] + b[2]) / 2 + 1) / 2 // 0 back … 1 front
          const hx = ((a[0] + b[0]) / 2 + 1) / 2
          const col = hx < 0.5 ? mix(AMBER, ROSE, hx * 2) : mix(ROSE, LILAC, (hx - 0.5) * 2)
          ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${0.05 + front * 0.33})`
          ctx.beginPath()
          ctx.moveTo(c + a[0] * R, c + a[1] * R)
          ctx.lineTo(c + b[0] * R, c + b[1] * R)
          ctx.stroke()
        }
      }

      // Names (slightly outside the wireframe)
      const TR = R * 1.08
      tags.forEach((p, i) => {
        rotate(p, cy, sy, cx, sx)
        const el = tagRefs.current[i]
        if (!el) return
        const z = p[2]
        el.style.transform = `translate(-50%, -50%) translate3d(${p[0] * TR}px, ${p[1] * TR}px, 0) scale(${0.65 + (z + 1) * 0.3})`
        el.style.opacity = String(0.18 + (z + 1) * 0.41)
        el.style.zIndex = String(Math.round((z + 1) * 100))
      })
    }

    const loop = () => {
      if (!dragging) {
        if (reduce) {
          vx *= 0.9
          vy *= 0.9
        } else {
          // Ease drag momentum back to a steady idle spin, so rotation never stops.
          vx += (IDLE_X * Math.sign(vx || 1) - vx) * 0.03
          vy += (IDLE_Y * Math.sign(vy || 1) - vy) * 0.03
        }
        render()
      }
      if (visible) raf = requestAnimationFrame(loop)
    }

    const down = (e) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
    }
    const move = (e) => {
      if (!dragging || !last) return
      vx = (e.clientX - last.x) * 0.008
      vy = -(e.clientY - last.y) * 0.008
      last = { x: e.clientX, y: e.clientY }
      render() // vx/vy carry over as momentum on release
    }
    const up = () => {
      dragging = false
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(loop)
    })
    const ro = new ResizeObserver(() => {
      resize()
      render()
    })

    resize()
    render()
    io.observe(wrap)
    ro.observe(wrap)
    wrap.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
      wrap.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <div className="w-full max-w-[480px] mx-auto">
      <div
        ref={wrapRef}
        aria-label="Rotating globe of skills. Drag to spin it."
        role="img"
        className="relative isolate aspect-square w-full cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <div className="blob inset-[18%] opacity-[0.18] !animate-none" />
        <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
        {SKILL_CLOUD.map((s, i) => (
          <span
            key={s}
            ref={(el) => (tagRefs.current[i] = el)}
            className="absolute left-1/2 top-1/2 whitespace-nowrap px-2 py-0.5 text-[13px] sm:text-[15px] text-ivory bg-night/75 will-change-transform"
          >
            {s}
          </span>
        ))}
      </div>
      <p className="mt-6 text-center italic text-sm text-faint">Drag to spin</p>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" numeral="IV" title="Skills">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="reveal">
          <SkillSphere />
        </div>

        <dl className="reveal border-t border-line">
          {SKILLS.map(({ category, items }) => (
            <div key={category} className="border-b border-line py-6">
              <dt className="eyebrow mb-2">{category}</dt>
              <dd className="font-display text-[1.3rem] leading-relaxed text-ivory/90">
                <DotList items={items} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
