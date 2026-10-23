import SectionHeading from './ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Who I am" title="About Me" />

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-start">
          <div className="space-y-5 text-neutral-400 leading-relaxed">
            <p className="text-xl text-neutral-200 leading-relaxed">
              I'm a sophomore at the{' '}
              <span className="text-white font-semibold">University of Maryland, College Park</span>,
              studying Computer Science on the Machine Learning track.
            </p>
            <p>
              I've shipped LLM-powered features at an AI startup, built a launch site that brought in
              150+ sign-ups, and trained models on everything from crime data to MRI scans. I like
              picking up new tools, taking on harder problems, and turning ideas into things people
              actually use.
            </p>
          </div>

          {/* CUSTOMIZE: edit this paragraph to change the interests blurb */}
          <div className="border-l-2 border-brand-light pl-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-text mb-3">
              Outside of tech
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              When I'm not coding, I'm usually on the court for pickup basketball, in the gym working
              out, or playing FIFA and NBA 2K with friends.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
