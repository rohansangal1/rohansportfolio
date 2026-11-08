import { useEffect, useRef } from 'react'
import { Globe } from 'lucide-react'
import { SKILLS, SKILL_CLOUD } from '../data'
import { Chip, Reveal, PlainTitle } from './ui/primitives'

const IDLE_X = 0.0045 // idle spin around the vertical axis (rad / frame)
const IDLE_Y = 0.0012 // slight tumble around the horizontal axis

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
 * Draggable 3D sphere: skill tags on a Fibonacci lattice plus a lat/long wireframe drawn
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
      ctx.lineWidth = 1
      for (const line of grid) {
        for (const p of line) rotate(p, cy, sy, cx, sx)
        for (let k = 1; k < line.length; k++) {
          const a = line[k - 1], b = line[k]
          const z = (a[2] + b[2]) / 2 // -1 back … 1 front
          const front = (z + 1) / 2
          // Blend blue → purple → pink across the sphere horizontally for a Gemini feel
          const hx = ((a[0] + b[0]) / 2 + 1) / 2
          const col = hx < 0.5 ? [66 + (155 - 66) * hx * 2, 133 + (114 - 133) * hx * 2, 244 + (203 - 244) * hx * 2]
            : [155 + (217 - 155) * (hx - 0.5) * 2, 114 + (101 - 114) * (hx - 0.5) * 2, 203 + (112 - 203) * (hx - 0.5) * 2]
          ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${0.06 + front * 0.38})`
          ctx.beginPath()
          ctx.moveTo(c + a[0] * R, c + a[1] * R)
          ctx.lineTo(c + b[0] * R, c + b[1] * R)
          ctx.stroke()
        }
      }

      // Tags (slightly outside the wireframe)
      const TR = R * 1.08
      tags.forEach((p, i) => {
        rotate(p, cy, sy, cx, sx)
        const el = tagRefs.current[i]
        if (!el) return
        const z = p[2]
        el.style.transform = `translate(-50%, -50%) translate3d(${p[0] * TR}px, ${p[1] * TR}px, 0) scale(${0.65 + (z + 1) * 0.3})`
        el.style.opacity = String(0.2 + (z + 1) * 0.4)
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
        aria-label="Rotating sphere of skills. Drag to spin it."
        role="img"
        className="relative aspect-square w-full cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(66,133,244,0.14),rgba(155,114,203,0.06)_55%,transparent_72%)]" />
        <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
        {SKILL_CLOUD.map((s, i) => (
          <span
            key={s}
            ref={(el) => (tagRefs.current[i] = el)}
            className="absolute left-1/2 top-1/2 whitespace-nowrap font-mono text-[11px] sm:text-sm px-2 py-0.5 rounded-md border border-accent/25 bg-editor/85 text-[#a8c7fa] will-change-transform"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] border border-accent/25 bg-accent/[0.06]">
          <span className="text-accent">&gt;</span>
          <Globe className="w-3 h-3 text-accent" />
          <span className="text-ink">Drag to spin the skills globe</span>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0 relative z-10 lg:pr-20">
        <PlainTitle>Skills</PlainTitle>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <Reveal className="flex-1 w-full">
            <SkillSphere />
          </Reveal>

          <Reveal delay={0.1} className="flex-1 w-full">
            <div className="gradient-border-accent rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4 font-mono text-xs">
                <span className="text-muted">skill_tree.json</span>
                <span className="text-muted">—</span>
                <span className="text-gem-green">%</span>
                <span className="text-accent">cat skills.json</span>
              </div>
              <div className="space-y-4">
                {SKILLS.map(({ category, items }) => (
                  <div key={category} className="transition-transform duration-300 hover:translate-x-1">
                    <div className="text-[10px] text-muted tracking-wider mb-1.5 font-mono">&quot;{category}&quot;</div>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
