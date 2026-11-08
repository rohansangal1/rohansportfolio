import { MapPin, GraduationCap } from 'lucide-react'
import { PROFILE, ABOUT } from '../data'
import { PlainTitle, Reveal, StatusDot } from './ui/primitives'

function ProfileCard() {
  return (
    <div
      className="gradient-border rounded-3xl p-7 sm:p-8 text-center"
      style={{ boxShadow: '0 0 40px rgba(66,133,244,0.10), 0 0 40px rgba(217,101,112,0.06)' }}
    >
      <div className="relative w-32 h-32 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full gem-gradient opacity-40 blur-xl" />
        <div className="relative w-full h-full rounded-full p-[2px] gem-gradient">
          <div className="w-full h-full rounded-full bg-panel flex items-center justify-center overflow-hidden">
            {PROFILE.avatar ? (
              <img src={PROFILE.avatar} alt={`${PROFILE.name} portrait`} className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <span className="font-display font-bold text-4xl gradient-text select-none">RS</span>
            )}
          </div>
        </div>
      </div>

      <h3 className="font-display text-2xl font-bold text-ink">{PROFILE.name}</h3>
      <p className="mt-1 font-display text-accent font-medium">{PROFILE.role}</p>

      <div className="mt-5 space-y-2 text-sm font-display text-muted">
        <p className="flex items-center justify-center gap-2">
          <GraduationCap className="w-4 h-4" /> CS @ University of Maryland
        </p>
        <p className="flex items-center justify-center gap-2">
          <MapPin className="w-4 h-4" /> {PROFILE.location}
        </p>
      </div>

      <div className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-display font-medium bg-gem-green/10 text-gem-green border border-gem-green/25">
        <StatusDot />
        {PROFILE.statusNote}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0 relative z-10 lg:pr-20">
        <PlainTitle>About</PlainTitle>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-2">
            <ProfileCard />
          </Reveal>

          <div className="lg:col-span-3 font-display space-y-8">
            <Reveal delay={0.05} className="space-y-5">
              {ABOUT.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-lg sm:text-xl text-ink leading-relaxed' : 'text-base sm:text-lg text-ink/75 leading-relaxed'}>
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">What I focus on</h3>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {ABOUT.focus.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-ink/85">
                    <span className="w-1.5 h-1.5 rounded-full gem-gradient shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">Outside of code</h3>
              <p className="text-ink/75 leading-relaxed">{ABOUT.offHours}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
