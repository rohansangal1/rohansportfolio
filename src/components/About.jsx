import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Brain, Layers } from 'lucide-react'

const PILLARS = [
  {
    icon: Code2,
    title: 'Software Engineering',
    desc: 'Building systems that work — from responsive UIs to backend pipelines, with attention to quality and craft.',
  },
  {
    icon: Brain,
    title: 'Machine Learning',
    desc: 'Designing and training models for real problems: computer vision, geospatial prediction, medical imaging.',
  },
  {
    icon: Layers,
    title: 'End-to-End Thinking',
    desc: 'From raw datasets to deployed products — I care about the full picture, not just my slice of it.',
  },
]

function SectionHeading({ index, title, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-4 mb-14"
    >
      <span className="font-mono text-cyan-400 text-sm">{index}.</span>
      <h2 className="text-3xl font-bold text-slate-100">{title}</h2>
      <div className="flex-1 h-px bg-white/[0.06]" />
    </motion.div>
  )
}

export { SectionHeading }

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <SectionHeading index="01" title="About" inView={inView} />

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-slate-400 leading-relaxed"
          >
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a sophomore at the{' '}
              <span className="text-cyan-400 font-medium">
                University of Maryland, College Park
              </span>
              , studying Computer Science on the Machine Learning specialization track.
            </p>
            <p>
              My work sits at the intersection of software engineering and AI. I'm drawn to
              problems where well-crafted code and intelligent systems can produce real-world
              impact — whether that's predicting crime patterns across a city's geospatial data,
              extracting structured information from raw images, or building a product people
              actually use.
            </p>
            <p>
              I've had the chance to intern across diverse domains — civic-tech AI, computer
              vision, and full-stack web development — and each role has reinforced a core belief:
              the best engineers think in systems, not just implementations.
            </p>
            <p className="text-slate-500 text-sm font-mono border-l-2 border-cyan-400/30 pl-4">
              Currently: deepening ML theory while shipping real projects.
            </p>
          </motion.div>

          {/* Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {PILLARS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="group p-5 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.12] transition-all duration-300 cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2.5 rounded-lg bg-cyan-400/10 text-cyan-400 group-hover:bg-cyan-400/15 transition-colors">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-200 mb-1 text-sm">{title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
