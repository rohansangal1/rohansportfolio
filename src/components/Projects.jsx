import { Github, ArrowUpRight, Building2, ShieldCheck } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'

// CUSTOMIZE: update href values to point at the real repos / demos.
const PROJECTS = [
  {
    title: 'SafePay Labs',
    icon: ShieldCheck,
    status: 'Research · In progress',
    period: 'Sep 2026 – Present',
    banner: 'from-brand via-[#0f1d4a] to-black',
    points: [
      'Researching payment-integration architectures that prevent money-level harm by emulating Stripe and Square checkout variants with forged, replayed, and mismatched payment events inside isolated Docker environments.',
      'Designing an evidence-aware assurance metric and a research portal that visualizes simulated attacks and automatically collects evidence, producing guidance for developers integrating payments with coding agents.',
      'Developing an open-source end-to-end testing tool in TypeScript and Python that lets developers simulate payments and attacks against their own apps in controlled environments, with no real card data.',
    ],
    tech: ['TypeScript', 'Python', 'Docker', 'Stripe', 'Square', 'Security Research'],
    links: [],
  },
  {
    title: 'Apartment Recommendation App',
    icon: Building2,
    status: 'In progress',
    period: 'Jun 2026 – Present',
    banner: 'from-[#1e40af] via-[#0c1a3d] to-black',
    points: [
      'Full-stack apartment search in React, TypeScript, and Firebase (Auth/Firestore) that aggregates listings from RentCast, StreetEasy, and LeaseBreak and ranks them by a personalized 0–100 match score.',
      'Unit-tested scoring engine that blends price, commute (Google Routes), rating (Google Places), and space into user-weighted scores, paired with Gemma 4–generated pros/cons summaries of each listing.',
      'Monitoring system on Firebase scheduled functions that checks rental sites for new listings and syncs them into Firestore, so searches return fresh results without scraping at request time.',
    ],
    tech: ['React', 'TypeScript', 'Firebase', 'Google Routes', 'Google Places', 'Gemma 4'],
    links: [{ label: 'Code', href: 'https://github.com/rohansangal1', icon: Github }],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="What I'm building" title="Projects" />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map(({ title, icon: Icon, status, period, banner, points, tech, links }) => (
            <TiltCard key={title} max={6} className="flex flex-col rounded-md bg-surface border border-white/5 overflow-hidden">
              {/* Banner */}
              <div className={`relative h-36 bg-gradient-to-br ${banner} flex items-end p-6 overflow-hidden`}>
                <Icon size={120} className="absolute -right-4 -top-4 text-white/10" />
                <div style={{ transform: 'translateZ(40px)' }}>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white bg-brand-light px-2 py-0.5 rounded-sm">
                    {status}
                  </span>
                  <h3 className="mt-2 font-display text-4xl tracking-wide text-white leading-none">{title}</h3>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-sm text-neutral-500 mb-4">{period}</p>
                <ul className="space-y-3 mb-6">
                  {points.map((p, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-300 leading-relaxed">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-brand-text flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {tech.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-sm bg-white/5 text-neutral-400">
                      {t}
                    </span>
                  ))}
                </div>
                {links.length > 0 && (
                  <div className="flex items-center gap-4 mt-6">
                    {links.map(({ label, href, icon: LinkIcon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-brand-text transition-colors"
                      >
                        <LinkIcon size={15} />
                        {label}
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
