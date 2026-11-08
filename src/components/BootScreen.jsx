import { useEffect, useState } from 'react'
import { SECTIONS, SKILL_CLOUD, EXPERIENCES } from '../data'

const BOOT_MS = 2100

/** Terminal "boot.sh" splash that plays once per browser session, then fades out. */
export default function BootScreen() {
  const [phase, setPhase] = useState(() => {
    try {
      if (sessionStorage.getItem('booted')) return 'done'
    } catch {
      /* storage unavailable */
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    return 'boot'
  })

  useEffect(() => {
    if (phase !== 'boot') return
    const t1 = setTimeout(() => setPhase('fade'), BOOT_MS)
    const t2 = setTimeout(() => {
      setPhase('done')
      try {
        sessionStorage.setItem('booted', '1')
      } catch {
        /* ignore */
      }
    }, BOOT_MS + 450)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [phase])

  if (phase === 'done') return null

  const lines = [
    <>
      <span className="text-accent">$</span> <span className="text-ink">whoami</span>
    </>,
    <span className="text-gem-green">&gt; rohan-sangal</span>,
    <span className="mt-2 block">
      <span className="text-accent">$</span> <span className="text-ink">system.check --all</span>
    </span>,
    <span className="text-muted">
      &gt; {SECTIONS.length} sections ....... <span className="text-gem-green">OK</span>
    </span>,
    <span className="text-muted">
      &gt; {SKILL_CLOUD.length} skills ........ <span className="text-gem-green">OK</span>
    </span>,
    <span className="text-muted">
      &gt; {EXPERIENCES.length} internships ... <span className="text-gem-green">OK</span>
    </span>,
  ]

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase('fade')}
      className={`fixed inset-0 z-[100] bg-terminal page-bg flex items-center justify-center px-4 transition-opacity duration-500 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className="max-w-lg w-full rounded-xl overflow-hidden border border-line bg-editor/[0.98]"
        style={{ boxShadow: '0 0 30px rgba(59,130,246,0.2), 0 0 30px rgba(66,133,244,0.1)' }}
      >
        <div className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono bg-titlebar/80 border-b border-[#2a2a3e]/50">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="flex-1 text-center text-muted pr-10">boot.sh — init</span>
        </div>
        <div className="p-5 sm:p-6 text-[11px] sm:text-sm leading-relaxed font-mono">
          {lines.map((l, i) => (
            <div key={i} className="boot-line" style={{ animationDelay: `${i * 0.12}s` }}>
              {l}
            </div>
          ))}
          <div className="boot-line mt-4" style={{ animationDelay: '0.75s' }}>
            <div className="flex justify-between text-[10px] text-muted mb-1">
              <span>loading modules</span>
              <span className="text-accent">100%</span>
            </div>
            <div className="h-3 rounded-sm overflow-hidden bg-panel border border-[#333]">
              <div
                className="h-full boot-fill"
                style={{ background: 'repeating-linear-gradient(90deg, #4285f4 0 10px, #9b72cb 10px 20px)' }}
              />
            </div>
          </div>
          <div className="boot-line mt-4" style={{ animationDelay: '1.7s' }}>
            <span className="text-accent">$</span> <span className="text-ink">init.done</span>
            <span
              className="inline-block w-2 h-4 bg-accent ml-1 animate-blink align-text-bottom"
              style={{ boxShadow: '0 0 6px rgba(66,133,244,0.6), 0 0 12px rgba(66,133,244,0.3)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
