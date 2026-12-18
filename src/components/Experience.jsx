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
              <h3 className="font-display text-[2.1rem] leading-tight">
                {exp.href ? (
                  <span className="site-preview-wrap relative inline-block">
                    <a href={exp.href} target="_blank" rel="noreferrer" className="link inline-flex items-baseline gap-2">
                      {exp.company}
                      <span aria-hidden="true" className="text-[1.1rem] text-gold">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    {exp.preview && <SitePreview href={exp.href} src={exp.preview} company={exp.company} />}
                  </span>
                ) : (
                  exp.company
                )}
              </h3>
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

/** Screenshot of the company's site, shown on hover / keyboard focus (fine pointers only, see index.css). */
function SitePreview({ href, src, company }) {
  const domain = new URL(href).hostname.replace(/^www\./, '')
  return (
    <span aria-hidden="true" className="site-preview">
      <img src={src} alt="" loading="lazy" decoding="async" width="640" height="400" className="block w-full h-auto" />
      <span className="flex items-center justify-between gap-3 px-3 py-2 font-serif text-[0.8rem] leading-none">
        <span className="italic text-muted">{company}</span>
        <span className="tracking-wide text-gold">{domain} ↗</span>
      </span>
    </span>
  )
}
