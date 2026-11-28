import { PROFILE, SOCIALS } from '../data'
import Glow from './Glow'
import SignatureName from './SignatureName'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <Glow
        className="w-[150vw] h-[150vw] -right-[70vw] top-[30%] opacity-60 md:opacity-100 md:w-[52vw] md:h-[52vw] md:max-w-[760px] md:max-h-[760px] md:-right-[4vw] md:top-[16%]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 pt-28 pb-20">
        <p className="eyebrow reveal">
          {PROFILE.role}
          <span className="mx-3 text-faint">·</span>
          {PROFILE.locations.map((loc, i) => (
            <span key={loc}>
              {i > 0 && <span className="mx-3 text-faint">|</span>}
              <span className="whitespace-nowrap">{loc}</span>
            </span>
          ))}
        </p>

        <SignatureName label={PROFILE.name} className="mt-6 -ml-1 w-full max-w-[46rem]" />

        <div className="reveal mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <a href={PROFILE.resume} download className="btn btn-solid">
            Download Résumé
          </a>
          <a href="#projects" className="btn btn-ghost">
            See my work
          </a>
        </div>

        <div className="reveal mt-14 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="flex items-center gap-2.5 italic text-ivory/85">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            {PROFILE.statusNote}
          </p>
          <span className="hidden sm:block h-4 w-px bg-line" aria-hidden="true" />
          <div className="flex gap-6">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="eyebrow !text-ivory/80 hover:!text-ivory link pb-0.5">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${PROFILE.email}`} className="eyebrow !text-ivory/80 hover:!text-ivory link pb-0.5">
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
