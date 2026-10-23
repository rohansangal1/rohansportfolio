import { BookOpen, Star } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'

const COURSES = [
  'Object Oriented Programming I',
  'Data Structures & Algorithms',
  'Computer Systems',
  'Linear Algebra',
  'Discrete Structures',
  'Applied Probability & Statistics I',
]

const HONORS = ['AP Scholar with Distinction', 'National Honor Society', 'High Honor Roll']

function Stat({ label, value }) {
  return (
    <div className="p-3 rounded-sm bg-white/[0.04] border border-white/5">
      <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 mb-1">{label}</p>
      <p className="font-display text-3xl tracking-wide text-white leading-none">{value}</p>
    </div>
  )
}

function Tags({ icon: Icon, title, items }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={13} className="text-neutral-500" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">{title}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((c) => (
          <span key={c} className="text-xs px-2.5 py-1 rounded-sm bg-white/5 text-neutral-300">
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Where I've studied" title="Education" />

        <div className="grid md:grid-cols-2 gap-6">
          <TiltCard max={6} className="rounded-md bg-surface border border-white/5 overflow-hidden">
            <div className="h-1 bg-brand" />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-1.5 rounded-md bg-white flex-shrink-0" style={{ transform: 'translateZ(30px)' }}>
                  <img src="/terps.jpg" alt="University of Maryland Testudo mascot" loading="lazy" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="font-display text-3xl tracking-wide text-white leading-none">University of Maryland</h3>
                  <p className="text-neutral-500 text-sm mt-1">College Park, MD</p>
                </div>
              </div>
              <p className="text-white font-semibold mb-1">B.S. Computer Science</p>
              <p className="text-brand-text text-sm font-medium mb-5">Machine Learning Specialization Track</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <Stat label="GPA" value="3.36" />
                <Stat label="Graduation" value="May 2028" />
              </div>
              <Tags icon={BookOpen} title="Relevant Coursework" items={COURSES} />
            </div>
          </TiltCard>

          <TiltCard max={6} className="rounded-md bg-surface border border-white/5 overflow-hidden">
            <div className="h-1 bg-neutral-600" />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-1.5 rounded-md bg-white/10 flex-shrink-0" style={{ transform: 'translateZ(30px)' }}>
                  <img src="/ScotchPlainsFanwoodHS.png" alt="Scotch Plains-Fanwood High School Raiders logo" loading="lazy" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="font-display text-3xl tracking-wide text-white leading-none">Scotch Plains-Fanwood HS</h3>
                  <p className="text-neutral-500 text-sm mt-1">Scotch Plains, NJ</p>
                </div>
              </div>
              <p className="text-white font-semibold mb-1">High School Diploma</p>
              <p className="text-neutral-400 text-sm font-medium mb-5">Graduated June 2025</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <Stat label="GPA (UW)" value="3.96" />
                <Stat label="GPA (W)" value="4.27" />
              </div>
              <Tags icon={Star} title="Honors" items={HONORS} />
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
