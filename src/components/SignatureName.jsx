import { useEffect, useRef } from 'react'
import { SIGNATURE } from '../signature'

const START_DELAY = 400 // ms before the pen starts
const WRITE_TIME = 3000 // ms to write the whole name
const INK_TIME = 650 // ms for each letter to fill in after its outline is drawn

/**
 * The name in script, written letter by letter on load: each letter's outline is drawn like a
 * pen stroke (left to right, timed by its length so long swashes take longer), then inks in.
 * The visible <svg> is decorative; the accessible name comes from `label`.
 */
export default function SignatureName({ label, className = '' }) {
  const svgRef = useRef(null)
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduce || !svgRef.current) return
    const paths = [...svgRef.current.querySelectorAll('path')]
    const lengths = paths.map((p) => p.getTotalLength())
    const total = lengths.reduce((a, b) => a + b, 0)

    let t = START_DELAY
    const anims = []
    paths.forEach((p, i) => {
      const d = (WRITE_TIME * lengths[i]) / total
      anims.push(
        p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: d,
          delay: t,
          easing: 'cubic-bezier(.45,.05,.55,.95)',
          fill: 'forwards',
        }),
        p.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], {
          duration: INK_TIME,
          delay: t + d * 0.6,
          easing: 'ease-out',
          fill: 'forwards',
        }),
      )
      t += d
    })
    return () => anims.forEach((a) => a.cancel())
  }, [reduce])

  return (
    <h1 className={className}>
      <span className="sr-only">{label}</span>
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox={`0 0 ${SIGNATURE.width} ${SIGNATURE.height}`}
        className="block w-full h-auto overflow-visible"
      >
        {SIGNATURE.glyphs.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength="1"
            fill="#eee8dc"
            stroke="#eee8dc"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={reduce ? undefined : { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }}
          />
        ))}
      </svg>
    </h1>
  )
}
