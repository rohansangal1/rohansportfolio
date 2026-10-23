import { WaveText } from './AnimatedText'

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-text mb-2">{eyebrow}</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-none cursor-default">
          <WaveText text={title} />
        </h2>
      </div>
      {children}
    </div>
  )
}
