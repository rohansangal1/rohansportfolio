import { useEffect, useState } from 'react'
import { SECTIONS } from '../data'
import { ICONS, scrollToSection } from './ui/primitives'

/** Tracks which section is under the upper third of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const probe = window.innerHeight * 0.35
      // Bottom of the page: highlight the last section even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActive(SECTIONS[SECTIONS.length - 1].id)
        return
      }
      let current = SECTIONS[0].id
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return active
}

function NavDot({ section, active, tooltipSide, size }) {
  const Icon = ICONS[section.icon]
  const isActive = active === section.id
  const tooltipPos =
    tooltipSide === 'left'
      ? 'right-12 top-1/2 -translate-y-1/2 translate-x-2 group-hover:translate-x-0'
      : 'bottom-full left-1/2 -translate-x-1/2 mb-2 translate-y-1 group-hover:translate-y-0'
  return (
    <button
      type="button"
      aria-label={section.label}
      aria-current={isActive ? 'location' : undefined}
      onClick={() => scrollToSection(section.id)}
      className={`group relative flex items-center justify-center ${size.btn} outline-none shrink-0 focus-visible:ring-2 focus-visible:ring-accent/60 rounded-full`}
    >
      {/* Terminal tooltip */}
      <span
        className={`absolute ${tooltipPos} px-2.5 py-1 rounded-md bg-panel border border-accent/20 text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-300 pointer-events-none flex items-center gap-1.5`}
      >
        <span className="text-accent">&gt;</span>
        <span className={isActive ? 'text-accent font-bold' : 'text-muted'}>{section.label}</span>
      </span>

      <span className="relative w-full h-full flex items-center justify-center">
        {/* Dashed ring rotates in when active */}
        <span
          className={`absolute inset-0.5 m-auto rounded-full border border-dashed border-accent/50 transition-all duration-500 ease-out ${
            isActive ? 'opacity-100 rotate-180' : 'opacity-0 rotate-0'
          }`}
        />
        <span
          className={`rounded-full transition-all duration-300 ease-out flex items-center justify-center relative z-10 ${
            isActive
              ? `${size.active} bg-panel border border-accent text-accent shadow-[0_0_20px_rgba(66,133,244,0.3)]`
              : `${size.idle} bg-raised border border-white/20 group-hover:border-accent/50 group-hover:bg-accent/20`
          }`}
        >
          {isActive && <Icon className={size.icon} strokeWidth={2.2} />}
        </span>
      </span>
    </button>
  )
}

function TopButton({ className }) {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollToSection('hero')}
      className={`rounded-full border-2 border-accent/40 hover:border-accent transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(66,133,244,0.4)] flex items-center justify-center bg-panel font-mono font-bold text-[10px] text-accent ${className}`}
    >
      RS
    </button>
  )
}

const DESKTOP = { btn: 'w-8 h-8', active: 'w-7 h-7', idle: 'w-2 h-2 group-hover:w-3 group-hover:h-3', icon: 'w-4 h-4' }
const MOBILE = { btn: 'w-10 h-10', active: 'w-7 h-7', idle: 'w-2.5 h-2.5 group-hover:w-3.5 group-hover:h-3.5', icon: 'w-3.5 h-3.5' }

export default function Navbar() {
  const active = useActiveSection()
  return (
    <>
      {/* Desktop: vertical rail on the right edge */}
      <nav
        aria-label="Section navigation"
        className="hidden lg:flex fixed right-6 xl:right-8 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-3"
      >
        <span className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent -z-10" />
        {SECTIONS.map((s) => (
          <NavDot key={s.id} section={s} active={active} tooltipSide="left" size={DESKTOP} />
        ))}
        <TopButton className="w-8 h-8 mt-2" />
      </nav>

      {/* Tablet & mobile: frosted bottom bar */}
      <nav
        aria-label="Section navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-terminal/40 backdrop-blur-xl border-t border-white/10 pb-safe"
      >
        <span className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent pointer-events-none -z-10" />
        <div className="flex items-center justify-center gap-0.5 sm:gap-2 px-2 py-0.5 mx-auto">
          {SECTIONS.map((s) => (
            <NavDot key={s.id} section={s} active={active} tooltipSide="top" size={MOBILE} />
          ))}
          <TopButton className="w-7 h-7 ml-1 shrink-0" />
        </div>
      </nav>
    </>
  )
}
