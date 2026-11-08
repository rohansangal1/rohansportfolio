import { MapPin } from 'lucide-react'
import { EXPERIENCES } from '../data'
import { Chip, PlainTitle, Reveal } from './ui/primitives'

function ExperienceCard({ exp }) {
  return (
    <article className="relative rounded-2xl p-5 sm:p-7 bg-panel border border-line transition-all duration-500 hover:border-accent-soft/40 hover:shadow-[0_0_30px_rgba(66,133,244,0.08)] hover:translate-x-1">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">{exp.company}</h3>
          <p className="mt-1 font-display text-sm flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-accent font-semibold">{exp.role}</span>
            <span className="text-muted/60">•</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <MapPin className="w-3.5 h-3.5" />
              {exp.location}
            </span>
          </p>
        </div>
        <span className="shrink-0 font-mono text-xs sm:text-sm text-muted sm:pt-1.5">{exp.period}</span>
      </div>

      {exp.summary && <p className="mt-3 font-display text-sm text-ink/70 italic">{exp.summary}</p>}

      {exp.highlights?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {exp.highlights.map((h) => (
            <span key={h} className="rounded-full p-px gem-gradient">
              <span className="block rounded-full bg-panel px-3 py-1 text-xs font-display font-semibold text-ink">{h}</span>
            </span>
          ))}
        </div>
      )}

      <ul className="mt-5 space-y-3">
        {exp.points.map((p, i) => (
          <li key={i} className="flex gap-3 font-display text-[15px] text-ink/80 leading-relaxed">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {exp.tech.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0 relative z-10 lg:pr-20">
        <PlainTitle>Work Experience</PlainTitle>

        {/* Timeline */}
        <ol className="relative space-y-6 pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-gem-blue via-gem-purple/40 to-transparent"
          />
          {EXPERIENCES.map((exp, i) => (
            <Reveal as="li" key={exp.company} delay={i * 0.05} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-8 sm:-left-10 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center bg-terminal ${
                  i === 0 ? 'border-accent shadow-[0_0_15px_rgba(66,133,244,0.4)]' : 'border-white/20'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-accent animate-pulse' : 'bg-muted'}`} />
              </span>
              <ExperienceCard exp={exp} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
