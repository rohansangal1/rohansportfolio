import { EDUCATION } from '../data'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" numeral="V" title="Education">
      <div className="grid gap-10 md:grid-cols-2">
        {EDUCATION.map((e) => (
          <article key={e.school} className="reveal text-center border border-line px-6 py-10 sm:px-10">
            <p className="eyebrow">{e.period}</p>
            <h3 className="mt-4 font-display text-[1.9rem] leading-tight">{e.school}</h3>
            <p className="mt-2 italic text-ivory/80">{e.degree}</p>
            {e.honor && <p className="eyebrow mt-4 !text-gold">{e.honor}</p>}
            <div className="mx-auto my-6 h-px w-10 bg-line" />
            <p className="eyebrow mb-3">{e.label}</p>
            <ul className="space-y-1 text-muted">
              {e.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
