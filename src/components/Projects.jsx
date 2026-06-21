import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ArrowUpRight, Building2 } from 'lucide-react'
import { SectionHeading } from './About'

// CUSTOMIZE: update href values to point at the real repos / demos.
const PROJECTS = [
  {
    title: 'Apartment Finder',
    icon: Building2,
    accent: '#22d3ee',
    accentBg: 'rgba(34,211,238,0.08)',
    accentBorder: 'rgba(34,211,238,0.2)',
    metric: 'In progress',
    description:
      'A tool that helps people find apartments in major cities (SF, Boston, NYC, and more) by factoring in their work location, commuting preferences, and apartment preferences like amenities and number of bedrooms.',
    tech: ['React', 'Python'],
    links: [{ label: 'Code', href: 'https://github.com/rohansangal1', icon: Github }],
  },
]

function ProjectCard({ project, index, inView }) {
  const { title, icon: Icon, accent, accentBg, accentBorder, metric, description, tech, links } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative flex flex-col p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div
          className="p-2.5 rounded-xl flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
          style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
        >
          <Icon size={20} style={{ color: accent }} />
        </div>
        <span
          className="text-xs font-mono font-medium px-2.5 py-1 rounded-full border whitespace-nowrap"
          style={{ background: accentBg, borderColor: accentBorder, color: accent }}
        >
          {metric}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-100 leading-tight mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">{description}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-md border border-white/[0.07] bg-white/[0.04] text-slate-500 font-mono"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 mt-auto pt-1">
        {links.map(({ label, href, icon: LinkIcon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <LinkIcon size={15} />
            {label}
            <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-60 transition-opacity" />
          </a>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <SectionHeading index="03" title="Projects" inView={inView} />

        <div className="grid gap-6 max-w-xl">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
