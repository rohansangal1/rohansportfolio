import { EXPERIENCES } from '../data'
import Section, { TechLine } from './Section'

export default function Experience() {
  return (
    <Section id="experience" numeral="II" title="Experience">
      <ol className="border-t border-line">
        {EXPERIENCES.map((exp) => (
          <li key={exp.company + exp.period} className="reveal grid gap-4 border-b border-line py-12 md:grid-cols-[200px_1fr] md:gap-12">
            <div>
              <p className="eyebrow">{exp.period}</p>
              <p className="mt-2 italic text-faint">{exp.location}</p>
            </div>
            <div>
              <h3 className="font-display text-[2.1rem] leading-tight">{exp.company}</h3>
              <p className="mt-1 italic text-ivory/80">
                {exp.role}
                <span className="mx-2 text-faint">—</span>
                <span className="text-muted">{exp.summary}</span>
              </p>
              <ul className="dash-list mt-6 space-y-3 text-ivory/85">
                {exp.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
              <TechLine items={exp.tech} className="mt-6" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
