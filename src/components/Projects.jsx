import { ArrowUpRight, BookMarked, Github } from 'lucide-react'
import { PROJECTS, SOCIALS, LANGUAGE_COLORS } from '../data'
import { Chip, PlainTitle, Reveal } from './ui/primitives'

function RepoCard({ project }) {
  const { title, status, period, language, description, points, tech, links } = project
  return (
    <article className="group h-full flex flex-col rounded-2xl p-5 sm:p-6 bg-panel border border-line transition-all duration-500 hover:border-accent-soft/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(66,133,244,0.1)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <BookMarked className="w-4 h-4 text-muted shrink-0" />
          <h3 className="font-semibold text-accent group-hover:underline truncate">{title}</h3>
          <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/20 text-muted">
            {status}
          </span>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-3 text-xs text-muted font-mono">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANGUAGE_COLORS[language] || '#888' }} />
          {language}
        </span>
        <span>{period}</span>
      </div>

      <p className="mt-4 text-sm text-muted leading-relaxed">{description}</p>
      <ul className="mt-3 space-y-2">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2 text-sm text-muted leading-relaxed">
            <span className="text-accent font-mono shrink-0">&gt;</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>

      {links.length > 0 && (
        <div className="mt-4 flex gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-ink hover:text-accent transition-colors"
            >
              <Github className="w-4 h-4" />
              {l.label}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0 relative z-10 lg:pr-20">
        <PlainTitle>Projects</PlainTitle>

        <div className="grid gap-5 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <RepoCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <a
            href={SOCIALS.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-accent transition-colors"
          >
            View all repositories on GitHub →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
