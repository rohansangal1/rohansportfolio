import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Github, Linkedin, Mail, ChevronDown } from 'lucide-react'
import { PROFILE, SOCIALS, LOADED_MODULES, LOOKING_FOR, INTERESTS } from '../data'
import { TerminalWindow, Prompt, Cursor, StatusDot, scrollToSection } from './ui/primitives'

// ---------- Typing code pane ----------
// Each line: syntax-highlighted tokens [className, text]. Plain text is derived for typing.
const C = {
  comment: 'text-muted italic',
  kw: 'text-accent-soft',
  decl: 'text-accent',
  type: 'text-gem-yellow',
  prop: 'text-[#78d9ec]',
  str: 'text-gem-green',
  punct: 'text-muted',
  plain: 'text-ink',
}
const CODE = [
  [[C.comment, '// Welcome to my workspace']],
  [[C.kw, 'import'], [C.plain, ' { '], [C.type, 'Engineer'], [C.plain, ' } '], [C.kw, 'from'], [C.str, " './umd'"], [C.punct, ';']],
  [],
  [[C.decl, 'const'], [C.type, ' Portfolio'], [C.punct, ' = () => {']],
  [[C.kw, '  return'], [C.punct, ' (']],
  [[C.plain, '    <'], [C.type, 'Engineer']],
  [[C.prop, '      name'], [C.punct, '='], [C.str, `"${PROFILE.name}"`]],
  [[C.prop, '      focus'], [C.punct, '='], [C.str, '"Applied AI & ML"']],
  [[C.prop, '      shipping'], [C.punct, '='], [C.str, '"LLM tools, full-stack apps"']],
  [[C.prop, '      school'], [C.punct, '='], [C.str, '"UMD \'28"']],
  [[C.plain, '    />']],
  [[C.punct, '  );']],
  [[C.plain, '};']],
]
const PLAIN = CODE.map((tokens) => tokens.map((t) => t[1]).join(''))
const OFFSETS = PLAIN.reduce((acc, _, i) => [...acc, i === 0 ? 0 : acc[i - 1] + PLAIN[i - 1].length + 1], [])
const TOTAL = PLAIN.reduce((n, l) => n + l.length + 1, 0)

function PartialLine({ tokens, count }) {
  let left = count
  return tokens.map(([cls, text], i) => {
    if (left <= 0) return null
    const shown = text.slice(0, left)
    left -= text.length
    return (
      <span key={i} className={cls}>
        {shown}
      </span>
    )
  })
}

function useTyping(total, delay = 1200, duration = 1600) {
  const [typed, setTyped] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(total)
      return
    }
    let raf
    let start = null
    const speed = total / duration
    const tick = (now) => {
      if (start === null) start = now
      const elapsed = now - start - delay
      if (elapsed >= 0) setTyped(Math.min(Math.floor(elapsed * speed), total))
      if (elapsed < 0 || elapsed * speed < total) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [total, delay, duration])
  return typed
}

function CodePane() {
  const typed = useTyping(TOTAL)
  const done = typed >= TOTAL
  return (
    <div aria-hidden="true" className="flex flex-col h-full">
      {/* Editor tab strip */}
      <div className="flex items-center text-[11px] border-b border-line bg-panel/60">
        <span className="px-4 py-2 text-ink border-r border-line relative">
          <span className="absolute left-0 right-0 top-0 h-0.5 gem-gradient" />
          portfolio.tsx
        </span>
        <span className="px-4 py-2 text-muted hidden sm:inline">skills.json</span>
      </div>
      <div className="p-4 sm:p-5 text-[11px] sm:text-[13px] leading-relaxed overflow-x-auto flex-1">
        {CODE.map((tokens, i) => {
          const start = OFFSETS[i]
          const visible = typed > start
          const complete = typed > start + PLAIN[i].length
          return (
            <div key={i} className="flex whitespace-pre" style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease-out' }}>
              <span className="text-muted/60 select-none w-6 text-right mr-4 shrink-0">{i + 1}</span>
              <span>
                <PartialLine tokens={tokens} count={complete ? Infinity : typed - start} />
                {visible && !complete && <Cursor />}
              </span>
            </div>
          )
        })}
        <div className="flex mt-1" style={{ opacity: done ? 1 : 0, transition: 'opacity 300ms ease-out' }}>
          <span className="text-muted/60 select-none w-6 text-right mr-4 shrink-0">{CODE.length + 1}</span>
          <Cursor />
        </div>
      </div>
    </div>
  )
}

// ---------- Intro pane ----------
const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] },
})

function IntroPane() {
  return (
    <div className="p-5 sm:p-7 lg:p-9 space-y-5">
      <motion.div {...rise(0.1)}>
        <Prompt>whoami</Prompt>
      </motion.div>

      <motion.div
        {...rise(0.2)}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-xs border border-accent/25 bg-accent/[0.07] text-accent"
      >
        <StatusDot className="w-1.5 h-1.5" />
        CS @ UMD · CLASS OF 2028 · ONLINE
      </motion.div>

      <motion.h1 {...rise(0.3)} className="font-sans font-bold tracking-tight leading-[1.05]">
        <span className="block text-ink text-[30px] sm:text-[40px] xl:text-[46px]">Hello, I&apos;m</span>
        <span className="block w-max max-w-full whitespace-nowrap gradient-text-animated text-[40px] sm:text-[60px] xl:text-[56px] 2xl:text-[68px] pb-1" style={{ letterSpacing: '-2px' }}>
          {PROFILE.name}
        </span>
      </motion.h1>

      <motion.h2 {...rise(0.4)} className="text-sm sm:text-lg flex flex-wrap gap-x-2">
        <span className="text-accent">&lt;{PROFILE.roleTag} /&gt;</span>
        <span className="text-muted">// {PROFILE.tagline}</span>
      </motion.h2>

      <motion.p {...rise(0.5)} className="text-[12px] sm:text-sm text-ink/80 max-w-xl leading-relaxed">
        {PROFILE.intro}
      </motion.p>

      {/* What I'm looking for, as a small JSON-ish block */}
      <motion.div {...rise(0.55)} className="rounded-xl border border-line bg-black/20 px-4 py-3 space-y-3 max-w-xl">
        <div>
          <p className="text-[10px] sm:text-[11px] text-muted mb-1.5">
            <span className="text-[#78d9ec]">looking_for</span>
            <span>:</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {LOOKING_FOR.map((r) => (
              <span key={r} className="rounded-full p-px gem-gradient">
                <span className="block rounded-full bg-editor px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-ink">{r}</span>
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] sm:text-[11px] text-muted mb-1.5">
            <span className="text-[#78d9ec]">interested_in</span>
            <span>:</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {INTERESTS.map((t) => (
              <span key={t} className="chip text-[10px] sm:text-[11px] py-0.5 text-accent-soft border-accent-soft/25 bg-accent-soft/[0.07]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div {...rise(0.6)} className="flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] text-muted mr-1">LOADED_MODULES:</span>
        {LOADED_MODULES.map((m) => (
          <span key={m} className="chip text-[10px] py-0.5">
            {m}
          </span>
        ))}
      </motion.div>

      <motion.div {...rise(0.7)}>
        <Prompt>
          <Cursor />
        </Prompt>
      </motion.div>
    </div>
  )
}

// ---------- Link cards ----------
const LINK_CARDS = [
  {
    label: 'Resume',
    sub: 'Download PDF',
    href: PROFILE.resume,
    icon: Download,
    download: 'Rohan_Sangal_Resume.pdf',
    trailing: Download,
  },
  { label: 'GitHub', sub: SOCIALS.github.handle, href: SOCIALS.github.href, icon: Github, external: true },
  { label: 'LinkedIn', sub: SOCIALS.linkedin.handle, href: SOCIALS.linkedin.href, icon: Linkedin, external: true },
  { label: 'Email', sub: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: Mail },
]

function LinkCard({ label, sub, href, icon: Icon, download, external, trailing: Trailing = ArrowUpRight }) {
  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group relative block rounded-2xl p-px bg-line hover:-translate-y-0.5 transition-transform duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Gradient border fades in on hover */}
      <span aria-hidden="true" className="absolute inset-0 rounded-2xl gem-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative flex items-center gap-3 rounded-[15px] bg-panel px-4 py-3.5">
        <span className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-raised text-accent group-hover:text-white transition-colors">
          <Icon className="w-5 h-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-ink">{label}</span>
          <span className="block text-[11px] font-mono text-muted truncate">{sub}</span>
        </span>
        <Trailing className="w-4 h-4 shrink-0 text-muted group-hover:text-accent transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}

function StatusCard() {
  return (
    <div className="rounded-2xl gradient-border-accent px-4 py-4">
      <p className="text-[10px] font-mono text-muted tracking-wider mb-2">STATUS</p>
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <StatusDot />
        {PROFILE.statusNote}
      </p>
      <p className="mt-1 text-xs text-muted">{PROFILE.location}</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center relative pt-10 pb-28 lg:pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 lg:pr-24 w-full min-w-0 relative z-10">
        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_280px] items-center">
          {/* Wide terminal: intro + live code, split like a tmux window */}
          <motion.div {...rise(0)} className="min-w-0">
            <TerminalWindow title="rohan@umd: ~/portfolio — zsh" bodyClassName="p-0">
              <div className="grid xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] h-full">
                <IntroPane />
                <div className="border-t xl:border-t-0 xl:border-l border-line bg-black/20 min-w-0">
                  <CodePane />
                </div>
              </div>
            </TerminalWindow>
          </motion.div>

          {/* Links column */}
          <motion.aside {...rise(0.35)} aria-label="Links" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <StatusCard />
            </div>
            {LINK_CARDS.map((c) => (
              <LinkCard key={c.label} {...c} />
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="sm:col-span-2 lg:col-span-1 mt-1 inline-flex items-center justify-center gap-2 text-xs font-mono text-muted hover:text-accent transition-colors"
            >
              scroll to explore
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
