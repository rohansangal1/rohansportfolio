import { motion } from 'framer-motion'
import { Home, User, GitCommitHorizontal, FolderGit2, Cpu, GraduationCap, Terminal } from 'lucide-react'

export const ICONS = {
  home: Home,
  user: User,
  commit: GitCommitHorizontal,
  folder: FolderGit2,
  cpu: Cpu,
  grad: GraduationCap,
  terminal: Terminal,
}

/** Smooth-scroll to a section, honouring reduced-motion. */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

/** Fade + slide up once the element scrolls into view. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Comp>
  )
}

/** Plain heading: large display font with a short gradient underline. */
export function PlainTitle({ children }) {
  return (
    <Reveal className="mb-12 sm:mb-14">
      <h2 className="font-display font-bold tracking-tight text-ink text-4xl sm:text-5xl">{children}</h2>
      <div aria-hidden="true" className="mt-4 h-1 w-16 rounded-full gem-gradient" />
    </Reveal>
  )
}

/** "# Skills.json" style monospace section heading with a gradient icon. */
export function SectionTitle({ icon, children }) {
  const Icon = ICONS[icon]
  return (
    <Reveal as="h2" className="section-title">
      {Icon && <Icon aria-hidden="true" className="shrink-0 text-accent w-[22px] h-[22px] sm:w-7 sm:h-7" />}
      <span className="min-w-0 break-words">{children}</span>
    </Reveal>
  )
}

/**
 * macOS-style window: traffic lights + centred title, dark body.
 * `glow` adds a soft blue/purple/pink halo behind the window.
 */
export function TerminalWindow({ title, children, className = '', bodyClassName = 'p-4 sm:p-6', glow = true }) {
  return (
    <div className={`relative ${className}`}>
      {glow && (
        <div
          aria-hidden="true"
          className="absolute -inset-px rounded-2xl gem-gradient opacity-25 blur-2xl pointer-events-none"
        />
      )}
      <div className="relative h-full rounded-2xl overflow-hidden border border-line bg-editor shadow-2xl shadow-black/50 flex flex-col">
        <div className="flex items-center gap-1.5 px-4 py-2.5 text-[10px] sm:text-xs font-mono bg-titlebar border-b border-line">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="flex-1 text-center text-muted truncate pr-12">{title}</span>
        </div>
        {/* Thin gradient rule under the title bar */}
        <div aria-hidden="true" className="h-px gem-gradient opacity-60" />
        <div className={`font-mono flex-1 ${bodyClassName}`}>{children}</div>
      </div>
    </div>
  )
}

/** zsh-style prompt:  rohan@umd ~/path %  command */
export function Prompt({ path = '~', children, className = '' }) {
  return (
    <div className={`flex flex-wrap items-baseline gap-x-2 text-xs sm:text-sm ${className}`}>
      <span className="text-gem-green">rohan@umd</span>
      <span className="text-accent-soft">{path}</span>
      <span className="text-muted">%</span>
      <span className="text-ink">{children}</span>
    </div>
  )
}

export function Cursor({ className = '' }) {
  return <span className={`inline-block w-2 h-4 align-text-bottom bg-accent animate-blink ${className}`} />
}

export function Chip({ children, className = '' }) {
  return <span className={`chip ${className}`}>{children}</span>
}

/** Pulsing green "online" dot. */
export function StatusDot({ className = 'w-2 h-2' }) {
  return <span className={`inline-block rounded-full bg-gem-green animate-pulse ${className}`} />
}
