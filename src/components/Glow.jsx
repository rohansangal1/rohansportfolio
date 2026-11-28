/** The soft, slowly rotating glow that cycles through three colour trios. Position/size via className. */
export default function Glow({ className = '' }) {
  return (
    <div aria-hidden="true" className={`glow ${className}`}>
      <div className="glow-spin">
        <div className="glow-layer p1" />
        <div className="glow-layer p2" />
        <div className="glow-layer p3" />
      </div>
    </div>
  )
}
