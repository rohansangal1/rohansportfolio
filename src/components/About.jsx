import { ABOUT } from '../data'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" numeral="I" title="About">
      <div className="grid gap-14 md:grid-cols-[1.6fr_1fr] md:gap-20">
        <div className="space-y-6 text-[1.15rem] leading-[1.8] text-ivory/90">
          {ABOUT.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`reveal ${
                i === 0
                  ? 'first-letter:font-display first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8]'
                  : ''
              }`}
            >
              {p}
            </p>
          ))}

          {ABOUT.away.map((p, i) => (
            <p key={i} className="reveal">
              {p}
            </p>
          ))}
        </div>

        <aside className="reveal self-start md:border-l md:border-line md:pl-10">
          <p className="eyebrow mb-5">Currently drawn to</p>
          <ul className="space-y-3 font-display text-[1.45rem] italic font-light leading-snug">
            {ABOUT.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}
