import { useEffect, useRef, useState } from 'react'

/*
 * A tiny basketball shootout for the hero. Everything is simulated in a fixed logical space
 * (W x H) and scaled to the canvas, so the game plays the same at every screen size.
 *
 * Mouse / touch: press anywhere, drag in the direction you want to shoot (up, toward the hoop),
 *   release. Longer drag = harder shot.
 * Keyboard (canvas focused): Left/Right aims, hold Space to build power, release to shoot.
 *
 * 30-second round that starts on the first shot. 2 points a make, 3 for a swish.
 * The hoop slides side to side and speeds up with every make.
 */

const W = 300
const H = 360
const BALL_R = 10
const START = { x: W / 2, y: H - 34 }
const RIM_Y = 112
const RIM_HALF = 25 // half the rim's opening
const RIM_KNOB = 2.5 // radius of each rim edge, for collisions
const GRAVITY = 900
const DRAG_GAIN = 5.2 // logical px of drag -> px/s of launch speed
const MAX_SPEED = 820
const MIN_DRAG = 14
const ROUND_SECONDS = 30
const BEST_KEY = 'hoop-best'

const INK = '#eee8dc'
const GOLD = '#d8b88a'
const RIM = '#e9ad62'
const BALL = '#d9824a'

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

export default function HoopGame({ className = '' }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const [hud, setHud] = useState({ score: 0, time: ROUND_SECONDS, best: 0, phase: 'ready' })
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches

    const g = {
      phase: 'ready', // ready | playing | over
      ball: { ...START, vx: 0, vy: 0, flying: false, touchedRim: false, t: 0 },
      hoop: { x: W / 2, dir: 1 },
      score: 0,
      makes: 0,
      best: readBest(),
      timeLeft: ROUND_SECONDS,
      resetIn: 0,
      drag: null, // { sx, sy, x, y } in logical units
      aim: 0, // keyboard aim angle in radians from vertical
      charging: false,
      charge: 0,
      chargeT: 0,
      popups: [], // floating "+2" text
      scale: 1,
      dpr: 1,
    }
    setHud({ score: 0, time: ROUND_SECONDS, best: g.best, phase: 'ready' })

    // ---- sizing --------------------------------------------------------------------------
    const resize = () => {
      const cssW = wrap.clientWidth
      const cssH = (cssW * H) / W
      g.dpr = Math.min(window.devicePixelRatio || 1, 2)
      g.scale = cssW / W
      canvas.style.width = `${cssW}px`
      canvas.style.height = `${cssH}px`
      canvas.width = Math.round(cssW * g.dpr)
      canvas.height = Math.round(cssH * g.dpr)
      draw()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    // ---- helpers -------------------------------------------------------------------------
    const pushHud = () =>
      setHud({ score: g.score, time: Math.ceil(g.timeLeft), best: g.best, phase: g.phase })

    const resetBall = () => {
      Object.assign(g.ball, { ...START, vx: 0, vy: 0, flying: false, touchedRim: false, scored: false, t: 0 })
    }

    const startRound = () => {
      g.phase = 'playing'
      g.score = 0
      g.makes = 0
      g.timeLeft = ROUND_SECONDS
      g.popups = []
      pushHud()
    }

    const endRound = () => {
      g.phase = 'over'
      if (g.score > g.best) {
        g.best = g.score
        try {
          localStorage.setItem(BEST_KEY, String(g.best))
        } catch {
          /* storage unavailable: best just won't persist */
        }
      }
      pushHud()
      setAnnounce(`Time. You scored ${g.score}. Best ${g.best}.`)
    }

    const launchVelocity = (dx, dy) => {
      let vx = dx * DRAG_GAIN
      let vy = dy * DRAG_GAIN
      const sp = Math.hypot(vx, vy)
      if (sp > MAX_SPEED) {
        vx = (vx / sp) * MAX_SPEED
        vy = (vy / sp) * MAX_SPEED
      }
      return { vx, vy }
    }

    const keyVelocity = () => {
      const sp = 380 + g.charge * (MAX_SPEED - 380)
      return { vx: Math.sin(g.aim) * sp, vy: -Math.cos(g.aim) * sp }
    }

    const shoot = ({ vx, vy }) => {
      if (g.ball.flying || g.phase === 'over') return
      if (g.phase === 'ready') startRound()
      Object.assign(g.ball, { vx, vy, flying: true, touchedRim: false, t: 0 })
    }

    const rimEdges = () => [
      { x: g.hoop.x - RIM_HALF, y: RIM_Y },
      { x: g.hoop.x + RIM_HALF, y: RIM_Y },
    ]

    // ---- simulation ----------------------------------------------------------------------
    const step = (dt) => {
      // hoop: slides once the round starts (or always, unless reduced motion is requested)
      if (g.phase === 'playing' || !reduceMotion) {
        const speed = g.phase === 'playing' ? Math.min(45 + g.makes * 14, 170) : 30
        g.hoop.x += g.hoop.dir * speed * dt
        const lo = RIM_HALF + 22
        const hi = W - RIM_HALF - 22
        if (g.hoop.x < lo) (g.hoop.x = lo), (g.hoop.dir = 1)
        if (g.hoop.x > hi) (g.hoop.x = hi), (g.hoop.dir = -1)
      }

      if (g.phase === 'playing') {
        const before = Math.ceil(g.timeLeft)
        g.timeLeft = Math.max(0, g.timeLeft - dt)
        if (Math.ceil(g.timeLeft) !== before) pushHud()
        if (g.timeLeft === 0 && !g.ball.flying) endRound()
      }

      if (g.charging) {
        g.chargeT += dt
        g.charge = 0.5 - 0.5 * Math.cos(g.chargeT * Math.PI * 1.25) // ping-pongs 0..1
      }

      const b = g.ball
      if (b.flying) {
        const sub = 4
        const h = dt / sub
        for (let i = 0; i < sub; i++) {
          const prevY = b.y
          b.vy += GRAVITY * h
          b.x += b.vx * h
          b.y += b.vy * h

          for (const e of rimEdges()) {
            const dx = b.x - e.x
            const dy = b.y - e.y
            const d = Math.hypot(dx, dy)
            const min = BALL_R + RIM_KNOB
            if (d < min && d > 0) {
              const nx = dx / d
              const ny = dy / d
              b.x = e.x + nx * min
              b.y = e.y + ny * min
              const vn = b.vx * nx + b.vy * ny
              if (vn < 0) {
                b.vx -= 1.55 * vn * nx
                b.vy -= 1.55 * vn * ny
                b.vx *= 0.92
              }
              b.touchedRim = true
            }
          }

          // a make: centre crosses the rim line going down, between the edges
          if (
            prevY < RIM_Y &&
            b.y >= RIM_Y &&
            b.vy > 0 &&
            Math.abs(b.x - g.hoop.x) < RIM_HALF - RIM_KNOB &&
            !b.scored
          ) {
            b.scored = true
            if (g.phase === 'playing') {
              const pts = b.touchedRim ? 2 : 3
              g.score += pts
              g.makes += 1
              g.popups.push({ x: g.hoop.x, y: RIM_Y - 26, t: 0, text: pts === 3 ? 'Swish! +3' : '+2' })
              pushHud()
              setAnnounce(pts === 3 ? `Swish, plus 3. Score ${g.score}.` : `Plus 2. Score ${g.score}.`)
            }
          }
        }
        b.t += dt
        if (b.y > H + BALL_R * 2 || b.x < -BALL_R * 3 || b.x > W + BALL_R * 3 || b.t > 4) {
          b.flying = false
          b.scored = false
          g.resetIn = 0.25
          b.y = H + 100 // hide until reset
        }
      } else if (g.resetIn > 0) {
        g.resetIn -= dt
        if (g.resetIn <= 0) {
          resetBall()
          if (g.phase === 'playing' && g.timeLeft === 0) endRound()
        }
      }

      g.popups = g.popups.filter((p) => (p.t += dt) < 1)
    }

    // ---- drawing -------------------------------------------------------------------------
    const previewVelocity = () => {
      if (g.drag) {
        const dx = g.drag.x - g.drag.sx
        const dy = g.drag.y - g.drag.sy
        return Math.hypot(dx, dy) < MIN_DRAG || dy > -4 ? null : launchVelocity(dx, dy)
      }
      if (g.keyAim) return keyVelocity()
      return null
    }

    const drawBall = (x, y) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.fillStyle = BALL
      ctx.beginPath()
      ctx.arc(0, 0, BALL_R, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(19,18,24,0.75)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(-BALL_R, 0)
      ctx.lineTo(BALL_R, 0)
      ctx.moveTo(0, -BALL_R)
      ctx.lineTo(0, BALL_R)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(-BALL_R * 1.35, 0, BALL_R, -0.75, 0.75)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(BALL_R * 1.35, 0, BALL_R, Math.PI - 0.75, Math.PI + 0.75)
      ctx.stroke()
      ctx.restore()
    }

    const draw = () => {
      const s = g.scale * g.dpr
      ctx.setTransform(s, 0, 0, s, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const hx = g.hoop.x
      const b = g.ball

      // floor line
      ctx.strokeStyle = 'rgba(238,232,220,0.14)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(14, H - 18)
      ctx.lineTo(W - 14, H - 18)
      ctx.stroke()

      // backboard
      ctx.strokeStyle = 'rgba(238,232,220,0.55)'
      ctx.lineWidth = 1.5
      ctx.strokeRect(hx - 44, RIM_Y - 56, 88, 62)
      ctx.strokeStyle = 'rgba(216,184,138,0.6)'
      ctx.strokeRect(hx - 15, RIM_Y - 26, 30, 22)

      // back half of the rim
      ctx.strokeStyle = RIM
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.ellipse(hx, RIM_Y, RIM_HALF, 5, 0, Math.PI, Math.PI * 2)
      ctx.stroke()

      const ballOnTop = b.vy < 0 || !b.flying // rising ball passes in front of the rim
      if (!ballOnTop) drawBall(b.x, b.y)

      // net
      ctx.strokeStyle = 'rgba(238,232,220,0.4)'
      ctx.lineWidth = 1
      const netH = 30
      for (let i = 0; i <= 6; i++) {
        const t = i / 6
        const top = hx - RIM_HALF + t * RIM_HALF * 2
        const bot = hx - RIM_HALF * 0.6 + t * RIM_HALF * 1.2
        ctx.beginPath()
        ctx.moveTo(top, RIM_Y + 2)
        ctx.lineTo(bot, RIM_Y + netH)
        ctx.stroke()
      }
      for (let j = 1; j <= 3; j++) {
        const y = RIM_Y + (netH * j) / 3
        const half = RIM_HALF * (1 - 0.4 * (j / 3))
        ctx.beginPath()
        ctx.moveTo(hx - half, y)
        ctx.lineTo(hx + half, y)
        ctx.stroke()
      }

      // front half of the rim
      ctx.strokeStyle = RIM
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.ellipse(hx, RIM_Y, RIM_HALF, 5, 0, 0, Math.PI)
      ctx.stroke()

      if (ballOnTop && b.y < H + 50) drawBall(b.x, b.y)

      // aim preview
      const v = !b.flying && g.phase !== 'over' ? previewVelocity() : null
      if (v) {
        ctx.fillStyle = GOLD
        for (let i = 1; i <= 9; i++) {
          const t = i * 0.045
          const px = START.x + v.vx * t
          const py = START.y + v.vy * t + 0.5 * GRAVITY * t * t
          ctx.globalAlpha = 0.85 * (1 - i / 10)
          ctx.beginPath()
          ctx.arc(px, py, 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }

      // keyboard power meter
      if (g.charging) {
        ctx.strokeStyle = 'rgba(238,232,220,0.35)'
        ctx.strokeRect(W - 22, H - 118, 8, 90)
        ctx.fillStyle = GOLD
        ctx.fillRect(W - 22, H - 28 - 90 * g.charge, 8, 90 * g.charge)
      }

      // floating points
      ctx.textAlign = 'center'
      for (const p of g.popups) {
        ctx.globalAlpha = 1 - p.t
        ctx.fillStyle = GOLD
        ctx.font = 'italic 20px "Cormorant Garamond", Georgia, serif'
        ctx.fillText(p.text, p.x, p.y - p.t * 22)
      }
      ctx.globalAlpha = 1

      // overlays
      if (g.phase === 'over' || (g.phase === 'ready' && !g.drag && !g.charging)) {
        ctx.fillStyle = INK
        ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif'
        if (g.phase === 'ready') {
          ctx.fillText(coarse ? 'Swipe up to shoot' : 'Drag up to shoot', W / 2, H / 2 + 30)
          ctx.fillStyle = 'rgba(238,232,220,0.6)'
          ctx.font = '13px "EB Garamond", Georgia, serif'
          ctx.fillText('30 seconds · swish for 3', W / 2, H / 2 + 52)
        } else {
          ctx.fillText(`${g.score} points`, W / 2, H / 2 + 24)
          ctx.fillStyle = 'rgba(238,232,220,0.6)'
          ctx.font = '13px "EB Garamond", Georgia, serif'
          ctx.fillText(g.score >= g.best && g.score > 0 ? 'New best!' : `Best ${g.best}`, W / 2, H / 2 + 46)
          ctx.fillText('Tap or press Space to play again', W / 2, H / 2 + 66)
        }
      }
    }

    // ---- loop (only while on screen and the tab is visible) ------------------------------
    let raf = 0
    let last = 0
    let onScreen = false
    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (raf || !onScreen || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      onScreen ? start() : stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    // ---- input ---------------------------------------------------------------------------
    const toLogical = (e) => {
      const r = canvas.getBoundingClientRect()
      return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
    }

    const restartIfOver = () => {
      if (g.phase !== 'over') return false
      g.phase = 'ready'
      g.score = 0
      g.timeLeft = ROUND_SECONDS
      resetBall()
      pushHud()
      return true
    }

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return
      if (restartIfOver()) return
      if (g.ball.flying || g.resetIn > 0) return
      e.preventDefault()
      canvas.setPointerCapture?.(e.pointerId)
      const p = toLogical(e)
      g.drag = { sx: p.x, sy: p.y, x: p.x, y: p.y }
      g.keyAim = false
    }
    const onMove = (e) => {
      if (!g.drag) return
      const p = toLogical(e)
      g.drag.x = p.x
      g.drag.y = p.y
    }
    const onUp = () => {
      if (!g.drag) return
      const dx = g.drag.x - g.drag.sx
      const dy = g.drag.y - g.drag.sy
      g.drag = null
      if (Math.hypot(dx, dy) >= MIN_DRAG && dy < -4) shoot(launchVelocity(dx, dy))
    }
    const onCancel = () => (g.drag = null)

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        g.keyAim = true
        g.aim = Math.max(-1, Math.min(1, g.aim + (e.key === 'ArrowLeft' ? -0.06 : 0.06)))
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault() // never scroll the page while playing
        if (e.repeat) return
        if (restartIfOver()) return
        if (g.ball.flying || g.resetIn > 0) return
        g.keyAim = true
        g.charging = true
        g.chargeT = 0
        g.charge = 0
      }
    }
    const onKeyUp = (e) => {
      if ((e.key === ' ' || e.code === 'Space') && g.charging) {
        e.preventDefault()
        g.charging = false
        shoot(keyVelocity())
      }
    }
    const onFocus = () => (g.keyAim = true)
    const onBlur = () => {
      g.keyAim = false
      g.charging = false
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onCancel)
    canvas.addEventListener('keydown', onKeyDown)
    canvas.addEventListener('keyup', onKeyUp)
    canvas.addEventListener('focus', onFocus)
    canvas.addEventListener('blur', onBlur)

    // redraw once the display font arrives so the overlay text uses it
    document.fonts?.ready.then(draw)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onCancel)
      canvas.removeEventListener('keydown', onKeyDown)
      canvas.removeEventListener('keyup', onKeyUp)
      canvas.removeEventListener('focus', onFocus)
      canvas.removeEventListener('blur', onBlur)
    }
  }, [])

  return (
    <figure className={className}>
      <div className="flex items-baseline justify-between eyebrow">
        <span>
          Score <span className="text-ivory tabular-nums">{hud.score}</span>
        </span>
        <span className="tabular-nums">
          0:{String(hud.time).padStart(2, '0')}
        </span>
        <span>
          Best <span className="text-ivory tabular-nums">{hud.best}</span>
        </span>
      </div>
      <div ref={wrapRef} className="card-frame mt-3 w-full">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Mini basketball game. Swipe or drag up to shoot. With a keyboard, use the left and right arrows to aim and hold Space for power."
          className="hoop-canvas block"
        />
      </div>
      <figcaption className="mt-3 text-center text-sm italic text-faint">
        <span className="hoop-hint-fine">Drag up to shoot, or aim with ← → and hold Space</span>
        <span className="hoop-hint-coarse">Swipe up on the court to shoot</span>
      </figcaption>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </figure>
  )
}
