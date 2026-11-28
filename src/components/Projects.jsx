import { FEATURED_PROJECT as F, PROJECTS } from '../data'
import Section, { Ornament, TechLine } from './Section'

function Links({ links }) {
  if (!links?.length) return null
  return (
    <div className="mt-6 flex gap-6">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="eyebrow !text-ivory link pb-0.5">
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

function Featured() {
  return (
    <article className="reveal card-frame relative bg-ivory/[0.025] px-6 py-12 sm:px-14 sm:py-16">
      <header className="text-center">
        <p className="eyebrow">
          Featured <span className="mx-2 text-faint">·</span> {F.status} <span className="mx-2 text-faint">·</span> {F.period}
        </p>
        <h3 className="mt-5 font-display font-light text-6xl sm:text-7xl leading-none">{F.title}</h3>
        <p className="mt-3 font-display italic text-2xl text-gold">{F.kicker}</p>
        <p className="mx-auto mt-7 max-w-2xl text-[1.2rem] leading-relaxed text-ivory/90">{F.description}</p>
        <p className="mx-auto mt-5 max-w-xl italic text-muted">{F.nameNote}</p>
        <Ornament className="mt-10" />
      </header>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="eyebrow mb-4">The problem</p>
          <div className="space-y-4 text-ivory/85">
            {F.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4">One agent, four modes</p>
          <dl className="space-y-3">
            {F.modes.map((m) => (
              <div key={m.name}>
                <dt className="inline font-display italic text-xl text-ivory">{m.name}</dt>{' '}
                <dd className="inline text-ivory/80">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-14">
        <p className="eyebrow mb-4">One change, five roles</p>
        <p className="italic text-ivory/85">{F.example.lead}</p>
        <dl className="mt-6 border-t border-line">
          {F.example.rows.map((r) => (
            <div key={r.role} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[170px_1fr_90px] sm:gap-6 sm:items-baseline">
              <dt className="eyebrow !text-ivory/90">{r.role}</dt>
              <dd className="font-display text-[1.25rem] leading-snug text-ivory/90">{r.text}</dd>
              <dd className="italic text-sm text-faint sm:text-right">{r.mode}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm italic text-faint">{F.example.note}</p>
      </div>

      <div className="mt-14">
        <p className="eyebrow mb-4">What I'm building</p>
        <ul className="dash-list space-y-3 text-ivory/85">
          {F.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
        <TechLine items={F.tech} className="mt-8 text-center" />
        <Links links={F.links} />
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" numeral="III" title="Projects">
      <Featured />

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <article key={p.title} className="reveal flex flex-col border border-line p-8 sm:p-10 transition-colors duration-500 hover:border-ivory/30">
            <p className="eyebrow">
              {p.status} <span className="mx-2 text-faint">·</span> {p.period}
            </p>
            <h3 className="mt-4 font-display text-[2.1rem] leading-tight">{p.title}</h3>
            <p className="mt-4 text-ivory/85">{p.description}</p>
            <ul className="dash-list mt-5 space-y-2.5 text-[0.98rem] text-muted">
              {p.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <TechLine items={p.tech} />
              <Links links={p.links} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
