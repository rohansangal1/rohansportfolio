import { EDUCATION } from '../data'
import { Chip, Reveal, PlainTitle } from './ui/primitives'

export default function Education() {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0 relative z-10 lg:pr-20">
        <PlainTitle>Education</PlainTitle>

        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION.map((ed, i) => (
            <Reveal key={ed.school} delay={i * 0.08} className="h-full">
              <article className="h-full rounded-2xl p-5 sm:p-6 bg-panel border border-line transition-all duration-500 hover:border-accent-soft/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(66,133,244,0.08)]">
                <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-mono">
                  <span className="text-gem-green">$</span>
                  <span className="text-muted">cat</span>
                  <span className="text-accent">education.md</span>
                  <span className="ml-auto px-1.5 py-0.5 rounded border border-accent-soft/30 bg-accent-soft/10 text-accent-soft">
                    HEAD → education
                  </span>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-white p-1 flex items-center justify-center">
                    <img src={ed.logo} alt="" loading="lazy" className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink text-lg leading-snug">{ed.degree}</h3>
                    <p className="mt-1 text-sm font-mono text-muted">
                      {ed.school} <span className="text-muted/60">•</span> <span className="text-accent">{ed.period}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-5 mb-2 text-[11px] font-mono uppercase tracking-wider text-muted">{ed.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ed.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
