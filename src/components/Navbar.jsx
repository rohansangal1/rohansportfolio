import { useEffect, useState } from 'react'
import { PROFILE, SECTIONS } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled && !open ? 'bg-night/80 backdrop-blur-md border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-8" aria-label="Main">
        <a href="/#top" className="font-display italic text-2xl tracking-wide" onClick={() => setOpen(false)}>
          Rohan Sangal
        </a>

        <ul className="hidden xl:flex items-center gap-8">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={s.href ?? `/#${s.id}`} className="eyebrow !text-ivory/80 hover:!text-ivory transition-colors link pb-0.5">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={PROFILE.resume} download className="eyebrow !text-ivory border border-ivory/50 px-4 py-2 hover:bg-ivory/10 transition-colors">
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="xl:hidden eyebrow !text-ivory px-1 py-2"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="xl:hidden fixed inset-0 top-[72px] bg-night">
          <ul className="flex flex-col items-center gap-6 pt-14">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={s.href ?? `/#${s.id}`} onClick={() => setOpen(false)} className="font-display italic font-light text-4xl">
                  {s.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a href={PROFILE.resume} download className="btn btn-ghost">
                Download Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
