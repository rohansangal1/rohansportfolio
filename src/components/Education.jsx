import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookOpen, Star } from 'lucide-react'
import { SectionHeading } from './About'

const COURSES = [
  'CMSC131 — OOP I',
  'CMSC132 — OOP II',
  'CMSC250 — Discrete Structures',
  'MATH240 — Linear Algebra',
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="relative py-28 px-6 bg-white/[0.01]">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <SectionHeading index="05" title="Education" inView={inView} />

        <div className="grid md:grid-cols-2 gap-6">
          {/* UMD Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative group p-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-cyan-400/20 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden"
          >
            {/* Accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, #22d3ee, #a78bfa)' }}
            />

            {/* Header */}
            <div className="flex items-start gap-4 mb-5">
              <div className="p-1.5 rounded-xl bg-white flex-shrink-0 mt-0.5 ring-1 ring-white/10 shadow-sm">
                <img
                  src="/terps.jpg"
                  alt="University of Maryland Testudo mascot"
                  loading="lazy"
                  className="w-9 h-9 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100 leading-tight">
                  University of Maryland
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">College Park, MD</p>
              </div>
            </div>

            {/* Degree */}
            <div className="mb-5">
              <p className="text-slate-300 font-semibold text-sm mb-1">
                B.S. Computer Science
              </p>
              <p className="text-cyan-400/80 text-sm font-mono">
                Machine Learning Specialization Track
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <p className="text-xs text-slate-500 mb-1 font-mono">GPA</p>
                <p className="text-xl font-bold text-slate-100">3.36</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <p className="text-xs text-slate-500 mb-1 font-mono">Graduation</p>
                <p className="text-base font-bold text-slate-100">May 2028</p>
              </div>
            </div>

            {/* Courses */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={13} className="text-slate-500" />
                <p className="text-xs font-mono text-slate-500 tracking-wider uppercase">
                  Relevant Coursework
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {COURSES.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2.5 py-1 rounded-md border border-white/[0.07] bg-white/[0.04] text-slate-400 font-mono"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* High School Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="group p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] hover:bg-white/[0.035] transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="p-1.5 rounded-xl bg-violet-400/10 flex-shrink-0 mt-0.5 ring-1 ring-white/10">
                <img
                  src="/ScotchPlainsFanwoodHS.png"
                  alt="Scotch Plains-Fanwood High School Raiders logo"
                  loading="lazy"
                  className="w-9 h-9 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100 leading-tight">
                  Scotch Plains-Fanwood High School
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">Scotch Plains, NJ</p>
              </div>
            </div>

            <div className="mb-5">
              <p className="text-slate-300 font-semibold text-sm mb-1">High School Diploma</p>
              <p className="text-violet-400/80 text-sm font-mono">Graduated June 2025</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <p className="text-xs text-slate-500 mb-1 font-mono">GPA (UW)</p>
                <p className="text-xl font-bold text-slate-100">3.96</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <p className="text-xs text-slate-500 mb-1 font-mono">GPA (W)</p>
                <p className="text-xl font-bold text-slate-100">4.27</p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Star size={13} className="text-slate-500" />
                <p className="text-xs font-mono text-slate-500 tracking-wider uppercase">
                  Honors
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['AP Scholar with Distinction', 'National Honor Society', 'High Honor Roll'].map((h) => (
                  <span
                    key={h}
                    className="text-xs px-2.5 py-1 rounded-md border border-white/[0.06] bg-white/[0.03] text-slate-400 font-mono"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
