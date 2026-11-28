import { PROFILE, SOCIALS } from '../data'
import { Ornament } from './Section'
import Glow from './Glow'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pt-24 pb-14 sm:pt-32">
      <div className="absolute inset-x-0 top-[18%] flex justify-center pointer-events-none">
        <Glow className="!relative w-[110vw] h-[110vw] md:w-[46vw] md:h-[46vw] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-8 text-center">
        <p className="eyebrow reveal">VI</p>
        <h2 className="reveal mt-3 font-display italic font-light text-6xl sm:text-8xl leading-none">Say hello.</h2>
        <Ornament className="mt-7" />
        <p className="reveal mx-auto mt-8 max-w-md text-lg text-ivory/85">
          {PROFILE.statusNote}. If you're building something interesting, I'd love to hear about it.
        </p>
        <a href={`mailto:${PROFILE.email}`} className="reveal link mt-8 inline-block font-display text-[1.5rem] sm:text-3xl break-all">
          {PROFILE.email}
        </a>
        <div className="reveal mt-10 flex justify-center gap-8">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="eyebrow !text-ivory/80 hover:!text-ivory link pb-0.5">
              {s.label}
            </a>
          ))}
          <a href={PROFILE.resume} download className="eyebrow !text-ivory/80 hover:!text-ivory link pb-0.5">
            Résumé
          </a>
        </div>

        <p className="mt-24 text-sm italic text-faint">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </div>
    </section>
  )
}
