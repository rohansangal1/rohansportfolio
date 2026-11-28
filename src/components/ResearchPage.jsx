import { useEffect } from 'react'
import { PROFILE, RESEARCH } from '../data'
import { Ornament, TechLine } from './Section'
import Glow from './Glow'

function Paper({ paper }) {
  return (
    <article className="reveal card-frame bg-ivory/[0.025] px-6 py-12 sm:px-14 sm:py-16">
      <p className="eyebrow text-center">
        Paper <span className="mx-2 text-faint">·</span> {paper.year} <span className="mx-2 text-faint">·</span> {paper.venue}
      </p>
      <h2 className="mx-auto mt-5 max-w-3xl text-center font-display text-[2rem] sm:text-[2.6rem] leading-tight">
        {paper.title}
      </h2>
      <Ornament className="mt-8" />

      <dl className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4 border-y border-line py-8">
        {paper.stats.map((s) => (
          // Value shown above its label; column-reverse keeps <dt> first in the markup.
          <div key={s.label} className="flex flex-col-reverse items-center text-center">
            <dt className="eyebrow">{s.label}</dt>
            <dd className="font-display font-light text-4xl sm:text-5xl leading-none mb-3">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mx-auto mt-10 max-w-3xl space-y-5 text-[1.1rem] leading-[1.8] text-ivory/90">
        {paper.summary.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <TechLine items={paper.tech} className="mt-10 text-center" />

      <div className="mt-10 flex justify-center">
        <a href={paper.file} download={paper.fileName} className="btn btn-solid">
          Download Paper (PDF)
        </a>
      </div>
    </article>
  )
}

export default function ResearchPage() {
  useEffect(() => {
    document.title = `Research — ${PROFILE.name}`
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="relative pt-36 pb-16 sm:pt-44">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 text-center">
          <p className="eyebrow reveal">Rohan Sangal</p>
          <h1 className="reveal mt-3 font-display italic font-light text-6xl sm:text-8xl leading-none">Research</h1>
          <Ornament className="mt-7" />
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 space-y-16">
          {RESEARCH.papers.map((p) => (
            <Paper key={p.title} paper={p} />
          ))}

          <div>
            <p className="reveal eyebrow mb-6 text-center">In progress</p>
            {RESEARCH.inProgress.map((r) => (
              <article key={r.title} className="reveal border border-line p-8 sm:p-12 transition-colors duration-500 hover:border-ivory/30">
                <p className="eyebrow">{r.period}</p>
                <h2 className="mt-4 font-display text-[2.3rem] leading-tight">{r.title}</h2>
                <p className="mt-2 font-display italic text-xl text-gold">{r.question}</p>
                <p className="mt-5 text-ivory/85 leading-[1.8]">{r.summary}</p>
                <div className="mt-6 flex gap-6">
                  {r.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="eyebrow !text-ivory link pb-0.5">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-28 sm:py-40">
        <div className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none">
          <Glow className="!relative w-[120vw] h-[120vw] md:w-[52vw] md:h-[52vw] opacity-40" />
        </div>
        <div className="relative px-4 text-center">
          <p className="reveal font-display italic font-light leading-none text-[clamp(3.5rem,12vw,9rem)]">
            More Coming Soon!
          </p>
          <a href="/" className="reveal link mt-16 inline-block eyebrow !text-ivory/80 hover:!text-ivory pb-0.5">
            ← Back home
          </a>
          <p className="mt-10 text-sm italic text-faint">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </section>
    </>
  )
}
